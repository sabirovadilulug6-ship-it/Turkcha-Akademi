import { VOCAB_A1_PART1 } from './a1-1.ts';
import { VOCAB_A1_PART2 } from './a1-2.ts';
import { VOCAB_A2_PART1 } from './a2-1.ts';
import { VOCAB_A2_PART2 } from './a2-2.ts';
import { VOCAB_B1_PART1 } from './b1-1.ts';
import { VOCAB_B1_PART2 } from './b1-2.ts';
import { VOCAB_B2_PART1 } from './b2-1.ts';
import { VOCAB_B2_PART2 } from './b2-2.ts';
import { VOCAB_C1_PART1 } from './c1-1.ts';
import { VOCAB_C1_PART2 } from './c1-2.ts';
import type { VocabSeedTuple } from './types.ts';

export { mergeLessonVocabulary, type VocabSeedTuple } from './types.ts';

export const ALL_VOCAB_PACKS: Record<string, readonly VocabSeedTuple[]> = {
  ...VOCAB_A1_PART1,
  ...VOCAB_A1_PART2,
  ...VOCAB_A2_PART1,
  ...VOCAB_A2_PART2,
  ...VOCAB_B1_PART1,
  ...VOCAB_B1_PART2,
  ...VOCAB_B2_PART1,
  ...VOCAB_B2_PART2,
  ...VOCAB_C1_PART1,
  ...VOCAB_C1_PART2,
};
