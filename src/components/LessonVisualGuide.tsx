import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { useLanguage, type LanguageId } from '../lib/i18n';
import { getLocalizedLessonSummary, getLocalizedLessonTitle } from '../lib/lesson-catalog-i18n';
import { translateLessonCategory } from '../lib/lesson-ui-templates';
import {
  getLessonArtwork,
  YUMUSAK_G_INCE_ART,
  YUMUSAK_G_KALIN_ART,
} from '../lib/images';
import { getLessonVisualConfig } from './LessonMotionLabs';
import type { Lesson } from '../types/academy';

interface SoundChip {
  tr: string;
  pron: string;
  uz: string;
}

const KALIN_YUMUSAK_G_WORDS: SoundChip[] = [
  { tr: 'dağ', pron: 'daa', uz: 'togʻ' },
  { tr: 'bağ', pron: 'baa', uz: 'bogʻ' },
  { tr: 'yağmur', pron: 'yaamur', uz: 'yomgʻir' },
  { tr: 'ağaç', pron: 'aaach', uz: 'daraxt' },
  { tr: 'soğan', pron: 'soaan', uz: 'piyoz' },
  { tr: 'doğru', pron: 'dooru', uz: 'toʻgʻri' },
  { tr: 'soğuk', pron: 'soouk', uz: 'sovuq' },
  { tr: 'oğul', pron: 'ooul', uz: 'oʻgʻil' },
  { tr: 'buğday', pron: 'buuday', uz: 'bugʻdoy' },
];

const INCE_YUMUSAK_G_WORDS: SoundChip[] = [
  { tr: 'değil', pron: 'deyil', uz: 'emas' },
  { tr: 'eğer', pron: 'eyer', uz: 'agar' },
  { tr: 'eğitim', pron: 'eyitim', uz: 'taʼlim' },
  { tr: 'beğenmek', pron: 'beyenmek', uz: 'yoqtirmoq' },
  { tr: 'ciğer', pron: 'jiyer', uz: 'jigar' },
  { tr: 'iğne', pron: 'iyne', uz: 'igna' },
  { tr: 'diğer', pron: 'diyer', uz: 'boshqa' },
  { tr: 'öğretmen', pron: 'oʻyretmen', uz: 'oʻqituvchi' },
  { tr: 'düğün', pron: 'düyün', uz: 'toʻy' },
];

const SPECIAL_LETTERS: Array<{
  letter: string;
  sound: string;
  word: string;
  uz: string;
  tone: 'kalin' | 'ince' | 'special';
}> = [
  { letter: 'C c', sound: 'j', word: 'cam', uz: 'oyna', tone: 'special' },
  { letter: 'Ç ç', sound: 'ch', word: 'çay', uz: 'choy', tone: 'special' },
  { letter: 'Ş ş', sound: 'sh', word: 'şeker', uz: 'shakar', tone: 'special' },
  { letter: 'Ğ ğ', sound: '∅ / y', word: 'dağ / değil', uz: 'togʻ / emas', tone: 'special' },
  { letter: 'I ı', sound: 'ы (qalin)', word: 'kız', uz: 'qiz', tone: 'kalin' },
  { letter: 'İ i', sound: 'i (ingichka)', word: 'isim', uz: 'ism', tone: 'ince' },
  { letter: 'Ö ö', sound: 'oʻ/e', word: 'göz', uz: 'koʻz', tone: 'ince' },
  { letter: 'Ü ü', sound: 'u/i', word: 'güneş', uz: 'quyosh', tone: 'ince' },
];

type VowelGroup = 'kalin' | 'ince';

const FULL_TURKISH_ALPHABET: Array<{
  upper: string;
  lower: string;
  name: string;
  example: string;
  vowelGroup?: VowelGroup;
}> = [
  { upper: 'A', lower: 'a', name: 'a', example: 'araba', vowelGroup: 'kalin' },
  { upper: 'B', lower: 'b', name: 'be', example: 'balık' },
  { upper: 'C', lower: 'c', name: 'ce', example: 'cam' },
  { upper: 'Ç', lower: 'ç', name: 'çe', example: 'çay' },
  { upper: 'D', lower: 'd', name: 'de', example: 'deniz' },
  { upper: 'E', lower: 'e', name: 'e', example: 'elma', vowelGroup: 'ince' },
  { upper: 'F', lower: 'f', name: 'fe', example: 'fırça' },
  { upper: 'G', lower: 'g', name: 'ge', example: 'gün' },
  { upper: 'Ğ', lower: 'ğ', name: 'yumuşak ge', example: 'dağ' },
  { upper: 'H', lower: 'h', name: 'he', example: 'hava' },
  { upper: 'I', lower: 'ı', name: 'ı', example: 'kız', vowelGroup: 'kalin' },
  { upper: 'İ', lower: 'i', name: 'i', example: 'isim', vowelGroup: 'ince' },
  { upper: 'J', lower: 'j', name: 'je', example: 'garaj' },
  { upper: 'K', lower: 'k', name: 'ke', example: 'kitap' },
  { upper: 'L', lower: 'l', name: 'le', example: 'limon' },
  { upper: 'M', lower: 'm', name: 'me', example: 'masa' },
  { upper: 'N', lower: 'n', name: 'ne', example: 'nar' },
  { upper: 'O', lower: 'o', name: 'o', example: 'okul', vowelGroup: 'kalin' },
  { upper: 'Ö', lower: 'ö', name: 'ö', example: 'göz', vowelGroup: 'ince' },
  { upper: 'P', lower: 'p', name: 'pe', example: 'para' },
  { upper: 'R', lower: 'r', name: 're', example: 'renk' },
  { upper: 'S', lower: 's', name: 'se', example: 'su' },
  { upper: 'Ş', lower: 'ş', name: 'şe', example: 'şeker' },
  { upper: 'T', lower: 't', name: 'te', example: 'tarih' },
  { upper: 'U', lower: 'u', name: 'u', example: 'uçak', vowelGroup: 'kalin' },
  { upper: 'Ü', lower: 'ü', name: 'ü', example: 'üzüm', vowelGroup: 'ince' },
  { upper: 'V', lower: 'v', name: 've', example: 'vakit' },
  { upper: 'Y', lower: 'y', name: 'ye', example: 'yıldız' },
  { upper: 'Z', lower: 'z', name: 'ze', example: 'zaman' },
];

interface VowelDetail {
  upper: string;
  lower: string;
  pron: string;
  ipa: string;
  rounded: boolean;
  word1: string;
  uz1: string;
  word2: string;
  uz2: string;
  tip: Record<LanguageId, string>;
}

