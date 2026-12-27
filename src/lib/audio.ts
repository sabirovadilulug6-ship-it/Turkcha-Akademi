import { apiRequest } from './api';

export type TurkishSpeechMode = 'word' | 'sentence' | 'dialogue';
export type TurkishVoiceGender = 'female' | 'male';

const MALE_SPEAKERS = new Set([
  'akmal', 'alisher', 'anvar', 'aziz', 'azizbek', 'barış', 'bekzod', 'burak',
  'cem', 'danışman', 'davron', 'dilshod', 'doktor', 'dr. kaya', 'edebiyatçı',
  'editör', 'elvin', 'emre', 'farruh', 'furkan', 'garson', 'hakan', 'hukukçu',
  'jasur', 'kaan', 'kamol', 'kerem', 'koç', 'mert', 'mühendis', 'nodir',
  'onur', 'otabek', 'oğuz', 'prof. demir', 'ravshan', 'rustam', 'sanjar',
  'sardor', 'satıcı', 'serkan', 'shohruh', 'sinan', 'siroj', 'tarihçi',
  'tarik', 'temur', 'timur', 'umid', 'yatırımcı', 'yusuf', 'yönetici',
  'öğrenci',
]);

export function inferSpeakerGender(speaker: string): TurkishVoiceGender {
  const key = speaker.trim().toLocaleLowerCase('tr-TR');
  if (MALE_SPEAKERS.has(key)) return 'male';
  if (/\bbey\b|\bahmet\b|\bmehmet\b|\bali\b|\bcan\b|\bömer\b|\bmurat\b/.test(key)) {
    return 'male';
  }
  return 'female';
}

let currentAudio: HTMLAudioElement | null = null;
let currentUtterance: SpeechSynthesisUtterance | null = null;

const AUDIO_CACHE_MAX = 150;
const audioCache = new Map<string, string>();

const PREFERRED_TURKISH_VOICE_HINTS = [
  'google türkçe',
  'yelda',
  'emel',
  'ahmet',
  'tolga',
  'filiz',
  'cem',
  'natural',
  'neural',
  'online',
];

function getCachedAudio(key: string): string | undefined {
  const hit = audioCache.get(key);
  if (!hit) return undefined;
  audioCache.delete(key);
  audioCache.set(key, hit);
  return hit;
}

function setCachedAudio(key: string, url: string): void {
  if (audioCache.has(key)) audioCache.delete(key);
  audioCache.set(key, url);
  if (audioCache.size > AUDIO_CACHE_MAX) {
    const oldest = audioCache.keys().next().value;
    if (oldest) {
      const oldUrl = audioCache.get(oldest);
      if (oldUrl && oldUrl.startsWith('blob:')) {
        URL.revokeObjectURL(oldUrl);
      }
      audioCache.delete(oldest);
    }
  }
}

function base64ToBlobUrl(base64: string, mimeType: string): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType || 'audio/mpeg' });
  return URL.createObjectURL(blob);
}

function normalizeTurkishText(text: string): string {
  return text
    .replace(/`{1,3}[^`]*`{1,3}/g, ' ')
    .replace(/\*\*\*|\*\*|\*|__|_/g, '')
    .replace(/^#+\s*/gm, '')
    .replace(/^[•\-*]\s+/gm, '')
    .replace(/[’‘`]/g, "'")
    .replace(/→|=>/g, ', ')
    .replace(/[—–]/g, '. ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 2000);
}

export function stopActiveAudio(): void {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  currentUtterance = null;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }
  }
}

function getTurkishVoiceNow(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  return pickBestTurkishVoice(window.speechSynthesis.getVoices());
}

function waitForVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve([]);
      return;
    }
    const existing = window.speechSynthesis.getVoices();
    if (existing.length > 0) {
      resolve(existing);
      return;
    }
    let settled = false;
    let pollTimer: ReturnType<typeof setInterval> | null = null;
    let timeoutTimer: ReturnType<typeof setTimeout> | null = null;

    const finish = () => {
      if (settled) return;
      settled = true;
      if (pollTimer) clearInterval(pollTimer);
      if (timeoutTimer) clearTimeout(timeoutTimer);
      window.speechSynthesis.removeEventListener?.('voiceschanged', finish);
      resolve(window.speechSynthesis.getVoices());
    };

    window.speechSynthesis.addEventListener?.('voiceschanged', finish);
    pollTimer = setInterval(() => {
      if (window.speechSynthesis.getVoices().length > 0) {
        finish();
      }
    }, 100);
    timeoutTimer = setTimeout(finish, 1500);
  });
}

