import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { ReadingPack, SpeakingPack, WritingPack } from '../src/types/academy.ts';
import { getPublicReadingByLessonId } from './data/reading/index.ts';
import { getPublicWritingByLessonId, ALL_WRITING_PACKS } from './data/writing/index.ts';
import { getSpeakingByLessonId } from './data/speaking/index.ts';
import { kazakhCyrillicToKarakalpakLatin, translateSegments } from './translate.ts';

export type TaskNonUzLang = 'ru' | 'en' | 'tg' | 'kaa' | 'kk' | 'az' | 'tr';

export interface TranslatedReadingTask {
  titleUz: string;
  translationUz: string;
  keyWords: string[];
  questions: Array<{ promptUz: string; options: string[] }>;
}

export interface TranslatedWritingTask {
  titleUz: string;
  scenarioUz: string;
  keyPhrases: string[];
  checklistUz: string[];
  modelAnswerUz: string;
}

export interface TranslatedSpeakingTask {
  titleUz: string;
  scenarioUz: string;
  phrases: Array<{ uz: string; tipUz: string }>;
  roleplaySpeaker: string;
  roleplayPromptUz: string;
  suggestedReplies: string[];
}

export interface TranslatedLessonTasks {
  lessonId: string;
  language: TaskNonUzLang;
  reading?: TranslatedReadingTask;
  writing?: TranslatedWritingTask;
  speaking?: TranslatedSpeakingTask;
  updatedAt: string;
  cached?: boolean;
}

interface StoredTaskTemplate extends TranslatedLessonTasks {
  sourceHash: string;
  provider?: 'static' | 'google-mt';
}

const TASK_TEMPLATE_DIR = path.resolve(process.cwd(), 'server', 'data', 'task-templates');
const inFlight = new Map<string, Promise<TranslatedLessonTasks>>();

function safeKey(value: string): string {
  return value.replace(/[^a-zA-Z0-9_-]/g, '');
}

function getTemplatePath(lessonId: string, language: string): string {
  return path.resolve(TASK_TEMPLATE_DIR, `${safeKey(lessonId)}.${safeKey(language)}.json`);
}

function computeTaskHash(
  reading: ReadingPack | undefined,
  writing: WritingPack | undefined,
  writingModelUz: string,
  speaking: SpeakingPack | undefined,
): string {
  return crypto
    .createHash('sha256')
    .update(JSON.stringify({ reading, writing, writingModelUz, speaking }))
    .digest('hex')
    .slice(0, 16);
}

export function readStaticTaskTemplate(
  lessonId: string,
  language: string,
): TranslatedLessonTasks | null {
  if (!language || language === 'uz') return null;
  try {
    const filePath = getTemplatePath(lessonId, language);
    if (!fs.existsSync(filePath)) return null;
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8')) as Partial<StoredTaskTemplate>;
    if (!parsed || (!parsed.reading && !parsed.writing && !parsed.speaking)) return null;
    return {
      lessonId: parsed.lessonId || lessonId,
      language: (parsed.language as TaskNonUzLang) || (language as TaskNonUzLang),
      reading: parsed.reading,
      writing: parsed.writing,
      speaking: parsed.speaking,
      updatedAt: parsed.updatedAt || new Date().toISOString(),
      cached: true,
    };
  } catch {
    return null;
  }
}

