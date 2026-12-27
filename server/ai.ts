import { GoogleGenAI } from '@google/genai';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import type { Lesson, LevelCode, TutorMessage } from '../src/types/academy.ts';

function getApiKey(): string | undefined {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === 'MY_GEMINI_API_KEY') return undefined;
  return key;
}

let cachedAi: GoogleGenAI | null = null;
let cachedAiKey = '';
let cachedAudioAi: GoogleGenAI | null = null;
let cachedAudioAiKey = '';

function getAiClient(): GoogleGenAI {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('GEMINI_KEY_MISSING');
  }
  if (!cachedAi || cachedAiKey !== apiKey) {
    cachedAi = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    cachedAiKey = apiKey;
  }
  return cachedAi;
}

function getAudioClient(): GoogleGenAI {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('GEMINI_KEY_MISSING');
  }
  if (!cachedAudioAi || cachedAudioAiKey !== apiKey) {
    cachedAudioAi = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    cachedAudioAiKey = apiKey;
  }
  return cachedAudioAi;
}

export function isGeminiConfigured(): boolean {
  return Boolean(getApiKey());
}

const TUTOR_LANGUAGE_LABELS: Record<string, string> = {
  uz: "Uzbek (O'zbekcha, Latin script)",
  ru: 'Russian (Русский)',
  en: 'English',
  tg: 'Tajik (Тоҷикӣ, Cyrillic script)',
  kaa: 'Karakalpak (Qaraqalpaqsha, Latin script)',
  kk: 'Kazakh (Қазақша, Cyrillic script)',
  az: 'Azerbaijani (Azərbaycanca)',
  tr: 'Turkish (Türkçe)',
};

