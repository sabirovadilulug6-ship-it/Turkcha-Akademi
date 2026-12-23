import type {
  VocabItem,
  VocabQuizCheckResult,
  VocabQuizFeedbackItem,
  VocabQuizKind,
  VocabQuizQuestion,
  VocabQuizResponse,
} from '../../src/types/academy.ts';

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function shuffleWithRng<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function maskWordInExample(exampleTr: string, wordTr: string): string | null {
  const cleanWord = wordTr.trim();
  if (!cleanWord || cleanWord.length < 3) return null;
  // Exact match first (case-insensitive Turkish-aware)
  const exactIdx = exampleTr
    .toLocaleLowerCase('tr-TR')
    .indexOf(cleanWord.toLocaleLowerCase('tr-TR'));
  if (exactIdx !== -1) {
    return `${exampleTr.slice(0, exactIdx)}______${exampleTr.slice(exactIdx + cleanWord.length)}`;
  }
  // Try stem (first word or prefix minus 2 chars for agglutinative suffixes)
  const firstToken = cleanWord.split(/[\s,/]/)[0]?.trim() ?? '';
  if (firstToken.length >= 5) {
    const stem = firstToken.slice(0, Math.max(4, firstToken.length - 2));
    const re = new RegExp(`(${escapeRegExp(stem)}[a-zA-ZçğıİöşüÇĞÖŞÜ’']*)`, 'iu');
    if (re.test(exampleTr)) {
      return exampleTr.replace(re, '______');
    }
  }
  return null;
}

function buildOptions(
  correct: string,
  pool: string[],
  rng: () => number,
  count = 4,
): string[] {
  const norm = (s: string) => s.toLocaleLowerCase('tr-TR').trim();
  const seen = new Set<string>([norm(correct)]);
  const distractors: string[] = [];
  for (const item of shuffleWithRng(pool, rng)) {
    const n = norm(item);
    if (!n || seen.has(n)) continue;
    seen.add(n);
    distractors.push(item);
    if (distractors.length >= count - 1) break;
  }
  return shuffleWithRng([correct, ...distractors], rng);
}

/**
 * Generates 8 varied, deterministic vocabulary exercises from a lesson's 50–80 word pool.
 * Strictly omits correctAnswer from the returned questions.
 */
export function buildVocabQuiz(
  lessonId: string,
  vocabulary: VocabItem[],
  seed = 0,
  questionCount = 8,
): VocabQuizResponse {
  const safeSeed = Number.isFinite(seed) ? Math.floor(Math.abs(seed)) : 0;
  const rng = mulberry32(hashString(`${lessonId}:${safeSeed}`));

  if (!Array.isArray(vocabulary) || vocabulary.length < 4) {
    return { seed: safeSeed, totalVocab: vocabulary?.length ?? 0, questions: [] };
  }

  const targetCount = Math.min(questionCount, vocabulary.length);
  const shuffled = shuffleWithRng(vocabulary, rng);

  const uzPool = vocabulary.map((v) => v.meaningUz);
  const trPool = vocabulary.map((v) => v.wordTr);

  // Pick up to 2 items with clean maskable context sentences first
  const contextItems: Array<{ item: VocabItem; masked: string }> = [];
  const usedIds = new Set<string>();
  for (const item of shuffled) {
    if (contextItems.length >= 2) break;
    if (!item.exampleTr || item.wordTr.includes('/')) continue;
    const masked = maskWordInExample(item.exampleTr, item.wordTr);
    if (masked && masked !== item.exampleTr) {
      contextItems.push({ item, masked });
      usedIds.add(item.id);
    }
  }

  const remaining = shuffled.filter((v) => !usedIds.has(v.id));
  const questions: VocabQuizQuestion[] = [];

  // 4x tr_to_uz
  const trToUzCount = Math.min(4, targetCount - contextItems.length, remaining.length);
  for (let i = 0; i < trToUzCount; i++) {
    const item = remaining[i];
    usedIds.add(item.id);
    questions.push({
      id: `vq|tr_to_uz|${item.id}`,
      kind: 'tr_to_uz',
      promptUz: `Quyidagi turkcha soʻzning oʻzbekcha maʼnosi qaysi?`,
      wordTr: item.wordTr,
      audioTextTr: item.wordTr,
      options: buildOptions(item.meaningUz, uzPool, rng),
    });
  }

  // 2x uz_to_tr (or fill up to targetCount - contextItems.length)
  const afterTr = shuffled.filter((v) => !usedIds.has(v.id));
  const uzToTrNeeded = Math.max(0, targetCount - questions.length - contextItems.length);
  for (let i = 0; i < Math.min(uzToTrNeeded, afterTr.length); i++) {
    const item = afterTr[i];
    usedIds.add(item.id);
    questions.push({
      id: `vq|uz_to_tr|${item.id}`,
      kind: 'uz_to_tr',
      promptUz: `“${item.meaningUz}” maʼnosini beruvchi turkcha soʻzni toping.`,
      options: buildOptions(item.wordTr, trPool, rng),
    });
  }

  // Append fill_context questions
  for (const ctx of contextItems) {
    questions.push({
      id: `vq|fill_context|${ctx.item.id}`,
      kind: 'fill_context',
      promptUz: `Gapning mazmuniga mos turkcha soʻzni tanlang (${ctx.item.exampleUz}).`,
      sentenceTr: ctx.masked,
      options: buildOptions(ctx.item.wordTr, trPool, rng),
    });
  }

  return {
    seed: safeSeed,
    totalVocab: vocabulary.length,
    questions,
  };
}

/**
 * Server-side grading for vocabulary quiz batches using authoritative lesson vocabulary.
 */
export function checkVocabQuiz(
  vocabulary: VocabItem[],
  answers: Record<string, string>,
  questionIds: string[],
): VocabQuizCheckResult {
  const byId = new Map<string, VocabItem>();
  for (const v of vocabulary) {
    byId.set(v.id, v);
  }

  const norm = (s: string) => s.toLocaleLowerCase('tr-TR').trim();
  const feedback: VocabQuizFeedbackItem[] = [];
  let correctCount = 0;

  for (const qid of questionIds) {
    const parts = qid.split('|');
    if (parts.length !== 3 || parts[0] !== 'vq') {
      throw new Error('INVALID_QUESTION_ID');
    }
    const kind = parts[1] as VocabQuizKind;
    const vocabId = parts[2];
    if (kind !== 'tr_to_uz' && kind !== 'uz_to_tr' && kind !== 'fill_context') {
      throw new Error('INVALID_QUESTION_ID');
    }
    const item = byId.get(vocabId);
    if (!item) {
      throw new Error('INVALID_QUESTION_ID');
    }
    const correctAnswer = kind === 'tr_to_uz' ? item.meaningUz : item.wordTr;
    const userAnswer = typeof answers[qid] === 'string' ? answers[qid] : '';
    const isCorrect = userAnswer.length > 0 && norm(userAnswer) === norm(correctAnswer);
    if (isCorrect) correctCount++;

    feedback.push({
      questionId: qid,
      isCorrect,
      correctAnswer,
      explanationUz:
        kind === 'tr_to_uz'
          ? `${item.wordTr} [${item.pronunciationUz}] — ${item.meaningUz}. Misol: ${item.exampleTr}`
          : `${item.wordTr} [${item.pronunciationUz}] — ${item.meaningUz}.`,
    });
  }

  const totalCount = questionIds.length;
  const score = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  return { score, correctCount, totalCount, feedback };
}