const EXAMPLE_GLOSS_I18N: Record<string, Record<LanguageId, string>> = {
  mashina: { uz: 'mashina', ru: 'машина', en: 'car', tg: 'мошин', kaa: 'mashina', kk: 'көлік', az: 'maşın', tr: 'taşıt' },
  eshik: { uz: 'eshik', ru: 'дверь', en: 'door', tg: 'дар', kaa: 'esik', kk: 'есік', az: 'qapı', tr: 'giriş' },
  qiz: { uz: 'qiz', ru: 'девушка', en: 'girl', tg: 'духтар', kaa: 'qız', kk: 'қыз', az: 'qız', tr: 'çocuk' },
  baliq: { uz: 'baliq', ru: 'рыба', en: 'fish', tg: 'моҳӣ', kaa: 'balıq', kk: 'балық', az: 'balıq', tr: 'deniz canlısı' },
  maktab: { uz: 'maktab', ru: 'школа', en: 'school', tg: 'мактаб', kaa: 'mektep', kk: 'мектеп', az: 'məktəb', tr: 'eğitim yeri' },
  xona: { uz: 'xona', ru: 'комната', en: 'room', tg: 'ҳуҷра', kaa: 'bólme', kk: 'бөлме', az: 'otaq', tr: 'mekân' },
  samolyot: { uz: 'samolyot', ru: 'самолёт', en: 'plane', tg: 'ҳавопаймо', kaa: 'samolyot', kk: 'ұшақ', az: 'təyyarə', tr: 'hava aracı' },
  suv: { uz: 'suv', ru: 'вода', en: 'water', tg: 'об', kaa: 'suw', kk: 'су', az: 'su', tr: 'içecek' },
  olma: { uz: 'olma', ru: 'яблоко', en: 'apple', tg: 'себ', kaa: 'alma', kk: 'алма', az: 'alma', tr: 'meyve' },
  uy: { uz: 'uy', ru: 'дом', en: 'house', tg: 'хона', kaa: 'úy', kk: 'үй', az: 'ev', tr: 'konut' },
  ism: { uz: 'ism', ru: 'имя', en: 'name', tg: 'ном', kaa: 'at / esim', kk: 'есім', az: 'ad', tr: 'ad' },
  yaxshi: { uz: 'yaxshi', ru: 'хороший', en: 'good', tg: 'хуб', kaa: 'jaqsı', kk: 'жақсы', az: 'yaxşı', tr: 'olumlu' },
  'koʻz': { uz: 'koʻz', ru: 'глаз', en: 'eye', tg: 'чашм', kaa: 'kóz', kk: 'көз', az: 'göz', tr: 'organ' },
  'oʻrdak': { uz: 'oʻrdak', ru: 'утка', en: 'duck', tg: 'мурғобӣ', kaa: 'úyrek', kk: 'үйрек', az: 'ördək', tr: 'kuş' },
  uzum: { uz: 'uzum', ru: 'виноград', en: 'grape', tg: 'ангур', kaa: 'júzım', kk: 'жүзім', az: 'üzüm', tr: 'meyve' },
  kun: { uz: 'kun', ru: 'день', en: 'day', tg: 'рӯз', kaa: 'kún', kk: 'күн', az: 'gün', tr: 'vakit' },
};

function glossWord(uz: string, lang: LanguageId): string {
  return EXAMPLE_GLOSS_I18N[uz]?.[lang] || uz;
}

const KALIN_VOWELS: VowelDetail[] = [
  {
    upper: 'A',
    lower: 'a',
    pron: 'a',
    ipa: '/a/',
    rounded: false,
    word1: 'araba',
    uz1: 'mashina',
    word2: 'kapı',
    uz2: 'eshik',
    tip: {
      uz: 'Til orqada, ogʻiz keng ochiladi. Qalin, aniq "a".',
      ru: 'Язык сзади, рот широко открыт. Твёрдый, открытый «а».',
      en: 'Tongue back, mouth wide open. Clear back "a" like in "father".',
      tg: 'Забон дар қафо, даҳон васеъ кушода. «А»-и ғафс ва равшан.',
      kaa: 'Til artqa, awız keń ashıladı. Qalıń, anıq «a».',
      kk: 'Тіл артта, ауыз кең ашылады. Жуан, анық «а».',
      az: 'Dil arxada, ağız geniş açılır. Qalın, aydın «a».',
      tr: 'Dil arkada, ağız geniş açılır. Kalın, düz «a».',
    },
  },
  {
    upper: 'I',
    lower: 'ı',
    pron: 'ы',
    ipa: '/ɯ/',
    rounded: false,
    word1: 'kız',
    uz1: 'qiz',
    word2: 'balık',
    uz2: 'baliq',
    tip: {
      uz: 'Nuqtasiz! Lablarni yoyib, qalin va qisqa "ы" ga yaqin aytiladi.',
      ru: 'Без точки! Губы растянуты, как короткое русское «ы».',
      en: 'Dotless! Unrounded back vowel — similar to Russian "ы" or a deep short "uh".',
      tg: 'Бенуқта! Лабҳоро паҳн карда, мисли «ы»-и кӯтоҳ талаффуз мешавад.',
      kaa: 'Noqatsız! Erindi jayıp, qalıń hám qısqa «ы» sıyaqlı aytıladı.',
      kk: 'Нүктесіз! Ерінді жайып, жуан әрі қысқа «ы» сияқты айтылады.',
      az: 'Nöqtəsiz! Dodaqlar geniş, qısa və qalın «ı» səsi.',
      tr: 'Noktasız! Dudaklar düz, kısa ve kalın «ı» sesi.',
    },
  },
  {
    upper: 'O',
    lower: 'o',
    pron: 'o',
    ipa: '/o/',
    rounded: true,
    word1: 'okul',
    uz1: 'maktab',
    word2: 'oda',
    uz2: 'xona',
    tip: {
      uz: 'Lablar yumaloq, chuqurroq va qisqa "o" (oʻzbekcha "oʻ" emas!).',
      ru: 'Губы округлены, короткий глубокий «о» (без перехода в «а»).',
      en: 'Rounded lips, short pure back "o" (no diphthong glide).',
      tg: 'Лабҳо гирд, «о»-и кӯтоҳ ва чуқур (на «ӯ»).',
      kaa: 'Erinler domalaq, tereń hám qısqa «o».',
      kk: 'Еріндер дөңгелек, терең әрі қысқа «о».',
      az: 'Dodaqlar yuvarlaq, dərin və qısa «o».',
      tr: 'Dudaklar yuvarlak, kalın ve kısa «o».',
    },
  },
  {
    upper: 'U',
    lower: 'u',
    pron: 'u',
    ipa: '/u/',
    rounded: true,
    word1: 'uçak',
    uz1: 'samolyot',
    word2: 'su',
    uz2: 'suv',
    tip: {
      uz: 'Lablar oldinga yumaloqlanib, qalin va aniq "u" tovushi chiqadi.',
      ru: 'Губы округлены вперёд, чёткий твёрдый «у».',
      en: 'Lips rounded forward, clear short "u" as in "boot".',
      tg: 'Лабҳо ба пеш гирд, «у»-и ғафс ва равшан.',
      kaa: 'Erinler alǵa domalaqlanıp, anıq «u» esitiledi.',
      kk: 'Еріндер алға дөңгеленіп, анық «у»/«ұ» дыбысы шығады.',
      az: 'Dodaqlar irəli yuvarlaqlaşır, aydın «u» səsi.',
      tr: 'Dudaklar önde yuvarlak, kalın ve net «u».',
    },
  },
];

