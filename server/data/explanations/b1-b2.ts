import type { LessonExplanationPack } from './a1-a2.ts';
import { EXPLANATIONS_B1 } from './b1.ts';
import { EXPLANATIONS_B2 } from './b2.ts';

export const EXPLANATIONS_B1_B2: Record<string, LessonExplanationPack> = {
  ...EXPLANATIONS_B1,
  ...EXPLANATIONS_B2,
};
