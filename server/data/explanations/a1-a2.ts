import type { GrammarExample } from '../../../src/types/academy.ts';
import { EXPLANATIONS_A1 } from './a1.ts';
import { EXPLANATIONS_A2 } from './a2.ts';

export interface LessonExplanationPack {
  explanationUz: string;
  examples?: GrammarExample[];
}

export const EXPLANATIONS_A1_A2: Record<string, LessonExplanationPack> = {
  ...EXPLANATIONS_A1,
  ...EXPLANATIONS_A2,
};
