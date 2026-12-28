import {
  AlertTriangle,
  BookOpen,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Crown,
  Flame,
  Globe,
  Heart,
  HelpCircle,
  LayoutGrid,
  Lightbulb,
  Link2,
  MapPin,
  MessageCircle,
  Mic,
  Pause,
  Play,
  RectangleHorizontal,
  RotateCw,
  Scale,
  ShoppingBag,
  Shuffle,
  Sparkles,
  Stethoscope,
  Sun,
  Table2,
  Trophy,
  Users,
  Utensils,
  Volume2,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useLanguage, type LanguageId } from '../lib/i18n';
import type { Lesson } from '../types/academy';

interface SuffixDemoItem {
  root: string;
  suffix: string;
  result: string;
  note: string;
}

interface TimelineStop {
  key: 'past' | 'now' | 'future';
  label: string;
  example: string;
  meaning: string;
}

type MotionMode = 'suffix' | 'timeline' | 'clock' | 'wave' | 'scale' | 'compass';

interface LessonVisualConfig {
  icon: LucideIcon;
  symbol: string;
  accent: string;
  mode: MotionMode;
  suffixes?: SuffixDemoItem[];
  activeTimeline?: 'past' | 'now' | 'future' | 'all';
}

const LESSON_VISUAL_MAP: Record<string, LessonVisualConfig> = {
  // A1
  'a1-01': { icon: Volume2, symbol: 'Aa·ğ', accent: '#9E1F24', mode: 'wave' },
  'a1-02': {
    icon: Link2,
    symbol: '-lar/-ler',
    accent: '#9E1F24',
    mode: 'suffix',
    suffixes: [
      { root: 'kitap', suffix: '+lar', result: 'kitaplar', note: 'a → -lar' },
      { root: 'kalem', suffix: '+ler', result: 'kalemler', note: 'e → -ler' },
      { root: 'okul', suffix: '+lar', result: 'okullar', note: 'u → -lar' },
      { root: 'göz', suffix: '+ler', result: 'gözler', note: 'ö → -ler' },
    ],
  },
  'a1-03': {
    icon: Users,
    symbol: 'Ben·Sen',
    accent: '#365688',
    mode: 'suffix',
    suffixes: [
      { root: 'öğrenci', suffix: '+yim', result: 'öğrenciyim', note: 'ben' },
      { root: 'öğrenci', suffix: '+sin', result: 'öğrencisin', note: 'sen' },
      { root: 'öğrenci', suffix: '+yiz', result: 'öğrenciyiz', note: 'biz' },
      { root: 'öğrenci', suffix: '+siniz', result: 'öğrencisiniz', note: 'siz' },
    ],
  },
  'a1-04': { icon: Clock, symbol: '12:30', accent: '#7B685B', mode: 'clock' },
  'a1-05': {
    icon: Heart,
    symbol: 'Evim',
    accent: '#9E1F24',
    mode: 'suffix',
    suffixes: [
      { root: 'ev', suffix: '+im', result: 'evim', note: 'benim' },
      { root: 'ev', suffix: '+in', result: 'evin', note: 'senin' },
      { root: 'anne', suffix: '+si', result: 'annesi', note: 'onun' },
      { root: 'aile', suffix: '+miz', result: 'ailemiz', note: 'bizim' },
    ],
  },
  'a1-06': { icon: Flame, symbol: '-yor', accent: '#9E1F24', mode: 'timeline', activeTimeline: 'now' },
  'a1-07': {
    icon: MapPin,
    symbol: '-da/-de',
    accent: '#1F4A23',
    mode: 'suffix',
    suffixes: [
      { root: 'ev', suffix: '+de', result: 'evde', note: 'uyda' },
      { root: 'okul', suffix: '+da', result: 'okulda', note: 'maktabda' },
      { root: 'park', suffix: '+ta', result: 'parkta', note: 'parkda' },
      { root: 'mutfak', suffix: '+ta', result: 'mutfakta', note: 'oshxonada' },
    ],
  },
  'a1-08': {
    icon: Compass,
    symbol: '→ / ←',
    accent: '#365688',
    mode: 'suffix',
    suffixes: [
      { root: 'okul', suffix: '+a', result: 'okula', note: 'ga →' },
      { root: 'ev', suffix: '+e', result: 'eve', note: 'ga →' },
      { root: 'iş', suffix: '+ten', result: 'işten', note: '← dan' },
      { root: 'çarşı', suffix: '+dan', result: 'çarşıdan', note: '← dan' },
    ],
  },
  'a1-09': { icon: Calendar, symbol: '☀·❄', accent: '#7B685B', mode: 'clock' },
  'a1-10': { icon: ShoppingBag, symbol: '₺', accent: '#9E1F24', mode: 'wave' },

  // A2
  'a2-01': { icon: Clock, symbol: '-dı/-di', accent: '#5E0B0E', mode: 'timeline', activeTimeline: 'past' },
  'a2-02': { icon: Compass, symbol: '-acak', accent: '#365688', mode: 'timeline', activeTimeline: 'future' },
  'a2-03': { icon: Utensils, symbol: 'Çay', accent: '#9E1F24', mode: 'wave' },
  'a2-04': { icon: MessageCircle, symbol: '-miş', accent: '#7B685B', mode: 'timeline', activeTimeline: 'past' },
  'a2-05': { icon: Scale, symbol: 'daha/en', accent: '#365688', mode: 'scale' },
  'a2-06': {
    icon: Sparkles,
    symbol: '-alım',
    accent: '#1F4A23',
    mode: 'suffix',
    suffixes: [
      { root: 'git', suffix: '+elim', result: 'gidelim', note: 'boraylik' },
      { root: 'başla', suffix: '+yalım', result: 'başlayalım', note: 'boshlaylik' },
      { root: 'iç', suffix: '+elim', result: 'içelim', note: 'ichaylik' },
      { root: 'bak', suffix: '+alım', result: 'bakalım', note: 'qaraylik' },
    ],
  },
  'a2-07': { icon: Stethoscope, symbol: 'Sağlık', accent: '#1F4A23', mode: 'wave' },
  'a2-08': { icon: Sun, symbol: '-ar/-er', accent: '#9E1F24', mode: 'timeline', activeTimeline: 'all' },
  'a2-09': { icon: Compass, symbol: 'Yol', accent: '#365688', mode: 'compass' },
  'a2-10': {
    icon: Trophy,
    symbol: '-ebil',
    accent: '#1F4A23',
    mode: 'suffix',
    suffixes: [
      { root: 'yap', suffix: '+abilirim', result: 'yapabilirim', note: 'qila olaman' },
      { root: 'konuş', suffix: '+abilirsin', result: 'konuşabilirsin', note: 'gapira olasan' },
      { root: 'yüz', suffix: '+ebilir', result: 'yüzebilir', note: 'suza oladi' },
      { root: 'gel', suffix: '+ebiliriz', result: 'gelebiliriz', note: 'kela olamiz' },
    ],
  },

  // B1
  'b1-01': {
    icon: AlertTriangle,
    symbol: '-malı',
    accent: '#9E1F24',
    mode: 'suffix',
    suffixes: [
      { root: 'çalış', suffix: '+malısın', result: 'çalışmalısın', note: 'oʻqishing kerak' },
      { root: 'uyu', suffix: '+malıyım', result: 'uyumalıyım', note: 'uxlashim kerak' },
      { root: 'dinlen', suffix: '+melisiniz', result: 'dinlenmelisiniz', note: 'dam oling' },
      { root: 'oku', suffix: '+malıyız', result: 'okumalıyız', note: 'oʻqishimiz shart' },
    ],
  },
  'b1-02': {
    icon: Sparkles,
    symbol: '-sa/-se',
    accent: '#365688',
    mode: 'suffix',
    suffixes: [
      { root: 'gel', suffix: '+se', result: 'gelse', note: 'kelsa' },
      { root: 'ol', suffix: '+sa', result: 'olsa', note: 'boʻlsa' },
      { root: 'iste', suffix: '+sen', result: 'istesen', note: 'istasang' },
      { root: 'bil', suffix: '+sek', result: 'bilsek', note: 'bilsak' },
    ],
  },
  'b1-03': {
    icon: Link2,
    symbol: '-arak',
    accent: '#1F4A23',
    mode: 'suffix',
    suffixes: [
      { root: 'gül', suffix: '+erek', result: 'gülerek', note: 'kulib' },
      { root: 'koş', suffix: '+arak', result: 'koşarak', note: 'yugurib' },
      { root: 'gör', suffix: '+ünce', result: 'görünce', note: 'koʻrganda' },
      { root: 'sor', suffix: '+madan', result: 'sormadan', note: 'soʻramay' },
    ],
  },
  'b1-04': { icon: BookOpen, symbol: '-an/-dığım', accent: '#365688', mode: 'suffix', suffixes: [
    { root: 'gel', suffix: '+en', result: 'gelen', note: 'kelayotgan' },
    { root: 'oku', suffix: '+yan', result: 'okuyan', note: 'oʻqiyotgan' },
    { root: 'sev', suffix: '+diğim', result: 'sevdiğim', note: 'yoqtirganim' },
    { root: 'al', suffix: '+dığım', result: 'aldığım', note: 'olganim' },
  ] },
  'b1-05': { icon: Scale, symbol: 'Çünkü·Ama', accent: '#7B685B', mode: 'scale' },
  'b1-06': { icon: Briefcase, symbol: 'CV', accent: '#1F4A23', mode: 'wave' },
  'b1-07': { icon: Clock, symbol: 'Önce·Sonra', accent: '#365688', mode: 'timeline', activeTimeline: 'all' },
  'b1-08': { icon: Flame, symbol: '-(y)ken', accent: '#9E1F24', mode: 'timeline', activeTimeline: 'now' },
  'b1-09': { icon: Clock, symbol: '-ardı', accent: '#5E0B0E', mode: 'timeline', activeTimeline: 'past' },
  'b1-10': { icon: Globe, symbol: 'Kültür', accent: '#9E1F24', mode: 'compass' },

  // B2
  'b2-01': {
    icon: RotateCw,
    symbol: '-ıl/-il',
    accent: '#365688',
    mode: 'suffix',
    suffixes: [
      { root: 'yaz', suffix: '+ıldı', result: 'yazıldı', note: 'yozildi' },
      { root: 'aç', suffix: '+ıldı', result: 'açıldı', note: 'ochildi' },
      { root: 'yap', suffix: '+ılıyor', result: 'yapılıyor', note: 'qilinyapti' },
      { root: 'oku', suffix: '+ndu', result: 'okundu', note: 'oʻqildi' },
    ],
  },
  'b2-02': {
    icon: Sparkles,
    symbol: '-dır/-t',
    accent: '#9E1F24',
    mode: 'suffix',
    suffixes: [
      { root: 'yap', suffix: '+tırdı', result: 'yaptırdı', note: 'qildirdi' },
      { root: 'yaz', suffix: '+dırdı', result: 'yazdırdı', note: 'yozdirdi' },
      { root: 'temizle', suffix: '+tti', result: 'temizletti', note: 'tozalattirdi' },
      { root: 'anla', suffix: '+ttı', result: 'anlattı', note: 'tushuntirdi' },
    ],
  },
  'b2-03': { icon: MessageCircle, symbol: '“…”', accent: '#7B685B', mode: 'wave' },
  'b2-04': { icon: Scale, symbol: 'Rağmen', accent: '#9E1F24', mode: 'scale' },
  'b2-05': { icon: BookOpen, symbol: 'Rapor', accent: '#365688', mode: 'scale' },
  'b2-06': { icon: Clock, symbol: '-saydı', accent: '#5E0B0E', mode: 'timeline', activeTimeline: 'past' },
  'b2-07': { icon: Briefcase, symbol: 'Sayın', accent: '#1F4A23', mode: 'wave' },
  'b2-08': {
    icon: Users,
    symbol: '-ış/-iş',
    accent: '#365688',
    mode: 'suffix',
    suffixes: [
      { root: 'gör', suffix: '+üşmek', result: 'görüşmek', note: 'koʻrishmoq' },
      { root: 'tan', suffix: '+ışmak', result: 'tanışmak', note: 'tanishmoq' },
      { root: 'yaz', suffix: '+ışmak', result: 'yazışmak', note: 'yozishmoq' },
      { root: 'bak', suffix: '+ışmak', result: 'bakışmak', note: 'qarashmoq' },
    ],
  },
  'b2-09': { icon: Globe, symbol: 'Medya', accent: '#1F4A23', mode: 'compass' },
  'b2-10': { icon: Scale, symbol: 'Tez', accent: '#9E1F24', mode: 'scale' },

  // C1
  'c1-01': { icon: Sparkles, symbol: 'Deyim', accent: '#9E1F24', mode: 'wave' },
  'c1-02': { icon: BookOpen, symbol: 'Edebiyat', accent: '#5E0B0E', mode: 'wave' },
  'c1-03': { icon: Link2, symbol: 'Oysa', accent: '#365688', mode: 'scale' },
  'c1-04': { icon: BookOpen, symbol: 'Makale', accent: '#7B685B', mode: 'scale' },
  'c1-05': { icon: Crown, symbol: 'Diplomasi', accent: '#5E0B0E', mode: 'scale' },
  'c1-06': { icon: Mic, symbol: 'Hitabet', accent: '#9E1F24', mode: 'wave' },
  'c1-07': { icon: Globe, symbol: 'TR ↔ UZ', accent: '#365688', mode: 'scale' },
  'c1-08': { icon: Trophy, symbol: 'Liderlik', accent: '#1F4A23', mode: 'compass' },
  'c1-09': { icon: Crown, symbol: 'Miras', accent: '#7B685B', mode: 'compass' },
  'c1-10': { icon: Trophy, symbol: 'C1 ★', accent: '#9E1F24', mode: 'wave' },
};

