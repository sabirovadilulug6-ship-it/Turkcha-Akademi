export type QuizLang = 'uz' | 'ru' | 'en' | 'tg' | 'kaa' | 'kk' | 'az' | 'tr';

export function normalizeQuizLang(raw?: unknown): QuizLang {
  const s = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
  if (s === 'ru' || s === 'en' || s === 'tg' || s === 'kaa' || s === 'kk' || s === 'az' || s === 'tr') {
    return s;
  }
  return 'uz';
}

export interface QuizTemplateStrings {
  buildPrompt: string;
  noteLabel: string;
  grammarMatchPrompt: string;
  fillTypePrompt: string;
  fillMcPrompt: string;
  toTrMatchPrompt: (meaning: string) => string;
  toNativeMatchPrompt: string;
  wordOrderPrompt: (prevWord: string) => string;
  buildFeedback: (tr: string, native: string) => string;
  matchFeedback: (matched: number, total: number) => string;
  fullSentenceFeedback: (tr: string, native: string) => string;
  // Vocab quiz
  vocabMatchPrompt: string;
  vocabTypeTrPrompt: (meaning: string) => string;
  pronHint: (pron: string) => string;
  vocabFillContextPrompt: (example: string) => string;
  vocabTrToNativePrompt: string;
  vocabNativeToTrPrompt: (meaning: string) => string;
  vocabMatchFeedback: (matched: number, total: number) => string;
  exampleLabel: string;
}