const INCE_VOWELS: VowelDetail[] = [
  {
    upper: 'E',
    lower: 'e',
    pron: 'e',
    ipa: '/e/',
    rounded: false,
    word1: 'elma',
    uz1: 'olma',
    word2: 'ev',
    uz2: 'uy',
    tip: {
      uz: 'Til oldinda, lablar yoyiq. Oʻzbekcha "e" kabi tiniq aytiladi.',
      ru: 'Язык спереди, губы растянуты. Как мягкое русское «э/е».',
      en: 'Tongue forward, unrounded. Clear "e" as in "bed".',
      tg: 'Забон дар пеш, лабҳо паҳн. Мисли «е/э»-и равшан.',
      kaa: 'Til aldında, erinler jayıq. Anıq «e» sesindey.',
      kk: 'Тіл алда, еріндер жайық. Анық «е» дыбысындай.',
      az: 'Dil öndə, dodaqlar düz. Aydın «e» səsi.',
      tr: 'Dil önde, dudaklar düz. İnce ve net «e».',
    },
  },
  {
    upper: 'İ',
    lower: 'i',
    pron: 'i',
    ipa: '/i/',
    rounded: false,
    word1: 'isim',
    uz1: 'ism',
    word2: 'iyi',
    uz2: 'yaxshi',
    tip: {
      uz: 'Nuqtali! Katta yozilganda ham nuqtali İ boʻladi. Ingichka, tiniq "i".',
      ru: 'С точкой! Даже заглавная пишется с точкой (İ). Тонкий, чёткий «и».',
      en: 'Dotted! Always keeps its dot when capitalized (İ). Clear front "i" as in "see".',
      tg: 'Бо нуқта! Дар шакли калон низ бо нуқта (İ) меояд. «И»-и нозик ва соф.',
      kaa: 'Noqatlı! Úlken hárip te noqatlı İ bolıp jazıladı. Jińishke «i».',
      kk: 'Нүктелі! Бас әрпі де нүктелі İ болып жазылады. Жіңішке, анық «і».',
      az: 'Nöqtəli! Böyük hərf də nöqtəli İ kimi yazılır. İncə, aydın «i».',
      tr: 'Noktalı! Büyük hali de noktalı İ olur. İnce ve net «i».',
    },
  },
  {
    upper: 'Ö',
    lower: 'ö',
    pron: 'oʻ/e',
    ipa: '/ø/',
    rounded: true,
    word1: 'göz',
    uz1: 'koʻz',
    word2: 'ördek',
    uz2: 'oʻrdak',
    tip: {
      uz: '"e" aytayotib lablarni "o" dagidek yumaloqlang (ingichka "oʻ").',
      ru: 'Произносите «э», округлив губы как для «о» (как немецкое ö).',
      en: 'Say "e" while rounding your lips as if saying "o" (like German ö).',
      tg: 'Ҳангоми гуфтани «э» лабҳоро мисли «о» гирд кунед («ӯ»-и нозик).',
      kaa: '«e» aytqanda erindi «o» sıyaqlı domalaqlań (jińishke «ó»).',
      kk: '«е» дыбысын ерінді «о» сияқты дөңгелектеп айтыңыз (жіңішке «ө»).',
      az: 'Dil öndə, dodaqlar yuvarlaq — Azərbaycan dilindəki «ö» kimi.',
      tr: '«e» der gibi dil önde, dudaklar yuvarlak «ö».',
    },
  },
  {
    upper: 'Ü',
    lower: 'ü',
    pron: 'u/i',
    ipa: '/y/',
    rounded: true,
    word1: 'üzüm',
    uz1: 'uzum',
    word2: 'gün',
    uz2: 'kun',
    tip: {
      uz: '"i" aytayotib lablarni "u" dagidek yumaloqlang (yumshoq "u/i").',
      ru: 'Произносите «и», округлив губы как для «у» (как немецкое ü).',
      en: 'Say "i" while rounding your lips as if saying "u" (like German ü).',
      tg: 'Ҳангоми гуфтани «и» лабҳоро мисли «у» гирд кунед (мисли ü).',
      kaa: '«i» aytqanda erindi «u» sıyaqlı domalaqlań (jińishke «ú»).',
      kk: '«і» дыбысын ерінді «у» сияқты дөңгелектеп айтыңыз (жіңішке «ү»).',
      az: 'Dil öndə, dodaqlar yuvarlaq — Azərbaycan dilindəki «ü» kimi.',
      tr: '«i» der gibi dil önde, dudaklar yuvarlak «ü».',
    },
  },
];

const VOWEL_CONTRAST_PAIRS = [
  { pair: 'a ↔ e', left: 'at', leftUz: 'ot', right: 'et', rightUz: 'goʻsht' },
  { pair: 'ı ↔ i', left: 'kır', leftUz: 'dala', right: 'kir', rightUz: 'kir' },
  { pair: 'o ↔ ö', left: 'on', leftUz: 'oʻn (10)', right: 'ön', rightUz: 'old tomon' },
  { pair: 'u ↔ ü', left: 'un', leftUz: 'un', right: 'ün', rightUz: 'shuhrat' },
];

const VOWEL_GUIDE_UI: Record<
  LanguageId,
  {
    all: string;
    kalinShort: string;
    inceShort: string;
    consonantsShort: string;
    kalinTitle: string;
    kalinSub: string;
    inceTitle: string;
    inceSub: string;
    unrounded: string;
    rounded: string;
    contrastTitle: string;
    contrastSub: string;
    tapHint: string;
  }