export function getLessonVisualConfig(lessonId: string): LessonVisualConfig {
  return (
    LESSON_VISUAL_MAP[lessonId] || {
      icon: Sparkles,
      symbol: 'TR',
      accent: '#9E1F24',
      mode: 'wave',
    }
  );
}

export function getSectionIcon(title: string): LucideIcon {
  const low = title.toLocaleLowerCase('tr-TR');
  if (low.includes('xato') || low.includes('diqqat') || low.includes('istisno') || low.includes('error')) {
    return AlertTriangle;
  }
  if (low.includes('dialog') || low.includes('salom') || low.includes('suhbat') || low.includes('tanish')) {
    return MessageCircle;
  }
  if (low.includes('mashq') || low.includes('practice') || low.includes('test') || low.includes('quiz')) {
    return HelpCircle;
  }
  if (low.includes('jadval') || low.includes('alifbo') || low.includes('raqam') || low.includes('soat')) {
    return Table2;
  }
  if (low.includes('talaffuz') || low.includes('yumuşak') || low.includes('ğ') || low.includes('unli')) {
    return Volume2;
  }
  if (low.includes('qiyos') || low.includes('taqqos') || low.includes('farq') || low.includes('vs')) {
    return Scale;
  }
  if (low.includes('zamon') || low.includes('vaqt') || low.includes('kun') || low.includes('oy')) {
    return Clock;
  }
  if (low.includes('misol') || low.includes('ibora') || low.includes('maqol')) {
    return Sparkles;
  }
  return Lightbulb;
}

