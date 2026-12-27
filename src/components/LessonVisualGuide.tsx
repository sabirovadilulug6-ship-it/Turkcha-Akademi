import { Volume2 } from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import {
  LESSON_ALPHABET_SCENE,
  LEVEL_IMAGES,
  YUMUSAK_G_INCE_ART,
  YUMUSAK_G_KALIN_ART,
} from '../lib/images';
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
              <em>{item.word}</em> ({item.uz})
            </p>
          </button>
        );
      })}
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

interface LessonVisualHeroProps {
  lesson: Lesson;
  stepCount: number;
}

export function LessonVisualHero({ lesson, stepCount }: LessonVisualHeroProps) {
  const { t } = useLanguage();
  const artwork =
    lesson.id === 'a1-01' ? LESSON_ALPHABET_SCENE : LEVEL_IMAGES[lesson.levelCode];

  return (
    <div className="relative rounded-2xl overflow-hidden border border-[#E2D6CA] mb-6 shadow-[0_12px_30px_-20px_rgba(34,23,19,0.28)]">
      <div className="grid md:grid-cols-12 items-stretch">
        <div className="md:col-span-5 relative min-h-[160px] md:min-h-[190px] bg-[#F4EEE7] overflow-hidden">
          <img
            src={artwork}
            alt={lesson.titleUz}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="md:col-span-7 editorial-dark-panel p-5 sm:p-6 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] editorial-accent-text">
              {lesson.levelCode} · {lesson.categoryUz} · {lesson.durationMinutes} {t.lesson.minutesShort}
            </p>
            <h2 className="font-display text-2xl sm:text-[26px] font-semibold editorial-on-dark leading-tight">
              {lesson.grammarTitleUz}
            </h2>
            <p className="text-xs sm:text-sm editorial-muted-text leading-relaxed">
              {lesson.summaryUz}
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
