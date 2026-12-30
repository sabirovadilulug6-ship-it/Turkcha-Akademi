import type {
  SpeakingCheckResult,
  SpeakingPack,
  SpeakingWordResult,
} from '../../../src/types/academy.ts';
import { ROLEPLAY_FEEDBACK_I18N, SPEAKING_FEEDBACK_I18N } from '../checker-i18n.ts';
import type { QuizLang } from '../quiz-i18n.ts';
import { SPEAKING_A1 } from './a1.ts';
import { SPEAKING_A2 } from './a2.ts';
import { SPEAKING_B1 } from './b1.ts';
import { SPEAKING_B2 } from './b2.ts';
import { SPEAKING_C1 } from './c1.ts';

export const ALL_SPEAKING_PACKS: Record<string, SpeakingPack> = {
  ...SPEAKING_A1,
  ...SPEAKING_A2,
  ...SPEAKING_B1,
  ...SPEAKING_B2,
  ...SPEAKING_C1,
};

export function getSpeakingByLessonId(lessonId: string): SpeakingPack | undefined {
  const pack = ALL_SPEAKING_PACKS[lessonId];
  if (!pack) return undefined;
  return {
    titleUz: pack.titleUz,
    scenarioUz: pack.scenarioUz,
    phrases: pack.phrases.map((p) => ({ tr: p.tr, uz: p.uz, tipUz: p.tipUz })),
    roleplaySpeaker: pack.roleplaySpeaker,
    roleplayPromptTr: pack.roleplayPromptTr,
    roleplayPromptUz: pack.roleplayPromptUz,
    suggestedReplies: pack.suggestedReplies.map((r) => ({ tr: r.tr, uz: r.uz })),
  };
}