> = {
  uz: {
    all: 'Hammasi (29)',
    kalinShort: 'Qalin unli (4)',
    inceShort: 'Ingichka unli (4)',
    consonantsShort: 'Undosh (21)',
    kalinTitle: 'Qalin unlilar (Kalın)',
    kalinSub: 'Til orqada · qalin, chuqur tovushlar',
    inceTitle: 'Ingichka unlilar (İnce)',
    inceSub: 'Til oldinda · yumshoq, ingichka tovushlar',
    unrounded: 'Lablanmagan',
    rounded: 'Lablangan',
    contrastTitle: 'Qalin ↔ Ingichka farqini eshiting',
    contrastSub: 'Bir xil undoshlar orasida faqat unli oʻzgarganda maʼno ham oʻzgaradi:',
    tapHint: 'Tinglash uchun bosing',
  },
  ru: {
    all: 'Все (29)',
    kalinShort: 'Твёрдые гласные (4)',
    inceShort: 'Мягкие гласные (4)',
    consonantsShort: 'Согласные (21)',
    kalinTitle: 'Твёрдые гласные (Kalın)',
    kalinSub: 'Язык сзади · глубокие, твёрдые звуки',
    inceTitle: 'Мягкие гласные (İnce)',
    inceSub: 'Язык спереди · мягкие, тонкие звуки',
    unrounded: 'Неогублённый',
    rounded: 'Огублённый',
    contrastTitle: 'Сравните на слух: твёрдые ↔ мягкие',
    contrastSub: 'Меняется только гласная — меняется и смысл слова:',
    tapHint: 'Нажмите, чтобы прослушать',
  },
  en: {
    all: 'All (29)',
    kalinShort: 'Back vowels (4)',
    inceShort: 'Front vowels (4)',
    consonantsShort: 'Consonants (21)',
    kalinTitle: 'Back vowels (Kalın)',
    kalinSub: 'Tongue back · deeper, darker sounds',
    inceTitle: 'Front vowels (İnce)',
    inceSub: 'Tongue forward · lighter, softer sounds',
    unrounded: 'Unrounded',
    rounded: 'Rounded',
    contrastTitle: 'Hear the contrast: Back ↔ Front',
    contrastSub: 'Changing only the vowel changes the entire meaning:',
    tapHint: 'Tap to listen',
  },
  tg: {
    all: 'Ҳама (29)',
    kalinShort: 'Садоноки ғафс (4)',
    inceShort: 'Садоноки нозик (4)',
    consonantsShort: 'Ҳамсадо (21)',
    kalinTitle: 'Садонокҳои ғафс (Kalın)',
    kalinSub: 'Забон дар қафо · садоҳои ғафс ва чуқур',
    inceTitle: 'Садонокҳои нозик (İnce)',
    inceSub: 'Забон дар пеш · садоҳои мулоим ва нозик',
    unrounded: 'Ғайрилабӣ',
    rounded: 'Лабӣ',
    contrastTitle: 'Фарқи ғафс ↔ нозикро бишнавед',
    contrastSub: 'Танҳо садонок иваз шавад, маъно ҳам дигар мешавад:',
    tapHint: 'Барои шунидан пахш кунед',
  },
  kaa: {
    all: 'Barlıǵı (29)',
    kalinShort: 'Qalıń dawıslı (4)',
    inceShort: 'Jińishke dawıslı (4)',
    consonantsShort: 'Dawıssız (21)',
    kalinTitle: 'Qalıń dawıslılar (Kalın)',
    kalinSub: 'Til artqa · tereń, qalıń sesler',
    inceTitle: 'Jińishke dawıslılar (İnce)',
    inceSub: 'Til aldında · jumsaq, jińishke sesler',
    unrounded: 'Erińsiz',
    rounded: 'Erinli',
    contrastTitle: 'Qalıń ↔ Jińishke parqın tıńlań',
    contrastSub: 'Tek dawıslı ózgerse, mánisi de ózgeredi:',
    tapHint: 'Tıńlaw ushın basıń',
  },
  kk: {
    all: 'Барлығы (29)',
    kalinShort: 'Жуан дауысты (4)',
    inceShort: 'Жіңішке дауысты (4)',
    consonantsShort: 'Дауыссыз (21)',
    kalinTitle: 'Жуан дауыстылар (Kalın)',
    kalinSub: 'Тіл артта · терең, жуан дыбыстар',
    inceTitle: 'Жіңішке дауыстылар (İnce)',
    inceSub: 'Тіл алда · жұмсақ, жіңішке дыбыстар',
    unrounded: 'Езулік',
    rounded: 'Еріндік',
    contrastTitle: 'Жуан ↔ Жіңішке айырмашылығын тыңдаңыз',
    contrastSub: 'Тек дауысты өзгерсе, сөздің мағынасы да өзгереді:',
    tapHint: 'Тыңдау үшін басыңыз',
  },
  az: {
    all: 'Hamısı (29)',
    kalinShort: 'Qalın sait (4)',
    inceShort: 'İncə sait (4)',
    consonantsShort: 'Samit (21)',
    kalinTitle: 'Qalın saitlər (Kalın)',
    kalinSub: 'Dil arxada · dərin, qalın səslər',
    inceTitle: 'İncə saitlər (İnce)',
    inceSub: 'Dil öndə · yumşaq, incə səslər',
    unrounded: 'Dodaqlanmayan',
    rounded: 'Dodaqlanan',
    contrastTitle: 'Qalın ↔ İncə fərqini dinləyin',
    contrastSub: 'Yalnız sait dəyişəndə məna da dəyişir:',
    tapHint: 'Dinləmək üçün toxunun',
  },
  tr: {
    all: 'Tümü (29)',
    kalinShort: 'Kalın ünlü (4)',
    inceShort: 'İnce ünlü (4)',
    consonantsShort: 'Ünsüz (21)',
    kalinTitle: 'Kalın ünlüler (a, ı, o, u)',
    kalinSub: 'Dil arkada · kalın ve derin sesler',
    inceTitle: 'İnce ünlüler (e, i, ö, ü)',
    inceSub: 'Dil önde · ince ve yumuşak sesler',
    unrounded: 'Düz',
    rounded: 'Yuvarlak',
    contrastTitle: 'Kalın ↔ İnce farkını dinleyin',
    contrastSub: 'Sadece ünlü değişince kelimenin anlamı da değişir:',
    tapHint: 'Dinlemek için dokunun',
  },
};

interface YumusakGVisualLabProps {
  onSpeak: (key: string, text: string) => void;
  speakingKey: string | null;
}

