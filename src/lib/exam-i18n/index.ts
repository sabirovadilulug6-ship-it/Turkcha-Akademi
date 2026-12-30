import type { LanguageId } from '../i18n';
import type { ExamQuestionPublic } from '../../types/academy';
import { getLocalizedLessonTitle } from '../lesson-catalog-i18n';
import { getStaticReadingTaskTranslation } from '../lesson-tasks-i18n';
import { EXAM_GRAMMAR_EX_I18N, EXAM_OKUMA_MAP } from './source-maps';
import type { ExamLangPack } from './types';
import { EXAM_EN } from './en';
import { EXAM_RU } from './ru';
import { EXAM_KK } from './kk';
import { EXAM_KAA } from './kaa';
import { EXAM_TR } from './tr';
import { EXAM_AZ } from './az';
import { EXAM_TG } from './tg';

type NonUzLang = Exclude<LanguageId, 'uz'>;

const EXAM_PACKS: Record<NonUzLang, ExamLangPack> = {
  en: EXAM_EN,
  ru: EXAM_RU,
  kk: EXAM_KK,
  kaa: EXAM_KAA,
  tr: EXAM_TR,
  az: EXAM_AZ,
  tg: EXAM_TG,
};

function normKey(text: string): string {
  return text
    .trim()
    .replace(/[ʻʼ‘’`]/g, "'")
    .replace(/\s+/g, ' ');
}

function buildNormalizedLookup(map: Record<string, string>): Map<string, string> {
  const out = new Map<string, string>();
  for (const [k, v] of Object.entries(map)) {
    out.set(normKey(k), v);
  }
  return out;
}

const NORMALIZED_LOOKUPS: Record<
  NonUzLang,
  {
    yEven: Map<string, string>;
    l1Meanings: Map<string, string>;
  }
> = {
  en: {
    yEven: buildNormalizedLookup(EXAM_EN.yEven),
    l1Meanings: buildNormalizedLookup(EXAM_EN.l1Meanings),
  },
  ru: {
    yEven: buildNormalizedLookup(EXAM_RU.yEven),
    l1Meanings: buildNormalizedLookup(EXAM_RU.l1Meanings),
  },
  kk: {
    yEven: buildNormalizedLookup(EXAM_KK.yEven),
    l1Meanings: buildNormalizedLookup(EXAM_KK.l1Meanings),
  },
  kaa: {
    yEven: buildNormalizedLookup(EXAM_KAA.yEven),
    l1Meanings: buildNormalizedLookup(EXAM_KAA.l1Meanings),
  },
  tr: {
    yEven: buildNormalizedLookup(EXAM_TR.yEven),
    l1Meanings: buildNormalizedLookup(EXAM_TR.l1Meanings),
  },
  az: {
    yEven: buildNormalizedLookup(EXAM_AZ.yEven),
    l1Meanings: buildNormalizedLookup(EXAM_AZ.l1Meanings),
  },
  tg: {
    yEven: buildNormalizedLookup(EXAM_TG.yEven),
    l1Meanings: buildNormalizedLookup(EXAM_TG.l1Meanings),
  },
};

export interface LocalizedExamQuestion {
  topicUz?: string;
  passageTitleUz?: string;
  promptUz: string;
  contextTr?: string;
  options: string[];
}

export interface ExamFeedbackEntry {
  questionId: string;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  explanationUz: string;
  transcriptTr?: string;
}

function localizeTopicLabel(
  q: ExamQuestionPublic,
  pack: ExamLangPack,
  lang: LanguageId,
): string | undefined {
  if (!q.topicUz) return q.topicUz;
  const match = q.topicUz.match(/^(\d+)-mavzu:\s*(.*)$/);
  if (!match) {
    return q.lessonId ? getLocalizedLessonTitle(q.lessonId, q.topicUz, lang) : q.topicUz;
  }
  const num = Number(match[1]);
  const rawTitle = match[2];
  const localTitle = q.lessonId
    ? getLocalizedLessonTitle(q.lessonId, rawTitle, lang)
    : rawTitle;
  return pack.templates.topicLabel(num, localTitle);
}

function mapOptionsByCanonical(
  options: string[],
  uzCanonical: string[],
  localCanonical: string[],
): string[] {
  const byNorm = new Map<string, string>();
  for (let i = 0; i < uzCanonical.length; i++) {
    const localOpt = localCanonical[i];
    if (localOpt) {
      byNorm.set(normKey(uzCanonical[i]), localOpt);
    }
  }
  return options.map((opt) => byNorm.get(normKey(opt)) ?? opt);
}

function mapOptionsByRecord(
  options: string[],
  record: Record<string, string>,
): string[] {
  const byNorm = new Map<string, string>();
  for (const [k, v] of Object.entries(record)) {
    byNorm.set(normKey(k), v);
  }
  return options.map((opt) => byNorm.get(normKey(opt)) ?? opt);
}

function extractQuotedTr(text: string): string | null {
  const match = text.match(/[“"«]([^”"»]+)[”"»]/);
  return match ? match[1] : null;
}

export function localizeExamQuestion(
  q: ExamQuestionPublic,
  lang: LanguageId,
): LocalizedExamQuestion {
  if (lang === 'uz') {
    return {
      topicUz: q.topicUz,
      passageTitleUz: q.passageTitleUz,
      promptUz: q.promptUz,
      contextTr: q.contextTr,
      options: q.options,
    };
  }

  const pack = EXAM_PACKS[lang];
  const lookups = NORMALIZED_LOOKUPS[lang];
  const topicUz = localizeTopicLabel(q, pack, lang);

  // 1. Dinleme — Turkish listening comprehension prompts & options remain Turkish.
  if (/-ex-d-\d+$/.test(q.id)) {
    return {
      topicUz,
      passageTitleUz: q.passageTitleUz,
      promptUz: q.promptUz,
      contextTr: q.contextTr,
      options: q.options,
    };
  }

  // 2. Okuma — Reuse static reading translations keyed by canonical Uzbek option text.
  const okumaMeta = EXAM_OKUMA_MAP[q.id];
  if (okumaMeta) {
    const readingPack = getStaticReadingTaskTranslation(okumaMeta.lessonId, lang);
    const rq = readingPack?.questions?.[okumaMeta.rqIdx];
    const passageTitleUz = readingPack
      ? pack.templates.passageLabel(okumaMeta.orderInLevel, readingPack.titleUz, okumaMeta.titleTr)
      : q.passageTitleUz;
    const promptUz = rq?.promptUz || q.promptUz;
    const options =
      rq && rq.options.length > 0
        ? mapOptionsByCanonical(q.options, okumaMeta.uzOpts, rq.options)
        : q.options;
    return {
      topicUz,
      passageTitleUz,
      promptUz,
      contextTr: q.contextTr,
      options,
    };
  }

  // 3. Grammar exercises (3a & 3b)
  const grammarTuple = EXAM_GRAMMAR_EX_I18N[q.id]?.[lang];
  if (grammarTuple) {
    const promptUz = grammarTuple[0] || q.promptUz;
    const optMap = grammarTuple[2];
    const options = optMap ? mapOptionsByRecord(q.options, optMap) : q.options;
    return {
      topicUz,
      passageTitleUz: q.passageTitleUz,
      promptUz,
      contextTr: q.contextTr,
      options,
    };
  }

  // 4. Grammar cloze (3c)
  if (/-ex-g-\d+-3$/.test(q.id)) {
    const hint = pack.gCloze[q.id];
    return {
      topicUz,
      passageTitleUz: q.passageTitleUz,
      promptUz: hint ? pack.templates.gClozePrompt(hint) : q.promptUz,
      contextTr: q.contextTr,
      options: q.options,
    };
  }

  // 5. Vocabulary 4a (Turkish word -> localized meaning options)
  if (/-ex-l-\d+-1$/.test(q.id)) {
    const wordTr = extractQuotedTr(q.promptUz);
    const promptUz = wordTr ? pack.templates.l1Prompt(wordTr) : q.promptUz;
    const options = q.options.map((opt) => lookups.l1Meanings.get(normKey(opt)) ?? opt);
    return {
      topicUz,
      passageTitleUz: q.passageTitleUz,
      promptUz,
      contextTr: q.contextTr,
      options,
    };
  }

  // 6. Vocabulary 4b (localized sentence hint -> Turkish word options)
  if (/-ex-l-\d+-2$/.test(q.id)) {
    const hint = pack.l2Hints[q.id];
    if (hint) {
      return {
        topicUz,
        passageTitleUz: q.passageTitleUz,
        promptUz: pack.templates.l2Prompt(hint),
        contextTr: q.contextTr,
        options: q.options,
      };
    }
    const quotedMeaning = extractQuotedTr(q.promptUz);
    const localMeaning = quotedMeaning
      ? (lookups.l1Meanings.get(normKey(quotedMeaning)) ?? quotedMeaning)
      : '';
    return {
      topicUz,
      passageTitleUz: q.passageTitleUz,
      promptUz: localMeaning ? pack.templates.l2FallbackPrompt(localMeaning) : q.promptUz,
      contextTr: q.contextTr,
      options: q.options,
    };
  }

  // 7. Yazma odd (localized source sentence -> Turkish sentence options)
  if (/-ex-y-(1|3|5|7|9)$/.test(q.id)) {
    return {
      topicUz,
      passageTitleUz: q.passageTitleUz,
      promptUz: pack.templates.yOddPrompt,
      contextTr: pack.yOdd[q.id] ?? q.contextTr,
      options: q.options,
    };
  }

  // 8. Yazma even (Turkish source sentence -> localized sentence options)
  if (/-ex-y-(2|4|6|8|10)$/.test(q.id)) {
    const options = q.options.map((opt) => lookups.yEven.get(normKey(opt)) ?? opt);
    return {
      topicUz,
      passageTitleUz: q.passageTitleUz,
      promptUz: pack.templates.yEvenPrompt,
      contextTr: q.contextTr,
      options,
    };
  }

  return {
    topicUz,
    passageTitleUz: q.passageTitleUz,
    promptUz: q.promptUz,
    contextTr: q.contextTr,
    options: q.options,
  };
}

export function localizeExamFeedback(
  q: ExamQuestionPublic,
  fb: ExamFeedbackEntry,
  lang: LanguageId,
  localizedQuestion?: LocalizedExamQuestion,
): string {
  if (lang === 'uz' || !fb.explanationUz) return fb.explanationUz;

  const pack = EXAM_PACKS[lang];
  const lookups = NORMALIZED_LOOKUPS[lang];
  const lq = localizedQuestion ?? localizeExamQuestion(q, lang);
  const correctLocalOpt = lq.options[fb.correctIndex] ?? '';

  // Dinleme: Audio matni asosida toʻgʻri javob: “...”
  if (/-ex-d-\d+$/.test(q.id)) {
    const ans = correctLocalOpt || extractQuotedTr(fb.explanationUz) || '';
    return ans ? pack.templates.explDinleme(ans) : fb.explanationUz;
  }

  // Okuma: “titleTr” matniga koʻra toʻgʻri javob: “...”
  const okumaMeta = EXAM_OKUMA_MAP[q.id];
  if (okumaMeta) {
    return pack.templates.explOkuma(okumaMeta.titleTr, correctLocalOpt || q.options[fb.correctIndex] || '');
  }

  // Grammar exercises (3a & 3b)
  const grammarTuple = EXAM_GRAMMAR_EX_I18N[q.id]?.[lang];
  if (grammarTuple && grammarTuple[1]) {
    return grammarTuple[1];
  }

  // Grammar cloze (3c): `${chosenG.tr} — ${chosenG.uz}.${noteUz}`
  if (/-ex-g-\d+-3$/.test(q.id)) {
    const trPart = fb.explanationUz.split(' — ')[0]?.trim();
    const localHint = pack.gCloze[q.id];
    if (trPart && localHint) {
      return `${trPart} — ${localHint}`;
    }
    return fb.explanationUz;
  }

  // Vocab 4a: `${wordTr} [${pron}] — ${meaningUz}. Misol: ${exampleTr}`
  if (/-ex-l-\d+-1$/.test(q.id)) {
    const dashIdx = fb.explanationUz.indexOf(' — ');
    if (dashIdx > 0) {
      const head = fb.explanationUz.slice(0, dashIdx);
      const tail = fb.explanationUz.slice(dashIdx + 3);
      const misolIdx = tail.indexOf('. Misol: ');
      const meaningRaw = misolIdx >= 0 ? tail.slice(0, misolIdx) : tail.replace(/\.$/, '');
      const localMeaning = lookups.l1Meanings.get(normKey(meaningRaw)) ?? correctLocalOpt ?? meaningRaw;
      const exampleTr = misolIdx >= 0 ? tail.slice(misolIdx + 9).trim() : '';
      return exampleTr
        ? `${head} — ${localMeaning}. ${pack.templates.explExample} ${exampleTr}`
        : `${head} — ${localMeaning}.`;
    }
  }

  // Vocab 4b: `${wordTr} [${pron}] — ${meaningUz}. Toʻliq gap: ${exampleTr}`
  if (/-ex-l-\d+-2$/.test(q.id)) {
    const dashIdx = fb.explanationUz.indexOf(' — ');
    if (dashIdx > 0) {
      const head = fb.explanationUz.slice(0, dashIdx);
      const tail = fb.explanationUz.slice(dashIdx + 3);
      const fullMatch = tail.match(/\.\s*To[ʻ'’]liq gap:\s*(.*)$/);
      const meaningRaw = fullMatch ? tail.slice(0, fullMatch.index) : tail.replace(/\.$/, '');
      const localMeaning = lookups.l1Meanings.get(normKey(meaningRaw)) ?? pack.l2Hints[q.id] ?? '';
      const exampleTr = fullMatch ? fullMatch[1].trim() : '';
      const mid = localMeaning ? `${head} — ${localMeaning}` : head;
      return exampleTr
        ? `${mid}${mid.endsWith('.') ? '' : '.'} ${pack.templates.explFullSentence} ${exampleTr}`
        : mid;
    }
  }

  // Yazma odd: `Toʻgʻri turkcha gap: “${yEntry.tr}”.${noteUz}`
  if (/-ex-y-(1|3|5|7|9)$/.test(q.id)) {
    const sentenceTr = (correctLocalOpt || extractQuotedTr(fb.explanationUz) || '').replace(/\.$/, '');
    return sentenceTr ? pack.templates.explCorrectTr(sentenceTr) : fb.explanationUz;
  }

  // Yazma even: `${yEntry.tr} — ${yEntry.uz}.${noteUz}`
  if (/-ex-y-(2|4|6|8|10)$/.test(q.id)) {
    const trPart = fb.explanationUz.split(' — ')[0]?.trim() || q.contextTr || '';
    const rawUzOpt = q.options[fb.correctIndex] ?? '';
    const localUzOpt = lookups.yEven.get(normKey(rawUzOpt)) ?? correctLocalOpt;
    if (trPart && localUzOpt) {
      return `${trPart} — ${localUzOpt}`;
    }
  }

  return fb.explanationUz;
}