function isStrictlyTurkishVoice(v: SpeechSynthesisVoice): boolean {
  const lang = (v.lang || '').trim().toLowerCase();
  const name = (v.name || '').trim().toLowerCase();
  // Strictly accept only tr / tr-TR / tr_TR locales and reject multilingual/English voices
  if (!/^tr([-_]tr)?$/.test(lang)) return false;
  if (/\b(english|en[-_]|american|british|multilingual|samantha|alex|daniel|karen|david|zira|mark)\b/.test(name)) {
    return false;
  }
  return true;
}

function pickBestTurkishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const trVoices = voices.filter(isStrictlyTurkishVoice);
  if (trVoices.length === 0) return null;

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const name = (v.name || '').toLowerCase();
    const lang = (v.lang || '').toLowerCase();
    let score = 0;
    if (lang === 'tr-tr' || lang === 'tr_tr') score += 60;
    PREFERRED_TURKISH_VOICE_HINTS.forEach((hint, idx) => {
      if (name.includes(hint)) score += 30 - idx;
    });
    if (!v.localService) score += 8;
    return score;
  };

  return [...trVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
}

const NATURAL_AUDIO_BASE_RATE: Record<TurkishSpeechMode, number> = {
  word: 1.0,
  sentence: 1.0,
  dialogue: 1.0,
};

const NATURAL_BROWSER_BASE_RATE: Record<TurkishSpeechMode, number> = {
  word: 0.92,
  sentence: 0.96,
  dialogue: 0.96,
};

function pickTurkishVoiceForGender(
  voices: SpeechSynthesisVoice[],
  gender: TurkishVoiceGender
): SpeechSynthesisVoice | null {
  const trVoices = voices.filter(isStrictlyTurkishVoice);
  if (trVoices.length === 0) return null;
  const genderHints =
    gender === 'male' ? ['ahmet', 'tolga', 'cem', 'male'] : ['emel', 'yelda', 'filiz', 'female'];
  const preferred = trVoices.find((v) =>
    genderHints.some((h) => (v.name || '').toLowerCase().includes(h))
  );
  return preferred || pickBestTurkishVoice(voices);
}

function speakWithTurkishVoice(
  trVoice: SpeechSynthesisVoice,
  text: string,
  mode: TurkishSpeechMode,
  speedMultiplier = 1.0
): Promise<'browser'> {
  return new Promise((resolve, reject) => {
    const utterance = new SpeechSynthesisUtterance(text);
    currentUtterance = utterance;
    utterance.voice = trVoice;
    utterance.lang = 'tr-TR';
    const rawRate = NATURAL_BROWSER_BASE_RATE[mode] * speedMultiplier;
    utterance.rate = Math.min(1.3, Math.max(0.65, rawRate));

    utterance.onend = () => {
      if (currentUtterance === utterance) currentUtterance = null;
      resolve('browser');
    };
    utterance.onerror = () => {
      if (currentUtterance === utterance) currentUtterance = null;
      reject(new Error('Turkcha audio ijro etishda xatolik yuz berdi.'));
    };

    try {
      window.speechSynthesis.resume?.();
    } catch {
      // Ignore browsers where resume is unsupported
    }
    window.speechSynthesis.speak(utterance);
  });
}

async function playGenuineBrowserTurkishSpeech(
  text: string,
  mode: TurkishSpeechMode,
  speedMultiplier = 1.0,
  gender: TurkishVoiceGender = 'female'
): Promise<'browser'> {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    throw new Error('Haqiqiy turkcha audio ijro etib boʻlmadi.');
  }

  const immediateVoice = getTurkishVoiceNow();
  if (immediateVoice) {
    const chosen =
      pickTurkishVoiceForGender(window.speechSynthesis.getVoices(), gender) || immediateVoice;
    return speakWithTurkishVoice(chosen, text, mode, speedMultiplier);
  }

  const voices = await waitForVoices();
  const trVoice = pickTurkishVoiceForGender(voices, gender);
  // NEVER fall back to default system/English voice — only play if a real tr/tr-TR voice exists
  if (!trVoice) {
    throw new Error(
      'Qurilmada haqiqiy turkcha (tr-TR) ovoz topilmadi. Inglizcha aksentda oʻqimaslik uchun brauzer ovozi toʻxtatildi.'
    );
  }

  return speakWithTurkishVoice(trVoice, text, mode, speedMultiplier);
}

interface PitchAwareAudio extends HTMLAudioElement {
  mozPreservesPitch?: boolean;
  webkitPreservesPitch?: boolean;
}

