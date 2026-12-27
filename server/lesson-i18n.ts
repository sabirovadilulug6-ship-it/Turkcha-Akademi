import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { Lesson, TranslatedLessonContent } from '../src/types/academy.ts';
import { translateLessonWithGemini } from './ai.ts';

const CACHE_DIR = path.resolve(process.cwd(), '.data', 'lesson-translations');
const inFlight = new Map<string, Promise<TranslatedLessonContent>>();

function safeKey(value: string): string {
  return value.replace(/[^a-zA-Z0-9_-]/g, '');
}

function computeSourceHash(lesson: Lesson): string {
  const payload = JSON.stringify({
    titleUz: lesson.titleUz,
    summaryUz: lesson.summaryUz,
    categoryUz: lesson.categoryUz,
    grammarTitleUz: lesson.grammarTitleUz,
    grammarExplanationUz: lesson.grammarExplanationUz,
    grammarExamples: lesson.grammarExamples,
    vocabulary: lesson.vocabulary.map((v) => ({ id: v.id, meaningUz: v.meaningUz, exampleUz: v.exampleUz })),
    dialogue: lesson.dialogue.map((d) => d.textUz),
    listeningTranslationUz: lesson.listeningTranslationUz,
  });
  return crypto.createHash('sha256').update(payload).digest('hex').slice(0, 16);
}

interface StoredTranslationFile extends TranslatedLessonContent {
  sourceHash: string;
}

function getCachePath(lessonId: string, language: string): string {
  return path.resolve(CACHE_DIR, `${safeKey(lessonId)}.${safeKey(language)}.json`);
}

function readCachedTranslation(
  lessonId: string,
  language: string,
  expectedHash: string,
): TranslatedLessonContent | null {
  try {
    const filePath = getCachePath(lessonId, language);
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoredTranslationFile>;
    if (
      !parsed ||
      parsed.sourceHash !== expectedHash ||
      typeof parsed.grammarExplanation !== 'string' ||
      !parsed.grammarExplanation.trim()
    ) {
      return null;
    }
    return {
      lessonId: parsed.lessonId || lessonId,
      language: parsed.language || language,
      title: parsed.title || '',
      summary: parsed.summary || '',
      category: parsed.category || '',
      grammarTitle: parsed.grammarTitle || '',
      grammarExplanation: parsed.grammarExplanation,
      grammarExamples: Array.isArray(parsed.grammarExamples) ? parsed.grammarExamples : [],
      vocabulary: Array.isArray(parsed.vocabulary) ? parsed.vocabulary : [],
      dialogue: Array.isArray(parsed.dialogue) ? parsed.dialogue : [],
      listeningTranslation: parsed.listeningTranslation || '',
      cached: true,
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

function writeCachedTranslation(data: StoredTranslationFile): void {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  const target = getCachePath(data.lessonId, data.language);
  const tmp = `${target}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, target);
}

export async function getOrTranslateLesson(
  lesson: Lesson,
  language: string,
): Promise<TranslatedLessonContent> {
  const sourceHash = computeSourceHash(lesson);
  const cached = readCachedTranslation(lesson.id, language, sourceHash);
  if (cached) return cached;

  const flightKey = `${lesson.id}:${language}:${sourceHash}`;
  const existingPromise = inFlight.get(flightKey);
  if (existingPromise) return existingPromise;

  const job = (async () => {
    try {
      const translated = await translateLessonWithGemini(lesson, language);
      const record: StoredTranslationFile = {
        lessonId: lesson.id,
        language,
        sourceHash,
        ...translated,
        updatedAt: new Date().toISOString(),
      };
      writeCachedTranslation(record);
      return {
        lessonId: record.lessonId,
        language: record.language,
        title: record.title,
        summary: record.summary,
        category: record.category,
        grammarTitle: record.grammarTitle,
        grammarExplanation: record.grammarExplanation,
        grammarExamples: record.grammarExamples,
        vocabulary: record.vocabulary,
        dialogue: record.dialogue,
        listeningTranslation: record.listeningTranslation,
        cached: false,
        updatedAt: record.updatedAt,
      };
    } finally {
      inFlight.delete(flightKey);
    }
  })();

  inFlight.set(flightKey, job);
  return job;
}