const MOTION_UI: Record<
  LanguageId,
  {
    liveVisual: string;
    suffixTitle: string;
    timelineTitle: string;
    past: string;
    now: string;
    future: string;
    clockTitle: string;
    waveTitle: string;
    scaleTitle: string;
    compassTitle: string;
    pause: string;
    play: string;
    flashTitle: string;
    flashSub: string;
    tapFlip: string;
    listen: string;
  }
> = {
  uz: {
    liveVisual: 'Harakatli vizual qoʻllanma',
    suffixTitle: 'Qoʻshimcha qanday ulanadi?',
    timelineTitle: 'Zamon chizigʻi (Past → Hozir → Kelajak)',
    past: 'Oʻtmish',
    now: 'Hozir',
    future: 'Kelajak',
    clockTitle: 'Vaqt va tartib dinamikasi',
    waveTitle: 'Jonli talaffuz va ritm',
    scaleTitle: 'Taqqoslash va muvozanat',
    compassTitle: 'Yoʻnalish va kontekst',
    pause: 'Toʻxtatish',
    play: 'Davom ettirish',
    flashTitle: 'Interaktiv aylanma kartalar',
    flashSub: 'Kartaga bosing — tarjima va misol aylanib ochiladi!',
    tapFlip: 'Aylantirish uchun bosing',
    listen: 'Tinglash',
  },
  ru: {
    liveVisual: 'Анимированная схема',
    suffixTitle: 'Как присоединяется суффикс?',
    timelineTitle: 'Линия времени (Прошлое → Сейчас → Будущее)',
    past: 'Прошлое',
    now: 'Сейчас',
    future: 'Будущее',
    clockTitle: 'Динамика времени и порядка',
    waveTitle: 'Живое произношение и ритм',
    scaleTitle: 'Сравнение и контраст',
    compassTitle: 'Направление и контекст',
    pause: 'Пауза',
    play: 'Пуск',
    flashTitle: 'Интерактивные карточки',
    flashSub: 'Нажмите на карточку, чтобы увидеть перевод и пример!',
    tapFlip: 'Нажмите для поворота',
    listen: 'Слушать',
  },
  en: {
    liveVisual: 'Animated visual guide',
    suffixTitle: 'How the suffix snaps on',
    timelineTitle: 'Tense timeline (Past → Now → Future)',
    past: 'Past',
    now: 'Now',
    future: 'Future',
    clockTitle: 'Time & sequence in motion',
    waveTitle: 'Live rhythm & pronunciation',
    scaleTitle: 'Comparison & balance',
    compassTitle: 'Direction & context',
    pause: 'Pause',
    play: 'Play',
    flashTitle: 'Interactive flip flashcards',
    flashSub: 'Tap any card to flip and reveal the meaning and example!',
    tapFlip: 'Tap to flip',
    listen: 'Listen',
  },
  tg: {
    liveVisual: 'Дастури аниматсионӣ',
    suffixTitle: 'Пасванд чӣ тавр мепайвандад?',
    timelineTitle: 'Хатти замон (Гузашта → Ҳозир → Оянда)',
    past: 'Гузашта',
    now: 'Ҳозир',
    future: 'Оянда',
    clockTitle: 'Динамикаи вақт ва тартиб',
    waveTitle: 'Талаффуз ва оҳанги зинда',
    scaleTitle: 'Муқоиса ва тавозун',
    compassTitle: 'Самт ва контекст',
    pause: 'Ист',
    play: 'Идома',
    flashTitle: 'Кортҳои интерактивӣ',
    flashSub: 'Ба корт пахш кунед — тарҷума ва мисол кушода мешавад!',
    tapFlip: 'Барои гардонидан пахш кунед',
    listen: 'Гӯш кардан',
  },
  kaa: {
    liveVisual: 'Háreketli vizual qollanba',
    suffixTitle: 'Qosımsha qalay jalǵanadı?',
    timelineTitle: 'Waqıt sızıǵı (Ótken → Házir → Keleshek)',
    past: 'Ótken',
    now: 'Házir',
    future: 'Keleshek',
    clockTitle: 'Waqıt hám tártip dinamikası',
    waveTitle: 'Janlı aytılıw hám ritm',
    scaleTitle: 'Salıstırıw hám teńsalmaqlıq',
    compassTitle: 'Baǵdar hám kontekst',
    pause: 'Toqtatıw',
    play: 'Dawam etiw',
    flashTitle: 'Interaktiv aylanbalı kartalar',
    flashSub: 'Kartaǵa basıń — awdarma hám mısal ashıladı!',
    tapFlip: 'Aylandırıw ushın basıń',
    listen: 'Tıńlaw',
  },
  kk: {
    liveVisual: 'Анимациялық көрнекі құрал',
    suffixTitle: 'Жалғау қалай жалғанады?',
    timelineTitle: 'Уақыт сызығы (Өткен → Қазір → Келер)',
    past: 'Өткен',
    now: 'Қазір',
    future: 'Келер',
    clockTitle: 'Уақыт пен реттілік',
    waveTitle: 'Жанды айтылу мен ырғақ',
    scaleTitle: 'Салыстыру және теңгерім',
    compassTitle: 'Бағыт пен контекст',
    pause: 'Тоқтату',
    play: 'Жалғастыру',
    flashTitle: 'Интерактивті карточкалар',
    flashSub: 'Карточканы басыңыз — аудармасы мен мысалы ашылады!',
    tapFlip: 'Аудару үшін басыңыз',
    listen: 'Тыңдау',
  },
  az: {
    liveVisual: 'Hərəkətli vizual bələdçi',
    suffixTitle: 'Şəkilçi necə qoşulur?',
    timelineTitle: 'Zaman xətti (Keçmiş → İndi → Gələcək)',
    past: 'Keçmiş',
    now: 'İndi',
    future: 'Gələcək',
    clockTitle: 'Vaxt və ardıcıllıq',
    waveTitle: 'Canlı tələffüz və ritm',
    scaleTitle: 'Müqayisə və balans',
    compassTitle: 'İstiqamət və kontekst',
    pause: 'Dayandır',
    play: 'Davam et',
    flashTitle: 'İnteraktiv çevrilən kartlar',
    flashSub: 'Karta toxunun — məna və nümunə açılsın!',
    tapFlip: 'Çevirmək üçün toxunun',
    listen: 'Dinlə',
  },
  tr: {
    liveVisual: 'Hareketli görsel rehber',
    suffixTitle: 'Ek nasıl birleşir?',
    timelineTitle: 'Zaman çizgisi (Geçmiş → Şimdi → Gelecek)',
    past: 'Geçmiş',
    now: 'Şimdi',
    future: 'Gelecek',
    clockTitle: 'Zaman ve sıra dinamiği',
    waveTitle: 'Canlı telaffuz ve ritim',
    scaleTitle: 'Karşılaştırma ve denge',
    compassTitle: 'Yön ve bağlam',
    pause: 'Duraklat',
    play: 'Oynat',
    flashTitle: 'Etkileşimli çevirmeli kartlar',
    flashSub: 'Karta dokunun — anlam ve örnek açılsın!',
    tapFlip: 'Çevirmek için dokunun',
    listen: 'Dinle',
  },
};