export async function askTurkishTutor(params: {
  studentName: string;
  level: LevelCode;
  completedCount: number;
  activeLesson?: Lesson | null;
  history: TutorMessage[];
  message: string;
  curriculumOutline: string;
  language?: string;
}): Promise<string> {
  const ai = getAiClient();
  const { studentName, level, completedCount, activeLesson, history, message, curriculumOutline, language } = params;
  const targetLang = TUTOR_LANGUAGE_LABELS[language || 'uz'] || TUTOR_LANGUAGE_LABELS.uz;

  const lessonContext = activeLesson
    ? `\nO'quvchining hozirgi faol darsi: ${activeLesson.levelCode}.${activeLesson.orderInLevel} — "${activeLesson.titleTr}" (${activeLesson.titleUz}). Grammatika mavzusi: ${activeLesson.grammarTitleUz}. Misollar: ${activeLesson.grammarExamples.map((e) => `${e.tr} (${e.uz})`).join('; ')}.`
    : '';

  const systemInstruction = `Sen TÜRKÇE AKADEMİ platformasining professional, mehribon va talabchan AI turk tili oʻqituvchisisan (loyiha egasi: Dilnoza Sabirova).
O'quvchi ismi: ${studentName}.
Hozirgi darajasi: ${level}.
Tugallangan darslar soni: ${completedCount} / 50.
Foydalanuvchi tanlagan tushuntirish tili: ${targetLang}.
${lessonContext}

Qoidalar:
1. Barcha tushuntirishlarni ${targetLang} tilida ravon, aniq va tushunarli yoz. Turkcha gap va so'zlarni alohida aniq keltirib, yonida ${targetLang} tilidagi tarjimasini ber (agar tanlangan til turkcha bo'lsa, sof va tushunarli turk tilida yoz).
2. O'quvchining darajasiga (${level}) moslash: A1/A2 da sodda so'zlar va tushuntirishlar ko'proq bo'lsin; B1/B2 da ikki tilli mashqlar; C1 da boy akademik turkcha uslub va nozik grammatik tahlil.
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

let geminiSttCooldownUntil = 0;
const GEMINI_STT_COOLDOWN_MS = 10 * 60 * 1000;

export async function transcribeTurkishAudio(params: {
  audioBase64: string;
  mimeType: string;
}): Promise<string | null> {
  if (!isGeminiConfigured() || Date.now() < geminiSttCooldownUntil) {
    return null;
  }

  const cleanMimeType = params.mimeType.split(';')[0].trim().toLowerCase();
  if (!cleanMimeType.startsWith('audio/')) {
    return null;
  }

  const cleanBase64 = params.audioBase64.replace(/^data:[^;]+;base64,/i, '').trim();
  if (cleanBase64.length < 100) {
    return null;
  }

  try {
    const audioAi = getAudioClient();
    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.5-transcribe',
      input: [
        {
          type: 'audio',
          data: cleanBase64,
          mime_type: cleanMimeType,
        },
        {
          type: 'text',
          text: 'Transcribe this Turkish speech accurately. Return only the spoken Turkish words with proper Turkish characters (ç, ğ, ı, İ, ö, ş, ü) and punctuation. If the audio is silent or unintelligible, return an empty string.',
        },
      ],
      store: false,
    });

    const text = interaction.output_text?.trim() ?? '';
    geminiSttCooldownUntil = 0;
    return text || null;
  } catch (err) {
    const rawMsg = err instanceof Error ? err.message : String(err);
    const safeMsg = rawMsg.replace(/AIza[0-9A-Za-z_-]+/g, '[KEY]').slice(0, 300);
    console.warn('[STT] Gemini transcription unavailable:', safeMsg);
    if (
      /free tier is not available|billing|403|PERMISSION_DENIED|API_KEY_INVALID|GEMINI_KEY_MISSING|404|NOT_FOUND/i.test(
        safeMsg
      )
    ) {
      geminiSttCooldownUntil = Date.now() + GEMINI_STT_COOLDOWN_MS;
    }
    return null;
  }
}

let geminiRoleplayCooldownUntil = 0;
const GEMINI_ROLEPLAY_COOLDOWN_MS = 10 * 60 * 1000;

export async function evaluateTurkishRoleplayWithAi(params: {
  levelCode: string;
  speaker: string;
  promptTr: string;
  promptUz: string;
  answer: string;
  sampleRepliesTr: string[];
}): Promise<{
  score: number;
  levelLabelUz: string;
  feedbackUz: string;
  tipsUz: string[];
  bestSampleTr: string;
  bestSampleUz: string;
} | null> {
  if (!isGeminiConfigured() || Date.now() < geminiRoleplayCooldownUntil) {
    return null;
  }

  try {
    const ai = getAiClient();
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction:
        'Sen TÜRKÇE AKADEMİ platformasining mehribon va aniq turk tili oʻqituvchisisan. Oʻquvchining Mini-muloqot (rol oʻyini) savoliga bergan turkcha javobini darajasiga mos ravishda tekshir. Barcha tushuntirish va tavsiyalarni ravon oʻzbek tilida yoz. Agar xato boʻlsa, yumshoq tuzat va yaxshiroq tabiiy turkcha variantni ber.',
      input: [
        `Daraja: ${params.levelCode}`,
        `Suhbatdosh: ${params.speaker}`,
        `Savol (TR): ${params.promptTr}`,
        `Savol tarjimasi (UZ): ${params.promptUz}`,
        `Namuna javoblar: ${params.sampleRepliesTr.join(' | ')}`,
        `Oʻquvchi javobi: ${params.answer}`,
      ].join('\n'),
      generation_config: {
        thinking_level: 'low',
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            score: { type: 'integer', description: '0 dan 100 gacha baho' },
            levelLabelUz: {
              type: 'string',
              description: 'Qisqa baho yorligʻi: Aʼlo javob!, Yaxshi javob!, Yana biroz boyitish mumkin, yoki Qayta urinib koʻring',
            },
            feedbackUz: {
              type: 'string',
              description: 'Oʻzbek tilida 1-2 gaplik aniq va iliq tahlil',
            },
            tipsUz: {
              type: 'array',
              items: { type: 'string' },
              description: '1 dan 3 tagacha aniq amaliy tavsiya (oʻzbek tilida)',
            },
            bestSampleTr: {
              type: 'string',
              description: 'Oʻquvchi fikriga yaqin, eng tabiiy turkcha javob varianti',
            },
            bestSampleUz: {
              type: 'string',
              description: 'bestSampleTr ning oʻzbekcha tarjimasi',
            },
          },
          required: ['score', 'levelLabelUz', 'feedbackUz', 'tipsUz', 'bestSampleTr', 'bestSampleUz'],
        },
      },
      store: false,
    });

    const raw = interaction.output_text?.trim();
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      score?: number;
      levelLabelUz?: string;
      feedbackUz?: string;
      tipsUz?: string[];
      bestSampleTr?: string;
      bestSampleUz?: string;
    };
    if (
      typeof parsed.score !== 'number' ||
      !parsed.feedbackUz ||
      !parsed.bestSampleTr ||
      !parsed.bestSampleUz
    ) {
      return null;
    }
    geminiRoleplayCooldownUntil = 0;
    return {
      score: Math.max(0, Math.min(100, Math.round(parsed.score))),
      levelLabelUz: parsed.levelLabelUz?.trim() || 'Yaxshi javob!',
      feedbackUz: parsed.feedbackUz.trim(),
      tipsUz: Array.isArray(parsed.tipsUz)
        ? parsed.tipsUz.filter((t) => typeof t === 'string' && t.trim()).slice(0, 3)
        : [],
      bestSampleTr: parsed.bestSampleTr.trim(),
      bestSampleUz: parsed.bestSampleUz.trim(),
    };
  } catch (err) {
    const rawMsg = err instanceof Error ? err.message : String(err);
    const safeMsg = rawMsg.replace(/AIza[0-9A-Za-z_-]+/g, '[KEY]').slice(0, 300);
    console.warn('[ROLEPLAY] Gemini evaluation unavailable, using local evaluator:', safeMsg);
    if (
      /free tier is not available|billing|403|PERMISSION_DENIED|API_KEY_INVALID|GEMINI_KEY_MISSING|404|NOT_FOUND/i.test(
        safeMsg,
      )
    ) {
      geminiRoleplayCooldownUntil = Date.now() + GEMINI_ROLEPLAY_COOLDOWN_MS;
    }
    return null;
  }
}

export interface TranslatedLessonPayload {
  title: string;
  summary: string;
  category: string;
  grammarTitle: string;
  grammarExplanation: string;
  grammarExamples: Array<{ uz: string; noteUz?: string }>;
  vocabulary: Array<{ id: string; meaningUz: string; exampleUz: string }>;
  dialogue: string[];
  listeningTranslation: string;
}

export async function translateLessonWithGemini(
  lesson: Lesson,
  languageCode: string,
): Promise<TranslatedLessonPayload> {
  const ai = getAiClient();
  const targetLang = TUTOR_LANGUAGE_LABELS[languageCode] || TUTOR_LANGUAGE_LABELS.en;
  const isTurkishTarget = languageCode === 'tr';

  const grammarSystemInstruction = `You are a master Turkish language textbook editor translating a Turkish lesson from Uzbek into ${targetLang}.
STRICT RULES:
1. Preserve ALL Markdown structure EXACTLY: every "### ", "#### ", table pipe "| ... |", separator row "|---|---|", blockquote ">", numbered list, bullet list, **bold**, and *italic*.
2. Preserve ALL Turkish target words, sentences, letter names, and suffixes verbatim (e.g., dağ, değil, öğretmen, -lar, -ler, Ğ, Ş, Ç, İ, ı, ö, ü).
3. Translate all Uzbek explanations, headings, table headers, glosses, and grammar notes naturally into ${targetLang}.
4. Adapt pronunciation analogies and phonetic hints inside square brackets [...] so a ${targetLang} speaker immediately understands them.
5. ${isTurkishTarget ? 'Since the target language is Turkish, rewrite Uzbek explanations and definitions into clear, simple, natural Turkish suitable for Turkish learners.' : `Keep Turkish example phrases verbatim and translate their meanings into ${targetLang}.`}
6. Output ONLY the translated Markdown text with zero preamble or code fences.`;

  const structuredInput = JSON.stringify({
    titleUz: lesson.titleUz,
    summaryUz: lesson.summaryUz,
    categoryUz: lesson.categoryUz,
    grammarTitleUz: lesson.grammarTitleUz,
    grammarExamples: lesson.grammarExamples.map((e) => ({
      tr: e.tr,
      uz: e.uz,
      noteUz: e.noteUz || '',
    })),
    vocabulary: lesson.vocabulary.map((v) => ({
      id: v.id,
      wordTr: v.wordTr,
      meaningUz: v.meaningUz,
      exampleTr: v.exampleTr,
      exampleUz: v.exampleUz,
    })),
    dialogue: lesson.dialogue.map((d) => ({
      textTr: d.textTr,
      textUz: d.textUz,
    })),
    listeningTranslationUz: lesson.listeningTranslationUz,
  });

  const structuredSystemInstruction = `You translate structured Turkish-lesson companion fields from Uzbek into ${targetLang}.
Return valid JSON matching the exact schema.
RULES:
1. Keep the exact array lengths and exact vocabulary "id" values in the exact same order.
2. Never remove or corrupt Turkish words when referenced inside explanations/notes.
3. ${isTurkishTarget ? 'Since the target language is Turkish, rewrite Uzbek meanings, notes, and translations into clear, simple, natural Turkish definitions/paraphrases.' : `Translate every Uzbek meaning, note, summary, dialogue translation, and listening translation naturally into ${targetLang}.`}
4. If an input noteUz is empty, return an empty string.`;

  const [grammarInteraction, structuredInteraction] = await Promise.all([
    ai.interactions.create({
      model: 'gemini-helium',
      input: lesson.grammarExplanationUz,
      system_instruction: grammarSystemInstruction,
      generation_config: { thinking_level: 'low' },
      store: false,
    }),
    ai.interactions.create({
      model: 'gemini-helium',
      input: structuredInput,
      system_instruction: structuredSystemInstruction,
      generation_config: { thinking_level: 'low' },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            summary: { type: 'string' },
            category: { type: 'string' },
            grammarTitle: { type: 'string' },
            grammarExamples: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  uz: { type: 'string' },
                  noteUz: { type: 'string' },
                },
                required: ['uz', 'noteUz'],
              },
            },
            vocabulary: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  meaningUz: { type: 'string' },
                  exampleUz: { type: 'string' },
                },
                required: ['id', 'meaningUz', 'exampleUz'],
              },
            },
            dialogue: {
              type: 'array',
              items: { type: 'string' },
            },
            listeningTranslation: { type: 'string' },
          },
          required: [
            'title',
            'summary',
            'category',
            'grammarTitle',
            'grammarExamples',
            'vocabulary',
            'dialogue',
            'listeningTranslation',
          ],
        },
      },
      store: false,
    }),
  ]);

  const grammarMd = grammarInteraction.output_text?.trim();
  const structuredRaw = structuredInteraction.output_text?.trim();

  if (!grammarMd || !structuredRaw) {
    throw new Error('AI_EMPTY_RESPONSE');
  }

  const cleanedMd = grammarMd
    .replace(/^```(?:markdown|md)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  const parsed = JSON.parse(structuredRaw) as Partial<TranslatedLessonPayload>;

  return {
    title: typeof parsed.title === 'string' && parsed.title.trim() ? parsed.title.trim() : lesson.titleUz,
    summary: typeof parsed.summary === 'string' && parsed.summary.trim() ? parsed.summary.trim() : lesson.summaryUz,
    category: typeof parsed.category === 'string' && parsed.category.trim() ? parsed.category.trim() : lesson.categoryUz,
    grammarTitle:
      typeof parsed.grammarTitle === 'string' && parsed.grammarTitle.trim()
        ? parsed.grammarTitle.trim()
        : lesson.grammarTitleUz,
    grammarExplanation: cleanedMd || lesson.grammarExplanationUz,
    grammarExamples: lesson.grammarExamples.map((orig, idx) => {
      const trItem = Array.isArray(parsed.grammarExamples) ? parsed.grammarExamples[idx] : undefined;
      return {
        uz: typeof trItem?.uz === 'string' && trItem.uz.trim() ? trItem.uz.trim() : orig.uz,
        noteUz:
          typeof trItem?.noteUz === 'string' && trItem.noteUz.trim()
            ? trItem.noteUz.trim()
            : orig.noteUz,
      };
    }),
    vocabulary: lesson.vocabulary.map((orig, idx) => {
      const byId = Array.isArray(parsed.vocabulary)
        ? parsed.vocabulary.find((v) => v?.id === orig.id) || parsed.vocabulary[idx]
        : undefined;
      return {
        id: orig.id,
        meaningUz:
          typeof byId?.meaningUz === 'string' && byId.meaningUz.trim()
            ? byId.meaningUz.trim()
            : orig.meaningUz,
        exampleUz:
          typeof byId?.exampleUz === 'string' && byId.exampleUz.trim()
            ? byId.exampleUz.trim()
            : orig.exampleUz,
      };
    }),
    dialogue: lesson.dialogue.map((orig, idx) => {
      const line = Array.isArray(parsed.dialogue) ? parsed.dialogue[idx] : undefined;
      return typeof line === 'string' && line.trim() ? line.trim() : orig.textUz;
    }),
    listeningTranslation:
      typeof parsed.listeningTranslation === 'string' && parsed.listeningTranslation.trim()
        ? parsed.listeningTranslation.trim()
        : lesson.listeningTranslationUz,
  };
}

