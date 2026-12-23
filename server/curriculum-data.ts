import { ACHIEVEMENTS_SEED, AUDIO_LIBRARY_SEED, LEVELS_META } from './data/levels-meta.ts';
import { EXAMS_SEED } from './data/exams.ts';
import { LESSONS_A1_A2 } from './data/lessons-a1-a2.ts';
import { LESSONS_B1_B2 } from './data/lessons-b1-b2.ts';
import { LESSONS_C1 } from './data/lessons-c1.ts';
import { EXPLANATIONS_A1_A2 } from './data/explanations/a1-a2.ts';
import { EXPLANATIONS_B1_B2 } from './data/explanations/b1-b2.ts';
import { EXPLANATIONS_C1 } from './data/explanations/c1.ts';
import { ALL_VOCAB_PACKS, mergeLessonVocabulary } from './data/vocabulary/index.ts';
import { ALL_LISTENING_PACKS } from './data/listening/index.ts';
import type { Lesson } from '../src/types/academy.ts';

const ALL_EXPLANATIONS = {
  ...EXPLANATIONS_A1_A2,
  ...EXPLANATIONS_B1_B2,
  ...EXPLANATIONS_C1,
};

const BASE_LESSONS: Lesson[] = [
  ...LESSONS_A1_A2,
  ...LESSONS_B1_B2,
  ...LESSONS_C1,
];

export const LESSONS_SEED: Lesson[] = BASE_LESSONS.map((lesson) => {
  const pack = ALL_EXPLANATIONS[lesson.id];
  const listening = ALL_LISTENING_PACKS[lesson.id];
  const vocabulary = mergeLessonVocabulary(lesson.id, lesson.vocabulary, ALL_VOCAB_PACKS[lesson.id]);
  return {
    ...lesson,
    ...(pack
      ? {
          grammarExplanationUz: pack.explanationUz,
          grammarExamples:
            pack.examples && pack.examples.length > 0 ? pack.examples : lesson.grammarExamples,
        }
      : {}),
    ...(listening
      ? {
          dialogue: listening.dialogue,
          listeningScriptTr: listening.listeningScriptTr,
          listeningTranslationUz: listening.listeningTranslationUz,
          listeningQuestion: listening.listeningQuestion,
        }
      : {}),
    vocabulary,
  };
});

export { LEVELS_META, ACHIEVEMENTS_SEED, AUDIO_LIBRARY_SEED, EXAMS_SEED };