interface LessonAnimatedBannerProps {
  lesson: Lesson;
  onSpeak: (key: string, text: string) => void;
  speakingKey: string | null;
}

export function LessonAnimatedBanner({
  lesson,
  onSpeak,
  speakingKey,
}: LessonAnimatedBannerProps) {
  const { lang } = useLanguage();
  const ui = MOTION_UI[lang];
  const cfg = getLessonVisualConfig(lesson.id);
  const Icon = cfg.icon;
  const [autoPlay, setAutoPlay] = useState(true);
  const [idx, setIdx] = useState(0);

  const items = cfg.suffixes || [];
  const sampleExamples = lesson.grammarExamples.slice(0, 3);

  useEffect(() => {
    setIdx(0);
  }, [lesson.id]);

  useEffect(() => {
    if (!autoPlay) return;
    if (cfg.mode !== 'suffix' || items.length === 0) return;
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % items.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [autoPlay, cfg.mode, items.length]);

  const timelineStops: TimelineStop[] = [
    { key: 'past', label: ui.past, example: 'geldi / gelmiş', meaning: 'dün' },
    { key: 'now', label: ui.now, example: 'geliyor', meaning: 'şimdi' },
    { key: 'future', label: ui.future, example: 'gelecek', meaning: 'yarın' },
  ];

  const renderMotionBody = () => {
    if (cfg.mode === 'suffix' && items.length > 0) {
      const current = items[idx % items.length]!;
      const speakKey = `mot-suf-${lesson.id}-${current.result}`;
      return (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#2C221E]">{ui.suffixTitle}</span>
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border border-[#DED4C8] bg-white text-[#4E423B] hover:border-[#2C221E]/40 cursor-pointer"
            >
              {autoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{autoPlay ? ui.pause : ui.play}</span>
            </button>
          </div>

          <div
            key={`${lesson.id}-${idx}`}
            className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3 py-2"
          >
            <span className="px-4 py-2 rounded-xl bg-white border border-[#DED4C8] font-display text-lg font-semibold text-[#2C221E] shadow-sm">
              {current.root}
            </span>
            <span className="text-lg font-bold text-[#7D7067]">+</span>
            <span
              className="lesson-suffix-snap px-4 py-2 rounded-xl text-white font-display text-lg font-semibold shadow-sm"
              style={{ backgroundColor: cfg.accent }}
            >
              {current.suffix.replace(/^\+/, '')}
            </span>
            <span className="text-lg font-bold text-[#7D7067]">=</span>
            <button
              type="button"
              onClick={() => onSpeak(speakKey, current.result)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border font-display text-lg font-bold shadow-sm transition-colors cursor-pointer ${
                speakingKey === speakKey
                  ? 'bg-[#2C221E] text-white border-[#2C221E]'
                  : 'bg-[#FBF8F5] text-[#2C221E] border-[#2C221E]/25 hover:border-[#2C221E]'
              }`}
            >
              <Volume2 className="w-4 h-4 shrink-0" />
              <span>{current.result}</span>
              <span className="text-[11px] font-sans font-medium opacity-75">({current.note})</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {items.map((it, i) => (
              <button
                key={it.result}
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setIdx(i);
                  onSpeak(`mot-suf-chip-${it.result}`, it.result);
                }}
                className={`px-2.5 py-1 rounded-full text-xs border transition-colors cursor-pointer ${
                  i === idx % items.length
                    ? 'bg-[#2C221E] text-white border-[#2C221E]'
                    : 'bg-white text-[#4E423B] border-[#DED4C8] hover:border-[#2C221E]/40'
                }`}
              >
                {it.root} {it.suffix}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (cfg.mode === 'timeline') {
      const targetKey = cfg.activeTimeline || 'now';
      return (
        <div className="space-y-3">
          <span className="text-xs font-semibold text-[#2C221E]">{ui.timelineTitle}</span>
          <div className="relative pt-2 pb-1">
            <div className="hidden sm:block absolute left-6 right-6 top-6 h-1 rounded-full bg-[#E2D6CA]" />
            <div className="grid grid-cols-3 gap-2 relative z-10">
              {timelineStops.map((stop) => {
                const active = targetKey === 'all' || targetKey === stop.key;
                const spk = `mot-tl-${lesson.id}-${stop.key}`;
                return (
                  <button
                    key={stop.key}
                    type="button"
                    onClick={() => onSpeak(spk, stop.example.split('/')[0]!.trim())}
                    className={`rounded-xl p-2.5 border text-center transition-all cursor-pointer ${
                      active
                        ? 'bg-white border-[#9E1F24]/50 shadow-sm'
                        : 'bg-[#FBF8F5] border-[#E4D9CE] opacity-65 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-center mb-1.5">
                      <span className="relative flex h-3.5 w-3.5">
                        {active && (
                          <span
                            className="lesson-pulse-ring absolute inline-flex h-full w-full rounded-full opacity-75"
                            style={{ backgroundColor: cfg.accent }}
                          />
                        )}
                        <span
                          className="relative inline-flex rounded-full h-3.5 w-3.5"
                          style={{ backgroundColor: active ? cfg.accent : '#C5BCB2' }}
                        />
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-[#2C221E]">{stop.label}</p>
                    <p className="text-xs font-display font-semibold text-[#7E171B] mt-0.5 truncate">
                      {stop.example}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    if (cfg.mode === 'clock') {
      return (
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative w-14 h-14 rounded-full border-2 border-[#7B685B] bg-white flex items-center justify-center shrink-0 shadow-sm">
            <div className="lesson-clock-hand absolute inset-0 flex justify-center pt-2">
              <div className="w-0.5 h-4 rounded-full" style={{ backgroundColor: cfg.accent }} />
            </div>
            <div className="w-2 h-2 rounded-full bg-[#2C221E]" />
          </div>
          <div className="flex-1 min-w-[200px] space-y-1.5">
            <p className="text-xs font-semibold text-[#2C221E]">{ui.clockTitle}</p>
            <div className="flex flex-wrap gap-1.5">
              {sampleExamples.map((ex, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => onSpeak(`mot-clk-${lesson.id}-${i}`, ex.tr)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-white border border-[#DED4C8] text-[#2C221E] hover:border-[#2C221E]/50 cursor-pointer"
                >
                  <Volume2 className="w-3 h-3 text-[#9E1F24]" />
                  <span className="max-w-[210px] truncate">{ex.tr}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (cfg.mode === 'scale') {
      return (
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[#2C221E]">{ui.scaleTitle}</p>
          <div className="grid sm:grid-cols-2 gap-2">
            {lesson.grammarExamples.slice(0, 2).map((ex, i) => (
              <button
                key={i}
                type="button"
                onClick={() => onSpeak(`mot-sc-${lesson.id}-${i}`, ex.tr)}
                className="text-left rounded-xl bg-white border border-[#E4D9CE] hover:border-[#2C221E]/40 p-3 space-y-1 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
                    style={{ backgroundColor: i === 0 ? cfg.accent : '#365688' }}
                  >
                    {i === 0 ? 'A' : 'B'}
                  </span>
                  <Volume2 className="w-3.5 h-3.5 text-[#7D7067]" />
                </div>
                <p className="text-xs font-semibold text-[#2C221E] line-clamp-2">{ex.tr}</p>
                <p className="text-[11px] text-[#6B5E56] line-clamp-1">{ex.uz}</p>
              </button>
            ))}
          </div>
        </div>
      );
    }

    // Default: wave / compass live audio bars
    return (
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-end gap-1 h-11 px-3 py-2 rounded-xl bg-white border border-[#E4D9CE] shrink-0">
          {[0.55, 0.9, 0.45, 1, 0.65, 0.8, 0.5].map((h, i) => (
            <span
              key={i}
              className="lesson-wave-bar w-1.5 rounded-full"
              style={{
                height: `${Math.round(h * 26)}px`,
                backgroundColor: cfg.accent,
                animationDelay: `${i * 120}ms`,
              }}
            />
          ))}
        </div>
        <div className="flex-1 min-w-[200px] space-y-1.5">
          <p className="text-xs font-semibold text-[#2C221E]">
            {cfg.mode === 'compass' ? ui.compassTitle : ui.waveTitle}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {sampleExamples.map((ex, i) => (
              <button
                key={i}
                type="button"
                onClick={() => onSpeak(`mot-wv-${lesson.id}-${i}`, ex.tr)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-white border border-[#DED4C8] text-[#2C221E] hover:border-[#2C221E]/50 cursor-pointer"
              >
                <Volume2 className="w-3 h-3 text-[#9E1F24]" />
                <span className="max-w-[210px] truncate">{ex.tr}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="my-4 rounded-2xl border border-[#E2D6CA] bg-[#FBF8F5] p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#ECE4DC]">
        <div className="flex items-center gap-2">
          <div
            className="lesson-float w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-sm shrink-0"
            style={{ backgroundColor: cfg.accent }}
          >
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7D7067]">
              {ui.liveVisual}
            </p>
            <p className="text-xs font-bold text-[#2C221E]">{cfg.symbol}</p>
          </div>
        </div>
        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
          <span
            className="lesson-pulse-ring absolute inline-flex h-full w-full rounded-full opacity-75"
            style={{ backgroundColor: cfg.accent }}
          />
          <span
            className="relative inline-flex rounded-full h-2.5 w-2.5"
            style={{ backgroundColor: cfg.accent }}
          />
        </span>
      </div>
      {renderMotionBody()}
    </div>
  );
}

interface InteractiveLessonFlashcardsProps {
  lesson: Lesson;
  onSpeak: (key: string, text: string) => void;
  speakingKey: string | null;
}

const FLASH_NAV_UI: Record<
  LanguageId,
  {
    prev: string;
    next: string;
    oneMode: string;
    gridMode: string;
    shuffle: string;
    restart: string;
  }
> = {
  uz: {
    prev: 'Oldingi',
    next: 'Keyingi',
    oneMode: '1 tadan',
    gridMode: '6 tadan',
    shuffle: 'Aralashtir',
    restart: 'Boshiga',
  },
  ru: {
    prev: 'Назад',
    next: 'Далее',
    oneMode: 'По 1',
    gridMode: 'По 6',
    shuffle: 'Перемешать',
    restart: 'Сначала',
  },
  en: {
    prev: 'Previous',
    next: 'Next',
    oneMode: '1 by 1',
    gridMode: '6 grid',
    shuffle: 'Shuffle',
    restart: 'Restart',
  },
  tg: {
    prev: 'Қаблӣ',
    next: 'Навбатӣ',
    oneMode: 'Як-як',
    gridMode: '6-тоӣ',
    shuffle: 'Омезиш',
    restart: 'Ба аввал',
  },
  kaa: {
    prev: 'Aldınǵı',
    next: 'Keyingi',
    oneMode: '1-den',
    gridMode: '6-dan',
    shuffle: 'Aralastır',
    restart: 'Basına',
  },
  kk: {
    prev: 'Алдыңғы',
    next: 'Келесі',
    oneMode: '1-ден',
    gridMode: '6-дан',
    shuffle: 'Араластыру',
    restart: 'Басына',
  },
  az: {
    prev: 'Əvvəlki',
    next: 'Növbəti',
    oneMode: '1-1',
    gridMode: '6-lı',
    shuffle: 'Qarışdır',
    restart: 'Başa',
  },
  tr: {
    prev: 'Önceki',
    next: 'Sonraki',
    oneMode: 'Tek tek',
    gridMode: '6’lı',
    shuffle: 'Karıştır',
    restart: 'Başa dön',
  },
};

export function InteractiveLessonFlashcards({
  lesson,
  onSpeak,
  speakingKey,
}: InteractiveLessonFlashcardsProps) {
  const { lang } = useLanguage();
  const ui = MOTION_UI[lang];
  const nav = FLASH_NAV_UI[lang];
  const cfg = getLessonVisualConfig(lesson.id);

  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const [mode, setMode] = useState<'grid' | 'single'>('grid');
  const [page, setPage] = useState(0);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const orderedVocab = useMemo(() => {
    const base = [...lesson.vocabulary];
    if (shuffleSeed === 0) return base;
    let s = shuffleSeed;
    for (let i = base.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) % 4294967296;
      const j = Math.floor((s / 4294967296) * (i + 1));
      const tmp = base[i]!;
      base[i] = base[j]!;
      base[j] = tmp;
    }
    return base;
  }, [lesson.vocabulary, shuffleSeed]);

  const pageSize = mode === 'single' ? 1 : 6;
  const total = orderedVocab.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const startIdx = safePage * pageSize;
  const endIdx = Math.min(total, startIdx + pageSize);
  const visibleCards = orderedVocab.slice(startIdx, endIdx);
  const progressPercent = total > 0 ? Math.round((endIdx / total) * 100) : 100;

  useEffect(() => {
    setFlippedMap({});
    setPage(0);
    setShuffleSeed(0);
  }, [lesson.id]);

  if (total === 0) return null;

  const toggle = (id: string) => {
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePageChange = (nextPage: number) => {
    setPage(Math.max(0, Math.min(totalPages - 1, nextPage)));
    setFlippedMap({});
  };

  const handleModeSwitch = (nextMode: 'grid' | 'single') => {
    if (nextMode === mode) return;
    const currentWordIndex = startIdx;
    const nextSize = nextMode === 'single' ? 1 : 6;
    setMode(nextMode);
    setPage(Math.floor(currentWordIndex / nextSize));
    setFlippedMap({});
  };

  const handleShuffle = () => {
    setShuffleSeed((prev) => prev + 1);
    setPage(0);
    setFlippedMap({});
  };

  return (
    <div className="pt-6 border-t border-[#F1EAE2] space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div>
          <h3 className="text-sm font-semibold text-[#2C221E] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#9E1F24]" />
            <span>{ui.flashTitle}</span>
          </h3>
          <p className="text-xs text-[#6B5E56] mt-0.5">{ui.flashSub}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="inline-flex items-center p-0.5 rounded-full bg-[#FBF8F5] border border-[#E4D9CE]">
            <button
              type="button"
              onClick={() => handleModeSwitch('single')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                mode === 'single'
                  ? 'bg-[#2C221E] text-white'
                  : 'text-[#6B5E56] hover:text-[#2C221E]'
              }`}
            >
              <RectangleHorizontal className="w-3 h-3" />
              <span>{nav.oneMode}</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('grid')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                mode === 'grid'
                  ? 'bg-[#2C221E] text-white'
                  : 'text-[#6B5E56] hover:text-[#2C221E]'
              }`}
            >
              <LayoutGrid className="w-3 h-3" />
              <span>{nav.gridMode}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#FBF8F5] border border-[#E4D9CE] text-[#4E423B] hover:border-[#2C221E]/40 transition-colors cursor-pointer"
          >
            <Shuffle className="w-3 h-3" />
            <span>{nav.shuffle}</span>
          </button>

          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#FBF8F5] border border-[#E4D9CE] text-[#2C221E] tabular-nums">
            {mode === 'single' ? `${startIdx + 1} / ${total}` : `${startIdx + 1}–${endIdx} / ${total}`}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-1.5 w-full rounded-full bg-[#ECE4DC] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${progressPercent}%`, backgroundColor: cfg.accent }}
        />
      </div>

      <div
        className={
          mode === 'single'
            ? 'max-w-md mx-auto'
            : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3'
        }
      >
        {visibleCards.map((word) => {
          const flipped = !!flippedMap[word.id];
          const speakKey = `fc-${word.id}`;
          return (
            <div
              key={`${word.id}-${shuffleSeed}`}
              className={`lesson-flip-scene ${mode === 'single' ? 'h-[190px]' : 'h-[146px]'}`}
            >
              <div
                onClick={() => toggle(word.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggle(word.id);
                  }
                }}
                className={`lesson-flip-card w-full h-full cursor-pointer ${flipped ? 'is-flipped' : ''}`}
              >
                {/* Front Face */}
                <div className="lesson-flip-face absolute inset-0 rounded-2xl border border-[#E2D6CA] bg-white p-4 flex flex-col justify-between shadow-sm hover:border-[#9E1F24]/50">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#FBF8F5] border border-[#E4D9CE] text-[#6B5E56]">
                      [{word.pronunciationUz}]
                    </span>
                    <button
                      type="button"
                      aria-label={ui.listen}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSpeak(speakKey, word.wordTr);
                      }}
                      className={`w-7 h-7 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                        speakingKey === speakKey
                          ? 'bg-[#9E1F24] text-white border-[#9E1F24]'
                          : 'bg-[#FBF8F5] text-[#9E1F24] border-[#E4D9CE] hover:bg-[#9E1F24] hover:text-white'
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p
                    className={`font-display font-semibold text-[#2C221E] leading-tight ${
                      mode === 'single' ? 'text-3xl text-center' : 'text-2xl'
                    }`}
                  >
                    {word.wordTr}
                  </p>
                  <p className="text-[10px] text-[#7D7067] flex items-center gap-1">
                    <RotateCw className="w-3 h-3" />
                    <span>{ui.tapFlip}</span>
                  </p>
                </div>

                {/* Back Face */}
                <div
                  className="lesson-flip-face lesson-flip-back absolute inset-0 rounded-2xl p-4 flex flex-col justify-between text-white shadow-md"
                  style={{ backgroundColor: cfg.accent }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold opacity-90">{word.wordTr}</span>
                    <button
                      type="button"
                      aria-label={ui.listen}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSpeak(`${speakKey}-ex`, word.exampleTr);
                      }}
                      className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-white" />
                    </button>
                  </div>
                  <div className="space-y-1">
                    <p
                      className={`font-bold leading-snug ${
                        mode === 'single' ? 'text-xl' : 'text-base'
                      }`}
                    >
                      {word.meaningUz}
                    </p>
                    <p className="text-[11px] opacity-90 line-clamp-2 italic">“{word.exampleTr}”</p>
                    {mode === 'single' && (
                      <p className="text-[11px] opacity-75 line-clamp-1">{word.exampleUz}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination Controls: Oldingi / Keyingi */}
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button
            type="button"
            disabled={safePage === 0}
            onClick={() => handlePageChange(safePage - 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-full border border-[#DDD2C6] text-[#2C221E] bg-[#FBF8F5] hover:bg-[#F1EAE1] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{nav.prev}</span>
          </button>

          <span className="text-xs font-medium text-[#6B5E56] tabular-nums">
            {safePage + 1} / {totalPages}
          </span>

          {safePage < totalPages - 1 ? (
            <button
              type="button"
              onClick={() => handlePageChange(safePage + 1)}
              className="clay-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-full cursor-pointer"
            >
              <span>{nav.next}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handlePageChange(0)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-full border border-[#2C221E] text-[#2C221E] bg-white hover:bg-[#F1EAE1] transition-colors cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>{nav.restart}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
