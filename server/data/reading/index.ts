import type { ReadingCheckResult, ReadingPack } from '../../../src/types/academy.ts';
import { READING_A1 } from './a1.ts';
import { READING_A2 } from './a2.ts';
import { READING_B1 } from './b1.ts';
import { READING_B2 } from './b2.ts';
import { READING_C1 } from './c1.ts';

export const ALL_READING_PACKS: Record<string, ReadingPack> = {
  ...READING_A1,
  ...READING_A2,
  ...READING_B1,
  ...READING_B2,
  ...READING_C1,
};

/**
 * Returns the public reading comprehension pack for a lesson with
 * `correctIndex` strictly stripped from every question.
 */
export function getPublicReadingByLessonId(lessonId: string): ReadingPack | undefined {
  const pack = ALL_READING_PACKS[lessonId];
  if (!pack) return undefined;
  return {
    titleTr: pack.titleTr,
    titleUz: pack.titleUz,
    textTr: pack.textTr,
    translationUz: pack.translationUz,
    keyWords: pack.keyWords.map((kw) => ({ tr: kw.tr, uz: kw.uz })),
    questions: pack.questions.map((q) => ({
      promptUz: q.promptUz,
      options: [...q.options],
    })),
  };
}

/**
 * Server-side checking for an Okuma comprehension question.
 */
export function checkLessonReading(
  lessonId: string,
  selectedIndex: number,
  questionIndex = 0,
): ReadingCheckResult {
  const pack = ALL_READING_PACKS[lessonId];
  if (!pack) {
    throw new Error('LESSON_NOT_FOUND');
  }
  const question = pack.questions[questionIndex];
  if (
    !question ||
    !Number.isInteger(questionIndex) ||
    questionIndex < 0 ||
    questionIndex >= pack.questions.length ||
    !Number.isInteger(selectedIndex) ||
    selectedIndex < 0 ||
    selectedIndex >= question.options.length ||
    typeof question.correctIndex !== 'number'
  ) {
    throw new Error('INVALID_ANSWER_INDEX');
  }
  return {
    questionIndex,
    isCorrect: selectedIndex === question.correctIndex,
    correctIndex: question.correctIndex,
  };
}