export const QUIZ_TEMPLATES: Record<QuizLang, QuizTemplateStrings> = {
  uz: {
    buildPrompt: 'Soʻzlarni toʻgʻri tartibda tanlab, turkcha gap tuzing:',
    noteLabel: 'Eslatma',
    grammarMatchPrompt: 'Eşleştirme: Turkcha gaplarni oʻzbekcha tarjimasi bilan moslashtiring.',
    fillTypePrompt: 'Boʻshliqqa mos turkcha soʻzni (qoʻshimchani) yozing:',
    fillMcPrompt: 'Grammatik qoidaga mos soʻzni (qoʻshimchani) tanlab boʻshliqni toʻldiring:',
    toTrMatchPrompt: (m) => `“${m}” gapining turkcha toʻgʻri grammatik shakli qaysi?`,
    toNativeMatchPrompt: 'Quyidagi turkcha gapning toʻgʻri oʻzbekcha tarjimasi qaysi?',
    wordOrderPrompt: (p) => `Soʻz tartibi: “${p}” soʻzidan keyin gapga qaysi soʻz mos keladi?`,
    buildFeedback: (tr, uz) => `Toʻgʻri tartib: ${tr} — ${uz}.`,
    matchFeedback: (m, t) => `${m}/${t} ta juftlik toʻgʻri moslashtirildi.`,
    fullSentenceFeedback: (tr, uz) => `Toʻliq gap: ${tr} — ${uz}.`,
    vocabMatchPrompt: 'Eşleştirme: Turkcha soʻzlarni oʻzbekcha maʼnosi bilan juftlang.',
    vocabTypeTrPrompt: (m) => `“${m}” maʼnosini beruvchi turkcha soʻzni yozing:`,
    pronHint: (p) => `Talaffuz ishorasi: [${p}]`,
    vocabFillContextPrompt: (ex) => `Gapning mazmuniga mos turkcha soʻzni tanlang (${ex}).`,
    vocabTrToNativePrompt: 'Quyidagi turkcha soʻzning oʻzbekcha maʼnosi qaysi?',
    vocabNativeToTrPrompt: (m) => `“${m}” maʼnosini beruvchi turkcha soʻzni toping.`,
    vocabMatchFeedback: (m, t) => `${m}/${t} ta soʻz juftligi toʻgʻri topildi.`,
    exampleLabel: 'Misol',
  },
  ru: {
    buildPrompt: 'Выберите слова в правильном порядке, чтобы составить турецкое предложение:',
    noteLabel: 'Примечание',
    grammarMatchPrompt: 'Сопоставление: соедините турецкие предложения с переводом.',
    fillTypePrompt: 'Впишите подходящее турецкое слово (или форму с суффиксом):',
    fillMcPrompt: 'Выберите правильную грамматическую форму для заполнения пропуска:',
    toTrMatchPrompt: (m) => `Какой турецкий вариант правильно передаёт фразу «${m}»?`,
    toNativeMatchPrompt: 'Выберите правильный перевод следующего турецкого предложения:',
    wordOrderPrompt: (p) => `Порядок слов: какое слово следует после «${p}»?`,
    buildFeedback: (tr, uz) => `Правильный порядок: ${tr} — ${uz}.`,
    matchFeedback: (m, t) => `Правильно сопоставлено пар: ${m}/${t}.`,
    fullSentenceFeedback: (tr, uz) => `Полное предложение: ${tr} — ${uz}.`,
    vocabMatchPrompt: 'Сопоставление: соедините турецкие слова с их значением.',
    vocabTypeTrPrompt: (m) => `Напишите турецкое слово со значением «${m}»:`,
    pronHint: (p) => `Произношение: [${p}]`,
    vocabFillContextPrompt: (ex) => `Выберите подходящее турецкое слово по смыслу (${ex}).`,
    vocabTrToNativePrompt: 'Что означает следующее турецкое слово?',
    vocabNativeToTrPrompt: (m) => `Найдите турецкое слово со значением «${m}».`,
    vocabMatchFeedback: (m, t) => `Правильно найдено пар: ${m}/${t}.`,
    exampleLabel: 'Пример',
  },
  en: {
    buildPrompt: 'Select the words in the right order to build the Turkish sentence:',
    noteLabel: 'Note',
    grammarMatchPrompt: 'Matching: match the Turkish sentences with their translations.',
    fillTypePrompt: 'Type the correct Turkish word (or suffixed form):',
    fillMcPrompt: 'Choose the grammatically correct word to fill in the blank:',
    toTrMatchPrompt: (m) => `Which Turkish sentence accurately expresses “${m}”?`,
    toNativeMatchPrompt: 'Which translation matches the Turkish sentence below?',
    wordOrderPrompt: (p) => `Word order: which word comes right after “${p}”?`,
    buildFeedback: (tr, uz) => `Correct order: ${tr} — ${uz}.`,
    matchFeedback: (m, t) => `${m}/${t} pairs matched correctly.`,
    fullSentenceFeedback: (tr, uz) => `Full sentence: ${tr} — ${uz}.`,
    vocabMatchPrompt: 'Matching: pair each Turkish word with its meaning.',
    vocabTypeTrPrompt: (m) => `Type the Turkish word meaning “${m}”:`,
    pronHint: (p) => `Pronunciation hint: [${p}]`,
    vocabFillContextPrompt: (ex) => `Choose the Turkish word that fits the sentence (${ex}).`,
    vocabTrToNativePrompt: 'What is the meaning of the Turkish word below?',
    vocabNativeToTrPrompt: (m) => `Select the Turkish word meaning “${m}”.`,
    vocabMatchFeedback: (m, t) => `${m}/${t} word pairs matched correctly.`,
    exampleLabel: 'Example',
  },
  tg: {
    buildPrompt: 'Калимаҳоро бо тартиби дуруст интихоб карда, ҷумлаи туркӣ созед:',
    noteLabel: 'Эзоҳ',
    grammarMatchPrompt: 'Мувофиқсозӣ: ҷумлаҳои туркиро бо тарҷумаашон пайваст кунед.',
    fillTypePrompt: 'Калимаи (ё пасванди) мувофиқи туркиро нависед:',
    fillMcPrompt: 'Барои пур кардани ҷойи холӣ шакли дурустро интихоб кунед:',
    toTrMatchPrompt: (m) => `Шакли дурусти туркии ҷумлаи «${m}» кадом аст?`,
    toNativeMatchPrompt: 'Тарҷумаи дурусти ҷумлаи туркии зерин кадом аст?',
    wordOrderPrompt: (p) => `Тартиби калимаҳо: пас аз «${p}» кадом калима меояд?`,
    buildFeedback: (tr, uz) => `Тартиби дуруст: ${tr} — ${uz}.`,
    matchFeedback: (m, t) => `${m}/${t} ҷуфт дуруст мувофиқ карда шуд.`,
    fullSentenceFeedback: (tr, uz) => `Ҷумлаи пурра: ${tr} — ${uz}.`,
    vocabMatchPrompt: 'Мувофиқсозӣ: калимаҳои туркиро бо маънояшон пайваст кунед.',
    vocabTypeTrPrompt: (m) => `Калимаи туркиеро нависед, ки маънояш «${m}» аст:`,
    pronHint: (p) => `Талаффуз: [${p}]`,
    vocabFillContextPrompt: (ex) => `Калимаи туркии мувофиқро интихоб кунед (${ex}).`,
    vocabTrToNativePrompt: 'Маънои калимаи туркии зерин кадом аст?',
    vocabNativeToTrPrompt: (m) => `Калимаи туркии маънояш «${m}»-ро ёбед.`,
    vocabMatchFeedback: (m, t) => `${m}/${t} ҷуфт дуруст ёфт шуд.`,
    exampleLabel: 'Мисол',
  },
  kaa: {
    buildPrompt: 'Sózlerdi durıs tártipte tańlap, túrksha gáp dúziń:',
    noteLabel: 'Esletpe',
    grammarMatchPrompt: 'Sáykeslendiriw: túrksha gáplerdi awdarması menen baylanıstırıń.',
    fillTypePrompt: 'Bos orınǵa sáykes túrksha sózdi (yamasa qosımtanı) jazıń:',
    fillMcPrompt: 'Grammatikalıq qaǵıydaǵa sáykes sózdi tańlap bos orındı toltırıń:',
    toTrMatchPrompt: (m) => `«${m}» gápiniń túrksha durıs forması qaysı?`,
    toNativeMatchPrompt: 'Tómendegi túrksha gáptiń durıs awdarması qaysı?',
    wordOrderPrompt: (p) => `Sóz tártibi: «${p}» sózinen keyin qaysı sóz sáykes keledi?`,
    buildFeedback: (tr, uz) => `Durıs tártip: ${tr} — ${uz}.`,
    matchFeedback: (m, t) => `${m}/${t} jup durıs sáykeslendirildi.`,
    fullSentenceFeedback: (tr, uz) => `Tolıq gáp: ${tr} — ${uz}.`,
    vocabMatchPrompt: 'Sáykeslendiriw: túrksha sózlerdi mánisi menen jupqlastırıń.',
    vocabTypeTrPrompt: (m) => `«${m}» mánisin beretuǵın túrksha sózdi jazıń:`,
    pronHint: (p) => `Aytılıwı: [${p}]`,
    vocabFillContextPrompt: (ex) => `Gáptiń mazmunına sáykes túrksha sózdi tańlań (${ex}).`,
    vocabTrToNativePrompt: 'Tómendegi túrksha sózdiń mánisi qaysı?',
    vocabNativeToTrPrompt: (m) => `«${m}» mánisin beretuǵın túrksha sózdi tabıń.`,
    vocabMatchFeedback: (m, t) => `${m}/${t} jup durıs tabıldı.`,
    exampleLabel: 'Mısal',
  },
  kk: {
    buildPrompt: 'Сөздерді дұрыс ретпен таңдап, түрікше сөйлем құраңыз:',
    noteLabel: 'Ескертпе',
    grammarMatchPrompt: 'Сәйкестендіру: түрікше сөйлемдерді аудармасымен байланыстырыңыз.',
    fillTypePrompt: 'Бос орынға сәйкес түрікше сөзді (жұрнақты) жазыңыз:',
    fillMcPrompt: 'Грамматикалық ережеге сай сөзді таңдап бос орынды толтырыңыз:',
    toTrMatchPrompt: (m) => `«${m}» сөйлемінің түрікше дұрыс нұсқасы қайсы?`,
    toNativeMatchPrompt: 'Төмендегі түрікше сөйлемнің дұрыс аудармасы қайсы?',
    wordOrderPrompt: (p) => `Сөз тәртібі: «${p}» сөзінен кейін қай сөз келеді?`,
    buildFeedback: (tr, uz) => `Дұрыс тәртіп: ${tr} — ${uz}.`,
    matchFeedback: (m, t) => `${m}/${t} жұп дұрыс сәйкестендірілді.`,
    fullSentenceFeedback: (tr, uz) => `Толық сөйлем: ${tr} — ${uz}.`,
    vocabMatchPrompt: 'Сәйкестендіру: түрікше сөздерді мағынасымен жұптаңыз.',
    vocabTypeTrPrompt: (m) => `«${m}» мағынасын беретін түрікше сөзді жазыңыз:`,
    pronHint: (p) => `Айтылуы: [${p}]`,
    vocabFillContextPrompt: (ex) => `Сөйлем мағынасына сай түрікше сөзді таңдаңыз (${ex}).`,
    vocabTrToNativePrompt: 'Төмендегі түрікше сөздің мағынасы қайсы?',
    vocabNativeToTrPrompt: (m) => `«${m}» мағынасын беретін түрікше сөзді табыңыз.`,
    vocabMatchFeedback: (m, t) => `${m}/${t} жұп дұрыс табылды.`,
    exampleLabel: 'Мысал',
  },
  az: {
    buildPrompt: 'Sözləri düzgün ardıcıllıqla seçərək türkcə cümlə qurun:',
    noteLabel: 'Qeyd',
    grammarMatchPrompt: 'Uyğunlaşdırma: türkcə cümlələri tərcüməsi ilə birləşdirin.',
    fillTypePrompt: 'Boşluğa uyğun türkcə sözü (və ya şəkilçini) yazın:',
    fillMcPrompt: 'Qrammatik qaydaya uyğun sözü seçərək boşluğu doldurun:',
    toTrMatchPrompt: (m) => `«${m}» cümləsinin düzgün türkcə forması hansıdır?`,
    toNativeMatchPrompt: 'Aşağıdakı türkcə cümlənin düzgün tərcüməsi hansıdır?',
    wordOrderPrompt: (p) => `Söz sırası: «${p}» sözündən sonra hansı söz gəlir?`,
    buildFeedback: (tr, uz) => `Düzgün sıra: ${tr} — ${uz}.`,
    matchFeedback: (m, t) => `${m}/${t} cüt düzgün uyğunlaşdırıldı.`,
    fullSentenceFeedback: (tr, uz) => `Tam cümlə: ${tr} — ${uz}.`,
    vocabMatchPrompt: 'Uyğunlaşdırma: türkcə sözləri mənası ilə birləşdirin.',
    vocabTypeTrPrompt: (m) => `«${m}» mənasını verən türkcə sözü yazın:`,
    pronHint: (p) => `Tələffüz: [${p}]`,
    vocabFillContextPrompt: (ex) => `Cümlənin mənasına uyğun türkcə sözü seçin (${ex}).`,
    vocabTrToNativePrompt: 'Aşağıdakı türkcə sözün mənası nədir?',
    vocabNativeToTrPrompt: (m) => `«${m}» mənasını verən türkcə sözü tapın.`,
    vocabMatchFeedback: (m, t) => `${m}/${t} cüt düzgün tapıldı.`,
    exampleLabel: 'Nümunə',
  },
  tr: {
    buildPrompt: 'Kelimeleri doğru sırayla seçerek Türkçe cümle kurun:',
    noteLabel: 'Not',
    grammarMatchPrompt: 'Eşleştirme: Türkçe cümleleri anlamlarıyla eşleştirin.',
    fillTypePrompt: 'Boşluğa uygun Türkçe kelimeyi (veya ekli halini) yazın:',
    fillMcPrompt: 'Dilbilgisi kuralına uygun kelimeyi seçerek boşluğu doldurun:',
    toTrMatchPrompt: (m) => `“${m}” ifadesinin doğru Türkçe karşılığı hangisidir?`,
    toNativeMatchPrompt: 'Aşağıdaki Türkçe cümlenin doğru karşılığı hangisidir?',
    wordOrderPrompt: (p) => `Söz dizimi: “${p}” kelimesinden sonra hangisi gelmelidir?`,
    buildFeedback: (tr, uz) => `Doğru sıra: ${tr} — ${uz}.`,
    matchFeedback: (m, t) => `${m}/${t} eşleşme doğru yapıldı.`,
    fullSentenceFeedback: (tr, uz) => `Tam cümle: ${tr} — ${uz}.`,
    vocabMatchPrompt: 'Eşleştirme: Türkçe kelimeleri karşılıklarıyla eşleştirin.',
    vocabTypeTrPrompt: (m) => `“${m}” anlamına gelen Türkçe kelimeyi yazın:`,
    pronHint: (p) => `Telaffuz ipucu: [${p}]`,
    vocabFillContextPrompt: (ex) => `Cümlenin anlamına uygun Türkçe kelimeyi seçin (${ex}).`,
    vocabTrToNativePrompt: 'Aşağıdaki Türkçe kelimenin anlamı nedir?',
    vocabNativeToTrPrompt: (m) => `“${m}” anlamına gelen Türkçe kelimeyi seçin.`,
    vocabMatchFeedback: (m, t) => `${m}/${t} kelime çifti doğru eşleştirildi.`,
    exampleLabel: 'Örnek',
  },
};

