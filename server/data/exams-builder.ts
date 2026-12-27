import type {
  ExamQuestionFull,
  ExamSectionSummary,
  Lesson,
  LevelCode,
  LevelExamFull,
} from '../../src/types/academy.ts';
import { EXPLANATIONS_A1_A2 } from './explanations/a1-a2.ts';
import { EXPLANATIONS_B1_B2 } from './explanations/b1-b2.ts';
import { EXPLANATIONS_C1 } from './explanations/c1.ts';
import { LESSONS_A1_A2 } from './lessons-a1-a2.ts';
import { LESSONS_B1_B2 } from './lessons-b1-b2.ts';
import { LESSONS_C1 } from './lessons-c1.ts';
import { ALL_LISTENING_PACKS } from './listening/index.ts';
import { ALL_READING_PACKS } from './reading/index.ts';
import { ALL_VOCAB_PACKS, mergeLessonVocabulary } from './vocabulary/index.ts';

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function makeRng(seedKey: string): () => number {
  let state = hashStr(seedKey);
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normTr(s: string): string {
  return s
    .normalize('NFC')
    .replace(/[’‘`´]/g, "'")
    .replace(/\s+/g, ' ')
    .toLocaleLowerCase('tr-TR')
    .trim();
}

function stripPunct(raw: string): string {
  return raw
    .trim()
    .replace(/^["'“”‘’(\[]+|["'“”‘’).,!?;:…\]]+$/g, '')
    .trim();
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const HARMONY_RULES: Array<[RegExp, string[]]> = [
  [/ıyor$/, ['iyor', 'uyor', 'üyor']],
  [/iyor$/, ['ıyor', 'uyor', 'üyor']],
  [/uyor$/, ['üyor', 'ıyor', 'iyor']],
  [/üyor$/, ['uyor', 'iyor', 'ıyor']],
  [/acağım$/, ['acaksın', 'ecek', 'acağız']],
  [/eceğim$/, ['eceksin', 'acak', 'eceğiz']],
  [/acak$/, ['ecek', 'ıyor', 'mış']],
  [/ecek$/, ['acak', 'iyor', 'miş']],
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
  [/mı$/, ['mi', 'mu', 'mü']],
  [/mi$/, ['mı', 'mu', 'mü']],
  [/mu$/, ['mü', 'mı', 'mi']],
  [/mü$/, ['mu', 'mi', 'mı']],
  [/ım$/, ['im', 'um', 'üm']],
  [/im$/, ['ım', 'um', 'üm']],
  [/um$/, ['üm', 'ım', 'im']],
  [/üm$/, ['um', 'im', 'ım']],
  [/değil$/, ['var', 'yok', 'olur']],
  [/yok$/, ['var', 'değil', 'hiç']],
  [/var$/, ['yok', 'değil', 'oldu']],
];

function harmonyDistractors(word: string): string[] {
  const lower = word.toLocaleLowerCase('tr-TR');
  const out: string[] = [];
  for (const [re, reps] of HARMONY_RULES) {
    if (re.test(lower)) {
      for (const rep of reps) {
        const mut = lower.replace(re, rep);
        if (mut && mut !== lower && !out.includes(mut)) {
          out.push(
            /^[A-ZÇĞİÖŞÜ]/.test(word)
              ? mut.charAt(0).toLocaleUpperCase('tr-TR') + mut.slice(1)
              : mut
          );
        }
      }
      if (out.length >= 3) break;
    }
  }
  return out;
}

function buildFourOptions(
  correct: string,
  preferred: string[],
  fallbackPool: string[],
  rng: () => number
): { options: string[]; correctIndex: number } {
  const cleanCorrect = correct.trim();
  const seen = new Set<string>([normTr(cleanCorrect)]);
  const distractors: string[] = [];

  for (const item of preferred) {
    const clean = item.trim();
    const n = normTr(clean);
    if (!n || seen.has(n)) continue;
    seen.add(n);
    distractors.push(clean);
    if (distractors.length >= 3) break;
  }

  if (distractors.length < 3) {
    for (const item of shuffleWithRng(fallbackPool, rng)) {
      const clean = item.trim();
      const n = normTr(clean);
      if (!n || seen.has(n)) continue;
      seen.add(n);
      distractors.push(clean);
      if (distractors.length >= 3) break;
    }
  }

  const options = shuffleWithRng([cleanCorrect, ...distractors.slice(0, 3)], rng);
  return { options, correctIndex: options.indexOf(cleanCorrect) };
}

function balanceOptions(q: ExamQuestionFull): ExamQuestionFull {
  const n = q.options.length;
  if (n <= 1) return q;
  const rng = makeRng(`exam-bal:${q.id}`);
  const idxs = q.options.map((_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [idxs[i], idxs[j]] = [idxs[j], idxs[i]];
  }
  return {
    ...q,
    options: idxs.map((origIdx) => q.options[origIdx]),
    correctIndex: idxs.indexOf(q.correctIndex),
  };
}

function maskTokenAtIndex(tokens: string[], tokIdx: number): string {
  return tokens
    .map((tok, i) => {
      if (i !== tokIdx) return tok;
      const lead = tok.match(/^["'“”‘’(\[]+/)?.[0] ?? '';
      const trail = tok.match(/["'“”‘’).,!?;:…\]]+$/)?.[0] ?? '';
      return `${lead}______${trail}`;
    })
    .join(' ');
}

function maskWordInExample(exampleTr: string, wordTr: string): string | null {
  const cleanWord = wordTr.trim();
  if (!cleanWord || cleanWord.length < 3) return null;
  const idx = exampleTr
    .toLocaleLowerCase('tr-TR')
    .indexOf(cleanWord.toLocaleLowerCase('tr-TR'));
  if (idx !== -1) {
    return `${exampleTr.slice(0, idx)}______${exampleTr.slice(idx + cleanWord.length)}`;
  }
  const first = cleanWord.split(/[\s,/]/)[0]?.trim() ?? '';
  if (first.length >= 5) {
    const stem = first.slice(0, Math.max(4, first.length - 2));
    const re = new RegExp(`(${escapeRegExp(stem)}[a-zA-ZçğıİöşüÇĞÖŞÜ’']*)`, 'iu');
    if (re.test(exampleTr)) {
      return exampleTr.replace(re, '______');
    }
  }
  return null;
}

function pickGrammarTokenIdx(tokens: string[]): number {
  let bestIdx = Math.min(tokens.length - 1, 1);
  let bestScore = -1;
  tokens.forEach((raw, idx) => {
    const clean = stripPunct(raw);
    const lower = clean.toLocaleLowerCase('tr-TR');
    let score = 0;
    if (clean.length >= 4) score += 2;
    if (clean.length >= 6) score += 2;
    if (HARMONY_RULES.some(([re]) => re.test(lower))) score += 6;
    if (/[çğıöşü]/.test(lower)) score += 1;
    if (idx > 0) score += 1;
    if (score > bestScore) {
      bestScore = score;
      bestIdx = idx;
    }
  });
  return bestIdx;
}

export function computeExamSections(questions: Array<{ sectionUz: string }>): ExamSectionSummary[] {
  const counts = new Map<string, number>();
  for (const q of questions) {
    counts.set(q.sectionUz, (counts.get(q.sectionUz) ?? 0) + 1);
  }
  return Array.from(counts.entries()).map(([sectionUz, count]) => ({ sectionUz, count }));
}

const ALL_EXPLANATIONS = {
  ...EXPLANATIONS_A1_A2,
  ...EXPLANATIONS_B1_B2,
  ...EXPLANATIONS_C1,
};

const ENRICHED_LESSONS: Lesson[] = [...LESSONS_A1_A2, ...LESSONS_B1_B2, ...LESSONS_C1].map(
  (lesson) => {
    const pack = ALL_EXPLANATIONS[lesson.id];
    const listening = ALL_LISTENING_PACKS[lesson.id];
    const vocabulary = mergeLessonVocabulary(
      lesson.id,
      lesson.vocabulary,
      ALL_VOCAB_PACKS[lesson.id]
    );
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
  }
);

const LEVEL_META_EXAMS: Record<
  LevelCode,
  { titleUz: string; durationMinutes: number; descriptionUz: string }
> = {
  A1: {
    titleUz: 'A1 — Boshlangʻich daraja final imtihoni',
    durationMinutes: 60,
    descriptionUz:
      'A1 dasturidagi barcha 10 ta mavzuni toʻliq qamrab oluvchi 80 savollik yakuniy imtihon: Dinleme (10), Okuma (10), Grammatika (30), Lugʻat (20) va Yazma (10).',
  },
  A2: {
    titleUz: 'A2 — Asosiy daraja final imtihoni',
    durationMinutes: 65,
    descriptionUz:
      'A2 dasturidagi barcha 10 ta mavzuni toʻliq qamrab oluvchi 80 savollik yakuniy imtihon: Dinleme (10), Okuma (10), Grammatika (30), Lugʻat (20) va Yazma (10).',
  },
  B1: {
    titleUz: 'B1 — Oʻrta daraja final imtihoni',
    durationMinutes: 70,
    descriptionUz:
      'B1 dasturidagi barcha 10 ta mavzuni toʻliq qamrab oluvchi 80 savollik yakuniy imtihon: Dinleme (10), Okuma (10), Grammatika (30), Lugʻat (20) va Yazma (10).',
  },
  B2: {
    titleUz: 'B2 — Yuqori oʻrta daraja final imtihoni',
    durationMinutes: 75,
    descriptionUz:
      'B2 dasturidagi barcha 10 ta mavzuni toʻliq qamrab oluvchi 80 savollik yakuniy imtihon: Dinleme (10), Okuma (10), Grammatika (30), Lugʻat (20) va Yazma (10).',
  },
  C1: {
    titleUz: 'C1 — Yuqori / Mukammal daraja final imtihoni',
    durationMinutes: 80,
    descriptionUz:
      'C1 dasturidagi barcha 10 ta mavzuni toʻliq qamrab oluvchi 80 savollik yakuniy imtihon: Dinleme (10), Okuma (10), Grammatika (30), Lugʻat (20) va Yazma (10).',
  },
};

/**
 * Generates an authoritative 80-question final exam per CEFR level covering
 * ALL 10 lessons equally (8 questions per lesson:
 * 1 Dinleme + 1 Okuma + 3 Grammatika + 2 Lugʻat + 1 Yazma = 8 × 10 = 80).
 */
export function buildComprehensiveExam(levelCode: LevelCode): LevelExamFull {
  const levelLessons = ENRICHED_LESSONS.filter((l) => l.levelCode === levelCode).sort(
    (a, b) => a.orderInLevel - b.orderInLevel
  );
  const meta = LEVEL_META_EXAMS[levelCode];
  const rng = makeRng(`final-exam-80:${levelCode}`);

  // Level-wide pools for rich, plausible distractors
  const levelTrWords = Array.from(
    new Set(
      levelLessons.flatMap((l) =>
        l.vocabulary.map((v) => v.wordTr.trim()).filter((w) => w.length >= 2)
      )
    )
  );
  const levelUzMeanings = Array.from(
    new Set(
      levelLessons.flatMap((l) =>
        l.vocabulary.map((v) => v.meaningUz.trim()).filter((w) => w.length >= 2)
      )
    )
  );
  const levelGrammarTrSentences = Array.from(
    new Set(
      levelLessons.flatMap((l) =>
        l.grammarExamples.map((g) => g.tr.trim()).filter((s) => s.length >= 6)
      )
    )
  );
  const levelGrammarUzSentences = Array.from(
    new Set(
      levelLessons.flatMap((l) =>
        l.grammarExamples.map((g) => g.uz.trim()).filter((s) => s.length >= 6)
      )
    )
  );
  const levelShortTokens = Array.from(
    new Set(
      levelLessons.flatMap((l) =>
        l.grammarExamples.flatMap((g) =>
          g.tr
            .split(/\s+/)
            .map(stripPunct)
            .filter((t) => t.length >= 2 && t.length <= 18)
        )
      )
    )
  );

  const dinlemeQs: ExamQuestionFull[] = [];
  const okumaQs: ExamQuestionFull[] = [];
  const grammarQs: ExamQuestionFull[] = [];
  const vocabQs: ExamQuestionFull[] = [];
  const yazmaQs: ExamQuestionFull[] = [];

  for (const lesson of levelLessons) {
    const num = lesson.orderInLevel;
    const topicUz = `${num}-mavzu: ${lesson.titleUz}`;
    const lessonId = lesson.id;
    const code = levelCode.toLowerCase();

    // ---------- 1. DINLEME (1 question from EVERY lesson = 10 total) ----------
    const lqs =
      Array.isArray(lesson.listeningQuestion.questions) &&
      lesson.listeningQuestion.questions.length > 0
        ? lesson.listeningQuestion.questions
        : [lesson.listeningQuestion];
    const pickedLq = lqs[0];
    const lqCorrectIdx = typeof pickedLq.correctIndex === 'number' ? pickedLq.correctIndex : 0;
    dinlemeQs.push(
      balanceOptions({
        id: `${code}-ex-d-${num}`,
        sectionUz: 'Dinleme',
        topicUz,
        lessonId,
        promptUz: pickedLq.promptUz,
        audioTextTr: lesson.listeningScriptTr,
        transcriptTr: lesson.listeningScriptTr,
        options: [...pickedLq.options],
        correctIndex: lqCorrectIdx,
        explanationUz:
          (pickedLq as { explanationUz?: string }).explanationUz ||
          (lesson.listeningQuestion as { explanationUz?: string }).explanationUz ||
          `Audio matni asosida toʻgʻri javob: “${pickedLq.options[lqCorrectIdx] ?? ''}”.`,
      })
    );

    // ---------- 2. OKUMA (1 question from EVERY lesson = 10 total) ----------
    const pack = ALL_READING_PACKS[lessonId];
    if (pack && pack.questions.length > 0) {
      const rq = pack.questions[num % pack.questions.length];
      const rqCorrectIdx = typeof rq.correctIndex === 'number' ? rq.correctIndex : 0;
      okumaQs.push(
        balanceOptions({
          id: `${code}-ex-o-${num}`,
          sectionUz: 'Okuma',
          topicUz,
          lessonId,
          passageTitleUz: `${num}-mavzu matni: ${pack.titleUz} (${pack.titleTr})`,
          contextTr: pack.textTr,
          promptUz: rq.promptUz,
          options: [...rq.options],
          correctIndex: rqCorrectIdx,
          explanationUz:
            (rq as { explanationUz?: string }).explanationUz ||
            `“${pack.titleTr}” matniga koʻra toʻgʻri javob: “${rq.options[rqCorrectIdx] ?? ''}”.`,
        })
      );
    }

    // ---------- 3. GRAMMATIKA (3 questions from EVERY lesson = 30 total) ----------
    // 3a & 3b: Both original hand-crafted exercises from every lesson (20 total!)
    lesson.exercises.forEach((ex, exIdx) => {
      if (ex.type === 'multiple_choice' && ex.options && ex.options.length >= 2) {
        const correct = String(ex.correctAnswer ?? '').trim();
        const opts = [...ex.options.map((o) => o.trim())];
        const ci = opts.findIndex((o) => normTr(o) === normTr(correct));
        if (ci !== -1) {
          grammarQs.push(
            balanceOptions({
              id: `${code}-ex-g-${num}-${exIdx + 1}`,
              sectionUz: 'Grammatika',
              topicUz,
              lessonId,
              promptUz: ex.promptUz,
              contextTr: ex.sentenceTr,
              options: opts,
              correctIndex: ci,
              explanationUz: ex.explanationUz || lesson.grammarTitleUz,
            })
          );
          return;
        }
      }
      // Convert fill_blank exercise into crisp 4-option MCQ with Turkish harmony distractors
      const correct = String(ex.correctAnswer ?? '').trim();
      const built = buildFourOptions(
        correct,
        harmonyDistractors(correct),
        [...levelShortTokens, ...levelTrWords],
        rng
      );
      grammarQs.push({
        id: `${code}-ex-g-${num}-${exIdx + 1}`,
        sectionUz: 'Grammatika',
        topicUz,
        lessonId,
        promptUz: ex.promptUz,
        contextTr: ex.sentenceTr,
        options: built.options,
        correctIndex: built.correctIndex,
        explanationUz: ex.explanationUz || lesson.grammarTitleUz,
      });
    });

    // 3c: Extra grammar-example cloze question from every lesson (10 total!)
    const exCandidates = lesson.grammarExamples.filter(
      (g) => g.tr.trim().split(/\s+/).length >= 2
    );
    const chosenG = exCandidates[num % Math.max(1, exCandidates.length)] ?? lesson.grammarExamples[0];
    if (chosenG) {
      const tokens = chosenG.tr.trim().split(/\s+/).filter(Boolean);
      const tokIdx = pickGrammarTokenIdx(tokens);
      const targetWord = stripPunct(tokens[tokIdx]);
      const masked = maskTokenAtIndex(tokens, tokIdx);
      const built = buildFourOptions(
        targetWord,
        harmonyDistractors(targetWord),
        levelShortTokens,
        rng
      );
      grammarQs.push({
        id: `${code}-ex-g-${num}-3`,
        sectionUz: 'Grammatika',
        topicUz,
        lessonId,
        promptUz: `Grammatik qoidaga mos shakl bilan boʻsh joyni toʻldiring (${chosenG.uz}):`,
        contextTr: masked,
        options: built.options,
        correctIndex: built.correctIndex,
        explanationUz: `${chosenG.tr} — ${chosenG.uz}.${chosenG.noteUz ? ` ${chosenG.noteUz}` : ''}`,
      });
    }

    // ---------- 4. LUGʻAT (2 questions from EVERY lesson = 20 total) ----------
    const vocabShuffled = shuffleWithRng(lesson.vocabulary, makeRng(`exam-v:${lessonId}`));
    const v1 = vocabShuffled[0];
    if (v1) {
      // 4a: Turkish -> Uzbek (with audio playback!)
      const built = buildFourOptions(v1.meaningUz, [], levelUzMeanings, rng);
      vocabQs.push({
        id: `${code}-ex-l-${num}-1`,
        sectionUz: 'Lugʻat',
        topicUz,
        lessonId,
        promptUz: `“${v1.wordTr}” soʻzining oʻzbekcha toʻgʻri maʼnosini tanlang:`,
        audioTextTr: v1.wordTr,
        transcriptTr: v1.wordTr,
        options: built.options,
        correctIndex: built.correctIndex,
        explanationUz: `${v1.wordTr} [${v1.pronunciationUz}] — ${v1.meaningUz}. Misol: ${v1.exampleTr}`,
      });
    }

    // 4b: Contextual gap-fill (preferred) or Uzbek -> Turkish
    let v2Picked = false;
    for (let vi = 1; vi < vocabShuffled.length; vi++) {
      const candidate = vocabShuffled[vi];
      if (!candidate.exampleTr || candidate.wordTr.includes('/')) continue;
      const masked = maskWordInExample(candidate.exampleTr, candidate.wordTr);
      if (masked && masked !== candidate.exampleTr) {
        const built = buildFourOptions(candidate.wordTr, [], levelTrWords, rng);
        vocabQs.push({
          id: `${code}-ex-l-${num}-2`,
          sectionUz: 'Lugʻat',
          topicUz,
          lessonId,
          promptUz: `Gap mazmuniga mos turkcha soʻzni tanlang (${candidate.exampleUz}):`,
          contextTr: masked,
          options: built.options,
          correctIndex: built.correctIndex,
          explanationUz: `${candidate.wordTr} [${candidate.pronunciationUz}] — ${candidate.meaningUz}. Toʻliq gap: ${candidate.exampleTr}`,
        });
        v2Picked = true;
        break;
      }
    }
    if (!v2Picked && vocabShuffled[1]) {
      const v2 = vocabShuffled[1];
      const built = buildFourOptions(v2.wordTr, [], levelTrWords, rng);
      vocabQs.push({
        id: `${code}-ex-l-${num}-2`,
        sectionUz: 'Lugʻat',
        topicUz,
        lessonId,
        promptUz: `“${v2.meaningUz}” maʼnosini beruvchi turkcha soʻzni tanlang:`,
        options: built.options,
        correctIndex: built.correctIndex,
        explanationUz: `${v2.wordTr} [${v2.pronunciationUz}] — ${v2.meaningUz}.`,
      });
    }

    // ---------- 5. YAZMA VA MULOQOT (1 question from EVERY lesson = 10 total) ----------
    // Alternate between Uzbek->Turkish sentence construction and Turkish->Uzbek accurate translation
    const yazmaCandidates = lesson.grammarExamples.filter((g) => g.tr !== chosenG?.tr);
    const yEntry = yazmaCandidates[0] ?? lesson.grammarExamples[0];
    if (yEntry) {
      if (num % 2 === 1) {
        const built = buildFourOptions(yEntry.tr, [], levelGrammarTrSentences, rng);
        yazmaQs.push({
          id: `${code}-ex-y-${num}`,
          sectionUz: 'Yazma',
          topicUz,
          lessonId,
          promptUz: `Quyidagi oʻzbekcha gapning eng toʻgʻri turkcha ifodasini tanlang:`,
          contextTr: yEntry.uz,
          options: built.options,
          correctIndex: built.correctIndex,
          explanationUz: `Toʻgʻri turkcha gap: “${yEntry.tr}”.${yEntry.noteUz ? ` ${yEntry.noteUz}` : ''}`,
        });
      } else {
        const built = buildFourOptions(yEntry.uz, [], levelGrammarUzSentences, rng);
        yazmaQs.push({
          id: `${code}-ex-y-${num}`,
          sectionUz: 'Yazma',
          topicUz,
          lessonId,
          promptUz: `Quyidagi turkcha gapning eng aniq oʻzbekcha tarjimasi va mazmunini tanlang:`,
          contextTr: yEntry.tr,
          options: built.options,
          correctIndex: built.correctIndex,
          explanationUz: `${yEntry.tr} — ${yEntry.uz}.${yEntry.noteUz ? ` ${yEntry.noteUz}` : ''}`,
        });
      }
    }
  }

  const questions: ExamQuestionFull[] = [
    ...dinlemeQs,
    ...okumaQs,
    ...grammarQs,
    ...vocabQs,
    ...yazmaQs,
  ];

  return {
    levelCode,
    titleUz: meta.titleUz,
    descriptionUz: meta.descriptionUz,
    durationMinutes: meta.durationMinutes,
    passScore: 70,
    questionCount: questions.length,
    topicCount: levelLessons.length,
    sections: computeExamSections(questions),
    questions,
  };
}
