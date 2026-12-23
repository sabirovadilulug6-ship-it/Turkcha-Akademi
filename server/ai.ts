import { GoogleGenAI } from '@google/genai';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import type { Lesson, LevelCode, TutorMessage } from '../src/types/academy.ts';

function getApiKey(): string | undefined {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === 'MY_GEMINI_API_KEY') return undefined;
  return key;
}

let cachedAi: GoogleGenAI | null = null;
let cachedAudioAi: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('GEMINI_KEY_MISSING');
  }
  if (!cachedAi) {
    cachedAi = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedAi;
}

function getAudioClient(): GoogleGenAI {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('GEMINI_KEY_MISSING');
  }
  if (!cachedAudioAi) {
    cachedAudioAi = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedAudioAi;
}

export function isGeminiConfigured(): boolean {
  return Boolean(getApiKey());
}

export async function askTurkishTutor(params: {
  studentName: string;
  level: LevelCode;
  completedCount: number;
  activeLesson?: Lesson | null;
  history: TutorMessage[];
  message: string;
  curriculumOutline: string;
}): Promise<string> {
  const ai = getAiClient();
  const { studentName, level, completedCount, activeLesson, history, message, curriculumOutline } = params;

  const lessonContext = activeLesson
    ? `\nO'quvchining hozirgi faol darsi: ${activeLesson.levelCode}.${activeLesson.orderInLevel} — "${activeLesson.titleTr}" (${activeLesson.titleUz}). Grammatika mavzusi: ${activeLesson.grammarTitleUz}. Misollar: ${activeLesson.grammarExamples.map((e) => `${e.tr} (${e.uz})`).join('; ')}.`
    : '';

  const systemInstruction = `Sen TÜRKÇE AKADEMİ platformasining professional, mehribon va talabchan AI turk tili oʻqituvchisisan (loyiha egasi: Dilnoza Sabirova).
O'quvchi ismi: ${studentName}.
Hozirgi darajasi: ${level}.
Tugallangan darslar soni: ${completedCount} / 50.
${lessonContext}

Qoidalar:
1. O'zbek tilida ravon, aniq va tushunarli tushuntir. Turkcha gap va so'zlarni alohida aniq keltirib, yonida o'zbekcha tarjimasini ber.
2. O'quvchining darajasiga (${level}) moslash: A1/A2 da sodda so'zlar va o'zbekcha tushuntirish ko'proq bo'lsin; B1/B2 da ikki tilli mashqlar; C1 da boy akademik turkcha uslub va nozik grammatik tahlil.
3. Agar o'quvchi turkcha xato yozsa, avval maqtab, keyin xatoni yumshoq tuzat va qisqa grammatik sababini tushuntir.
4. Oxirida kerak bo'lsa bitta qisqa amaliy savol yoki mini-mashq ber.
5. Javoblar ixcham, tuzilgan va o'qishga qulay bo'lsin (keraksiz uzun kirish so'zlarsiz).
6. Sen quyidagi 50 darslik to'liq A1–C1 dasturini yaxshi bilasan:
${curriculumOutline}`;

  const recent = history.slice(-8);
  const input =
    recent.length === 0
      ? message
      : [
          ...recent.map((m) =>
            m.role === 'user'
              ? { type: 'user_input' as const, content: [{ type: 'text' as const, text: m.content }] }
              : { type: 'model_output' as const, content: [{ type: 'text' as const, text: m.content }] }
          ),
          { type: 'user_input' as const, content: [{ type: 'text' as const, text: message }] },
        ];

  const interaction = await ai.interactions.create({
    model: 'gemini-helium',
    input,
    system_instruction: systemInstruction,
    generation_config: {
      thinking_level: 'low',
    },
    store: false,
  });

  const text = interaction.output_text?.trim();
  if (!text) {
    throw new Error('AI_EMPTY_RESPONSE');
  }
  return text;
}

export type TurkishSpeechMode = 'word' | 'sentence' | 'dialogue';
export type TurkishVoiceGender = 'female' | 'male';

const EDGE_TURKISH_VOICES: Record<TurkishVoiceGender, string> = {
  female: 'tr-TR-EmelNeural',
  male: 'tr-TR-AhmetNeural',
};

