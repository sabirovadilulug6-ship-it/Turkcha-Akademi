import type {
  WritingCheckResult,
  WritingModelAnswer,
  WritingPack,
} from '../../../src/types/academy.ts';
import { WRITING_A1 } from './a1.ts';
import { WRITING_A2 } from './a2.ts';
import { WRITING_B1 } from './b1.ts';
import { WRITING_B2 } from './b2.ts';
import { WRITING_C1 } from './c1.ts';
import type { ServerWritingPack } from './types.ts';

export const ALL_WRITING_PACKS: Record<string, ServerWritingPack> = {
  ...WRITING_A1,
  ...WRITING_A2,
  ...WRITING_B1,
  ...WRITING_B2,
  ...WRITING_C1,
};

/**
 * Returns the public writing task for a lesson without `modelAnswerTr/Uz` or matching stems.
 */
export function getPublicWritingByLessonId(lessonId: string): WritingPack | undefined {
  const pack = ALL_WRITING_PACKS[lessonId];
  if (!pack) return undefined;
  return {
    titleUz: pack.titleUz,
    scenarioUz: pack.scenarioUz,
    minWords: pack.minWords,
    recommendedWords: pack.recommendedWords,
    keyPhrases: pack.keyPhrases.map((kp) => ({ tr: kp.tr, uz: kp.uz })),
    checklistUz: [...pack.checklistUz],
  };
}

/**
 * Returns the model answer so students can study or compare their writing.
 */
export function getWritingModelByLessonId(lessonId: string): WritingModelAnswer {
  const pack = ALL_WRITING_PACKS[lessonId];
  if (!pack) {
    throw new Error('LESSON_NOT_FOUND');
  }
  return {
    modelAnswerTr: pack.modelAnswerTr,
    modelAnswerUz: pack.modelAnswerUz,
  };
}

function normalizeTurkish(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Free, Turkish-aware server-side writing evaluation.
 */
export function checkLessonWriting(lessonId: string, rawText: string): WritingCheckResult {
  const pack = ALL_WRITING_PACKS[lessonId];
  if (!pack) {
    throw new Error('LESSON_NOT_FOUND');
  }

  const trimmed = rawText.trim();
  const normalized = normalizeTurkish(trimmed);
  const words = trimmed.length > 0 ? trimmed.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const sentences = trimmed
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 1);
  const sentenceCount = sentences.length;

  const hasCapitalization = /^[A-ZÇĞİÖŞÜ]/.test(trimmed);
  const hasPunctuation = /[.!?…]$/.test(trimmed);

  const usedPhrases: string[] = [];
  const missingPhrases: string[] = [];

  for (const kp of pack.keyPhrases) {
    const candidates =
      Array.isArray(kp.match) && kp.match.length > 0
        ? kp.match.map((m) => normalizeTurkish(m))
        : [normalizeTurkish(kp.tr)];
    const haystack = ` ${normalized} `;
    const matched = candidates.some((cand) => {
      if (!cand) return false;
      // Preserve intentional leading/trailing spaces (e.g. ' en ')
      if (cand.length <= 2) return haystack.includes(` ${cand} `);
      return normalized.includes(cand);
    });
    if (matched) usedPhrases.push(kp.tr);
    else missingPhrases.push(kp.tr);
  }

  // Score breakdown: Length (40) + Key Phrases (40) + Structure (20)
  const lengthRatio = Math.min(1, wordCount / Math.max(1, pack.minWords));
  const lengthScore = Math.round(lengthRatio * 40);

  const phraseRatio =
    pack.keyPhrases.length > 0 ? usedPhrases.length / pack.keyPhrases.length : 1;
  const phraseScore = Math.round(phraseRatio * 40);

  let structureScore = 0;
  if (hasCapitalization) structureScore += 6;
  if (hasPunctuation) structureScore += 6;
  if (sentenceCount >= 2) structureScore += 8;
  else if (sentenceCount === 1 && wordCount >= 5) structureScore += 4;

  const score = Math.min(100, lengthScore + phraseScore + structureScore);

  const tipsUz: string[] = [];
  if (wordCount < pack.minWords) {
    tipsUz.push(
      `Matnni yana ${pack.minWords - wordCount} ta soʻzga kengaytiring (tavsiya etilgan hajm: ${pack.recommendedWords}).`
    );
  }
  if (missingPhrases.length > 0) {
    tipsUz.push(
      `Quyidagi tavsiya etilgan iboralarni ham qoʻshishga harakat qiling: ${missingPhrases.join(', ')}.`
    );
  }
  if (!hasCapitalization) {
    tipsUz.push('Birinchi gapni katta harf bilan boshlang.');
  }
  if (!hasPunctuation) {
    tipsUz.push('Matn oxiriga nuqta (.), undov (!) yoki soʻroq (?) belgisini qoʻying.');
  }
  if (sentenceCount < 2 && wordCount >= 8) {
    tipsUz.push('Fikrlaringizni kamida 2–3 ta alohida gapga boʻlib yozing.');
  }
  if (tipsUz.length === 0) {
    tipsUz.push(
      'Ajoyib ish! Hajm, kalit iboralar va tinish belgilari aʼlo darajada. Endi namuna javob bilan solishtirib koʻring.'
    );
  }

  return {
    score,
    wordCount,
    minWords: pack.minWords,
    sentenceCount,
    usedPhrases,
    missingPhrases,
    hasPunctuation,
    hasCapitalization,
    tipsUz,
    modelAnswerTr: pack.modelAnswerTr,
    modelAnswerUz: pack.modelAnswerUz,
  };
}
