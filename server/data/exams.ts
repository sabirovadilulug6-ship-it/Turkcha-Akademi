import type { LevelExamFull } from '../../src/types/academy.ts';
import { buildComprehensiveExam, computeExamSections } from './exams-builder.ts';

export { computeExamSections };

export const EXAMS_SEED: LevelExamFull[] = [
  buildComprehensiveExam('A1'),
  buildComprehensiveExam('A2'),
  buildComprehensiveExam('B1'),
  buildComprehensiveExam('B2'),
  buildComprehensiveExam('C1'),
];