function escapeXmlForSsml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const TURKISH_TTS_STYLES: Record<TurkishSpeechMode, string> = {
  word: 'Doğal İstanbul Türkçesi aksanıyla, ana dili Türkçe olan bir öğretmen gibi, İngilizce aksanı olmadan, bu kelimeyi veya kısa ifadeyi net, yavaş ve doğru telaffuz ederek oku.',
  sentence:
    'Doğal İstanbul Türkçesi aksanıyla, ana dili Türkçe olan deneyimli bir öğretmen gibi, İngilizce aksanı olmadan, tüm Türkçe harfleri (ç, ğ, ı, İ, ö, ş, ü) doğru telaffuz ederek net, sıcak ve anlaşılır bir tonla oku.',
  dialogue:
    'Doğal İstanbul Türkçesi aksanıyla, ana dili Türkçe olan bir konuşmacı gibi, İngilizce aksanı olmadan, akıcı, doğal tonlama ve vurgularla oku.',
};

const TTS_CACHE_MAX = 180;
const ttsCache = new Map<string, { data: string; mimeType: string }>();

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
    .replace(/\*\*\*|\*\*|\*/g, '')
    .replace(/→|=>/g, ', ')
    .replace(/[—–]/g, '. ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 2000);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

let geminiTtsCooldownUntil = 0;
const GEMINI_TTS_COOLDOWN_MS = 10 * 60 * 1000;

function splitTurkishTextForFreeTts(text: string, maxLen = 160): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];
  if (normalized.length <= maxLen) return [normalized];

  // Split first by sentence boundaries while preserving punctuation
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
          // Last resort: split strictly on word boundaries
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
  const rate = mode === 'word' ? '+0%' : '+10%';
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
  voice?: 'Kore' | 'Puck' | 'Charon' | 'Fenrir' | 'Zephyr';
  mode?: TurkishSpeechMode;
  gender?: TurkishVoiceGender;
  style?: string;
}): Promise<{ data: string; mimeType: string }> {
  const cleanText = normalizeTurkishSpeechText(params.text);
  if (!cleanText) {
    throw new Error('EMPTY_TEXT');
  }

  const mode: TurkishSpeechMode = params.mode || 'sentence';
  const gender: TurkishVoiceGender = params.gender || 'female';
  const cacheKey = `${gender}:${mode}:${cleanText}`;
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

  // Optional Gemini TTS fallback only when configured and not in cooldown
  const voice = params.voice || (gender === 'male' ? 'Puck' : 'Kore');
  const style = params.style || TURKISH_TTS_STYLES[mode];
  if (isGeminiConfigured() && Date.now() >= geminiTtsCooldownUntil) {
    try {
      const audioAi = getAudioClient();
      const callTts = async (includeLanguageTag: boolean) => {
        const speechItem: { language?: string; voice: string } = includeLanguageTag
          ? { language: 'tr-TR', voice }
          : { voice };

        const interaction = await audioAi.interactions.create({
          model: 'gemini-3.8-flash-lite-tts',
          input: [
            {
              type: 'text',
              text: cleanText,
              annotations: [
                {
                  type: 'speech_metadata',
                  style,
                },
              ],
            },
          ],
          response_format: { type: 'audio' },
          generation_config: {
            speech_config: [speechItem],
          },
          store: false,
        });

        const audio = interaction.output_audio;
        if (!audio?.data) {
          throw new Error('AUDIO_GENERATION_FAILED');
        }
        return {
          data: audio.data,
          mimeType: audio.mime_type || 'audio/wav',
        };
      };

      const result = await callTts(true).catch(async (err) => {
        const msg = err instanceof Error ? err.message : String(err);
        if (/400|INVALID_ARGUMENT/i.test(msg) && /language/i.test(msg)) {
          return callTts(false);
        }
        throw err;
      });
      geminiTtsCooldownUntil = 0;
      setCachedTts(cacheKey, result);
      return result;
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : String(err);
      const safeMsg = rawMsg.replace(/AIza[0-9A-Za-z_-]+/g, '[KEY]').slice(0, 300);
      console.warn('[TTS] Gemini unavailable, switching to free Turkish TTS:', safeMsg);
      if (/free tier is not available|billing|403|PERMISSION_DENIED|API_KEY_INVALID|GEMINI_KEY_MISSING/i.test(safeMsg)) {
        geminiTtsCooldownUntil = Date.now() + GEMINI_TTS_COOLDOWN_MS;
      }
    }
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
