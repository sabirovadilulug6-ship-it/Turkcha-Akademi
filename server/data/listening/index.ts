import { LISTENING_A1 } from './a1.ts';
import { LISTENING_A2 } from './a2.ts';
import { LISTENING_B1 } from './b1.ts';
import { LISTENING_B2 } from './b2.ts';
import { LISTENING_C1 } from './c1.ts';
import { LISTENING_QUESTIONS_A1_A2 } from './questions-a1-a2.ts';
import { LISTENING_QUESTIONS_B1_B2 } from './questions-b1-b2.ts';
import { LISTENING_QUESTIONS_C1 } from './questions-c1.ts';
import type { ListeningQuestionItem } from '../../../src/types/academy.ts';
import type { ListeningPack } from './types.ts';

const BASE_PACKS: Record<string, ListeningPack> = {
  ...LISTENING_A1,
  ...LISTENING_A2,
  ...LISTENING_B1,
  ...LISTENING_B2,
  ...LISTENING_C1,
};

const ALL_ORDERED_QUESTIONS: Record<string, ListeningQuestionItem[]> = {
  ...LISTENING_QUESTIONS_A1_A2,
  ...LISTENING_QUESTIONS_B1_B2,
  ...LISTENING_QUESTIONS_C1,
};

export const ALL_LISTENING_PACKS: Record<string, ListeningPack> = Object.fromEntries(
  Object.entries(BASE_PACKS).map(([id, pack]) => {
    const ordered = ALL_ORDERED_QUESTIONS[id];
    if (!ordered || ordered.length === 0) {
      return [id, pack];
    }
    const first = ordered[0];
    return [
      id,
      {
        ...pack,
        listeningQuestion: {
          promptUz: first.promptUz,
          options: first.options,
          correctIndex: first.correctIndex,
          questions: ordered,
        },
      },
    ];
  })
);

export type { ListeningPack };