import { EXERCISES_I18N_A, type ExerciseTuple } from './exercises-i18n-a.ts';
import { EXERCISES_I18N_BC } from './exercises-i18n-bc.ts';

const ALL_EXERCISES_I18N: Record<string, Record<Exclude<QuizLang, 'uz'>, ExerciseTuple>> = {
  ...EXERCISES_I18N_A,
  ...EXERCISES_I18N_BC,
};

export function localizeExercisePrompt(id: string, promptUz: string, lang: QuizLang): string {
  if (lang === 'uz') return promptUz;
  const exact = ALL_EXERCISES_I18N[id]?.[lang];
  if (exact) return exact[0];

  // Smart pattern localization for common hand-crafted exercise prompts across A1–C1
  const pluralMc = promptUz.match(/^"([^"]+)"\s+so[ʻ'’]zining\s+ko[ʻ'’]plik\s+shakli\s+qaysi\??$/i);
  if (pluralMc) {
    const w = pluralMc[1];
    const map: Record<Exclude<QuizLang, 'uz'>, string> = {
      ru: `Какая форма множественного числа у слова «${w}»?`,
      en: `What is the plural form of “${w}”?`,
      tg: `Шакли ҷамъи калимаи «${w}» кадом аст?`,
      kaa: `«${w}» sóziniń kóplik forması qaysı?`,
      kk: `«${w}» сөзінің көптік түрі қайсы?`,
      az: `«${w}» sözünün cəm forması hansıdır?`,
      tr: `“${w}” kelimesinin çoğul hali hangisidir?`,
    };
    return map[lang];
  }

  const pluralFill = promptUz.match(/^"([^"]+)"\s+so[ʻ'’]zining\s+ko[ʻ'’]plik\s+shaklini\s+yozing:?$/i);
  if (pluralFill) {
    const w = pluralFill[1];
    const map: Record<Exclude<QuizLang, 'uz'>, string> = {
      ru: `Напишите форму множественного числа слова «${w}»:`,
      en: `Write the plural form of “${w}”:`,
      tg: `Шакли ҷамъи калимаи «${w}»-ро нависед:`,
      kaa: `«${w}» sóziniń kóplik formasın jazıń:`,
      kk: `«${w}» сөзінің көптік түрін жазыңыз:`,
      az: `«${w}» sözünün cəm formasını yazın:`,
      tr: `“${w}” kelimesinin çoğul halini yazın:`,
    };
    return map[lang];
  }

  const whichForm = promptUz.match(/^Qaysi\s+shakl\s+to[ʻ'’]g[ʻ'’]ri\??\s*\(([^)]+)\)$/i);
  if (whichForm) {
    const expr = whichForm[1];
    const map: Record<Exclude<QuizLang, 'uz'>, string> = {
      ru: `Какая форма правильная? (${expr})`,
      en: `Which form is correct? (${expr})`,
      tg: `Кадом шакл дуруст аст? (${expr})`,
      kaa: `Qaysı forma durıs? (${expr})`,
      kk: `Қай түр дұрыс? (${expr})`,
      az: `Hansı forma düzgündür? (${expr})`,
      tr: `Hangi şekil doğrudur? (${expr})`,
    };
    return map[lang];
  }

  const writeTr = promptUz.match(/^"([^"]+)"\s+so[ʻ'’]zini\s+(?:turkchada\s+)?yozing:?$/i);
  if (writeTr) {
    const w = writeTr[1];
    const map: Record<Exclude<QuizLang, 'uz'>, string> = {
      ru: `Напишите слово «${w}» по-турецки:`,
      en: `Write “${w}” in Turkish:`,
      tg: `«${w}»-ро ба туркӣ нависед:`,
      kaa: `«${w}» sózin túrksha jazıń:`,
      kk: `«${w}» сөзін түрікше жазыңыз:`,
      az: `«${w}» sözünü türkcə yazın:`,
      tr: `“${w}” karşılığını yazın:`,
    };
    return map[lang];
  }

  const pickWord = promptUz.match(/^"([^"]+)"\s+so[ʻ'’]zini\s+tanlang(?:\s*\(([^)]+)\))?:?$/i);
  if (pickWord) {
    const w = pickWord[1];
    const hint = pickWord[2] ? ` (${pickWord[2]})` : '';
    const map: Record<Exclude<QuizLang, 'uz'>, string> = {
      ru: `Выберите слово для «${w}»${hint}:`,
      en: `Choose the Turkish word for “${w}”${hint}:`,
      tg: `Калимаи туркиро барои «${w}» интихоб кунед${hint}:`,
      kaa: `«${w}» ushın túrksha sózdi tańlań${hint}:`,
      kk: `«${w}» үшін түрікше сөзді таңдаңыз${hint}:`,
      az: `«${w}» üçün türkcə sözü seçin${hint}:`,
      tr: `Doğru Türkçe karşılığı seçin${hint}:`,
    };
    return map[lang];
  }

  const presentVerb = promptUz.match(/^Fe[ʻ'’]lni\s+hozirgi\s+zamonda\s+yozing\s*\(([^)]+)\):?$/i);
  if (presentVerb) {
    const expr = presentVerb[1];
    const map: Record<Exclude<QuizLang, 'uz'>, string> = {
      ru: `Поставьте глагол в настоящее время (${expr}):`,
      en: `Write the verb in present tense (${expr}):`,
      tg: `Феълро дар замони ҳозира нависед (${expr}):`,
      kaa: `Feyildi házirgi zamanda jazıń (${expr}):`,
      kk: `Етістікті осы шақта жазыңыз (${expr}):`,
      az: `Feili indiki zamanda yazın (${expr}):`,
      tr: `Fiili şimdiki zamanda yazın (${expr}):`,
    };
    return map[lang];
  }

  const pastVerb = promptUz.match(/^\(([^)]+)\)\s+o[ʻ'’]tgan\s+zamonda:?$/i);
  if (pastVerb) {
    const expr = pastVerb[1];
    const map: Record<Exclude<QuizLang, 'uz'>, string> = {
      ru: `Поставьте глагол в прошедшее время (${expr}):`,
      en: `Write the verb in past tense (${expr}):`,
      tg: `Феълро дар замони гузашта нависед (${expr}):`,
      kaa: `Ótken zamanda jazıń (${expr}):`,
      kk: `Өткен шақта жазыңыз (${expr}):`,
      az: `Keçmiş zamanda yazın (${expr}):`,
      tr: `Geçmiş zamanda yazın (${expr}):`,
    };
    return map[lang];
  }

  const futureVerb = promptUz.match(/^\(([^)]+)\)\s+kelasi\s+zamonda:?$/i);
  if (futureVerb) {
    const expr = futureVerb[1];
    const map: Record<Exclude<QuizLang, 'uz'>, string> = {
      ru: `Поставьте глагол в будущее время (${expr}):`,
      en: `Write the verb in future tense (${expr}):`,
      tg: `Феълро дар замони оянда нависед (${expr}):`,
      kaa: `Keler zamanda jazıń (${expr}):`,
      kk: `Келер шақта жазыңыз (${expr}):`,
      az: `Gələcək zamanda yazın (${expr}):`,
      tr: `Gelecek zamanda yazın (${expr}):`,
    };
    return map[lang];
  }

  const whatInTr = promptUz.match(/^"([^"]+)"\s+turkchada\s+nima\??$/i);
  if (whatInTr) {
    const w = whatInTr[1];
    const map: Record<Exclude<QuizLang, 'uz'>, string> = {
      ru: `Как сказать «${w}» по-турецки?`,
      en: `How do you say “${w}” in Turkish?`,
      tg: `«${w}» ба туркӣ чӣ мешавад?`,
      kaa: `«${w}» túrksha qalay aytıladı?`,
      kk: `«${w}» түрікше қалай айтылады?`,
      az: `«${w}» türkcə necə deyilir?`,
      tr: `Doğru Türkçe ifadeyi seçin:`,
    };
    return map[lang];
  }

  return promptUz;
}