function writeStaticTaskTemplate(data: StoredTaskTemplate): void {
  fs.mkdirSync(TASK_TEMPLATE_DIR, { recursive: true });
  const target = getTemplatePath(data.lessonId, data.language);
  try {
    if (fs.existsSync(target)) {
      const existing = JSON.parse(fs.readFileSync(target, 'utf8')) as Partial<StoredTaskTemplate>;
      if (existing.provider === 'static') return;
    }
  } catch {
    // overwrite invalid file
  }
  const tmp = `${target}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, target);
}

function transliterateTasksToKaa(src: TranslatedLessonTasks): TranslatedLessonTasks {
  const tr = (s: string) => kazakhCyrillicToKarakalpakLatin(s);
  return {
    lessonId: src.lessonId,
    language: 'kaa',
    updatedAt: src.updatedAt,
    cached: true,
    reading: src.reading
      ? {
          titleUz: tr(src.reading.titleUz),
          translationUz: tr(src.reading.translationUz),
          keyWords: src.reading.keyWords.map(tr),
          questions: src.reading.questions.map((q) => ({
            promptUz: tr(q.promptUz),
            options: q.options.map(tr),
          })),
        }
      : undefined,
    writing: src.writing
      ? {
          titleUz: tr(src.writing.titleUz),
          scenarioUz: tr(src.writing.scenarioUz),
          keyPhrases: src.writing.keyPhrases.map(tr),
          checklistUz: src.writing.checklistUz.map(tr),
          modelAnswerUz: tr(src.writing.modelAnswerUz),
        }
      : undefined,
    speaking: src.speaking
      ? {
          titleUz: tr(src.speaking.titleUz),
          scenarioUz: tr(src.speaking.scenarioUz),
          phrases: src.speaking.phrases.map((p) => ({ uz: tr(p.uz), tipUz: tr(p.tipUz) })),
          roleplaySpeaker: tr(src.speaking.roleplaySpeaker),
          roleplayPromptUz: tr(src.speaking.roleplayPromptUz),
          suggestedReplies: src.speaking.suggestedReplies.map(tr),
        }
      : undefined,
  };
}

function shouldSkipOption(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) return true;
  // Keep quoted pure Turkish phrases intact in reading MC options (e.g. “Günaydın!”)
  if (/^[“"'][^“”"']+[”"'][.!?]?$/.test(trimmed) && /[ğışçöüĞİŞÇÖÜ]/.test(trimmed)) {
    return true;
  }
  return false;
}

export async function getOrTranslateLessonTasks(
  lessonId: string,
  language: TaskNonUzLang,
): Promise<TranslatedLessonTasks> {
  const cached = readStaticTaskTemplate(lessonId, language);
  if (cached) return cached;

  // Reuse cached Kazakh template for Karakalpak without extra MT calls
  if (language === 'kaa') {
    const kkCached = readStaticTaskTemplate(lessonId, 'kk');
    if (kkCached) {
      return transliterateTasksToKaa(kkCached);
    }
  }

  const reading = getPublicReadingByLessonId(lessonId);
  const writing = getPublicWritingByLessonId(lessonId);
  const writingModelUz = ALL_WRITING_PACKS[lessonId]?.modelAnswerUz || '';
  const speaking = getSpeakingByLessonId(lessonId);
  if (!reading && !writing && !speaking) {
    throw new Error('LESSON_NOT_FOUND');
  }

  const sourceHash = computeTaskHash(reading, writing, writingModelUz, speaking);
  const flightKey = `${lessonId}:${language}`;
  const existing = inFlight.get(flightKey);
  if (existing) return existing;

  const job = (async (): Promise<TranslatedLessonTasks> => {
    try {
      const segs: string[] = [];
      const skipFlags: boolean[] = [];
      const push = (val: string, skip = false): number => {
        const idx = segs.length;
        segs.push(val || '');
        skipFlags.push(skip);
        return idx;
      };

      const rSlots = reading
        ? {
            titleUz: push(reading.titleUz),
            translationUz: push(reading.translationUz),
            keyWords: reading.keyWords.map((k) => push(k.uz)),
            questions: reading.questions.map((q) => ({
              promptUz: push(q.promptUz),
              options: q.options.map((opt) => push(opt, shouldSkipOption(opt))),
            })),
          }
        : null;

      const wSlots = writing
        ? {
            titleUz: push(writing.titleUz),
            scenarioUz: push(writing.scenarioUz),
            keyPhrases: writing.keyPhrases.map((k) => push(k.uz)),
            checklistUz: writing.checklistUz.map((c) => push(c)),
            modelAnswerUz: push(writingModelUz),
          }
        : null;

      const sSlots = speaking
        ? {
            titleUz: push(speaking.titleUz),
            scenarioUz: push(speaking.scenarioUz),
            phrases: speaking.phrases.map((p) => ({
              uz: push(p.uz),
              tipUz: push(p.tipUz),
            })),
            roleplaySpeaker: push(speaking.roleplaySpeaker),
            roleplayPromptUz: push(speaking.roleplayPromptUz),
            suggestedReplies: speaking.suggestedReplies.map((r) => push(r.uz)),
          }
        : null;

      // Translate only non-skipped segments in a single deduplicated pipeline
      const translatableIndices: number[] = [];
      const translatableTexts: string[] = [];
      for (let i = 0; i < segs.length; i++) {
        if (!skipFlags[i] && segs[i].trim()) {
          translatableIndices.push(i);
          translatableTexts.push(segs[i]);
        }
      }

      const mtLang = language === 'kaa' ? 'kk' : language;
      const translatedBatch = await translateSegments(translatableTexts, mtLang);

      const out = segs.slice();
      for (let i = 0; i < translatableIndices.length; i++) {
        const segIdx = translatableIndices[i];
        const raw = translatedBatch[i]?.trim();
        if (raw) out[segIdx] = raw;
      }

      const pick = (idx: number, fallback: string) => out[idx]?.trim() || fallback;

      const baseKkRecord: StoredTaskTemplate = {
        lessonId,
        language: mtLang as TaskNonUzLang,
        sourceHash,
        provider: 'google-mt',
        updatedAt: new Date().toISOString(),
        reading:
          reading && rSlots
            ? {
                titleUz: pick(rSlots.titleUz, reading.titleUz),
                translationUz: pick(rSlots.translationUz, reading.translationUz),
                keyWords: rSlots.keyWords.map((idx, i) => pick(idx, reading.keyWords[i].uz)),
                questions: rSlots.questions.map((qs, i) => ({
                  promptUz: pick(qs.promptUz, reading.questions[i].promptUz),
                  options: qs.options.map((idx, j) => pick(idx, reading.questions[i].options[j])),
                })),
              }
            : undefined,
        writing:
          writing && wSlots
            ? {
                titleUz: pick(wSlots.titleUz, writing.titleUz),
                scenarioUz: pick(wSlots.scenarioUz, writing.scenarioUz),
                keyPhrases: wSlots.keyPhrases.map((idx, i) => pick(idx, writing.keyPhrases[i].uz)),
                checklistUz: wSlots.checklistUz.map((idx, i) => pick(idx, writing.checklistUz[i])),
                modelAnswerUz: pick(wSlots.modelAnswerUz, writingModelUz),
              }
            : undefined,
        speaking:
          speaking && sSlots
            ? {
                titleUz: pick(sSlots.titleUz, speaking.titleUz),
                scenarioUz: pick(sSlots.scenarioUz, speaking.scenarioUz),
                phrases: sSlots.phrases.map((ps, i) => ({
                  uz: pick(ps.uz, speaking.phrases[i].uz),
                  tipUz: pick(ps.tipUz, speaking.phrases[i].tipUz),
                })),
                roleplaySpeaker: pick(sSlots.roleplaySpeaker, speaking.roleplaySpeaker),
                roleplayPromptUz: pick(sSlots.roleplayPromptUz, speaking.roleplayPromptUz),
                suggestedReplies: sSlots.suggestedReplies.map((idx, i) =>
                  pick(idx, speaking.suggestedReplies[i].uz),
                ),
              }
            : undefined,
      };

      // Cache base language permanently so every future student loads it instantly
      writeStaticTaskTemplate(baseKkRecord);

      if (language === 'kaa') {
        const kaaData = transliterateTasksToKaa(baseKkRecord);
        writeStaticTaskTemplate({
          ...kaaData,
          sourceHash,
          provider: 'google-mt',
        });
        return { ...kaaData, cached: false };
      }

      return {
        lessonId: baseKkRecord.lessonId,
        language: baseKkRecord.language,
        reading: baseKkRecord.reading,
        writing: baseKkRecord.writing,
        speaking: baseKkRecord.speaking,
        updatedAt: baseKkRecord.updatedAt,
        cached: false,
      };
    } finally {
      inFlight.delete(flightKey);
    }
  })();

  inFlight.set(flightKey, job);
  return job;
}
