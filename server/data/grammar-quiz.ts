import type {
  GrammarQuizCheckResult,
  GrammarQuizFeedbackItem,
  GrammarQuizQuestion,
  GrammarQuizResponse,
  Lesson,
  MatchingPairFeedback,
} from '../../src/types/academy.ts';
import {
  QUIZ_TEMPLATES,
  localizeExerciseCorrectAnswer,
  localizeExerciseExplanation,
  localizeExerciseOptions,
  localizeExercisePrompt,
  type QuizLang,
} from './quiz-i18n.ts';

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

function stripPunct(raw: string): string {
  return raw
    .trim()
    .replace(/^["'“”‘’(\[]+|["'“”‘’).,!?;:…\]]+$/g, '')
    .trim();
}

function normTr(s: string): string {
  return s
    .normalize('NFC')
    .replace(/[’‘`´]/g, "'")
    .replace(/\s+/g, ' ')
    .toLocaleLowerCase('tr-TR')
    .trim();
}

function normSentenceForCompare(s: string): string {
  return s
    .normalize('NFC')
    .replace(/[’‘`´]/g, "'")
    .split(/\s+/)
    .map((w) => stripPunct(w).toLocaleLowerCase('tr-TR'))
    .filter(Boolean)
    .join(' ');
}

function scrambleWordsGuaranteed(words: string[], rng: () => number): string[] {
  if (words.length <= 1) return [...words];
  const originalKey = words.join('|');
  for (let attempt = 0; attempt < 8; attempt++) {
    const s = shuffleWithRng(words, rng);
    if (s.join('|') !== originalKey) return s;
  }
  // Fallback deterministic swap
  const swapped = [...words];
  [swapped[0], swapped[swapped.length - 1]] = [swapped[swapped.length - 1], swapped[0]];
  return swapped;
}

const SUFFIX_MUTATION_RULES: Array<[RegExp, string[]]> = [
  [/ıyor$/, ['iyor', 'uyor', 'üyor']],
  [/iyor$/, ['ıyor', 'uyor', 'üyor']],
  [/uyor$/, ['üyor', 'ıyor', 'iyor']],
  [/üyor$/, ['uyor', 'iyor', 'ıyor']],
  [/ıyorum$/, ['ıyorsun', 'ıyorlar', 'ıyoruz']],
  [/iyorum$/, ['iyorsun', 'iyorlar', 'iyoruz']],
  [/uyorum$/, ['uyorsun', 'uyorlar', 'uyoruz']],
  [/üyorum$/, ['üyorsun', 'üyorlar', 'üyoruz']],
  [/yorsun$/, ['yorum', 'yorlar', 'yoruz']],
  [/yorum$/, ['yorsun', 'yor', 'yorlar']],
  [/yorlar$/, ['yorum', 'yorsun', 'yoruz']],
  [/acağım$/, ['acaksın', 'ecek', 'acağız']],
  [/eceğim$/, ['eceksin', 'acak', 'eceğiz']],
  [/acak$/, ['ecek', 'acağın', 'ıyor']],
  [/ecek$/, ['acak', 'eceğin', 'iyor']],
  [/ları$/, ['leri', 'lara', 'lardan']],
  [/leri$/, ['ları', 'lere', 'lerden']],
  [/lar$/, ['ler', 'larda', 'lardan']],
  [/ler$/, ['lar', 'lerde', 'lerden']],
  [/ndan$/, ['nden', 'nda', 'na']],
  [/nden$/, ['ndan', 'nde', 'ne']],
  [/dan$/, ['den', 'da', 'tan']],
  [/den$/, ['dan', 'de', 'ten']],
  [/tan$/, ['ten', 'ta', 'dan']],
  [/ten$/, ['tan', 'te', 'den']],
  [/nda$/, ['nde', 'ndan', 'na']],
  [/nde$/, ['nda', 'nden', 'ne']],
  [/da$/, ['de', 'dan', 'ta']],
  [/de$/, ['da', 'den', 'te']],
  [/ta$/, ['te', 'tan', 'da']],
  [/te$/, ['ta', 'ten', 'de']],
  [/mış$/, ['miş', 'muş', 'müş']],
  [/miş$/, ['mış', 'muş', 'müş']],
  [/muş$/, ['müş', 'mış', 'miş']],
  [/müş$/, ['muş', 'miş', 'mış']],
  [/dı$/, ['di', 'du', 'dü']],
  [/di$/, ['dı', 'du', 'dü']],
  [/du$/, ['dü', 'dı', 'di']],
  [/dü$/, ['du', 'di', 'dı']],
  [/tı$/, ['ti', 'tu', 'tü']],
  [/ti$/, ['tı', 'tu', 'tü']],
  [/mak$/, ['mek', 'ma', 'yor']],
  [/mek$/, ['mak', 'me', 'yor']],
  [/sız$/, ['siz', 'suz', 'süz']],
  [/siz$/, ['sız', 'suz', 'süz']],
  [/lı$/, ['li', 'lu', 'lü']],
  [/li$/, ['lı', 'lu', 'lü']],
  [/mı$/, ['mi', 'mu', 'mü']],
  [/mi$/, ['mı', 'mu', 'mü']],
  [/mu$/, ['mü', 'mı', 'mi']],
  [/mü$/, ['mu', 'mi', 'mı']],
  [/ım$/, ['im', 'um', 'üm']],
  [/im$/, ['ım', 'um', 'üm']],
  [/um$/, ['üm', 'ım', 'im']],
  [/üm$/, ['um', 'im', 'ım']],
];

function generateTurkishHarmonyDistractors(word: string): string[] {
  const lower = word.toLocaleLowerCase('tr-TR');
  const results: string[] = [];
  for (const [re, replacements] of SUFFIX_MUTATION_RULES) {
    if (re.test(lower) && lower.length > 3) {
      for (const rep of replacements) {
        const mutated = lower.replace(re, rep);
        if (mutated && mutated !== lower && !results.includes(mutated)) {
          results.push(
            /^[A-ZÇĞİÖŞÜ]/.test(word)
              ? mutated.charAt(0).toLocaleUpperCase('tr-TR') + mutated.slice(1)
              : mutated,
          );
        }
      }
      if (results.length >= 3) break;
    }
  }
  return results;
}

function buildOptions(
  correct: string,
  preferred: string[],
  fallbackPool: string[],
  rng: () => number,
  count = 4,
): string[] {
  const seen = new Set<string>([normTr(correct)]);
  const distractors: string[] = [];

  for (const item of preferred) {
    const clean = item.trim();
    const n = normTr(clean);
    if (!n || seen.has(n)) continue;
    seen.add(n);
    distractors.push(clean);
    if (distractors.length >= count - 1) break;
  }

  if (distractors.length < count - 1) {
    for (const item of shuffleWithRng(fallbackPool, rng)) {
      const clean = item.trim();
      const n = normTr(clean);
      if (!n || seen.has(n)) continue;
      seen.add(n);
      distractors.push(clean);
      if (distractors.length >= count - 1) break;
    }
  }

  return shuffleWithRng([correct.trim(), ...distractors], rng);
}

function pickBestGrammarTokenIndex(tokens: string[], rng: () => number): number {
  const scored = tokens.map((raw, idx) => {
    const clean = stripPunct(raw);
    const lower = clean.toLocaleLowerCase('tr-TR');
    let score = 0;
    if (clean.length >= 4) score += 2;
    if (clean.length >= 6) score += 2;
    if (/[çğıöşü]/.test(lower)) score += 2;
    if (SUFFIX_MUTATION_RULES.some(([re]) => re.test(lower))) score += 5;
    if (idx > 0) score += 1;
    if (clean.length < 2) score = -10;
    return { idx, score };
  });

  const eligible = scored.filter((s) => s.score >= 2).sort((a, b) => b.score - a.score);
  if (eligible.length === 0) {
    return Math.min(tokens.length - 1, 1);
  }
  const top = eligible.slice(0, Math.min(3, eligible.length));
  return top[Math.floor(rng() * top.length)].idx;
}

function maskTokenAtIndex(tokens: string[], tokIdx: number): string {
  return tokens
    .map((tok, i) => {
      if (i !== tokIdx) return tok;
      const leading = tok.match(/^["'“”‘’(\[]+/)?.[0] ?? '';
      const trailing = tok.match(/["'“”‘’).,!?;:…\]]+$/)?.[0] ?? '';
      return `${leading}______${trailing}`;
    })
    .join(' ');
}

interface SentenceEntry {
  src: 'g' | 'd';
  idx: number;
  tr: string;
  uz: string;
  noteUz?: string;
}

function collectLessonSentences(lesson: Lesson): SentenceEntry[] {
  const list: SentenceEntry[] = [];
  (lesson.grammarExamples ?? []).forEach((g, idx) => {
    if (g.tr?.trim() && g.uz?.trim()) {
      list.push({ src: 'g', idx, tr: g.tr.trim(), uz: g.uz.trim(), noteUz: g.noteUz?.trim() });
    }
  });
  (lesson.dialogue ?? []).forEach((d, idx) => {
    if (d.textTr?.trim() && d.textUz?.trim()) {
      list.push({ src: 'd', idx, tr: d.textTr.trim(), uz: d.textUz.trim() });
    }
  });
  return list;
}

function collectTurkishWordPool(lesson: Lesson): string[] {
  const words: string[] = [];
  for (const g of lesson.grammarExamples ?? []) {
    for (const w of g.tr.split(/\s+/)) {
      const clean = stripPunct(w);
      if (clean.length >= 2) words.push(clean);
    }
  }
  for (const d of lesson.dialogue ?? []) {
    for (const w of d.textTr.split(/\s+/)) {
      const clean = stripPunct(w);
      if (clean.length >= 2) words.push(clean);
    }
  }
  for (const v of lesson.vocabulary ?? []) {
    const first = stripPunct(v.wordTr.split(/[\s,/]/)[0] ?? '');
    if (first.length >= 2) words.push(first);
  }
  return Array.from(new Set(words));
}

/**
 * Generates 24 diverse, interactive grammar exercises per lesson:
 * original hand-crafted Qs, sentence building (word order tiles), matching (eşleştirme),
 * typed fill-in-the-blank, harmony-aware MCQ, translation matches, and next-word syntax checks.
 * Strictly omits correctAnswer from returned questions.
 */
export function buildGrammarQuiz(
  lesson: Lesson,
  seed = 0,
  questionCount = 24,
  lang: QuizLang = 'uz',
): GrammarQuizResponse {
  const qt = QUIZ_TEMPLATES[lang] || QUIZ_TEMPLATES.uz;
  const safeSeed = Number.isFinite(seed) ? Math.floor(Math.abs(seed)) : 0;
  const rng = mulberry32(hashString(`gq2:${lesson.id}:${safeSeed}`));

  const sentences = collectLessonSentences(lesson);
  const trSentencesPool = Array.from(new Set(sentences.map((s) => s.tr)));
  const uzSentencesPool = Array.from(new Set(sentences.map((s) => s.uz)));
  const wordPool = collectTurkishWordPool(lesson);

  const origQuestions: GrammarQuizQuestion[] = [];
  const sentenceBuildQuestions: GrammarQuizQuestion[] = [];
  const matchingQuestions: GrammarQuizQuestion[] = [];
  const fillTypeQuestions: GrammarQuizQuestion[] = [];
  const fillMcQuestions: GrammarQuizQuestion[] = [];
  const trMatchQuestions: GrammarQuizQuestion[] = [];
  const uzMatchQuestions: GrammarQuizQuestion[] = [];
  const orderQuestions: GrammarQuizQuestion[] = [];

  // 1) Original hand-crafted grammar exercises (always included first!)
  for (const ex of lesson.exercises ?? []) {
    origQuestions.push({
      id: ex.id,
      kind: ex.type === 'multiple_choice' ? 'original_mc' : 'original_fill',
      type: ex.type,
      promptUz: localizeExercisePrompt(ex.id, ex.promptUz, lang),
      sentenceTr: ex.sentenceTr,
      options:
        ex.type === 'multiple_choice'
          ? localizeExerciseOptions(ex.id, ex.options, lang)
          : undefined,
    });
  }

  // 2) Sentence Builder (Soʻzlardan gap tuzish): 4 questions from grammarExamples / dialogue (3..8 words)
  const buildPool = shuffleWithRng(
    sentences.filter((s) => {
      const wc = s.tr.split(/\s+/).map(stripPunct).filter(Boolean).length;
      return wc >= 3 && wc <= 8;
    }),
    rng,
  );
  const usedBuildKeys = new Set<string>();
  for (const s of buildPool) {
    if (sentenceBuildQuestions.length >= 4) break;
    const words = s.tr.split(/\s+/).map(stripPunct).filter(Boolean);
    if (words.length < 3) continue;
    const key = `${s.src}:${s.idx}`;
    usedBuildKeys.add(key);
    sentenceBuildQuestions.push({
      id: `gq|build|${s.src}|${s.idx}`,
      kind: 'sentence_build',
      type: 'sentence_build',
      promptUz: qt.buildPrompt,
      hintUz: s.noteUz ? `${s.uz} · ${qt.noteLabel}: ${s.noteUz}` : s.uz,
      shuffledWords: scrambleWordsGuaranteed(words, rng),
    });
  }

  // 3) Matching / Eşleştirme: 2 blocks × 4 Turkish-Uzbek sentence pairs
  const shortMatchPool = sentences.filter((s) => s.tr.length <= 115 && s.uz.length <= 130);
  const matchCandidates = shuffleWithRng(
    shortMatchPool.length >= 8 ? shortMatchPool : sentences,
    rng,
  );
  const usedMatchUz = new Set<string>();
  for (let block = 0; block < 2; block++) {
    const picked: SentenceEntry[] = [];
    for (const cand of matchCandidates) {
      if (picked.length >= 4) break;
      const uzKey = normTr(cand.uz);
      const trKey = normTr(cand.tr);
      if (usedMatchUz.has(uzKey) || picked.some((p) => normTr(p.tr) === trKey)) continue;
      usedMatchUz.add(uzKey);
      picked.push(cand);
    }
    if (picked.length === 4) {
      const encoded = picked.map((p) => `${p.src}-${p.idx}`).join('_');
      matchingQuestions.push({
        id: `gq|match|${encoded}`,
        kind: 'matching',
        type: 'matching',
        promptUz: qt.grammarMatchPrompt,
        matchLeft: picked.map((p) => ({ text: p.tr, audioTextTr: p.tr })),
        matchRight: shuffleWithRng(
          picked.map((p) => p.uz),
          rng,
        ),
      });
    }
  }

  // 4) Grammar fill-in (2 typed + 4 multiple choice) from grammarExamples
  const grammarIndices = shuffleWithRng(
    (lesson.grammarExamples ?? []).map((_, idx) => idx),
    rng,
  );
  for (const idx of grammarIndices) {
    const g = lesson.grammarExamples[idx];
    const tokens = g.tr.trim().split(/\s+/).filter(Boolean);
    if (tokens.length < 2) continue;
    const tokIdx = pickBestGrammarTokenIndex(tokens, rng);
    const targetWord = stripPunct(tokens[tokIdx]);
    if (!targetWord) continue;
    const masked = maskTokenAtIndex(tokens, tokIdx);

    if (fillTypeQuestions.length < 2 && targetWord.length >= 3) {
      fillTypeQuestions.push({
        id: `gq|filltype|${idx}|${tokIdx}`,
        kind: 'fill_grammar_type',
        type: 'fill_blank',
        promptUz: qt.fillTypePrompt,
        sentenceTr: masked,
        hintUz: g.noteUz ? `${g.uz} · ${qt.noteLabel}: ${g.noteUz}` : g.uz,
        audioTextTr: g.tr,
      });
    } else if (fillMcQuestions.length < 4) {
      const harmonyDistractors = generateTurkishHarmonyDistractors(targetWord);
      fillMcQuestions.push({
        id: `gq|fill|${idx}|${tokIdx}`,
        kind: 'fill_grammar',
        type: 'multiple_choice',
        promptUz: qt.fillMcPrompt,
        sentenceTr: masked,
        hintUz: g.noteUz ? `${g.uz} · ${qt.noteLabel}: ${g.noteUz}` : g.uz,
        audioTextTr: g.tr,
        options: buildOptions(targetWord, harmonyDistractors, wordPool, rng, 4),
      });
    }
  }

  // 5) Uzbek -> Turkish sentence match (3 questions)
  const usedTrKeys = new Set<string>();
  for (const s of shuffleWithRng(sentences, rng)) {
    if (trMatchQuestions.length >= 3) break;
    const key = `${s.src}:${s.idx}`;
    if (usedTrKeys.has(key) || usedBuildKeys.has(key)) continue;
    usedTrKeys.add(key);
    trMatchQuestions.push({
      id: `gq|tr|${s.src}|${s.idx}`,
      kind: 'tr_match',
      type: 'multiple_choice',
      promptUz: qt.toTrMatchPrompt(s.uz),
      hintUz: s.noteUz,
      options: buildOptions(s.tr, [], trSentencesPool, rng, 4),
    });
  }

  // 6) Turkish -> Uzbek meaning match (3 questions, with audio)
  for (const s of shuffleWithRng(sentences, rng)) {
    if (uzMatchQuestions.length >= 3) break;
    const key = `${s.src}:${s.idx}`;
    if (usedTrKeys.has(key)) continue;
    usedTrKeys.add(key);
    uzMatchQuestions.push({
      id: `gq|uz|${s.src}|${s.idx}`,
      kind: 'uz_match',
      type: 'multiple_choice',
      promptUz: qt.toNativeMatchPrompt,
      sentenceTr: s.tr,
      audioTextTr: s.tr,
      options: buildOptions(s.uz, [], uzSentencesPool, rng, 4),
    });
  }

  // 7) Word order / next-word completion (fill remaining up to 24)
  const fixedSoFar =
    origQuestions.length +
    sentenceBuildQuestions.length +
    matchingQuestions.length +
    fillTypeQuestions.length +
    fillMcQuestions.length +
    trMatchQuestions.length +
    uzMatchQuestions.length;
  const orderTarget = Math.max(0, questionCount - fixedSoFar);
  const usedOrderKeys = new Set<string>();
  for (const s of shuffleWithRng(
    sentences.filter((x) => x.tr.trim().split(/\s+/).filter(Boolean).length >= 3),
    rng,
  )) {
    if (orderQuestions.length >= orderTarget) break;
    const key = `${s.src}:${s.idx}`;
    if (usedOrderKeys.has(key)) continue;
    const tokens = s.tr.trim().split(/\s+/).filter(Boolean);
    const eligiblePos: number[] = [];
    for (let p = 1; p < tokens.length; p++) {
      if (stripPunct(tokens[p]).length >= 2 && stripPunct(tokens[p - 1]).length >= 2) {
        eligiblePos.push(p);
      }
    }
    if (eligiblePos.length === 0) continue;
    const tokIdx = eligiblePos[Math.floor(rng() * eligiblePos.length)];
    const prevWord = stripPunct(tokens[tokIdx - 1]);
    const targetWord = stripPunct(tokens[tokIdx]);
    usedOrderKeys.add(key);

    orderQuestions.push({
      id: `gq|next|${s.src}|${s.idx}|${tokIdx}`,
      kind: 'word_order',
      type: 'multiple_choice',
      promptUz: qt.wordOrderPrompt(prevWord),
      sentenceTr: maskTokenAtIndex(tokens, tokIdx),
      hintUz: s.uz,
      options: buildOptions(
        targetWord,
        generateTurkishHarmonyDistractors(targetWord),
        wordPool,
        rng,
        4,
      ),
    });
  }

  // Interleave diverse exercise types nicely (keeping original hand-crafted Qs at the top!)
  const questions: GrammarQuizQuestion[] = [...origQuestions];
  const queues = [
    sentenceBuildQuestions,
    matchingQuestions,
    fillTypeQuestions,
    fillMcQuestions,
    trMatchQuestions,
    uzMatchQuestions,
    orderQuestions,
  ];
  const cursors = queues.map(() => 0);

  while (questions.length < questionCount) {
    let added = false;
    for (let qi = 0; qi < queues.length && questions.length < questionCount; qi++) {
      if (cursors[qi] < queues[qi].length) {
        questions.push(queues[qi][cursors[qi]++]);
        added = true;
      }
    }
    if (!added) break;
  }

  const totalAvailable =
    origQuestions.length +
    (lesson.grammarExamples?.length ?? 0) * 3 +
    (lesson.dialogue?.length ?? 0) * 2;

  return {
    seed: safeSeed,
    totalAvailable,
    questions,
  };
}

/**
 * Authoritative server-side grader for all grammar quiz types (original, sentence_build,
 * matching, typed fill_blank, MC fill, translation matches, and word_order).
 * Pass authoritativeExercises from DB/store so original answers are NEVER blank.
 */
export function checkGrammarQuiz(
  lesson: Lesson,
  answers: Record<string, string>,
  questionIds: string[],
  authoritativeExercises?: Lesson['exercises'],
  lang: QuizLang = 'uz',
): GrammarQuizCheckResult {
  const qt = QUIZ_TEMPLATES[lang] || QUIZ_TEMPLATES.uz;
  const origList = authoritativeExercises ?? lesson.exercises ?? [];
  const feedback: GrammarQuizFeedbackItem[] = [];
  let correctCount = 0;

  for (const qid of questionIds) {
    const userRaw = typeof answers[qid] === 'string' ? answers[qid] : '';
    const userNorm = normTr(userRaw);

    if (!qid.startsWith('gq|')) {
      const orig = origList.find((e) => e.id === qid);
      if (!orig) {
        throw new Error('INVALID_QUESTION_ID');
      }
      const correctAnswer = localizeExerciseCorrectAnswer(
        qid,
        orig.options,
        String(orig.correctAnswer ?? '').trim(),
        lang,
      );
      const isCorrect =
        userNorm.length > 0 &&
        correctAnswer.length > 0 &&
        userNorm === normTr(correctAnswer);
      if (isCorrect) correctCount++;
      feedback.push({
        questionId: qid,
        isCorrect,
        correctAnswer,
        explanationUz: localizeExerciseExplanation(qid, orig.explanationUz || lesson.grammarTitleUz, lang),
      });
      continue;
    }

    const parts = qid.split('|');
    const kind = parts[1];

    if (kind === 'build' && parts.length === 4) {
      const src = parts[2];
      const idx = Number(parts[3]);
      if (!Number.isInteger(idx) || (src !== 'g' && src !== 'd')) {
        throw new Error('INVALID_QUESTION_ID');
      }
      const trText =
        src === 'g' ? lesson.grammarExamples?.[idx]?.tr : lesson.dialogue?.[idx]?.textTr;
      const uzText =
        src === 'g' ? lesson.grammarExamples?.[idx]?.uz : lesson.dialogue?.[idx]?.textUz;
      if (!trText || !uzText) throw new Error('INVALID_QUESTION_ID');

      const expectedNorm = normSentenceForCompare(trText);
      const userSentNorm = normSentenceForCompare(userRaw);
      const isCorrect = userSentNorm.length > 0 && userSentNorm === expectedNorm;
      if (isCorrect) correctCount++;
      feedback.push({
        questionId: qid,
        isCorrect,
        correctAnswer: trText.trim(),
        explanationUz: qt.buildFeedback(trText, uzText),
      });
      continue;
    }

    if (kind === 'match' && parts.length === 3) {
      const refs = parts[2].split('_');
      if (refs.length === 0) throw new Error('INVALID_QUESTION_ID');

      let parsedMap: Record<string, string> = {};
      try {
        const parsed = JSON.parse(userRaw || '{}') as unknown;
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          parsedMap = parsed as Record<string, string>;
        }
      } catch {
        parsedMap = {};
      }

      const pairFeedback: MatchingPairFeedback[] = [];
      let allMatched = true;
      for (let i = 0; i < refs.length; i++) {
        const [src, idxStr] = refs[i].split('-');
        const idx = Number(idxStr);
        if (!Number.isInteger(idx) || (src !== 'g' && src !== 'd')) {
          throw new Error('INVALID_QUESTION_ID');
        }
        const trText =
          src === 'g' ? lesson.grammarExamples?.[idx]?.tr : lesson.dialogue?.[idx]?.textTr;
        const uzText =
          src === 'g' ? lesson.grammarExamples?.[idx]?.uz : lesson.dialogue?.[idx]?.textUz;
        if (!trText || !uzText) throw new Error('INVALID_QUESTION_ID');

        const selectedRight = typeof parsedMap[String(i)] === 'string' ? parsedMap[String(i)] : '';
        const isPairRight = selectedRight.length > 0 && normTr(selectedRight) === normTr(uzText);
        if (!isPairRight) allMatched = false;
        pairFeedback.push({
          left: trText.trim(),
          selectedRight,
          correctRight: uzText.trim(),
          isCorrect: isPairRight,
        });
      }

      if (allMatched) correctCount++;
      const matchedNum = pairFeedback.filter((p) => p.isCorrect).length;
      feedback.push({
        questionId: qid,
        isCorrect: allMatched,
        correctAnswer: pairFeedback.map((p) => `${p.left} = ${p.correctRight}`).join(' · '),
        explanationUz: qt.matchFeedback(matchedNum, pairFeedback.length),
        pairFeedback,
      });
      continue;
    }

    if ((kind === 'fill' || kind === 'filltype') && parts.length === 4) {
      const idx = Number(parts[2]);
      const tokIdx = Number(parts[3]);
      const g = lesson.grammarExamples?.[idx];
      if (!g || !Number.isInteger(idx) || !Number.isInteger(tokIdx)) {
        throw new Error('INVALID_QUESTION_ID');
      }
      const tokens = g.tr.trim().split(/\s+/).filter(Boolean);
      const rawTok = tokens[tokIdx];
      if (!rawTok) throw new Error('INVALID_QUESTION_ID');
      const correctAnswer = stripPunct(rawTok);
      const isCorrect =
        userNorm.length > 0 &&
        normTr(stripPunct(userRaw)) === normTr(correctAnswer);
      if (isCorrect) correctCount++;
      feedback.push({
        questionId: qid,
        isCorrect,
        correctAnswer,
        explanationUz: `${g.tr} — ${g.uz}.${g.noteUz ? ` ${g.noteUz}` : ''}`,
      });
      continue;
    }

    if ((kind === 'tr' || kind === 'uz') && parts.length === 4) {
      const src = parts[2];
      const idx = Number(parts[3]);
      if (!Number.isInteger(idx) || (src !== 'g' && src !== 'd')) {
        throw new Error('INVALID_QUESTION_ID');
      }
      const trText =
        src === 'g' ? lesson.grammarExamples?.[idx]?.tr : lesson.dialogue?.[idx]?.textTr;
      const uzText =
        src === 'g' ? lesson.grammarExamples?.[idx]?.uz : lesson.dialogue?.[idx]?.textUz;
      const note = src === 'g' ? lesson.grammarExamples?.[idx]?.noteUz : undefined;
      if (!trText || !uzText) throw new Error('INVALID_QUESTION_ID');

      const correctAnswer = kind === 'tr' ? trText.trim() : uzText.trim();
      const isCorrect = userNorm.length > 0 && userNorm === normTr(correctAnswer);
      if (isCorrect) correctCount++;
      feedback.push({
        questionId: qid,
        isCorrect,
        correctAnswer,
        explanationUz: `${trText} — ${uzText}.${note ? ` ${note}` : ''}`,
      });
      continue;
    }

    if (kind === 'next' && parts.length === 5) {
      const src = parts[2];
      const idx = Number(parts[3]);
      const tokIdx = Number(parts[4]);
      if (!Number.isInteger(idx) || !Number.isInteger(tokIdx) || (src !== 'g' && src !== 'd')) {
        throw new Error('INVALID_QUESTION_ID');
      }
      const trText =
        src === 'g' ? lesson.grammarExamples?.[idx]?.tr : lesson.dialogue?.[idx]?.textTr;
      const uzText =
        src === 'g' ? lesson.grammarExamples?.[idx]?.uz : lesson.dialogue?.[idx]?.textUz;
      if (!trText || !uzText) throw new Error('INVALID_QUESTION_ID');
      const tokens = trText.trim().split(/\s+/).filter(Boolean);
      const rawTok = tokens[tokIdx];
      if (!rawTok) throw new Error('INVALID_QUESTION_ID');
      const correctAnswer = stripPunct(rawTok);
      const isCorrect =
        userNorm.length > 0 && normTr(stripPunct(userRaw)) === normTr(correctAnswer);
      if (isCorrect) correctCount++;
      feedback.push({
        questionId: qid,
        isCorrect,
        correctAnswer,
        explanationUz: qt.fullSentenceFeedback(trText, uzText),
      });
      continue;
    }

    throw new Error('INVALID_QUESTION_ID');
  }

  const totalCount = questionIds.length;
  const score = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  return { score, correctCount, totalCount, feedback };
}