export function localizeExerciseExplanation(id: string, explanationUz: string, lang: QuizLang): string {
  if (lang === 'uz') return explanationUz;
  const exact = ALL_EXERCISES_I18N[id]?.[lang];
  if (exact) return exact[1];
  return explanationUz;
}

export function localizeExerciseOptions(
  id: string,
  options: string[] | undefined,
  lang: QuizLang,
): string[] | undefined {
  if (!options) return undefined;
  if (lang === 'uz') return [...options];
  const exact = ALL_EXERCISES_I18N[id]?.[lang];
  if (exact && exact[2] && exact[2].length === options.length) {
    return [...exact[2]];
  }
  return [...options];
}

export function localizeExerciseCorrectAnswer(
  id: string,
  options: string[] | undefined,
  correctAnswer: string,
  lang: QuizLang,
): string {
  if (lang === 'uz' || !options) return correctAnswer;
  const exact = ALL_EXERCISES_I18N[id]?.[lang];
  if (exact && exact[2] && exact[2].length === options.length) {
    const idx = options.findIndex(
      (o) => o.trim().toLocaleLowerCase('tr-TR') === correctAnswer.trim().toLocaleLowerCase('tr-TR'),
    );
    if (idx >= 0) return exact[2][idx];
  }
  return correctAnswer;
}