function normalizeToken(raw: string): string {
  return raw
    .toLocaleLowerCase('tr-TR')
    .replace(/â/g, 'a')
    .replace(/î/g, 'i')
    .replace(/û/g, 'u')
    .replace(/[’‘`"'.,!?;:()\-…]/g, '')
    .trim();
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[n];
}

/**
 * Free, Turkish-aware word-by-word speaking accuracy checker.
 */
export function checkLessonSpeaking(
  lessonId: string,
  phraseIndex: number,
  transcript: string,
  lang: QuizLang = 'uz',
): SpeakingCheckResult {
  const sf = SPEAKING_FEEDBACK_I18N[lang] || SPEAKING_FEEDBACK_I18N.uz;
  const pack = ALL_SPEAKING_PACKS[lessonId];
  if (!pack) {
    throw new Error('LESSON_NOT_FOUND');
  }
  const phrase = pack.phrases[phraseIndex];
  if (!phrase || !Number.isInteger(phraseIndex) || phraseIndex < 0 || phraseIndex >= pack.phrases.length) {
    throw new Error('INVALID_PHRASE_INDEX');
  }

  const targetDisplayWords = phrase.tr.trim().split(/\s+/).filter(Boolean);
  const spokenTokens = transcript
    .trim()
    .split(/\s+/)
    .map(normalizeToken)
    .filter(Boolean);

  const usedSpoken = new Set<number>();
  const wordResults: SpeakingWordResult[] = [];
  let matchedCount = 0;

  for (const displayWord of targetDisplayWords) {
    const targetNorm = normalizeToken(displayWord);
    if (!targetNorm) {
      wordResults.push({ word: displayWord, matched: true });
      continue;
    }
    let foundIdx = -1;
    for (let i = 0; i < spokenTokens.length; i++) {
      if (usedSpoken.has(i)) continue;
      const sp = spokenTokens[i];
      if (
        sp === targetNorm ||
        (targetNorm.length >= 5 && levenshtein(sp, targetNorm) <= 1) ||
        (targetNorm.length >= 8 && levenshtein(sp, targetNorm) <= 2)
      ) {
        foundIdx = i;
        break;
      }
    }
    if (foundIdx !== -1) {
      usedSpoken.add(foundIdx);
      matchedCount++;
      wordResults.push({ word: displayWord, matched: true });
    } else {
      wordResults.push({ word: displayWord, matched: false });
    }
  }

  const totalCount = targetDisplayWords.length;
  const score = totalCount > 0 ? Math.round((matchedCount / totalCount) * 100) : 0;

  let feedbackUz = '';
  if (score >= 90) {
    feedbackUz = sf.excellent;
  } else if (score >= 70) {
    feedbackUz = sf.good;
  } else if (score >= 40) {
    feedbackUz = sf.okay;
  } else {
    feedbackUz = sf.retry;
  }

  return {
    phraseIndex,
    score,
    transcript: transcript.trim(),
    wordResults,
    matchedCount,
    totalCount,
    feedbackUz,
  };
}

const TURKISH_STOPWORDS = new Set([
  've', 'veya', 'ama', 'fakat', 'ile', 'de', 'da', 'ki', 'bir', 'bu', 'şu', 'o',
  'ben', 'sen', 'biz', 'siz', 'onlar', 'çok', 'daha', 'en', 'gibi', 'için',
  'mı', 'mi', 'mu', 'mü', 'ne', 'neden', 'niçin', 'kim', 'hangi', 'nerede',
  'nereden', 'nereye', 'nasıl', 'kaç', 'ne zaman', 'kadar', 'olarak', 'olan',
  'var', 'yok', 'evet', 'hayır', 'benim', 'senin', 'onun', 'bizim', 'sizin',
]);

const ASCII_TURKISH_HINTS: Array<[RegExp, string]> = [
  [/\btesekkur/i, '“teşekkür” (ş va ü harflari bilan)'],
  [/\bturkce/i, '“Türkçe” (ü va ç harflari bilan)'],
  [/\bogretmen/i, '“öğretmen” (ö va ğ harflari bilan)'],
  [/\bgunaydin/i, '“günaydın” (ü va ı harflari bilan)'],
  [/\bgorusuruz/i, '“görüşürüz” (ö, ş, ü harflari bilan)'],
  [/\bnasilsin/i, '“nasılsın” (ı harflari bilan)'],
  [/\bcunku/i, '“çünkü” (ç va ü harflari bilan)'],
  [/\blutfen/i, '“lütfen” (ü harfi bilan)'],
  [/\bhos\b|\bhosbuldum|\bhosgeldin/i, '“hoş” (ş harfi bilan)'],
  [/\bcok\b/i, '“çok” (ç harfi bilan)'],
  [/\badim\b/i, '“adım” (ı harfi bilan)'],
  [/\biyim\b/i, '“iyiyim”'],
  [/\bozbek/i, '“Özbek / Özbekistan” (Ö harfi bilan)'],
  [/\btanistig/i, '“tanıştığımıza” (ş va ğ harflari bilan)'],
];

function extractContentTokens(text: string): string[] {
  return text
    .trim()
    .split(/\s+/)
    .map(normalizeToken)
    .filter((tok) => tok.length >= 3 && !TURKISH_STOPWORDS.has(tok));
}

function getLevelTargetWords(lessonId: string): number {
  const prefix = lessonId.slice(0, 2).toLowerCase();
  if (prefix === 'a1') return 3;
  if (prefix === 'a2') return 4;
  if (prefix === 'b1') return 5;
  if (prefix === 'b2') return 7;
  return 8;
}

function tokensRoughlyMatch(a: string, b: string): boolean {
  if (a === b) return true;
  if (a.length >= 4 && b.length >= 4) {
    if (a.startsWith(b.slice(0, 4)) || b.startsWith(a.slice(0, 4))) return true;
    if (levenshtein(a, b) <= 1) return true;
  }
  if (a.length >= 7 && b.length >= 7 && levenshtein(a, b) <= 2) return true;
  return false;
}

/**
 * Evaluates a student's Mini-muloqot (roleplay) reply and produces tailored Uzbek feedback & recommendations.
 */
export function checkLessonRoleplay(
  lessonId: string,
  rawAnswer: string,
  lang: QuizLang = 'uz',
): import('../../../src/types/academy.ts').RoleplayCheckResult {
  const rf = ROLEPLAY_FEEDBACK_I18N[lang] || ROLEPLAY_FEEDBACK_I18N.uz;
  const pack = ALL_SPEAKING_PACKS[lessonId];
  if (!pack) {
    throw new Error('LESSON_NOT_FOUND');
  }

  const answer = rawAnswer.trim();
  const promptLower = pack.roleplayPromptTr.toLocaleLowerCase('tr-TR');
  const answerLower = answer.toLocaleLowerCase('tr-TR');
  const answerWords = answer.split(/\s+/).filter(Boolean);
  const answerNormTokens = answerWords.map(normalizeToken).filter(Boolean);
  const targetMinWords = getLevelTargetWords(lessonId);

  const fallbackSample = pack.suggestedReplies[0] ?? {
    tr: pack.phrases[0]?.tr ?? pack.roleplayPromptTr,
    uz: pack.phrases[0]?.uz ?? pack.roleplayPromptUz,
  };

  // Pick the closest suggested reply by content token overlap
  let bestSample = fallbackSample;
  let bestOverlap = -1;
  const matchedKeywordSet = new Set<string>();

  for (const sample of pack.suggestedReplies) {
    const sampleContent = extractContentTokens(sample.tr);
    let overlap = 0;
    for (const st of sampleContent) {
      if (answerNormTokens.some((at) => tokensRoughlyMatch(at, st))) {
        overlap++;
      }
    }
    if (overlap > bestOverlap) {
      bestOverlap = overlap;
      bestSample = sample;
    }
  }

  // Build lesson-level topic keyword pool (suggested replies + target phrases + prompt content)
  const keywordPool = Array.from(
    new Set([
      ...pack.suggestedReplies.flatMap((s) => extractContentTokens(s.tr)),
      ...pack.phrases.flatMap((p) => extractContentTokens(p.tr)),
      ...extractContentTokens(pack.roleplayPromptTr),
    ]),
  );

  for (const rawWord of answerWords) {
    const norm = normalizeToken(rawWord);
    if (norm.length < 3 || TURKISH_STOPWORDS.has(norm)) continue;
    if (keywordPool.some((kw) => tokensRoughlyMatch(norm, kw))) {
      matchedKeywordSet.add(rawWord.replace(/[.,!?;:()]+$/g, ''));
    }
  }
  const matchedKeywords = Array.from(matchedKeywordSet).slice(0, 8);

  // 1) Relevance score (0..45)
  let relevanceScore = 0;
  if (matchedKeywords.length >= 3) {
    relevanceScore = 45;
  } else if (matchedKeywords.length === 2) {
    relevanceScore = 36;
  } else if (matchedKeywords.length === 1) {
    relevanceScore = 24;
  } else if (answerWords.length >= 2) {
    // Check if reply uses common valid Turkish words even if creative
    const commonTurkish = [
      'evet', 'hayır', 'ben', 'benim', 'teşekkür', 'merhaba', 'tamam', 'tabii',
      'iyi', 'güzel', 'bence', 'sanırım', 'istiyorum', 'ediyorum', 'olur', 'yok', 'var',
    ];
    const hasCommon = answerNormTokens.some((t) =>
      commonTurkish.some((c) => tokensRoughlyMatch(t, c)),
    );
    relevanceScore = hasCommon ? 18 : 6;
  }

  // 2) Completeness / Fluency score (0..25)
  let fluencyScore = 0;
  if (answerWords.length >= targetMinWords + 2) {
    fluencyScore = 25;
  } else if (answerWords.length >= targetMinWords) {
    fluencyScore = 22;
  } else if (answerWords.length >= Math.max(2, targetMinWords - 1)) {
    fluencyScore = 15;
  } else if (answerWords.length === 1) {
    fluencyScore = 6;
  }

  // 3) Question-type / conversational fit (0..15)
  let fitScore = 8;
  const tipsUz: string[] = [];

  const isGreetingPrompt = /merhaba|günaydın|iyi akşamlar|iyi günler|hoş geldin/.test(promptLower);
  const isYesNoPrompt = /\b(mı|mi|mu|mü|misin|mısın|musun|müsün|misiniz|mısınız|musunuz|müsünüz|mıdır|midir)\b/.test(
    promptLower,
  );
  const isNamePrompt = /adın|ismin/.test(promptLower);
  const isOriginPrompt = /nereden|nerelisin/.test(promptLower);
  const isReasonPrompt = /neden|niçin|niye/.test(promptLower);

  const hasGreetingReply = /merhaba|selam|günaydın|iyi günler|iyi akşamlar|hoş buldum|teşekkür/.test(
    answerLower,
  );
  const hasYesNoReply = /\b(evet|hayır|tabii|elbette|var|yok|olur|olmaz|maalesef|sanırım|kesinlikle)\b/.test(
    answerLower,
  );
  const hasReasonConnector = /çünkü|için|dolayı|nedeniyle|bence|zira/.test(answerLower);
  const hasNameReply = /adım|ismim|\bben\b/.test(answerLower);
  const hasOriginReply = /den\b|dan\b|ten\b|tan\b|lıyım|liyim|luyum|lüyüm|yaşıyorum|geliyorum/.test(
    answerLower,
  );

  if (isGreetingPrompt && hasGreetingReply) fitScore = 15;
  else if (isGreetingPrompt) {
    fitScore = 7;
    tipsUz.push(rf.greetingTip);
  }

  if (isYesNoPrompt) {
    if (hasYesNoReply) fitScore = Math.max(fitScore, 14);
    else {
      fitScore = Math.min(fitScore, 7);
      tipsUz.push(rf.yesNoTip);
    }
  }

  if (isNamePrompt && !hasNameReply) {
    fitScore = Math.min(fitScore, 7);
    tipsUz.push(rf.nameTip);
  } else if (isNamePrompt && hasNameReply) {
    fitScore = Math.max(fitScore, 14);
  }

  if (isOriginPrompt && !hasOriginReply) {
    tipsUz.push(rf.originTip);
  } else if (isOriginPrompt && hasOriginReply) {
    fitScore = Math.max(fitScore, 14);
  }

  if (isReasonPrompt && !hasReasonConnector) {
    tipsUz.push(rf.reasonTip);
  } else if (isReasonPrompt && hasReasonConnector) {
    fitScore = Math.max(fitScore, 15);
  }

  // 4) Turkish spelling, capitalization & punctuation (0..15)
  let formScore = 15;
  const startsUpper = /^[A-ZÇĞİÖŞÜ]/.test(answer);
  const endsPunct = /[.!?…]$/.test(answer);
  const asciiFixes: string[] = [];
  for (const [re, hint] of ASCII_TURKISH_HINTS) {
    if (re.test(answer)) {
      asciiFixes.push(hint);
    }
  }

  if (!startsUpper) {
    formScore -= 4;
    tipsUz.push(rf.startCapital);
  }
  if (!endsPunct) {
    formScore -= 3;
    tipsUz.push(rf.endPunctuation);
  }
  if (asciiFixes.length > 0) {
    formScore -= Math.min(6, asciiFixes.length * 3);
    tipsUz.push(rf.turkishLetters(asciiFixes.slice(0, 2).join(', ')));
  }
  formScore = Math.max(0, formScore);

  const score = Math.max(0, Math.min(100, relevanceScore + fluencyScore + fitScore + formScore));

  if (answerWords.length < targetMinWords) {
    tipsUz.unshift(rf.expandAnswer(targetMinWords));
  }
  if (matchedKeywords.length === 0) {
    tipsUz.unshift(rf.useKeywords);
  }

  let levelLabelUz = '';
  let feedbackUz = '';
  if (score >= 85) {
    levelLabelUz = rf.greatLabel;
    feedbackUz = rf.greatFeedback;
    if (tipsUz.length === 0) {
      tipsUz.push(rf.greatTip);
    }
  } else if (score >= 65) {
    levelLabelUz = rf.goodLabel;
    feedbackUz = rf.goodFeedback;
  } else if (score >= 40) {
    levelLabelUz = rf.okLabel;
    feedbackUz = rf.okFeedback;
  } else {
    levelLabelUz = rf.retryLabel;
    feedbackUz = rf.retryFeedback;
  }

  return {
    score,
    levelLabelUz,
    transcript: answer,
    feedbackUz,
    tipsUz: tipsUz.slice(0, 3),
    matchedKeywords,
    bestSampleTr: bestSample.tr,
    bestSampleUz: bestSample.uz,
    source: 'local',
  };
}