export function YumusakGVisualLab({ onSpeak, speakingKey }: YumusakGVisualLabProps) {
  const { t } = useLanguage();
  return (
    <div className="space-y-4 my-4">
      <div className="grid md:grid-cols-2 gap-4">
        {/* Card 1: Kalın ünlüler (a, ı, o, u) */}
        <div className="rounded-2xl overflow-hidden border border-[#E2D6CA] bg-white shadow-sm flex flex-col">
          <div className="relative h-44 sm:h-48 overflow-hidden bg-[#F5EFE8]">
            <img
              src={YUMUSAK_G_KALIN_ART}
              alt={t.lesson.ygKalinTitle}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2C221E]/85 via-[#2C221E]/45 to-transparent p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-200">
                {t.lesson.ygKalinBadge}
              </p>
              <p className="font-display text-xl font-semibold text-white">
                {t.lesson.ygKalinTitle}
              </p>
            </div>
          </div>

          <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
            <p className="text-xs sm:text-sm text-[#4E423B] leading-relaxed">
              {t.lesson.ygKalinDesc}
            </p>
            <div className="flex flex-wrap gap-2">
              {KALIN_YUMUSAK_G_WORDS.map((item) => {
                const key = `yg-kalin-${item.tr}`;
                const active = speakingKey === key;
                return (
                  <button
                    key={item.tr}
                    type="button"
                    onClick={() => onSpeak(key, item.tr)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#2C221E] text-white border-[#2C221E]'
                        : 'bg-[#FBF8F5] text-[#2C221E] border-[#E4D9CE] hover:border-[#2C221E]/50 hover:bg-[#F3ECE4]'
                    }`}
                  >
                    <Volume2 className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-amber-300' : 'text-[#8C6D59]'}`} />
                    <span className="font-semibold">{item.tr}</span>
                    <span className={`text-[11px] ${active ? 'text-amber-200' : 'text-[#7D7067]'}`}>
                      [{item.pron}]
                    </span>
                    <span className={`text-[10px] ${active ? 'text-white/75' : 'text-[#9A8D84]'}`}>
                      {item.uz}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Card 2: İnce ünlüler (e, i, ö, ü) */}
        <div className="rounded-2xl overflow-hidden border border-[#E2D6CA] bg-white shadow-sm flex flex-col">
          <div className="relative h-44 sm:h-48 overflow-hidden bg-[#F5EFE8]">
            <img
              src={YUMUSAK_G_INCE_ART}
              alt={t.lesson.ygInceTitle}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2C221E]/85 via-[#2C221E]/45 to-transparent p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-200">
                {t.lesson.ygInceBadge}
              </p>
              <p className="font-display text-xl font-semibold text-white">
                {t.lesson.ygInceTitle}
              </p>
            </div>
          </div>

          <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
            <p className="text-xs sm:text-sm text-[#4E423B] leading-relaxed">
              {t.lesson.ygInceDesc}
            </p>
            <div className="flex flex-wrap gap-2">
              {INCE_YUMUSAK_G_WORDS.map((item) => {
                const key = `yg-ince-${item.tr}`;
                const active = speakingKey === key;
                return (
                  <button
                    key={item.tr}
                    type="button"
                    onClick={() => onSpeak(key, item.tr)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#2C221E] text-white border-[#2C221E]'
                        : 'bg-[#FBF8F5] text-[#2C221E] border-[#E4D9CE] hover:border-[#2C221E]/50 hover:bg-[#F3ECE4]'
                    }`}
                  >
                    <Volume2 className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-amber-300' : 'text-[#B85C4F]'}`} />
                    <span className="font-semibold">{item.tr}</span>
                    <span className={`text-[11px] ${active ? 'text-amber-200' : 'text-[#7D7067]'}`}>
                      [{item.pron}]
                    </span>
                    <span className={`text-[10px] ${active ? 'text-white/75' : 'text-[#9A8D84]'}`}>
                      {item.uz}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Quick visual mnemonic bar */}
      <div className="rounded-xl bg-[#F4EEE7] border border-[#DFD5C9] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#3F342E]">
        <span className="font-semibold">{t.lesson.ygFormulaLabel}</span>
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-white border border-[#DED4C8] font-medium text-[#7D5A44]">
            {t.lesson.ygFormulaKalin}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white border border-[#DED4C8] font-medium text-[#9E4235]">
            {t.lesson.ygFormulaInce}
          </span>
        </div>
      </div>
    </div>
  );
}

interface SpecialLettersStripProps {
  onSpeak: (key: string, text: string) => void;
  speakingKey: string | null;
}

export function SpecialLettersStrip({ onSpeak, speakingKey }: SpecialLettersStripProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-3">
      {SPECIAL_LETTERS.map((item) => {
        const key = `ltr-${item.letter}`;
        const active = speakingKey === key;
        const spokenWord = item.word.split('/')[0]!.trim();
        return (
          <button
            key={item.letter}
            type="button"
            onClick={() => onSpeak(key, spokenWord)}
            className={`text-left rounded-xl p-3 border transition-all cursor-pointer ${
              active
                ? 'bg-[#2C221E] text-white border-[#2C221E] shadow-md'
                : 'bg-[#FBF8F5] text-[#2C221E] border-[#E4D9CE] hover:border-[#2C221E]/40 hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-display text-xl font-semibold leading-none">
                {item.letter}
              </span>
              <Volume2 className={`w-3.5 h-3.5 ${active ? 'text-amber-300' : 'text-[#8C7F76]'}`} />
            </div>
            <p className={`mt-1.5 text-[11px] font-semibold ${active ? 'text-amber-200' : 'text-[#8C5B4D]'}`}>
              = {item.sound}
            </p>
            <p className={`text-[11px] mt-0.5 truncate ${active ? 'text-white/85' : 'text-[#6B5E56]'}`}>
              <em>{item.word}</em>{' '}
              <span className="opacity-80">({item.uz})</span>
            </p>
          </button>
        );
      })}
    </div>
  );
}

interface FullAlphabetStripProps {
  onSpeak: (key: string, text: string) => void;
  speakingKey: string | null;
}

export function FullAlphabetStrip({ onSpeak, speakingKey }: FullAlphabetStripProps) {
  const { lang } = useLanguage();
  const ui = VOWEL_GUIDE_UI[lang];
  const [filter, setFilter] = useState<'all' | 'kalin' | 'ince' | 'consonant'>('all');

  const isHighlighted = (item: (typeof FULL_TURKISH_ALPHABET)[number]) => {
    if (filter === 'all') return true;
    if (filter === 'kalin') return item.vowelGroup === 'kalin';
    if (filter === 'ince') return item.vowelGroup === 'ince';
    return !item.vowelGroup;
  };

  return (
    <div className="my-3 rounded-2xl border border-[#E2D6CA] bg-[#FBF8F5] p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#2C221E]">A — Z · 29</span>
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
              filter === 'all'
                ? 'bg-[#2C221E] text-white border-[#2C221E]'
                : 'bg-white text-[#4E423B] border-[#DED4C8] hover:border-[#2C221E]/40'
            }`}
          >
            {ui.all}
          </button>
          <button
            type="button"
            onClick={() => setFilter('kalin')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
              filter === 'kalin'
                ? 'bg-[#9E1F24] text-white border-[#9E1F24]'
                : 'bg-[#9E1F24]/10 text-[#6F171B] border-[#9E1F24]/30 hover:border-[#9E1F24]'
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-current opacity-80" />
            <span>{ui.kalinShort}: A, I, O, U</span>
          </button>
          <button
            type="button"
            onClick={() => setFilter('ince')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
              filter === 'ince'
                ? 'bg-[#365688] text-white border-[#365688]'
                : 'bg-[#365688]/10 text-[#233756] border-[#365688]/30 hover:border-[#365688]'
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-current opacity-80" />
            <span>{ui.inceShort}: E, İ, Ö, Ü</span>
          </button>
          <button
            type="button"
            onClick={() => setFilter('consonant')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
              filter === 'consonant'
                ? 'bg-[#4E423B] text-white border-[#4E423B]'
                : 'bg-white text-[#6B5E56] border-[#DED4C8] hover:border-[#2C221E]/40'
            }`}
          >
            <span>{ui.consonantsShort}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-10 gap-1.5 sm:gap-2">
        {FULL_TURKISH_ALPHABET.map((item) => {
          const key = `abc-${item.upper}`;
          const active = speakingKey === key;
          const highlighted = isHighlighted(item);
          return (
            <button
              key={item.upper}
              type="button"
              onClick={() => onSpeak(key, item.example)}
              className={`rounded-xl px-2 py-2 text-center border transition-all cursor-pointer ${
                !highlighted ? 'opacity-30 scale-[0.97]' : ''
              } ${
                active
                  ? 'bg-[#2C221E] text-white border-[#2C221E] shadow-sm'
                  : item.vowelGroup === 'kalin'
                    ? 'bg-[#9E1F24]/10 text-[#2C221E] border-[#9E1F24]/35 hover:border-[#9E1F24]'
                    : item.vowelGroup === 'ince'
                      ? 'bg-[#365688]/10 text-[#2C221E] border-[#365688]/35 hover:border-[#365688]'
                      : 'bg-white text-[#2C221E] border-[#E4D9CE] hover:border-[#2C221E]/40'
              }`}
              title={`${item.upper} ${item.lower} — ${item.example}`}
            >
              <div className="font-display text-lg font-semibold leading-none">
                {item.upper} {item.lower}
              </div>
              <div
                className={`mt-1 text-[10px] truncate ${
                  active ? 'text-amber-200' : 'text-[#7D7067]'
                }`}
              >
                {item.example}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface VowelPronunciationGuideProps {
  onSpeak: (key: string, text: string) => void;
  speakingKey: string | null;
}

export function VowelPronunciationGuide({ onSpeak, speakingKey }: VowelPronunciationGuideProps) {
  const { lang } = useLanguage();
  const ui = VOWEL_GUIDE_UI[lang];

  const renderGroupCard = (
    title: string,
    subtitle: string,
    letters: VowelDetail[],
    accent: 'kalin' | 'ince',
  ) => {
    const isKalin = accent === 'kalin';
    const headerBadge = isKalin
      ? 'bg-[#9E1F24] text-white'
      : 'bg-[#365688] text-white';
    const cardBorder = isKalin ? 'border-[#9E1F24]/30' : 'border-[#365688]/30';
    const pronBadge = isKalin
      ? 'bg-[#9E1F24]/10 text-[#7E171B] border-[#9E1F24]/25'
      : 'bg-[#365688]/10 text-[#233756] border-[#365688]/25';
    const activeChip = isKalin
      ? 'bg-[#9E1F24] text-white border-[#9E1F24]'
      : 'bg-[#365688] text-white border-[#365688]';

    return (
      <div className={`rounded-2xl border ${cardBorder} bg-white p-4 space-y-3 shadow-sm`}>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#ECE4DC]">
          <div>
            <h4 className="font-display text-lg font-semibold text-[#2C221E] leading-tight">
              {title}
            </h4>
            <p className="text-[11px] text-[#6B5E56] mt-0.5">{subtitle}</p>
          </div>
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold tracking-wider ${headerBadge}`}>
            {isKalin ? 'a · ı · o · u' : 'e · i · ö · ü'}
          </span>
        </div>

        <div className="space-y-2.5">
          {letters.map((v) => {
            const key1 = `vp-${accent}-${v.upper}-1`;
            const key2 = `vp-${accent}-${v.upper}-2`;
            const active1 = speakingKey === key1;
            const active2 = speakingKey === key2;

            return (
              <div
                key={v.upper}
                className="rounded-xl border border-[#E4D9CE] bg-[#FBF8F5] p-3 space-y-2"
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => onSpeak(key1, v.word1)}
                    title={ui.tapHint}
                    className={`w-14 h-14 rounded-xl border flex flex-col items-center justify-center shrink-0 transition-colors cursor-pointer ${
                      active1 ? activeChip : `bg-white ${cardBorder} text-[#2C221E] hover:bg-[#F3ECE4]`
                    }`}
                  >
                    <span className="font-display text-xl font-bold leading-none">
                      {v.upper} {v.lower}
                    </span>
                    <Volume2 className={`w-3 h-3 mt-1 ${active1 ? 'opacity-100' : 'opacity-55'}`} />
                  </button>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={`px-2 py-0.5 rounded-md text-xs font-semibold border ${pronBadge}`}>
                        [{v.pron}]
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-white border border-[#DED4C8] text-[#564B44]">
                        {v.ipa}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#EFECE8] text-[#564B44]">
                        {v.rounded ? ui.rounded : ui.unrounded}
                      </span>
                    </div>
                    <p className="text-xs text-[#4E423B] leading-relaxed">{v.tip[lang]}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pl-0 sm:pl-[68px]">
                  <button
                    type="button"
                    onClick={() => onSpeak(key1, v.word1)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs border transition-colors cursor-pointer ${
                      active1
                        ? activeChip
                        : 'bg-white text-[#2C221E] border-[#DED4C8] hover:border-[#2C221E]/40'
                    }`}
                  >
                    <Volume2 className="w-3 h-3 shrink-0 opacity-75" />
                    <span className="font-semibold">{v.word1}</span>
                    <span className={`text-[10px] ${active1 ? 'text-white/80' : 'text-[#7D7067]'}`}>
                      ({glossWord(v.uz1, lang)})
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSpeak(key2, v.word2)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs border transition-colors cursor-pointer ${
                      active2
                        ? activeChip
                        : 'bg-white text-[#2C221E] border-[#DED4C8] hover:border-[#2C221E]/40'
                    }`}
                  >
                    <Volume2 className="w-3 h-3 shrink-0 opacity-75" />
                    <span className="font-semibold">{v.word2}</span>
                    <span className={`text-[10px] ${active2 ? 'text-white/80' : 'text-[#7D7067]'}`}>
                      ({glossWord(v.uz2, lang)})
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4 my-4">
      <div className="grid md:grid-cols-2 gap-4">
        {renderGroupCard(ui.kalinTitle, ui.kalinSub, KALIN_VOWELS, 'kalin')}
        {renderGroupCard(ui.inceTitle, ui.inceSub, INCE_VOWELS, 'ince')}
      </div>

      {/* Minimal contrast pairs: Qalin vs Ingichka */}
      <div className="rounded-2xl border border-[#E2D6CA] bg-[#FBF8F5] p-4 space-y-2.5">
        <div>
          <p className="text-xs font-semibold text-[#2C221E]">{ui.contrastTitle}</p>
          <p className="text-[11px] text-[#6B5E56] mt-0.5">{ui.contrastSub}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {VOWEL_CONTRAST_PAIRS.map((item) => {
            const kLeft = `vc-l-${item.left}`;
            const kRight = `vc-r-${item.right}`;
            const aLeft = speakingKey === kLeft;
            const aRight = speakingKey === kRight;
            return (
              <div
                key={item.pair}
                className="rounded-xl border border-[#DED4C8] bg-white p-2.5 flex flex-col gap-1.5"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-center text-[#6B5E56]">
                  {item.pair}
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => onSpeak(kLeft, item.left)}
                    className={`rounded-lg px-2 py-1.5 text-center border text-xs transition-colors cursor-pointer ${
                      aLeft
                        ? 'bg-[#9E1F24] text-white border-[#9E1F24]'
                        : 'bg-[#9E1F24]/8 text-[#6F171B] border-[#9E1F24]/25 hover:border-[#9E1F24]'
                    }`}
                  >
                    <div className="font-semibold flex items-center justify-center gap-1">
                      <Volume2 className="w-3 h-3 shrink-0 opacity-75" />
                      <span>{item.left}</span>
                    </div>
                    <div className={`text-[10px] truncate ${aLeft ? 'text-white/80' : 'text-[#7D7067]'}`}>
                      {item.leftUz}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSpeak(kRight, item.right)}
                    className={`rounded-lg px-2 py-1.5 text-center border text-xs transition-colors cursor-pointer ${
                      aRight
                        ? 'bg-[#365688] text-white border-[#365688]'
                        : 'bg-[#365688]/8 text-[#233756] border-[#365688]/25 hover:border-[#365688]'
                    }`}
                  >
                    <div className="font-semibold flex items-center justify-center gap-1">
                      <Volume2 className="w-3 h-3 shrink-0 opacity-75" />
                      <span>{item.right}</span>
                    </div>
                    <div className={`text-[10px] truncate ${aRight ? 'text-white/80' : 'text-[#7D7067]'}`}>
                      {item.rightUz}
                    </div>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface VowelHarmonyVisualCardProps {
  onSpeak: (key: string, text: string) => void;
  speakingKey: string | null;
}

export function VowelHarmonyVisualCard({ onSpeak, speakingKey }: VowelHarmonyVisualCardProps) {
  const { t } = useLanguage();
  const kalinPairs = [
    { base: 'kitap', plural: 'kitaplar', uz: 'kitoblar' },
    { base: 'kapı', plural: 'kapılar', uz: 'eshiklar' },
    { base: 'yol', plural: 'yollar', uz: 'yoʻllar' },
    { base: 'okul', plural: 'okullar', uz: 'maktablar' },
  ];
  const incePairs = [
    { base: 'kalem', plural: 'kalemler', uz: 'qalamlar' },
    { base: 'kedi', plural: 'kediler', uz: 'mushuklar' },
    { base: 'göz', plural: 'gözler', uz: 'koʻzlar' },
    { base: 'gün', plural: 'günler', uz: 'kunlar' },
  ];

  return (
    <div className="grid sm:grid-cols-2 gap-3.5 my-3">
      <div className="rounded-2xl border border-[#E2D6CA] bg-[#FBF8F5] p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#6F4E37]">{t.lesson.vhKalinTitle}</span>
          <span className="font-display text-base font-bold text-[#2C221E]">a · ı · o · u</span>
        </div>
        <p className="text-xs text-[#6B5E56]">{t.lesson.vhKalinRule}</p>
        <div className="flex flex-wrap gap-1.5">
          {kalinPairs.map((p) => {
            const key = `vh-k-${p.plural}`;
            return (
              <button
                key={p.plural}
                type="button"
                onClick={() => onSpeak(key, `${p.base}, ${p.plural}`)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${
                  speakingKey === key
                    ? 'bg-[#2C221E] text-white border-[#2C221E]'
                    : 'bg-white text-[#2C221E] border-[#DED5C9] hover:border-[#2C221E]/40'
                }`}
              >
                <Volume2 className="w-3 h-3 opacity-70" />
                <span>{p.plural}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-[#E2D6CA] bg-[#FBF8F5] p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#9E4235]">{t.lesson.vhInceTitle}</span>
          <span className="font-display text-base font-bold text-[#2C221E]">e · i · ö · ü</span>
        </div>
        <p className="text-xs text-[#6B5E56]">{t.lesson.vhInceRule}</p>
        <div className="flex flex-wrap gap-1.5">
          {incePairs.map((p) => {
            const key = `vh-i-${p.plural}`;
            return (
              <button
                key={p.plural}
                type="button"
                onClick={() => onSpeak(key, `${p.base}, ${p.plural}`)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${
                  speakingKey === key
                    ? 'bg-[#2C221E] text-white border-[#2C221E]'
                    : 'bg-white text-[#2C221E] border-[#DED5C9] hover:border-[#2C221E]/40'
                }`}
              >
                <Volume2 className="w-3 h-3 opacity-70" />
                <span>{p.plural}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface GreetingItem {
  tr: string;
  pron: string;
  reply?: string;
  replyPron?: string;
  uz: string;
  note?: Record<LanguageId, string>;
}

const DAILY_GREETINGS: GreetingItem[] = [
  {
    tr: 'Merhaba!',
    pron: 'merhaba (tez: meraba)',
    uz: 'Salom!',
    note: {
      uz: 'Har qanday vaqtda',
      ru: 'В любое время',
      en: 'Any time of day',
      tg: 'Дар ҳар вақт',
      kaa: 'Hár qanday waqıtta',
      kk: 'Кез келген уақытта',
      az: 'İstənilən vaxt',
      tr: 'Her zaman',
    },
  },
  {
    tr: 'Günaydın!',
    pron: 'günaydın / gyunaydın',
    uz: 'Xayrli tong!',
    note: {
      uz: 'Ertalab (~11:00)',
      ru: 'Утром (~11:00)',
      en: 'Morning (~11:00)',
      tg: 'Пагоҳ (~11:00)',
      kaa: 'Azanda (~11:00)',
      kk: 'Таңертең (~11:00)',
      az: 'Səhər (~11:00)',
      tr: 'Sabah (~11:00)',
    },
  },
  {
    tr: 'İyi günler!',
    pron: 'iyi günler',
    reply: 'Size de!',
    replyPron: 'size de',
    uz: 'Xayrli kun!',
    note: {
      uz: 'Kunduzi (11–17)',
      ru: 'Днём (11–17)',
      en: 'Daytime (11–17)',
      tg: 'Рӯзона (11–17)',
      kaa: 'Kúndiz (11–17)',
      kk: 'Күндіз (11–17)',
      az: 'Gündüz (11–17)',
      tr: 'Gündüz (11–17)',
    },
  },
  {
    tr: 'İyi akşamlar!',
    pron: 'iyi akshamlar',
    uz: 'Xayrli kech!',
    note: {
      uz: 'Kechqurun (17–22)',
      ru: 'Вечером (17–22)',
      en: 'Evening (17–22)',
      tg: 'Бегоҳ (17–22)',
      kaa: 'Keshqurın (17–22)',
      kk: 'Кешке (17–22)',
      az: 'Axşam (17–22)',
      tr: 'Akşam (17–22)',
    },
  },
  {
    tr: 'İyi geceler!',
    pron: 'iyi jejeler',
    uz: 'Xayrli tun!',
    note: {
      uz: 'Uxlashdan oldin',
      ru: 'Перед сном',
      en: 'Before sleep',
      tg: 'Пеш аз хоб',
      kaa: 'Uyqıdan aldın',
      kk: 'Ұйқыдан бұрын',
      az: 'Yatmazdan əvvəl',
      tr: 'Uyumadan önce',
    },
  },
  {
    tr: 'Hoş geldiniz!',
    pron: 'hosh geldiniz',
    reply: 'Hoş bulduk!',
    replyPron: 'hosh bulduk',
    uz: 'Xush kelibsiz! — Xush koʻrdik!',
  },
  {
    tr: 'Nasılsınız?',
    pron: 'nasılsınız',
    reply: 'İyiyim, teşekkür ederim.',
    replyPron: 'iyiyim, teshekkür ederim',
    uz: 'Qalaysiz? — Yaxshiman, rahmat.',
  },
  {
    tr: 'Sağ ol!',
    pron: 'saa ol (ğ choʻziladi)',
    reply: 'Görüşürüz!',
    replyPron: 'görüshürüz',
    uz: 'Rahmat! — Koʻrishguncha!',
  },
  {
    tr: 'Hoşça kalın!',
    pron: 'hoshcha qalın',
    reply: 'Güle güle!',
    replyPron: 'güle güle',
    uz: 'Xayr, sogʻ qoling! — Yaxshi boring!',
  },
];

const GREETINGS_TITLE: Record<LanguageId, { title: string; replyLabel: string }> = {
  uz: { title: 'Ovozli talaffuz bilan tinglang:', replyLabel: 'Javobi:' },
  ru: { title: 'Прослушайте произношение:', replyLabel: 'Ответ:' },
  en: { title: 'Listen to pronunciation:', replyLabel: 'Reply:' },
  tg: { title: 'Талаффузро гӯш кунед:', replyLabel: 'Ҷавоб:' },
  kaa: { title: 'Dawıslı aytılıwın tıńlań:', replyLabel: 'Juwabı:' },
  kk: { title: 'Айтылуын тыңдаңыз:', replyLabel: 'Жауабы:' },
  az: { title: 'Tələffüzünü dinləyin:', replyLabel: 'Cavabı:' },
  tr: { title: 'Telaffuzunu dinleyin:', replyLabel: 'Yanıt:' },
};

interface DailyGreetingsStripProps {
  onSpeak: (key: string, text: string) => void;
  speakingKey: string | null;
}

export function DailyGreetingsStrip({ onSpeak, speakingKey }: DailyGreetingsStripProps) {
  const { lang } = useLanguage();
  const labels = GREETINGS_TITLE[lang];

  return (
    <div className="my-3.5 rounded-2xl border border-[#E2D6CA] bg-[#FBF8F5] p-3.5 sm:p-4 space-y-2.5">
      <p className="text-xs font-semibold text-[#2C221E]">{labels.title}</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {DAILY_GREETINGS.map((item) => {
          const kMain = `gr-m-${item.tr}`;
          const kReply = `gr-r-${item.reply || ''}`;
          const activeMain = speakingKey === kMain;
          const activeReply = speakingKey === kReply;

          return (
            <div
              key={item.tr}
              className="rounded-xl border border-[#E4D9CE] bg-white p-3 flex flex-col justify-between gap-2"
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSpeak(kMain, item.tr)}
                    className={`inline-flex items-center gap-1.5 text-left rounded-lg px-2 py-1 -mx-1 border transition-colors cursor-pointer ${
                      activeMain
                        ? 'bg-[#9E1F24] text-white border-[#9E1F24]'
                        : 'bg-transparent border-transparent text-[#2C221E] hover:bg-[#F3ECE4]'
                    }`}
                  >
                    <Volume2 className={`w-3.5 h-3.5 shrink-0 ${activeMain ? 'text-white' : 'text-[#9E1F24]'}`} />
                    <span className="font-display text-sm font-semibold leading-snug">{item.tr}</span>
                  </button>
                  {item.note && (
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#EFECE8] text-[#564B44] shrink-0">
                      {item.note[lang]}
                    </span>
                  )}
                </div>

                <p className="text-[11px] font-mono text-[#7E171B] bg-[#9E1F24]/8 border border-[#9E1F24]/20 rounded-md px-2 py-0.5 w-fit">
                  [{item.pron}]
                </p>
              </div>

              {item.reply && item.replyPron && (
                <div className="pt-1.5 border-t border-[#F1EAE2] space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] text-[#7D7067]">{labels.replyLabel}</span>
                    <button
                      type="button"
                      onClick={() => onSpeak(kReply, item.reply!)}
                      className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-md border transition-colors cursor-pointer ${
                        activeReply
                          ? 'bg-[#365688] text-white border-[#365688]'
                          : 'bg-[#FBF8F5] text-[#2C221E] border-[#DED4C8] hover:border-[#365688]/50'
                      }`}
                    >
                      <Volume2 className="w-3 h-3 shrink-0 opacity-75" />
                      <span>{item.reply}</span>
                    </button>
                  </div>
                  <p className="text-[10px] font-mono text-[#233756]">[{item.replyPron}]</p>
                </div>
              )}

              <p className="text-[11px] text-[#6B5E56]">{item.uz}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface LessonVisualHeroProps {
  lesson: Lesson;
  stepCount: number;
}

export function LessonVisualHero({ lesson, stepCount }: LessonVisualHeroProps) {
  const { lang, t } = useLanguage();
  const artwork = getLessonArtwork(lesson.id, lesson.levelCode);
  const meta = getLessonVisualConfig(lesson.id);
  const TopicIcon = meta.icon;

  return (
    <div className="relative rounded-2xl overflow-hidden border border-[#E2D6CA] mb-6 shadow-[0_12px_30px_-20px_rgba(34,23,19,0.28)]">
      <div className="grid md:grid-cols-12 items-stretch">
        <div className="md:col-span-5 relative min-h-[175px] md:min-h-[200px] bg-[#F4EEE7] overflow-hidden">
          <img
            src={artwork}
            alt={getLocalizedLessonTitle(lesson.id, lesson.titleUz, lang)}
            className="lesson-ken-burns w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
          <div className="lesson-float absolute left-3 bottom-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/92 border border-white/80 shadow-md backdrop-blur-sm">
            <span
              className="w-6 h-6 rounded-full flex items-center justify-center text-white"
              style={{ backgroundColor: meta.accent }}
            >
              <TopicIcon className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs font-bold text-[#2C221E] tracking-tight">{meta.symbol}</span>
          </div>
        </div>
        <div className="md:col-span-7 editorial-dark-panel p-5 sm:p-6 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] editorial-accent-text">
              {lesson.levelCode} · {translateLessonCategory(lesson.categoryUz, lang)} · {lesson.durationMinutes} {t.lesson.minutesShort}
            </p>
            <h2 className="font-display text-2xl sm:text-[26px] font-semibold editorial-on-dark leading-tight">
              {lesson.grammarTitleUz}
            </h2>
            <p className="text-xs sm:text-sm editorial-muted-text leading-relaxed">
              {getLocalizedLessonSummary(lesson.id, lesson.summaryUz, lang)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] editorial-muted-text pt-1">
            <span className="px-2.5 py-1 rounded-full bg-white/12 border border-white/20 editorial-on-dark font-medium">
              {stepCount} {t.lesson.stepsBadge}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/12 border border-white/20 editorial-on-dark font-medium">
              {lesson.grammarExamples.length} {t.lesson.examplesBadge}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/12 border border-white/20 editorial-on-dark font-medium">
              {lesson.vocabulary.length} {t.lesson.wordsBadge}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
