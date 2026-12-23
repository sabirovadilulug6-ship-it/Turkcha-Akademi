import type { VocabItem } from '../../../src/types/academy.ts';

export type VocabSeedTuple = readonly [
  wordTr: string,
  pronunciationUz: string,
  meaningUz: string,
  exampleTr: string,
  exampleUz: string,
];

export function buildVocabList(lessonId: string, rows: readonly VocabSeedTuple[]): VocabItem[] {
  const prefix = lessonId.replace('-', '');
  return rows.map(([wordTr, pronunciationUz, meaningUz, exampleTr, exampleUz], idx) => ({
    id: `v-${prefix}-x${String(idx + 1).padStart(2, '0')}`,
    wordTr,
    pronunciationUz,
    meaningUz,
    exampleTr,
    exampleUz,
  }));
}

export function mergeLessonVocabulary(
  lessonId: string,
  base: VocabItem[],
  extraRows?: readonly VocabSeedTuple[]
): VocabItem[] {
  if (!extraRows || extraRows.length === 0) return base;
  const seenWords = new Set(base.map((v) => v.wordTr.trim().toLocaleLowerCase('tr-TR')));
  const prefix = lessonId.replace('-', '');
  const merged: VocabItem[] = [...base];
  let seq = 1;
  for (const [wordTr, pronunciationUz, meaningUz, exampleTr, exampleUz] of extraRows) {
    const key = wordTr.trim().toLocaleLowerCase('tr-TR');
    if (seenWords.has(key)) continue;
    seenWords.add(key);
    merged.push({
      id: `v-${prefix}-x${String(seq).padStart(2, '0')}`,
      wordTr,
      pronunciationUz,
      meaningUz,
      exampleTr,
      exampleUz,
    });
    seq++;
  }
  return merged;
}
