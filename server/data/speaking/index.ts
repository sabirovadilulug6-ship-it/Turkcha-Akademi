import type {
  SpeakingCheckResult,
  SpeakingPack,
  SpeakingWordResult,
} from '../../../src/types/academy.ts';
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
): SpeakingCheckResult {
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
    feedbackUz = 'Aʼlo talaffuz! Soʻzlar juda aniq va ravon chiqdi.';
  } else if (score >= 70) {
    feedbackUz = 'Yaxshi natija! Qizil bilan belgilangan soʻzlarni yana bir bor tinglab takrorlang.';
  } else if (score >= 40) {
    feedbackUz = 'Boshlanishi yaxshi. Avval 0.85x Sekin tezlikda tinglab, soʻngra qaytadan urinib koʻring.';
  } else {
    feedbackUz = 'Audioni diqqat bilan tinglab, mikrofonga yaqinroq va aniqroq talaffuz qiling.';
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