export interface SpeakTurkishCallbacks {
  onPlaying?: () => void;
  onProgress?: (percent: number) => void;
}

function playAudioUrl(
  url: string,
  fallbackText: string,
  mode: TurkishSpeechMode,
  speedMultiplier = 1.0,
  gender: TurkishVoiceGender = 'female',
  callbacks?: SpeakTurkishCallbacks
): Promise<'server' | 'browser'> {
  return new Promise((resolve, reject) => {
    const audio: PitchAwareAudio = new Audio(url);
    audio.preservesPitch = true;
    audio.mozPreservesPitch = true;
    audio.webkitPreservesPitch = true;
    const targetRate = NATURAL_AUDIO_BASE_RATE[mode] * speedMultiplier;
    audio.playbackRate = Math.min(1.3, Math.max(0.65, targetRate));
    currentAudio = audio;

    audio.onplay = () => {
      callbacks?.onPlaying?.();
    };
    audio.ontimeupdate = () => {
      if (audio.duration && Number.isFinite(audio.duration) && audio.duration > 0) {
        const pct = Math.min(100, Math.round((audio.currentTime / audio.duration) * 100));
        callbacks?.onProgress?.(pct);
      }
    };
    audio.onended = () => {
      callbacks?.onProgress?.(100);
      if (currentAudio === audio) currentAudio = null;
      resolve('server');
    };
    const handleFailure = (err?: unknown) => {
      if (currentAudio !== audio) {
        resolve('server');
        return;
      }
      currentAudio = null;
      // Do not switch to browser voice if the failure was just an autoplay block
      if (err instanceof DOMException && err.name === 'AbortError') {
        resolve('server');
        return;
      }
      playGenuineBrowserTurkishSpeech(fallbackText, mode, speedMultiplier, gender)
        .then((src) => {
          callbacks?.onPlaying?.();
          resolve(src);
        })
        .catch(reject);
    };
    audio.onerror = () => handleFailure();
    audio.play().catch(handleFailure);
  });
}

async function fetchServerTurkishAudio(
  clean: string,
  mode: TurkishSpeechMode,
  gender: TurkishVoiceGender
): Promise<{ data: string; mimeType: string }> {
  let lastErr: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await apiRequest<{ data: string; mimeType: string }>('/api/audio/tts', {
        method: 'POST',
        body: {
          text: clean,
          voice: gender === 'male' ? 'Puck' : 'Kore',
          mode,
          gender,
        },
      });
      if (!res?.data || res.data.length < 100) {
        throw new Error('Turkcha audio maʼlumoti boʻsh qaytdi.');
      }
      return res;
    } catch (err) {
      lastErr = err;
      if (attempt === 0) {
        await new Promise((r) => setTimeout(r, 250));
      }
    }
  }
  throw lastErr instanceof Error
    ? lastErr
    : new Error('Haqiqiy turkcha audio hozircha mavjud emas.');
}

export async function speakTurkishText(
  text: string,
  mode: TurkishSpeechMode = 'sentence',
  speedMultiplier = 1.0,
  gender: TurkishVoiceGender = 'female',
  callbacks?: SpeakTurkishCallbacks
): Promise<'server' | 'browser'> {
  stopActiveAudio();
  const clean = normalizeTurkishText(text);
  if (!clean) {
    throw new Error('Oʻqiladigan turkcha matn topilmadi.');
  }

  const cacheKey = `v3:${gender}:${mode}:${clean}`;
  const cachedUrl = getCachedAudio(cacheKey);
  if (cachedUrl) {
    return playAudioUrl(cachedUrl, clean, mode, speedMultiplier, gender, callbacks);
  }

  try {
    const res = await fetchServerTurkishAudio(clean, mode, gender);
    const blobUrl = base64ToBlobUrl(res.data, res.mimeType || 'audio/mpeg');
    setCachedAudio(cacheKey, blobUrl);
    return playAudioUrl(blobUrl, clean, mode, speedMultiplier, gender, callbacks);
  } catch (serverErr) {
    const serverMsg =
      serverErr instanceof Error && serverErr.message
        ? serverErr.message
        : 'Haqiqiy turkcha audio hozircha mavjud emas.';

    // Only fall back to browser speech if the device actually has a genuine Turkish (tr-TR) voice
    try {
      callbacks?.onPlaying?.();
      return await playGenuineBrowserTurkishSpeech(clean, mode, speedMultiplier, gender);
    } catch {
      throw new Error(serverMsg);
    }
  }
}
