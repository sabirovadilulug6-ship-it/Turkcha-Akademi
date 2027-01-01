import type { Lesson } from '../src/types/academy.ts';
import type { TranslatedLessonPayload } from './lesson-i18n.ts';

const GOOGLE_MT_LANG_MAP: Record<string, string> = {
  ru: 'ru',
  en: 'en',
  tg: 'tg',
  kaa: 'kk', // Google MT lacks kaa; translate uz->kk then transliterate to Karakalpak Latin
  kk: 'kk',
  az: 'az',
  tr: 'tr',
};

const TURKISH_COL_HEADER_RE =
  /^(turkcha|türkçe|turk|turk\s+nomi|turk\s+alifbosi|katta|kichik|büyük|küçük|harf|belgi|misol|misollar|namuna|so[ʻ'’`]?z|so[ʻ'’`]?zlar|gap|jumla|qo[ʻ'’`]?shimcha|affiks|ibora|iborasi|birikma|talaffuz|talaffuzi|o[ʻ'’`]?qilishi|o[ʻ'’`]?qish|savol|savoli|javob|javobi|dialog|shakl|ildiz|birlik|ko[ʻ'’`]?plik|turlanish|istisno|noto[ʻ'’`]?g[ʻ'’`]?ri|qolip|kundalik|professional|rasmiy|akademik|örnek|kalıp|kelime|ses|fonetik|ipa|ofitsiant|mijoz|ben|sen|o|biz|siz|onlar|fe[ʻ'’`]?l|bo[ʻ'’`]?lishli|bo[ʻ'’`]?lishsiz|so[ʻ'’`]?roq|qalin|ingichka|tartib|jo[ʻ'’`]?nalish|o[ʻ'’`]?rin-payt|chiqish|subyekt|obyekt|ibora|maqol)$/i;

const TURKISH_COL_PHRASE_RE =
  /(turkcha|türkçe|so[ʻ'’`]?z\s*\(turk|katta\s*\/\s*kichik|biznes\s+iborasi|kontekstual\s+misol|hr\s+savoli|to[ʻ'’`]?g[ʻ'’`]?ri\s+ko[ʻ'’`]?plik|istisno\s+so[ʻ'’`]?z|kundalik\s*\/\s*do[ʻ'’`]?stona|professional\s*\/\s*ish|rasmiy\s*\/\s*akademik|subyekt\s*\(|obyekt\s*\(|ben\s*\(|sen\s*\(|o\s*\(|biz\s*\(|siz\s*\(|onlar\s*\(|to[ʻ'’`]?g[ʻ'’`]?ridan-to[ʻ'’`]?g[ʻ'’`]?ri|bilvosita\s+gap|tayyor\s+misol|namuna\s+gap|tartib\s+son|keng\s+zamon|bo[ʻ'’`]?lishli\s*\(|bo[ʻ'’`]?lishsiz\s*\(|so[ʻ'’`]?roq\s*\(|unli\s+tugagan|undoshdan\s+keyin|unlidan\s+keyin|so[ʻ'’`]?roq\s+yuklamasi|asosiy\s+turkcha|tayyor\s+turkcha|huquqiy\s*\/\s*diplomatik|shartnoma\s+moddasi|rasmiy\s+qoliplar)/i;

const NON_VERBATIM_COL_RE =
  /(tarjima|ma[ʻ'’`]?no|izoh|qoida|vazifa|natija|tushuntir|o[ʻ'’`]?zbekcha|qachon|turi|guruh|holat|daraja|xususiyat|bosqich|lab\s+holati|qanday\s+talaffuz|nozik|farq|masofa|ta[ʻ'’`]?rif|misol\s+va\s+ma|misollar\s+va\s+ma)/i;

const TURKISH_PRONOUN_RE = /^(ben|sen|o|biz|siz|onlar|benim|senin|onun|bizim|sizin|onların)$/i;

function isSuffixListCell(text: string): boolean {
  const t = text.replace(/\*+/g, '').trim();
  if (!t || !t.includes('-')) return false;
  // Every slash/comma-separated part starts with '-' or '-(' and contains only Latin letters
  const parts = t.split(/\s*[/,]\s*/).filter(Boolean);
  return (
    parts.length > 0 &&
    parts.every((p) => /^-\(?[a-zçğıöşü]\)?[a-zçğıöşü’']*$/i.test(p.trim()))
  );
}

function isLikelyTurkishExampleCell(text: string): boolean {
  const t = text.trim();
  if (!t) return false;
  if (isSuffixListCell(t)) return true;
  // Pattern: *ev**im**, anne**m*** or al**ıyorum** (bold suffix inside word)
  if (/[a-zçğıöşü]\*\*[a-zçğıöşü]+\*\*/i.test(t) || /\*\*[a-zçğıöşü]+\*\*[a-zçğıöşü]/i.test(t)) {
    return true;
  }
  const plain = t.replace(/\*+/g, '').trim();
  if (TURKISH_PRONOUN_RE.test(plain.split(/\s+/)[0] || '')) return true;
  if (/[ğışçöüĞİŞÇÖÜ]/.test(plain.replace(/[og][ʻ'’`]/gi, '')) && !/[ʻ'’`]/.test(plain)) {
    return true;
  }
  return false;
}

const STANDALONE_TERMS: Record<string, Record<string, string>> = {
  unli: { ru: 'Гласная', en: 'Vowel', tg: 'Садонок', kaa: 'Dawıslı', kk: 'Дауысты', az: 'Sait', tr: 'Ünlü' },
  undosh: { ru: 'Согласная', en: 'Consonant', tg: 'Ҳамсадо', kaa: 'Dawıssız', kk: 'Дауыссыз', az: 'Samit', tr: 'Ünsüz' },
  'qalin unli': { ru: 'Твёрдая гласная', en: 'Back vowel', tg: 'Садоноки ғафс', kaa: 'Juwan dawıslı', kk: 'Жуан дауысты', az: 'Qalın sait', tr: 'Kalın ünlü' },
  'ingichka unli': { ru: 'Мягкая гласная', en: 'Front vowel', tg: 'Садоноки борик', kaa: 'Jińishke dawıslı', kk: 'Жіңішке дауысты', az: 'İncə sait', tr: 'İnce ünlü' },
  ha: { ru: 'Да', en: 'Yes', tg: 'Бале', kaa: 'Awa', kk: 'Иә', az: 'Bəli', tr: 'Evet' },
  'yoʻq': { ru: 'Нет', en: 'No', tg: 'Не', kaa: 'Yaq', kk: 'Жоқ', az: 'Xeyr', tr: 'Hayır' },
  "yo'q": { ru: 'Нет', en: 'No', tg: 'Не', kaa: 'Yaq', kk: 'Жоқ', az: 'Xeyr', tr: 'Hayır' },
};

const TRANSLATION_LABEL_RE =
  /^(\*{1,2})?(tarjimasi|o[ʻ'’`]?zbekcha\s+tarjimasi|o[ʻ'’`]?zbekchasi|ma[ʻ'’`]?nosi|izoh|izohi|tushuntirish|misol|diqqat|eslatma|muhim|maslahat|türkçe|turkcha)(\*{1,2})?:(\*{1,2})?\s*(.*)$/i;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Converts Kazakh Cyrillic (output of Google Translate `kk`) into clean,
 * readable Karakalpak Latin script (Qaraqalpaqsha).
 */
export function kazakhCyrillicToKarakalpakLatin(text: string): string {
  const map: Record<string, string> = {
    А: 'A', а: 'a',
    Ә: 'Á', ә: 'á',
    Б: 'B', б: 'b',
    В: 'V', в: 'v',
    Г: 'G', г: 'g',
    Ғ: 'Ǵ', ғ: 'ǵ',
    Д: 'D', д: 'd',
    Е: 'E', е: 'e',
    Ё: 'Yo', ё: 'yo',
    Ж: 'J', ж: 'j',
    З: 'Z', з: 'z',
    И: 'I', и: 'i',
    Й: 'Y', й: 'y',
    К: 'K', к: 'k',
    Қ: 'Q', қ: 'q',
    Л: 'L', л: 'l',
    М: 'M', м: 'm',
    Н: 'N', н: 'n',
    Ң: 'Ń', ң: 'ń',
    О: 'O', о: 'o',
    Ө: 'Ó', ө: 'ó',
    П: 'P', п: 'p',
    Р: 'R', р: 'r',
    С: 'S', с: 's',
    Т: 'T', т: 't',
    У: 'U', у: 'u',
    Ұ: 'U', ұ: 'u',
    Ү: 'Ú', ү: 'ú',
    Ф: 'F', ф: 'f',
    Х: 'X', х: 'x',
    Һ: 'H', һ: 'h',
    Ц: 'C', ц: 'c',
    Ч: 'Ch', ч: 'ch',
    Ш: 'Sh', ш: 'sh',
    Щ: 'Sh', щ: 'sh',
    Ъ: '', ъ: '',
    Ы: 'Í', ы: 'ı',
    І: 'I', і: 'i',
    Ь: '', ь: '',
    Э: 'E', э: 'e',
    Ю: 'Yu', ю: 'yu',
    Я: 'Ya', я: 'ya',
  };

  let out = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!;
    out += map[ch] !== undefined ? map[ch] : ch;
  }
  return out;
}

function postProcessForLanguage(text: string, languageCode: string): string {
  if (languageCode === 'kaa') {
    return kazakhCyrillicToKarakalpakLatin(text);
  }
  return text;
}

/**
 * Protects inline code spans (`...`), square-bracket pronunciations ([...]),
 * Turkish suffix tokens, bold/italic Turkish examples (including nested *ev**im***),
 * arrow letter rules (p → b), and quoted single letters so MT never mangles them.
 */
function protectInlineTokens(text: string): { masked: string; tokens: string[] } {
  const tokens: string[] = [];
  const stash = (match: string): string => {
    const idx = tokens.length;
    tokens.push(match);
    return `⟪${idx}⟫`;
  };

  let masked = text;

  // 1. Inline code spans and [pronunciation] hints
  masked = masked.replace(/(`[^`\n]+`|\[[^\][\n]{1,40}\])/g, stash);

  // 2. Letter/vowel group bold lists like **a, ı, o, u** / **p, ç, t, k → b, c, d, ğ**
  masked = masked.replace(
    /\*\*(?:[a-zçğıöşü](?:\s*[,/]\s*[a-zçğıöşü])+|\s*[a-zçğıöşü]\s*→\s*[a-zçğıöşü]\s*)\*\*/gi,
    stash,
  );

  // 3. Turkish suffix tokens (including short possessive suffixes -m, -n, -y, -ım, -sı, -mız, etc.)
  masked = masked.replace(
    /(?<![a-zA-ZçğıİöşüÇĞÖŞÜ0-9])-(?:\([a-z]\))?(?:mız|miz|muz|müz|nız|niz|nuz|nüz|ımız|imiz|umuz|ümüz|ınız|iniz|unuz|ünüz|ları|leri|lar|ler|dan|den|tan|ten|dır|dir|dur|dür|tır|tir|tur|tür|mış|miş|muş|müş|ıyor|iyor|uyor|üyor|yor|sız|siz|suz|süz|sı|si|su|sü|ım|im|um|üm|ın|in|un|ün|da|de|ta|te|lı|li|lu|lü|m|n|y|a|e|ı|i|u|ü)(?![a-zA-ZçğıİöşüÇĞÖŞÜ0-9])/gi,
    stash,
  );

  // 4. Bold Turkish pronouns/core particles like **benim**, **senin**, **onun**, **var**, **yok**, **su**, **n**, **y**
  masked = masked.replace(
    /\*\*(?:benim|senin|onun|bizim|sizin|onların|ben|sen|o|biz|siz|onlar|var|yok|var\s+mı|su|n|y|m|k|p|b|ç|c|t|d|ğ|ismim|şehrim|oğlum|fikrim|karnım|burnu|kitabım|kitabın|dolabı|ağacı|ilacınız|yoğurdu|kâğıdım|sokağı|köpeğimiz|ablası|çantasında)\*\*/gi,
    stash,
  );

  // 5. Quoted single Latin letters like "n", "y", "p"
  masked = masked.replace(/(["“«])[a-zçğıöşü](["”»])/gi, stash);

  // 6. Nested italic+bold Turkish tokens like *kita**p***, *is**i**m*, *ev**im**, anne**m***, *benim su**y**um*
  masked = masked.replace(
    /\*(?:[^*\n]*\*\*[^*\n]+\*\*[^*\n]*)+\*/g,
    (match) => {
      // Only mask when it looks Turkish (not Uzbek prose with oʻ/gʻ or multi-word Uzbek italic)
      const plain = match.replace(/\*+/g, '').replace(/[og][ʻ'’`]/gi, '');
      const hasUzbekMark = /[ʻ'’`]/.test(match);
      const isLongProse = plain.split(/\s+/).length > 7;
      if (isLongProse && !/[ğışçöüĞİŞÇÖÜ]/.test(plain)) return match;
      if (hasUzbekMark && !/[ğışçöüĞİŞÇÖÜ]/.test(plain)) return match;
      return stash(match);
    },
  );

  // 7. Single italic Turkish words/phrases containing Turkish diacritics or arrows
  masked = masked.replace(
    /\*[^*\n]{1,60}(?:[ğışçöüĞİŞÇÖÜ]|→|↔)[^*\n]{0,60}\*/gi,
    (match) => {
      if (match.includes('⟪')) return match;
      const cleaned = match.replace(/[og][ʻ'’`]/gi, '');
      if (!/[ğışçöüĞİŞÇÖÜ→↔]/.test(cleaned)) return match;
      return stash(match);
    },
  );

  return { masked, tokens };
}

function restoreInlineTokens(text: string, tokens: string[]): string {
  let out = text;
  if (tokens.length > 0) {
    // Repeat once in case a protected token itself contains nothing nested, handle MT whitespace/casing
    out = out.replace(/⟪\s*(\d+)\s*⟫/g, (_whole, numStr) => {
      const idx = Number(numStr);
      return Number.isInteger(idx) && tokens[idx] !== undefined ? tokens[idx]! : '';
    });
  }
  // Never leak stray token markers into rendered lesson text if MT altered brackets
  return out
    .replace(/[⟪⟫]/g, '')
    .replace(/\s+([.,;:!?])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&nbsp;/gi, ' ')
    .replace(/&quot;/gi, '"')
    .replace(/&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&');
}

async function fetchClients5Post(text: string, tl: string): Promise<string> {
  const body = new URLSearchParams({
    client: 'dict-chrome-ex',
    sl: 'uz',
    tl,
    q: text,
  });
  const res = await fetch('https://clients5.google.com/translate_a/t', {
    method: 'POST',
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
      Accept: 'application/json,text/plain,*/*',
    },
    body: body.toString(),
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) {
    throw new Error(`CLIENTS5_MT_HTTP_${res.status}`);
  }
  const data = (await res.json()) as unknown;
  if (Array.isArray(data) && typeof data[0] === 'string') {
    return data[0];
  }
  if (Array.isArray(data) && Array.isArray(data[0]) && typeof data[0][0] === 'string') {
    return (data[0] as unknown[]).map((c) => (typeof c === 'string' ? c : '')).join('');
  }
  throw new Error('CLIENTS5_MT_BAD_RESPONSE');
}

async function fetchGtxGet(text: string, tl: string): Promise<string> {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=uz&tl=${encodeURIComponent(tl)}&dt=t&q=${encodeURIComponent(text)}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      Accept: 'application/json,text/plain,*/*',
    },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) {
    throw new Error(`GOOGLE_MT_HTTP_${res.status}`);
  }
  const data = (await res.json()) as unknown;
  if (!Array.isArray(data) || !Array.isArray(data[0])) {
    throw new Error('GOOGLE_MT_BAD_RESPONSE');
  }
  return (data[0] as unknown[])
    .map((chunk) => (Array.isArray(chunk) && typeof chunk[0] === 'string' ? chunk[0] : ''))
    .join('');
}

async function fetchMyMemorySingle(text: string, tl: string): Promise<string> {
  const contact = (process.env.MYMEMORY_CONTACT_EMAIL || 'support@turkceakademi.app').trim();
  const url =
    `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}` +
    `&langpair=uz|${encodeURIComponent(tl)}` +
    (contact ? `&de=${encodeURIComponent(contact)}` : '');
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      Accept: 'application/json',
    },
    signal: AbortSignal.timeout(12000),
  });
  if (res.status === 429) {
    throw new Error('MYMEMORY_HTTP_429');
  }
  if (!res.ok) {
    throw new Error(`MYMEMORY_HTTP_${res.status}`);
  }
  const data = (await res.json()) as {
    responseStatus?: number;
    quotaFinished?: boolean;
    responseData?: { translatedText?: string };
    responseDetails?: string;
  };
  if (data.quotaFinished || data.responseStatus === 429) {
    throw new Error('MYMEMORY_HTTP_429');
  }
  const raw = data.responseData?.translatedText;
  if (typeof raw !== 'string' || !raw.trim()) {
    throw new Error(`MYMEMORY_BAD_${data.responseStatus ?? 'ERR'}`);
  }
  if (/MYMEMORY WARNING:/i.test(raw)) {
    throw new Error('MYMEMORY_HTTP_429');
  }
  return decodeHtmlEntities(raw).replace(/\r\n/g, '\n');
}

function splitByUtf8Bytes(text: string, maxBytes: number): string[] {
  if (Buffer.byteLength(text, 'utf8') <= maxBytes) return [text];

  // First try splitting on paragraph/double-newline boundaries
  const blocks = text.split('\n\n');
  if (blocks.length > 1) {
    const out: string[] = [];
    let current = '';
    for (const block of blocks) {
      const cand = current ? `${current}\n\n${block}` : block;
      if (Buffer.byteLength(cand, 'utf8') <= maxBytes) {
        current = cand;
      } else {
        if (current) out.push(current);
        if (Buffer.byteLength(block, 'utf8') <= maxBytes) {
          current = block;
        } else {
          out.push(...splitByUtf8Bytes(block, maxBytes));
          current = '';
        }
      }
    }
    if (current) out.push(current);
    return out;
  }

  // Fallback: split by sentence or word boundary inside a single oversized segment
  const words = text.split(' ');
  const out: string[] = [];
  let line = '';
  for (const w of words) {
    const cand = line ? `${line} ${w}` : w;
    if (Buffer.byteLength(cand, 'utf8') <= maxBytes) {
      line = cand;
    } else {
      if (line) out.push(line);
      line = w;
    }
  }
  if (line) out.push(line);
  return out;
}

async function fetchMyMemoryChunked(text: string, tl: string): Promise<string> {
  // MyMemory enforces ~500 byte limit per request; stay safely under 420 bytes
  if (Buffer.byteLength(text, 'utf8') <= 420) {
    return fetchMyMemorySingle(text, tl);
  }
  const paragraphs = text.split('\n\n');
  if (paragraphs.length > 1) {
    const groups: string[] = [];
    let cur = '';
    for (const p of paragraphs) {
      const cand = cur ? `${cur}\n\n${p}` : p;
      if (Buffer.byteLength(cand, 'utf8') <= 420) {
        cur = cand;
      } else {
        if (cur) groups.push(cur);
        cur = p;
      }
    }
    if (cur) groups.push(cur);

    const translatedGroups: string[] = [];
    for (let i = 0; i < groups.length; i++) {
      const g = groups[i]!;
      if (Buffer.byteLength(g, 'utf8') <= 420) {
        translatedGroups.push(await fetchMyMemorySingle(g, tl));
      } else {
        const pieces = splitByUtf8Bytes(g, 420);
        const pieceOuts: string[] = [];
        for (const pc of pieces) {
          pieceOuts.push(await fetchMyMemorySingle(pc, tl));
          await sleep(100);
        }
        translatedGroups.push(pieceOuts.join(' '));
      }
      if (i < groups.length - 1) await sleep(100);
    }
    return translatedGroups.join('\n\n');
  }

  const pieces = splitByUtf8Bytes(text, 420);
  const pieceOuts: string[] = [];
  for (let i = 0; i < pieces.length; i++) {
    pieceOuts.push(await fetchMyMemorySingle(pieces[i]!, tl));
    if (i < pieces.length - 1) await sleep(100);
  }
  return pieceOuts.join(' ');
}

let googleMtCooldownUntil = 0;
const GOOGLE_MT_COOLDOWN_MS = 10 * 60 * 1000;
const segmentCache = new Map<string, string>();
const SEGMENT_CACHE_MAX = 4000;

function getSegmentCached(key: string): string | undefined {
  return segmentCache.get(key);
}

function setSegmentCached(key: string, val: string): void {
  if (segmentCache.size >= SEGMENT_CACHE_MAX) {
    const oldest = segmentCache.keys().next().value;
    if (oldest) segmentCache.delete(oldest);
  }
  segmentCache.set(key, val);
}

async function fetchGoogleMtRaw(text: string, targetLang: string): Promise<string> {
  const tl = GOOGLE_MT_LANG_MAP[targetLang] || 'en';
  let lastErr: unknown;

  // Tier 1: Google Translate (gtx / clients5) when not in 429 cooldown
  if (Date.now() >= googleMtCooldownUntil) {
    const gProviders =
      text.length > 1800
        ? [() => fetchClients5Post(text, tl), () => fetchGtxGet(text, tl)]
        : [() => fetchGtxGet(text, tl), () => fetchClients5Post(text, tl)];

    for (const run of gProviders) {
      try {
        return await run();
      } catch (err) {
        lastErr = err;
        const msg = err instanceof Error ? err.message : '';
        if (/429/.test(msg)) {
          googleMtCooldownUntil = Date.now() + GOOGLE_MT_COOLDOWN_MS;
          console.warn('[TRANSLATE] Google MT 429 detected, cooling down 10m and switching to MyMemory');
          break;
        }
      }
    }
  }

  // Tier 2: MyMemory API (reliable fallback with byte-safe splitting & HTML decoding)
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      return await fetchMyMemoryChunked(text, tl);
    } catch (err) {
      lastErr = err;
      if (attempt === 0) await sleep(500);
    }
  }

  throw lastErr instanceof Error ? lastErr : new Error('MT_UNAVAILABLE');
}

function shouldSkipTranslation(text: string): boolean {
  const t = text.trim();
  if (!t) return true;
  if (!/[a-zA-ZçğıİöşüÇĞÖŞÜʻ'’а-яА-Я]/.test(t)) return true;
  if (/^[\d\s.,;:!?()[\]{}<>/\\|+\-*=~^_@#%&–—→←•·]+$/.test(t)) return true;
  return false;
}

/**
 * Translates an array of Uzbek segments into targetLang while guaranteeing
 * 1:1 index alignment (falls back to splitting chunks if line count shifts).
 */
export async function translateSegments(segments: string[], targetLang: string): Promise<string[]> {
  if (segments.length === 0) return [];
  const results = segments.slice();

  const translatableIndices: number[] = [];
  const maskedTexts: string[] = [];
  const tokenLists: string[][] = [];

  for (let i = 0; i < segments.length; i++) {
    const raw = segments[i]!;
    if (shouldSkipTranslation(raw)) continue;
    const glossaryKey = raw.replace(/\*+/g, '').trim().toLowerCase();
    const glossaryHit = STANDALONE_TERMS[glossaryKey]?.[targetLang];
    if (glossaryHit) {
      results[i] = glossaryHit;
      continue;
    }
    const cacheKey = `${targetLang}:${raw.trim()}`;
    const cachedHit = getSegmentCached(cacheKey);
    if (cachedHit) {
      results[i] = cachedHit;
      continue;
    }
    const { masked, tokens } = protectInlineTokens(raw);
    translatableIndices.push(i);
    maskedTexts.push(masked);
    tokenLists.push(tokens);
  }

  if (translatableIndices.length === 0) return results;

  const translateChunk = async (start: number, end: number): Promise<void> => {
    const slice = maskedTexts.slice(start, end);
    if (slice.length === 0) return;

    if (slice.length === 1) {
      const idx = translatableIndices[start]!;
      const rawOut = await fetchGoogleMtRaw(slice[0]!, targetLang);
      const restored = restoreInlineTokens(rawOut.trim(), tokenLists[start]!);
      const finalVal = postProcessForLanguage(restored || segments[idx]!, targetLang);
      results[idx] = finalVal;
      if (finalVal && finalVal !== segments[idx]) {
        setSegmentCached(`${targetLang}:${segments[idx]!.trim()}`, finalVal);
      }
      return;
    }

    const payload = slice.join('\n\n');
    const rawOut = await fetchGoogleMtRaw(payload, targetLang);
    const parts = rawOut.split(/\n{2,}/);

    if (parts.length === slice.length) {
      for (let j = 0; j < slice.length; j++) {
        const globalPos = start + j;
        const idx = translatableIndices[globalPos]!;
        const restored = restoreInlineTokens((parts[j] ?? '').trim(), tokenLists[globalPos]!);
        const finalVal = postProcessForLanguage(restored || segments[idx]!, targetLang);
        results[idx] = finalVal;
        if (finalVal && finalVal !== segments[idx]) {
          setSegmentCached(`${targetLang}:${segments[idx]!.trim()}`, finalVal);
        }
      }
      return;
    }

    // Fallback: split chunk in half to preserve exact 1:1 alignment
    const mid = start + Math.floor((end - start) / 2);
    await translateChunk(start, mid);
    await sleep(120);
    await translateChunk(mid, end);
  };

  // Larger chunks (~2800 chars, max 36 segments) minimize HTTP calls and avoid 429 limits
  const ranges: Array<[number, number]> = [];
  let cursor = 0;
  while (cursor < maskedTexts.length) {
    let charCount = 0;
    let end = cursor;
    while (end < maskedTexts.length && end - cursor < 36) {
      const nextLen = maskedTexts[end]!.length + 2;
      if (end > cursor && charCount + nextLen > 2800) break;
      charCount += nextLen;
      end++;
    }
    ranges.push([cursor, end]);
    cursor = end;
  }

  // Execute chunks sequentially with gentle spacing for rock-solid reliability
  for (let i = 0; i < ranges.length; i++) {
    const [s, e] = ranges[i]!;
    await translateChunk(s, e);
    if (i < ranges.length - 1) {
      await sleep(120);
    }
  }

  return results;
}

function isSeparatorRow(trimmed: string): boolean {
  return /^\|?(\s*:?-{2,}:?\s*\|)+\s*:?-{2,}:?\s*\|?$/.test(trimmed);
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());
}

function hasTurkishDiacriticOrLabel(text: string): boolean {
  // Check Turkish-specific characters (ğ, ş, ı, ç, ö, ü) excluding common Uzbek latin oʻ/gʻ
  const cleaned = text.replace(/[og][ʻ'’`]/gi, '');
  if (/[ğışçöüĞİŞÇÖÜ]/.test(cleaned)) return true;
  if (/^\*{0,2}(türkçe|turkcha)\*{0,2}:/i.test(text.trim())) return true;
  return false;
}

interface MarkdownSlot {
  segmentIndex: number;
  apply: (translated: string) => void;
}

/**
 * Translates Markdown grammar explanations while strictly preserving:
 * - Headings (`###`, `####`), blockquotes (`>`), bullets (`- `), numbered lists, indented sub-lines
 * - Tables (`| ... |`) with automatic detection of Turkish vs Explanation columns
 * - Turkish example sentences that are followed by `*Tarjimasi:* ...`
 * - Inline bold/italic markers (`**...**`, `*...*`) and `[pronunciation]` hints
 */
async function translateGrammarMarkdown(
  markdown: string,
  targetLang: string,
): Promise<string> {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const segmentsToTranslate: string[] = [];
  const lineBuilders: Array<() => string> = [];

  const enqueue = (text: string, onDone: (val: string) => void): void => {
    const idx = segmentsToTranslate.length;
    segmentsToTranslate.push(text);
    slots.push({ segmentIndex: idx, apply: onDone });
  };

  const slots: MarkdownSlot[] = [];
  const deferredCells: Array<() => void> = [];

  let i = 0;
  while (i < lines.length) {
    const rawLine = lines[i]!;
    const trimmed = rawLine.trim();

    if (!trimmed) {
      lineBuilders.push(() => '');
      i++;
      continue;
    }

    // Markdown table block
    if (trimmed.startsWith('|') && i + 1 < lines.length && isSeparatorRow(lines[i + 1]!.trim())) {
      const headerCells = splitTableRow(trimmed);
      const separatorRaw = lines[i + 1]!.trim();

      // Peek all rows in this table so we can auto-detect Turkish columns by both header & cell content
      const tableRows: string[][] = [];
      let peek = i + 2;
      while (peek < lines.length && lines[peek]!.trim().startsWith('|')) {
        tableRows.push(splitTableRow(lines[peek]!.trim()));
        peek++;
      }

      // Determine which columns hold Turkish examples/pronunciations/affixes vs Uzbek meanings
      const keepVerbatimCol = headerCells.map((h, ci) => {
        const plain = h.replace(/\*+/g, '').trim();
        const beforeColon = plain.split(':')[0]!.trim();
        if (NON_VERBATIM_COL_RE.test(beforeColon)) {
          return false;
        }
        const firstToken = beforeColon
          .split(/[\s/(]/)[0]!
          .replace(/[:;,!?'"“”«»]+$/g, '');
        if (TURKISH_COL_HEADER_RE.test(firstToken) || TURKISH_COL_PHRASE_RE.test(plain)) {
          return true;
        }
        // Content-based check: if >=60% of rows look like Turkish examples/suffixes/pronouns
        const nonEmpty = tableRows
          .map((r) => (r[ci] ?? '').trim())
          .filter((c) => c.length > 0);
        if (nonEmpty.length >= 2) {
          const trCount = nonEmpty.filter((c) => isLikelyTurkishExampleCell(c)).length;
          if (trCount / nonEmpty.length >= 0.6) return true;
        }
        return false;
      });

      const outHeader = headerCells.slice();
      headerCells.forEach((h, ci) => {
        // Keep Turkish example words after ":" in header verbatim, e.g. "Misollar: *ev* / *anne* / *göz* / *araba*"
        const colonIdx = h.indexOf(':');
        if (colonIdx > 0 && /\*[^*\n]+\*/.test(h.slice(colonIdx + 1))) {
          const labelPart = h.slice(0, colonIdx).trim();
          const trExamplesTail = h.slice(colonIdx + 1).trim();
          if (labelPart) {
            enqueue(labelPart, (v) => {
              outHeader[ci] = `${v.replace(/:+$/, '').trim()}: ${trExamplesTail}`;
            });
            return;
          }
        }
        // Keep standalone Turkish bold pronouns in table headers verbatim, e.g. "**ben** (men)"
        const hdrGloss = h.match(/^(\*\*[^*\n]+\*\*|\*[^*\n]+\*)\s*\(([^)]+)\)$/);
        if (hdrGloss && isLikelyTurkishExampleCell(hdrGloss[1]!)) {
          const trHead = hdrGloss[1]!;
          enqueue(hdrGloss[2]!, (v) => {
            outHeader[ci] = `${trHead} (${v})`;
          });
          return;
        }
        if (isSuffixListCell(h) || /^\*\*(?:ben|sen|o|biz|siz|onlar)\*\*$/i.test(h.trim())) {
          return;
        }
        enqueue(h, (v) => {
          outHeader[ci] = v;
        });
      });
      lineBuilders.push(() => `| ${outHeader.join(' | ')} |`);
      lineBuilders.push(() => separatorRaw);

      for (const rowCells of tableRows) {
        const outRow = headerCells.map((_, ci) => rowCells[ci] ?? '');
        outRow.forEach((cell, ci) => {
          const ct = cell.trim();
          if (!ct) return;

          // Always preserve bracket-only IPA/pronunciation cells and suffix-only cells
          const isBracketOnly = /^\[[^\]]+\]$/.test(ct);
          // Protect standalone alphabet/letter cells like "**Ç ç**", "**Ğ ğ**", "**I ı**", "**İ i**"
          const isLetterPairCell =
            /^\*{0,2}[A-ZÇĞİÖŞÜa-zçğıöşü]{1,2}(\s+[A-ZÇĞİÖŞÜa-zçğıöşü]{1,2})?\*{0,2}$/.test(ct) &&
            !/^(ha|yo|va|ki|bu|u)$/i.test(ct.replace(/\*+/g, ''));
          if (isBracketOnly || isLetterPairCell || isSuffixListCell(ct)) return;

          // If cell is a Turkish token + parenthesized Uzbek gloss (e.g. "**benim** (mening)", "*ev* (uy)", "*okumak* (oʻqigan...)"),
          // keep the Turkish word 100% verbatim and translate ONLY the gloss inside parentheses!
          const trGlossMatch = ct.match(/^(\*{1,3}[^*\n]+\*{1,3})\s*\(([^)]+)\)$/);
          if (trGlossMatch && isLikelyTurkishExampleCell(trGlossMatch[1]!)) {
            const trWord = trGlossMatch[1]!;
            enqueue(trGlossMatch[2]!, (v) => {
              outRow[ci] = `${trWord} (${v})`;
            });
            return;
          }

          const shouldKeep =
            keepVerbatimCol[ci] && !/^(masalan|e'tibor|eslatma|muhim|yoʻq|bor|ha|yo'q)/i.test(ct);
          if (shouldKeep) return;

          // Preserve Turkish italic examples before em-dash inside cells, e.g. "*dağ* [daa] — togʻ; *değil* [deyil] — emas"
          if (ct.includes('—') && /\*[^*\n]+\*/.test(ct)) {
            const subParts = ct.split(/\s*;\s*/);
            const builtSubs = subParts.slice();
            let matchedAny = false;
            subParts.forEach((sp, si) => {
              const m = sp.match(/^(\*[^*\n]+\*(?:\s*\[[^\]]+\])?)\s*(—)\s*(.+)$/);
              if (m) {
                matchedAny = true;
                const trWord = m[1]!;
                enqueue(m[3]!, (v) => {
                  builtSubs[si] = `${trWord} — ${v}`;
                });
              } else if (sp.trim()) {
                enqueue(sp, (v) => {
                  builtSubs[si] = v;
                });
              }
            });
            if (matchedAny) {
              deferredCells.push(() => {
                outRow[ci] = builtSubs.join('; ');
              });
              return;
            }
          }

          enqueue(cell, (v) => {
            outRow[ci] = v;
          });
        });
        const captured = outRow;
        lineBuilders.push(() => `| ${captured.join(' | ')} |`);
      }
      i = peek;
      continue;
    }

    // Look ahead: if next non-empty line is an indented `*Tarjimasi:*`, keep Turkish content intact
    const nextRaw = i + 1 < lines.length ? lines[i + 1]! : '';
    const nextIsTranslationSub =
      /^\s+/.test(nextRaw) && /\*{1,2}(tarjimasi|o[ʻ'’`]?zbekcha\s+tarjimasi)\*{0,2}:/i.test(nextRaw.trim());

    // Prefix detection (indentation, headings, blockquotes, bullets, numbered lists)
    const indentMatch = rawLine.match(/^(\s*)/);
    const leadingIndent = indentMatch ? indentMatch[1]! : '';
    let prefix = leadingIndent;
    let body = trimmed;

    if (trimmed.startsWith('#### ')) {
      prefix = `${leadingIndent}#### `;
      body = trimmed.slice(5);
    } else if (trimmed.startsWith('### ')) {
      prefix = `${leadingIndent}### `;
      body = trimmed.slice(4);
    } else if (trimmed.startsWith('> ')) {
      prefix = `${leadingIndent}> `;
      body = trimmed.slice(2);
    } else if (trimmed.startsWith('>')) {
      prefix = `${leadingIndent}> `;
      body = trimmed.slice(1).trim();
    } else if (trimmed.startsWith('- ')) {
      prefix = `${leadingIndent}- `;
      body = trimmed.slice(2);
    } else if (/^\d+\.\s+/.test(trimmed)) {
      const m = trimmed.match(/^(\d+\.\s+)(.*)$/)!;
      prefix = `${leadingIndent}${m[1]}`;
      body = m[2]!;
    }

    // Special case: line is a Turkish sentence preceding `*Tarjimasi:*`
    if (nextIsTranslationSub && body.includes(':')) {
      const colonIdx = body.indexOf(':');
      const head = body.slice(0, colonIdx + 1);
      const tail = body.slice(colonIdx + 1).trim();
      if (hasTurkishDiacriticOrLabel(tail) || hasTurkishDiacriticOrLabel(head)) {
        // Keep Turkish sentence verbatim, only translate non-Turkish head label if needed
        let outHead = head;
        const headClean = head.replace(/\*+/g, '').replace(/:$/, '').trim();
        const isTurkishTag = /^(türkçe|turkcha)$/i.test(headClean);
        if (!isTurkishTag && !/ali kuşçu|yunus emre|mimar sinan|ali şîr nevâî/i.test(headClean)) {
          // Leave proper names & Turkish headings intact, keep tail verbatim
          outHead = head;
        }
        if (isTurkishTag) {
          outHead = '**Türkçe:**';
        }
        const capturedHead = outHead;
        const capturedTail = tail;
        const capturedPrefix = prefix;
        lineBuilders.push(() => `${capturedPrefix}${capturedHead} ${capturedTail}`);
        i++;
        continue;
      }
    }

    // Special case: pure Turkish sentence prefixed by **Türkçe:** or followed by `*Tarjimasi:*`
    if (nextIsTranslationSub && hasTurkishDiacriticOrLabel(body)) {
      const capturedPrefix = prefix;
      const capturedBody = body;
      lineBuilders.push(() => `${capturedPrefix}${capturedBody}`);
      i++;
      continue;
    }

    // Special case: labeled line like `  *Tarjimasi:* ...` or `**Oʻzbekcha tarjimasi:** ...`
    const labelMatch = body.match(TRANSLATION_LABEL_RE);
    if (labelMatch) {
      const openWrap = labelMatch[1] || '';
      const rawLabel = labelMatch[2] || '';
      const closeWrap = labelMatch[3] || openWrap;
      const afterColonWrap = labelMatch[4] || '';
      const rest = labelMatch[5] || '';
      const isTurkishLabel = /^(türkçe|turkcha)$/i.test(rawLabel.trim());

      if (isTurkishLabel) {
        // Keep Turkish sentence after `**Türkçe:**` verbatim!
        const capturedPrefix = prefix;
        const capturedBody = body;
        lineBuilders.push(() => `${capturedPrefix}${capturedBody}`);
        i++;
        continue;
      }

      const displayLabel = /^o[ʻ'’`]?zbekcha/i.test(rawLabel) ? 'Tarjimasi' : rawLabel;
      let outLabel = displayLabel;
      let outRest = rest;
      enqueue(displayLabel, (v) => {
        outLabel = v.replace(/:+$/, '').trim();
      });
      if (rest.trim()) {
        enqueue(rest, (v) => {
          outRest = v;
        });
      }
      const capturedPrefix = prefix;
      lineBuilders.push(() => {
        const labelPart = afterColonWrap
          ? `${openWrap}${outLabel}:${afterColonWrap}`
          : `${openWrap}${outLabel}${closeWrap}:`;
        return `${capturedPrefix}${labelPart}${outRest ? ` ${outRest}` : ''}`;
      });
      i++;
      continue;
    }

    // Special case: minimal pair line `- *kır* (dala) ↔ *kir* (kir)` — keep Turkish words verbatim
    const pairMatch = body.match(/^(\*[^*\n]+\*)\s*\(([^)]+)\)\s*↔\s*(\*[^*\n]+\*)\s*\(([^)]+)\)(.*)$/);
    if (pairMatch) {
      const w1 = pairMatch[1]!;
      const w2 = pairMatch[3]!;
      let g1 = pairMatch[2]!;
      let g2 = pairMatch[4]!;
      let tail = pairMatch[5] || '';
      enqueue(g1, (v) => { g1 = v; });
      enqueue(g2, (v) => { g2 = v; });
      if (tail.trim()) {
        enqueue(tail.trim(), (v) => { tail = ` ${v}`; });
      }
      const capturedPrefix = prefix;
      lineBuilders.push(() => `${capturedPrefix}${w1} (${g1}) ↔ ${w2} (${g2})${tail}`);
      i++;
      continue;
    }

    // Special case: wrong vs right comparison `**Notoʻgʻri:** *Istanbul'a* → **Toʻgʻri:** **İstanbul’a** (note)`
    const cmpMatch = body.match(/^\*\*(Noto[ʻ'’`]?g[ʻ'’`]?ri):\*\*\s*(\*[^*\n]+\*)\s*→\s*\*\*(To[ʻ'’`]?g[ʻ'’`]?ri):\*\*\s*(\*\*[^*\n]+\*\*)(?:\s*\(([^)]+)\))?(.*)$/i);
    if (cmpMatch) {
      let lblWrong = cmpMatch[1]!;
      const wrongTr = cmpMatch[2]!;
      let lblRight = cmpMatch[3]!;
      const rightTr = cmpMatch[4]!;
      let note = cmpMatch[5] || '';
      const restTail = cmpMatch[6] || '';
      enqueue(lblWrong, (v) => { lblWrong = v.replace(/:+$/, '').trim(); });
      enqueue(lblRight, (v) => { lblRight = v.replace(/:+$/, '').trim(); });
      if (note.trim()) {
        enqueue(note, (v) => { note = v; });
      }
      const capturedPrefix = prefix;
      lineBuilders.push(() =>
        `${capturedPrefix}**${lblWrong}:** ${wrongTr} → **${lblRight}:** ${rightTr}${note ? ` (${note})` : ''}${restTail}`,
      );
      i++;
      continue;
    }

    // Special case: wrong vs right comparison with ❌ / ✅ — keep ALL Turkish forms verbatim, translate only (note)
    const emojiCmpMatch = body.match(/^(.*?❌\s*→\s*[^(\n]+✅)(?:\s*\(([^)]+)\))?(.*)$/);
    if (emojiCmpMatch) {
      const trPart = emojiCmpMatch[1]!.trim();
      let note = emojiCmpMatch[2] || '';
      const restTail = emojiCmpMatch[3] || '';
      if (note.trim()) {
        enqueue(note, (v) => { note = v; });
      }
      const capturedPrefix = prefix;
      lineBuilders.push(() => `${capturedPrefix}${trPart}${note ? ` (${note})` : ''}${restTail}`);
      i++;
      continue;
    }

    // Special case: Turkish example sentence followed by parenthesized translation: `- *Benim iki kardeşim **var**.* (Mening...)`
    const exampleWithGlossMatch = body.match(/^(\*(?:[^*\n]|\*\*[^*\n]+\*\*)+\*)\s*\(([^)]+)\)\s*$/);
    if (exampleWithGlossMatch && (prefix.includes('- ') || prefix.includes('> '))) {
      const trSent = exampleWithGlossMatch[1]!;
      let gloss = exampleWithGlossMatch[2]!;
      enqueue(gloss, (v) => { gloss = v; });
      const capturedPrefix = prefix;
      lineBuilders.push(() => `${capturedPrefix}${trSent} (${gloss})`);
      i++;
      continue;
    }

    // Special case: pipe-separated morphological rule pairs like `*kita**p*** + *ım* → **kitabım** (mening kitobim) | *dolap* → **dolabı** (shkafi)`
    if (body.includes('→') && body.includes('(') && !body.includes('❌')) {
      const segs = body.split(/\s*\|\s*/);
      const allArrowGloss = segs.every((s) => /^(.*→\s*[^(\n]+?)\s*\(([^)]+)\)\s*$/.test(s.trim()));
      if (allArrowGloss && segs.length > 0) {
        const builtSegs = segs.map((s) => s.trim());
        segs.forEach((s, si) => {
          const m = s.trim().match(/^(.*→\s*[^(\n]+?)\s*\(([^)]+)\)\s*$/);
          if (m) {
            const trRule = m[1]!.trim();
            enqueue(m[2]!, (v) => {
              builtSegs[si] = `${trRule} (${v})`;
            });
          }
        });
        const capturedPrefix = prefix;
        lineBuilders.push(() => `${capturedPrefix}${builtSegs.join(' | ')}`);
        i++;
        continue;
      }
    }

    // Special case: vocab list line with **Label:** *tr* (uz), *tr2* (uz2)...
    const boldVocabListMatch = body.match(/^\*\*([^*\n]+)\*\*:\s+(.+)$/);
    if (boldVocabListMatch) {
      const leadRaw = boldVocabListMatch[1]!;
      const restRaw = boldVocabListMatch[2]!;
      const commaParts = restRaw.replace(/\.$/, '').split(/\s*,\s*/);
      const allItalicGloss =
        commaParts.length >= 2 &&
        commaParts.every((p) => /^\*[^*\n]+\*\s*\([^)]+\)$/.test(p.trim()));
      if (allItalicGloss) {
        let outLead = leadRaw;
        enqueue(leadRaw, (v) => { outLead = v.replace(/:+$/, '').trim(); });
        const builtItems = commaParts.slice();
        commaParts.forEach((p, pi) => {
          const m = p.trim().match(/^(\*[^*\n]+\*)\s*\(([^)]+)\)$/);
          if (m) {
            const trWord = m[1]!;
            enqueue(m[2]!, (v) => {
              builtItems[pi] = `${trWord} (${v})`;
            });
          }
        });
        const endsDot = restRaw.trim().endsWith('.');
        const capturedPrefix = prefix;
        lineBuilders.push(() => `${capturedPrefix}**${outLead}:** ${builtItems.join(', ')}${endsDot ? '.' : ''}`);
        i++;
        continue;
      }
    }

    // Normal line with optional **bold lead-in:** `**Title:** text`
    const boldLeadMatch = body.match(/^\*\*([^*\n]+)\*\*:\s+(.+)$/);
    if (boldLeadMatch) {
      let outLead = boldLeadMatch[1]!;
      let outRest = boldLeadMatch[2]!;
      enqueue(boldLeadMatch[1]!, (v) => {
        outLead = v.replace(/:+$/, '').trim();
      });
      enqueue(boldLeadMatch[2]!, (v) => {
        outRest = v;
      });
      const capturedPrefix = prefix;
      lineBuilders.push(() => `${capturedPrefix}**${outLead}:** ${outRest}`);
      i++;
      continue;
    }

    let outBody = body;
    enqueue(body, (v) => {
      outBody = v;
    });
    const capturedPrefix = prefix;
    lineBuilders.push(() => `${capturedPrefix}${outBody}`);
    i++;
  }

  const translatedResults = await translateSegments(segmentsToTranslate, targetLang);
  for (const slot of slots) {
    slot.apply(translatedResults[slot.segmentIndex] ?? segmentsToTranslate[slot.segmentIndex]!);
  }
  for (const fn of deferredCells) {
    fn();
  }

  return lineBuilders.map((fn) => fn()).join('\n');
}

export async function translateLessonWithGoogleMT(
  lesson: Lesson,
  languageCode: string,
): Promise<TranslatedLessonPayload> {
  if (!GOOGLE_MT_LANG_MAP[languageCode]) {
    throw new Error(`UNSUPPORTED_TRANSLATION_LANGUAGE:${languageCode}`);
  }

  const structuredSegments: string[] = [];
  const pushSeg = (val: string | undefined): number => {
    const idx = structuredSegments.length;
    structuredSegments.push(val || '');
    return idx;
  };

  const titleIdx = pushSeg(lesson.titleUz);
  const summaryIdx = pushSeg(lesson.summaryUz);
  const categoryIdx = pushSeg(lesson.categoryUz);
  const grammarTitleIdx = pushSeg(lesson.grammarTitleUz);
  const listeningIdx = pushSeg(lesson.listeningTranslationUz);

  const exampleIndices = lesson.grammarExamples.map((ex) => ({
    uzIdx: pushSeg(ex.uz),
    noteIdx: ex.noteUz ? pushSeg(ex.noteUz) : -1,
  }));

  const vocabIndices = lesson.vocabulary.map((v) => ({
    id: v.id,
    meaningIdx: pushSeg(v.meaningUz),
    exampleIdx: pushSeg(v.exampleUz),
  }));

  const dialogueIndices = lesson.dialogue.map((d) => pushSeg(d.textUz));

  const grammarExplanation = await translateGrammarMarkdown(lesson.grammarExplanationUz, languageCode);
  await sleep(120);
  const translatedStructured = await translateSegments(structuredSegments, languageCode);

  return {
    title: translatedStructured[titleIdx]?.trim() || lesson.titleUz,
    summary: translatedStructured[summaryIdx]?.trim() || lesson.summaryUz,
    category: translatedStructured[categoryIdx]?.trim() || lesson.categoryUz,
    grammarTitle: translatedStructured[grammarTitleIdx]?.trim() || lesson.grammarTitleUz,
    grammarExplanation: grammarExplanation || lesson.grammarExplanationUz,
    grammarExamples: lesson.grammarExamples.map((orig, i) => {
      const idx = exampleIndices[i]!;
      return {
        uz: translatedStructured[idx.uzIdx]?.trim() || orig.uz,
        noteUz:
          idx.noteIdx >= 0
            ? translatedStructured[idx.noteIdx]?.trim() || orig.noteUz
            : orig.noteUz,
      };
    }),
    vocabulary: lesson.vocabulary.map((orig, i) => {
      const idx = vocabIndices[i]!;
      return {
        id: orig.id,
        meaningUz: translatedStructured[idx.meaningIdx]?.trim() || orig.meaningUz,
        exampleUz: translatedStructured[idx.exampleIdx]?.trim() || orig.exampleUz,
      };
    }),
    dialogue: lesson.dialogue.map((orig, i) => {
      const val = translatedStructured[dialogueIndices[i]!]?.trim();
      return val || orig.textUz;
    }),
    listeningTranslation: translatedStructured[listeningIdx]?.trim() || lesson.listeningTranslationUz,
  };
}
