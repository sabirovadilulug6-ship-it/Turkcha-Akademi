import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { Lesson, TranslatedLessonContent } from '../src/types/academy.ts';
import {
  kazakhCyrillicToKarakalpakLatin,
  translateLessonWithGoogleMT,
} from './translate.ts';

export interface TranslatedLessonPayload {
  title: string;
  summary: string;
  category: string;
  grammarTitle: string;
  grammarExplanation: string;
  grammarExamples: Array<{ uz: string; noteUz?: string }>;
  vocabulary: Array<{ id: string; meaningUz: string; exampleUz: string }>;
  dialogue: string[];
  listeningTranslation: string;
}

const STATIC_TEMPLATE_DIR = path.resolve(process.cwd(), 'server', 'data', 'lesson-templates');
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
  provider?: 'static' | 'google-mt';
}

function getStaticTemplatePath(lessonId: string, language: string): string {
  return path.resolve(STATIC_TEMPLATE_DIR, `${safeKey(lessonId)}.${safeKey(language)}.json`);
}

function getCachePath(lessonId: string, language: string): string {
  return path.resolve(CACHE_DIR, `${safeKey(lessonId)}.${safeKey(language)}.json`);
}

function parseStoredTranslation(
  filePath: string,
  lessonId: string,
  language: string,
  expectedHash?: string,
): TranslatedLessonContent | null {
  try {
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoredTranslationFile>;
    if (
      !parsed ||
      typeof parsed.grammarExplanation !== 'string' ||
      !parsed.grammarExplanation.trim()
    ) {
      return null;
    }
    if (expectedHash && parsed.sourceHash !== expectedHash) {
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

export function readStaticTemplate(
  lessonId: string,
  language: string,
): TranslatedLessonContent | null {
  if (!language || language === 'uz') return null;
  return parseStoredTranslation(
    getStaticTemplatePath(lessonId, language),
    lessonId,
    language,
  );
}

function readStaticOrCachedTranslation(
  lessonId: string,
  language: string,
  expectedHash: string,
): TranslatedLessonContent | null {
  // 1. Always serve permanent per-language lesson template first (no re-translation required)
  const staticHit = readStaticTemplate(lessonId, language);
  if (staticHit) return staticHit;

  // 2. Fallback to runtime cache if present and matching current sourceHash
  return parseStoredTranslation(
    getCachePath(lessonId, language),
    lessonId,
    language,
    expectedHash,
  );
}

function writeStaticTemplate(data: StoredTranslationFile): void {
  fs.mkdirSync(STATIC_TEMPLATE_DIR, { recursive: true });
  const target = getStaticTemplatePath(data.lessonId, data.language);
  try {
    if (fs.existsSync(target)) {
      const existing = JSON.parse(fs.readFileSync(target, 'utf8')) as Partial<StoredTranslationFile>;
      if (existing.provider === 'static') return;
    }
  } catch {
    // proceed to overwrite corrupted file
  }
  const tmp = `${target}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, target);
}

function transliterateLessonToKaa(src: TranslatedLessonContent): TranslatedLessonContent {
  const tr = (s: string) => kazakhCyrillicToKarakalpakLatin(s);
  return {
    lessonId: src.lessonId,
    language: 'kaa',
    title: tr(src.title),
    summary: tr(src.summary),
    category: tr(src.category),
    grammarTitle: tr(src.grammarTitle),
    grammarExplanation: tr(src.grammarExplanation),
    grammarExamples: src.grammarExamples.map((g) => ({
      uz: tr(g.uz),
      noteUz: g.noteUz ? tr(g.noteUz) : undefined,
    })),
    vocabulary: src.vocabulary.map((v) => ({
      id: v.id,
      meaningUz: tr(v.meaningUz),
      exampleUz: tr(v.exampleUz),
    })),
    dialogue: src.dialogue.map(tr),
    listeningTranslation: tr(src.listeningTranslation),
    cached: true,
    updatedAt: src.updatedAt,
  };
}

export async function getOrTranslateLesson(
  lesson: Lesson,
  language: string,
): Promise<TranslatedLessonContent> {
  const sourceHash = computeSourceHash(lesson);
  const cached = readStaticOrCachedTranslation(lesson.id, language, sourceHash);
  if (cached) return cached;

  // Reuse cached Kazakh template for Karakalpak offline (zero extra MT quota)
  if (language === 'kaa') {
    const kkCached = readStaticOrCachedTranslation(lesson.id, 'kk', sourceHash);
    if (kkCached) {
      const kaa = transliterateLessonToKaa(kkCached);
      writeStaticTemplate({
        ...kaa,
        sourceHash,
        provider: 'google-mt',
      });
      return kaa;
    }
  }

  const flightKey = `${lesson.id}:${language}:${sourceHash}`;
  const existingPromise = inFlight.get(flightKey);
  if (existingPromise) return existingPromise;

  const job = (async () => {
    try {
      const provider = 'google-mt' as const;
      const translated: TranslatedLessonPayload = await translateLessonWithGoogleMT(lesson, language);

      const record: StoredTranslationFile = {
        lessonId: lesson.id,
        language,
        sourceHash,
        provider,
        ...translated,
        updatedAt: new Date().toISOString(),
      };
      writeStaticTemplate(record);

      // Also persist Karakalpak transliteration whenever Kazakh is freshly generated
      if (language === 'kk') {
        const kaa = transliterateLessonToKaa({
          lessonId: record.lessonId,
          language: 'kk',
          title: record.title,
          summary: record.summary,
          category: record.category,
          grammarTitle: record.grammarTitle,
          grammarExplanation: record.grammarExplanation,
          grammarExamples: record.grammarExamples,
          vocabulary: record.vocabulary,
          dialogue: record.dialogue,
          listeningTranslation: record.listeningTranslation,
          cached: true,
          updatedAt: record.updatedAt,
        });
        writeStaticTemplate({
          ...kaa,
          sourceHash,
          provider,
        });
      }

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
