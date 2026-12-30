import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

export type TurkishSpeechMode = 'word' | 'sentence' | 'dialogue';
export type TurkishVoiceGender = 'female' | 'male';

const EDGE_TURKISH_VOICES: Record<TurkishVoiceGender, string> = {
  female: 'tr-TR-EmelNeural',
  male: 'tr-TR-AhmetNeural',
};

const TTS_CACHE_MAX = 180;
const ttsCache = new Map<string, { data: string; mimeType: string }>();

function escapeXmlForSsml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getCachedTts(key: string): { data: string; mimeType: string } | undefined {
  const hit = ttsCache.get(key);
  if (!hit) return undefined;
  ttsCache.delete(key);
  ttsCache.set(key, hit);
  return hit;
}

function setCachedTts(key: string, value: { data: string; mimeType: string }): void {
  if (ttsCache.has(key)) ttsCache.delete(key);
  ttsCache.set(key, value);
  if (ttsCache.size > TTS_CACHE_MAX) {
    const oldest = ttsCache.keys().next().value;
    if (oldest) ttsCache.delete(oldest);
  }
}

function normalizeTurkishSpeechText(raw: string): string {
  return raw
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

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function splitTurkishTextForFreeTts(text: string, maxLen = 160): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];
  if (normalized.length <= maxLen) return [normalized];

  const sentences = normalized.match(/[^.!?;:]+[.!?;:]*/g) || [normalized];
  const chunks: string[] = [];
  let current = '';

  const pushOversized = (part: string) => {
    const clauses = part.split(/(?<=,)\s+/);
    let sub = '';
    for (const clause of clauses) {
      const candidate = sub ? `${sub} ${clause}` : clause;
      if (candidate.length <= maxLen) {
        sub = candidate;
      } else {
        if (sub) chunks.push(sub.trim());
        if (clause.length <= maxLen) {
          sub = clause;
        } else {
          const words = clause.split(' ');
          let line = '';
          for (const word of words) {
            const wCand = line ? `${line} ${word}` : word;
            if (wCand.length <= maxLen) {
              line = wCand;
            } else {
              if (line) chunks.push(line.trim());
              line = word.slice(0, maxLen);
            }
          }
          sub = line;
        }
      }
    }
    if (sub.trim()) chunks.push(sub.trim());
  };

  for (const raw of sentences) {
    const s = raw.trim();
    if (!s) continue;
    const candidate = current ? `${current} ${s}` : s;
    if (candidate.length <= maxLen) {
      current = candidate;
    } else {
      if (current) chunks.push(current.trim());
      if (s.length <= maxLen) {
        current = s;
      } else {
        pushOversized(s);
        current = '';
      }
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

async function fetchFreeTurkishChunk(chunk: string): Promise<Buffer> {
  const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=tr&client=tw-ob&q=${encodeURIComponent(chunk)}`;
  let lastErr: unknown;

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
          Accept: 'audio/mpeg,audio/*;q=0.9,*/*;q=0.8',
        },
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) {
        throw new Error(`FREE_TTS_HTTP_${res.status}`);
      }
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('audio')) {
        throw new Error(`FREE_TTS_BAD_TYPE_${contentType}`);
      }
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 100) {
        throw new Error('FREE_TTS_EMPTY');
      }
      return buf;
    } catch (err) {
      lastErr = err;
      if (attempt === 0) {
        await sleep(250);
      }
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error('FREE_TTS_FAILED');
}

async function generateFreeTurkishSpeechMp3(
  cleanText: string
): Promise<{ data: string; mimeType: string }> {
  const chunks = splitTurkishTextForFreeTts(cleanText, 160);
  if (chunks.length === 0) {
    throw new Error('EMPTY_TEXT');
  }

  const buffers: Buffer[] = [];
  for (const chunk of chunks) {
    buffers.push(await fetchFreeTurkishChunk(chunk));
  }

  const combined = Buffer.concat(buffers);
  return {
    data: combined.toString('base64'),
    mimeType: 'audio/mpeg',
  };
}

async function generateEdgeTurkishNeuralMp3(
  cleanText: string,
  gender: TurkishVoiceGender,
  mode: TurkishSpeechMode
): Promise<{ data: string; mimeType: string }> {
  const voiceName = EDGE_TURKISH_VOICES[gender] || EDGE_TURKISH_VOICES.female;
  const rate = mode === 'word' ? '-5%' : '+0%';
  let lastErr: unknown;

  for (let attempt = 0; attempt < 2; attempt++) {
    const tts = new MsEdgeTTS({ connectionTimeoutMs: 8000, synthesisTimeoutMs: 12000 });
    try {
      await tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
      const { audioStream } = tts.toStream(escapeXmlForSsml(cleanText), { rate });
      const chunks: Buffer[] = [];
      for await (const chunk of audioStream) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
      const combined = Buffer.concat(chunks);
      if (combined.length < 200) {
        throw new Error('EDGE_TTS_EMPTY');
      }
      return {
        data: combined.toString('base64'),
        mimeType: 'audio/mpeg',
      };
    } catch (err) {
      lastErr = err;
      if (attempt === 0) {
        await sleep(250);
      }
    } finally {
      try {
        tts.close();
      } catch {
        // Ignore socket close errors
      }
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error('EDGE_TTS_FAILED');
}

export async function generateTurkishSpeechWav(params: {
  text: string;
  mode?: TurkishSpeechMode;
  gender?: TurkishVoiceGender;
}): Promise<{ data: string; mimeType: string }> {
  const cleanText = normalizeTurkishSpeechText(params.text);
  if (!cleanText) {
    throw new Error('EMPTY_TEXT');
  }

  const mode: TurkishSpeechMode = params.mode || 'sentence';
  const gender: TurkishVoiceGender = params.gender || 'female';
  const cacheKey = `v2:${gender}:${mode}:${cleanText}`;
  const cached = getCachedTts(cacheKey);
  if (cached) {
    return cached;
  }

  // Primary free native Istanbul Turkish neural voices (AhmetNeural male / EmelNeural female)
  try {
    const neuralResult = await generateEdgeTurkishNeuralMp3(cleanText, gender, mode);
    setCachedTts(cacheKey, neuralResult);
    return neuralResult;
  } catch (edgeErr) {
    const edgeMsg = edgeErr instanceof Error ? edgeErr.message : String(edgeErr);
    console.warn('[TTS] Edge Neural TTS failed, falling back:', edgeMsg);
  }

  // Last-resort free native Turkish (tr-TR) MP3 fallback
  try {
    const freeResult = await generateFreeTurkishSpeechMp3(cleanText);
    setCachedTts(cacheKey, freeResult);
    return freeResult;
  } catch (freeErr) {
    const freeMsg = freeErr instanceof Error ? freeErr.message : String(freeErr);
    console.error('[TTS] Free Turkish TTS failed:', freeMsg);
    throw new Error('TTS_UNAVAILABLE');
  }
}
