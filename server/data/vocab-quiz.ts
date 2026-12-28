import type {
  MatchingPairFeedback,
  VocabItem,
  VocabQuizCheckResult,
  VocabQuizFeedbackItem,
  VocabQuizKind,
  VocabQuizQuestion,
  VocabQuizResponse,
} from '../../src/types/academy.ts';
import { QUIZ_TEMPLATES, type QuizLang } from './quiz-i18n.ts';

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

function normTr(s: string): string {
  return s
    .normalize('NFC')
    .replace(/[’‘`´]/g, "'")
    .replace(/\s+/g, ' ')
    .toLocaleLowerCase('tr-TR')
    .trim();
}

function stripOuterPunct(raw: string): string {
  return raw
    .trim()
    .replace(/^["'“”‘’(\[]+|["'“”‘’).,!?;:…\]]+$/g, '')
    .trim();
}

function maskWordInExample(exampleTr: string, wordTr: string): string | null {
  const cleanWord = wordTr.trim();
  if (!cleanWord || cleanWord.length < 3) return null;
  const exactIdx = exampleTr
    .toLocaleLowerCase('tr-TR')
    .indexOf(cleanWord.toLocaleLowerCase('tr-TR'));
  if (exactIdx !== -1) {
    return `${exampleTr.slice(0, exactIdx)}______${exampleTr.slice(exactIdx + cleanWord.length)}`;
  }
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
  const seen = new Set<string>([normTr(correct)]);
  const distractors: string[] = [];
  for (const item of shuffleWithRng(pool, rng)) {
    const n = normTr(item);
    if (!n || seen.has(n)) continue;
    seen.add(n);
    distractors.push(item);
    if (distractors.length >= count - 1) break;
  }
  return shuffleWithRng([correct, ...distractors], rng);
}

/**
 * Generates 24 diverse vocabulary exercises from a lesson's 55–57 word pool:
 * 4x matching (eşleştirme blocks × 4 pairs = 16 words), 4x typing_tr (write in Turkish),
 * 4x fill_context, 7x tr_to_uz (with audio), and 5x uz_to_tr.
 * Strictly omits correctAnswer from returned questions.
 */
export function buildVocabQuiz(
  lessonId: string,
  vocabulary: VocabItem[],
  seed = 0,
  questionCount = 24,
  lang: QuizLang = 'uz',
): VocabQuizResponse {
  const qt = QUIZ_TEMPLATES[lang] || QUIZ_TEMPLATES.uz;
  const safeSeed = Number.isFinite(seed) ? Math.floor(Math.abs(seed)) : 0;
  const rng = mulberry32(hashString(`vq2:${lessonId}:${safeSeed}`));

  if (!Array.isArray(vocabulary) || vocabulary.length < 4) {
    return { seed: safeSeed, totalVocab: vocabulary?.length ?? 0, questions: [] };
  }

  const targetCount = Math.min(questionCount, vocabulary.length);
  const shuffled = shuffleWithRng(vocabulary, rng);

  const uzPool = vocabulary.map((v) => v.meaningUz);
  const trPool = vocabulary.map((v) => v.wordTr);

  const matchingQuestions: VocabQuizQuestion[] = [];
  const typingQuestions: VocabQuizQuestion[] = [];
  const ctxQuestions: VocabQuizQuestion[] = [];
  const trToUzQuestions: VocabQuizQuestion[] = [];
  const uzToTrQuestions: VocabQuizQuestion[] = [];

  const usedIds = new Set<string>();

  // 1) Up to 4 interactive matching blocks (4 Turkish words <-> 4 Uzbek meanings each)
  const matchBlockTarget = targetCount >= 16 ? 4 : Math.floor(targetCount / 6);
  for (let block = 0; block < matchBlockTarget; block++) {
    const picked: VocabItem[] = [];
    const blockUz = new Set<string>();
    const blockTr = new Set<string>();
    for (const item of shuffled) {
      if (picked.length >= 4) break;
      if (usedIds.has(item.id)) continue;
      if (item.id.includes('~') || item.id.includes('|')) continue;
      const uKey = normTr(item.meaningUz);
      const tKey = normTr(item.wordTr);
      if (blockUz.has(uKey) || blockTr.has(tKey)) continue;
      blockUz.add(uKey);
      blockTr.add(tKey);
      picked.push(item);
    }
    if (picked.length === 4) {
      picked.forEach((p) => usedIds.add(p.id));
      matchingQuestions.push({
        id: `vq|matching|${picked.map((p) => p.id).join('~')}`,
        kind: 'matching',
        promptUz: qt.vocabMatchPrompt,
        options: [],
        matchLeft: picked.map((p) => ({ text: p.wordTr, audioTextTr: p.wordTr })),
        matchRight: shuffleWithRng(
          picked.map((p) => p.meaningUz),
          rng,
        ),
      });
    }
  }

  // 2) Up to 4 typing_tr questions (Uzbek -> type the Turkish word!)
  const typingTarget = Math.min(4, Math.max(2, Math.floor(targetCount * 0.17)));
  for (const item of shuffled) {
    if (typingQuestions.length >= typingTarget) break;
    if (usedIds.has(item.id)) continue;
    if (item.wordTr.includes('/') || item.wordTr.includes('(')) continue;
    usedIds.add(item.id);
    typingQuestions.push({
      id: `vq|typing_tr|${item.id}`,
      kind: 'typing_tr',
      promptUz: qt.vocabTypeTrPrompt(item.meaningUz),
      hintUz: item.pronunciationUz ? qt.pronHint(item.pronunciationUz) : undefined,
      options: [],
    });
  }

  // 3) Up to 4 fill_context questions
  const contextTarget = Math.min(4, Math.max(2, Math.floor(targetCount * 0.17)));
  for (const item of shuffled) {
    if (ctxQuestions.length >= contextTarget) break;
    if (usedIds.has(item.id)) continue;
    if (!item.exampleTr || item.wordTr.includes('/')) continue;
    const masked = maskWordInExample(item.exampleTr, item.wordTr);
    if (masked && masked !== item.exampleTr) {
      usedIds.add(item.id);
      ctxQuestions.push({
        id: `vq|fill_context|${item.id}`,
        kind: 'fill_context',
        promptUz: qt.vocabFillContextPrompt(item.exampleUz),
        sentenceTr: masked,
        options: buildOptions(item.wordTr, trPool, rng),
      });
    }
  }

  // 4) Remaining split between tr_to_uz (~58%) and uz_to_tr (~42%)
  const remaining = shuffled.filter((v) => !usedIds.has(v.id));
  const mcNeeded = Math.max(
    0,
    targetCount - matchingQuestions.length - typingQuestions.length - ctxQuestions.length,
  );
  const trToUzTarget = Math.min(Math.ceil(mcNeeded * 0.58), remaining.length);
  for (let i = 0; i < trToUzTarget; i++) {
    const item = remaining[i];
    usedIds.add(item.id);
    trToUzQuestions.push({
      id: `vq|tr_to_uz|${item.id}`,
      kind: 'tr_to_uz',
      promptUz: qt.vocabTrToNativePrompt,
      wordTr: item.wordTr,
      audioTextTr: item.wordTr,
      options: buildOptions(item.meaningUz, uzPool, rng),
    });
  }

  const afterTr = shuffled.filter((v) => !usedIds.has(v.id));
  const uzToTrNeeded = Math.max(0, mcNeeded - trToUzQuestions.length);
  for (let i = 0; i < Math.min(uzToTrNeeded, afterTr.length); i++) {
    const item = afterTr[i];
    usedIds.add(item.id);
    uzToTrQuestions.push({
      id: `vq|uz_to_tr|${item.id}`,
      kind: 'uz_to_tr',
      promptUz: qt.vocabNativeToTrPrompt(item.meaningUz),
      options: buildOptions(item.wordTr, trPool, rng),
    });
  }

  // Interleave all 5 exercise kinds evenly
  const queues = [
    trToUzQuestions,
    matchingQuestions,
    typingQuestions,
    uzToTrQuestions,
    ctxQuestions,
  ];
  const cursors = queues.map(() => 0);
  const questions: VocabQuizQuestion[] = [];
  while (questions.length < targetCount) {
    let added = false;
    for (let qi = 0; qi < queues.length && questions.length < targetCount; qi++) {
      if (cursors[qi] < queues[qi].length) {
        questions.push(queues[qi][cursors[qi]++]);
        added = true;
      }
    }
    if (!added) break;
  }

  return {
    seed: safeSeed,
    totalVocab: vocabulary.length,
    questions,
  };
}

/**
 * Authoritative server-side grader for all vocabulary quiz kinds
 * (tr_to_uz, uz_to_tr, fill_context, typing_tr, and matching).
 */
export function checkVocabQuiz(
  vocabulary: VocabItem[],
  answers: Record<string, string>,
  questionIds: string[],
  lang: QuizLang = 'uz',
): VocabQuizCheckResult {
  const qt = QUIZ_TEMPLATES[lang] || QUIZ_TEMPLATES.uz;
  const byId = new Map<string, VocabItem>();
  for (const v of vocabulary) {
    byId.set(v.id, v);
  }

  const feedback: VocabQuizFeedbackItem[] = [];
  let correctCount = 0;

  for (const qid of questionIds) {
    const parts = qid.split('|');
    if (parts.length !== 3 || parts[0] !== 'vq') {
      throw new Error('INVALID_QUESTION_ID');
    }
    const kind = parts[1] as VocabQuizKind;
    const payload = parts[2];
    const userAnswer = typeof answers[qid] === 'string' ? answers[qid] : '';

    if (kind === 'matching') {
      const ids = payload.split('~').filter(Boolean);
      if (ids.length === 0) throw new Error('INVALID_QUESTION_ID');

      let parsedMap: Record<string, string> = {};
      try {
        const parsed = JSON.parse(userAnswer || '{}') as unknown;
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          parsedMap = parsed as Record<string, string>;
        }
      } catch {
        parsedMap = {};
      }

      const pairFeedback: MatchingPairFeedback[] = [];
      let allMatched = true;
      for (let i = 0; i < ids.length; i++) {
        const item = byId.get(ids[i]);
        if (!item) throw new Error('INVALID_QUESTION_ID');
        const selectedRight = typeof parsedMap[String(i)] === 'string' ? parsedMap[String(i)] : '';
        const isPairRight =
          selectedRight.length > 0 && normTr(selectedRight) === normTr(item.meaningUz);
        if (!isPairRight) allMatched = false;
        pairFeedback.push({
          left: item.wordTr,
          selectedRight,
          correctRight: item.meaningUz,
          isCorrect: isPairRight,
        });
      }

      if (allMatched) correctCount++;
      const matchedNum = pairFeedback.filter((p) => p.isCorrect).length;
      feedback.push({
        questionId: qid,
        isCorrect: allMatched,
        correctAnswer: pairFeedback.map((p) => `${p.left} = ${p.correctRight}`).join(' · '),
        explanationUz: qt.vocabMatchFeedback(matchedNum, pairFeedback.length),
        pairFeedback,
      });
      continue;
    }

    if (
      kind !== 'tr_to_uz' &&
      kind !== 'uz_to_tr' &&
      kind !== 'fill_context' &&
      kind !== 'typing_tr'
    ) {
      throw new Error('INVALID_QUESTION_ID');
    }
    const item = byId.get(payload);
    if (!item) {
      throw new Error('INVALID_QUESTION_ID');
    }
    const correctAnswer = kind === 'tr_to_uz' ? item.meaningUz : item.wordTr;
    const isCorrect =
      userAnswer.trim().length > 0 &&
      (kind === 'typing_tr'
        ? normTr(stripOuterPunct(userAnswer)) === normTr(stripOuterPunct(correctAnswer))
        : normTr(userAnswer) === normTr(correctAnswer));
    if (isCorrect) correctCount++;

    feedback.push({
      questionId: qid,
      isCorrect,
      correctAnswer,
      explanationUz:
        kind === 'tr_to_uz' || kind === 'typing_tr'
          ? `${item.wordTr} [${item.pronunciationUz}] — ${item.meaningUz}. ${qt.exampleLabel}: ${item.exampleTr}`
          : `${item.wordTr} [${item.pronunciationUz}] — ${item.meaningUz}.`,
    });
  }

  const totalCount = questionIds.length;
  const score = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  return { score, correctCount, totalCount, feedback };
}
