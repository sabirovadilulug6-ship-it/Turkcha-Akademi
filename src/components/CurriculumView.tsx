import { ArrowRight, CheckCircle2, Headphones, Search, Volume2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { speakTurkishText } from '../lib/audio';
import { useLanguage } from '../lib/i18n';
import { translateLessonCategory } from '../lib/lesson-ui-templates';
import {
  getLocalizedLessonSummary,
  getLocalizedLessonTitle,
  getLocalizedLevelDescription,
} from '../lib/lesson-catalog-i18n';
import { getLocalizedAudioTitle, getLocalizedAudioTranslation } from '../lib/audio-catalog-i18n';
import { LEVEL_IMAGES, STORYBOOK_SKY_BG } from '../lib/images';
import type { AudioTrack, LessonSummary, LevelCode, LevelInfo } from '../types/academy';
import { LevelImageOverlay } from './LevelImageLabel';
import { Reveal } from './Reveal';

interface CurriculumViewProps {
  levels: LevelInfo[];
  lessons: LessonSummary[];
  audioTracks: AudioTrack[];
  initialLevel: LevelCode | 'ALL';
  onOpenLesson: (lessonId: string) => void;
}

export function CurriculumView({
  levels,
  lessons,
  audioTracks,
  initialLevel,
  onOpenLesson,
}: CurriculumViewProps) {
  const { lang, t } = useLanguage();
  const [selectedLevel, setSelectedLevel] = useState<LevelCode | 'ALL'>(initialLevel);
  const [searchQuery, setSearchQuery] = useState('');
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [audioError, setAudioError] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return lessons.filter((l) => {
      if (selectedLevel !== 'ALL' && l.levelCode !== selectedLevel) return false;
      if (!q) return true;
      const localTitle = getLocalizedLessonTitle(l.id, l.titleUz, lang).toLowerCase();
      const localSummary = getLocalizedLessonSummary(l.id, l.summaryUz, lang).toLowerCase();
      const localCategory = translateLessonCategory(l.categoryUz, lang).toLowerCase();
      return (
        l.titleTr.toLowerCase().includes(q) ||
        l.titleUz.toLowerCase().includes(q) ||
        l.categoryUz.toLowerCase().includes(q) ||
        l.summaryUz.toLowerCase().includes(q) ||
        localTitle.includes(q) ||
        localSummary.includes(q) ||
        localCategory.includes(q)
      );
    });
  }, [lessons, selectedLevel, searchQuery, lang]);

  const activeLevelInfo = selectedLevel !== 'ALL' ? levels.find((l) => l.code === selectedLevel) : null;

  const handlePlayTrack = async (track: AudioTrack) => {
    setPlayingTrackId(track.id);
    setAudioError('');
    try {
      await speakTurkishText(track.transcriptTr, 'dialogue');
    } catch (err) {
      setAudioError(err instanceof Error ? err.message : t.home.audioError);
    } finally {
      setPlayingTrackId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-in">
      {/* Institutional Page Header */}
      <div className="story-page-banner rounded-2xl mb-8 px-6 sm:px-9 py-9 sm:py-11 shadow-lg">
        <img
          src={STORYBOOK_SKY_BG}
          alt=""
          aria-hidden="true"
          className="story-banner-img absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 story-banner-scrim"
        />
        <div className="relative z-10 max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] story-banner-kicker mb-2">{t.curriculum.kicker}</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold story-banner-title mb-3 leading-tight">
            {t.curriculum.title}
          </h1>
          <p className="text-sm sm:text-base story-banner-text leading-relaxed">
            {t.curriculum.desc}
          </p>
        </div>
      </div>

      {/* Controls: Level Filter Tabs + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap items-center gap-1 p-1.5 bg-[#F2F6FC] border border-[#E2E8F0] rounded-full self-start">
          {(['ALL', 'A1', 'A2', 'B1', 'B2', 'C1'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(lvl)}
              className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all whitespace-nowrap cursor-pointer ${
                selectedLevel === lvl
                  ? 'brand-accent-bg text-white shadow-sm'
                  : 'text-[#526071] hover:text-[#0F172A]'
              }`}
            >
              {lvl === 'ALL' ? `${t.curriculum.allTab} (${lessons.length})` : lvl}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.curriculum.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-full focus:outline-none accent-ring-focus"
          />
        </div>
      </div>

      {/* Selected Level Banner */}
      {activeLevelInfo && (
        <div key={activeLevelInfo.code} className="mb-10 corp-shadow-card rounded-2xl overflow-hidden grid md:grid-cols-12 items-stretch page-enter">
          <div className="relative md:col-span-4 aspect-[4/3] md:aspect-auto bg-[#F2F6FC] overflow-hidden">
            <img
              src={LEVEL_IMAGES[activeLevelInfo.code]}
              alt={`${activeLevelInfo.code} — ${activeLevelInfo.titleTr}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <LevelImageOverlay
              levelCode={activeLevelInfo.code}
              titleTr={activeLevelInfo.titleTr}
              size="large"
            />
          </div>
          <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.14em] brand-accent-text font-bold mb-1.5">
              {activeLevelInfo.code} · {activeLevelInfo.titleTr}
            </p>
            <h2 className="font-display text-2xl font-extrabold text-[#0F172A] mb-2">
              {t.levelTitles[activeLevelInfo.code] || activeLevelInfo.titleUz}
            </h2>
            <p className="text-sm text-[#526071] leading-relaxed max-w-2xl">
              {getLocalizedLevelDescription(activeLevelInfo.code, activeLevelInfo.descriptionUz, lang)}
            </p>
          </div>
        </div>
      )}

      {/* Lessons List */}
      {filtered.length === 0 ? (
        <div className="corp-shadow-card rounded-2xl p-12 text-center">
          <p className="text-sm text-[#64748B]">{t.curriculum.empty}</p>
        </div>
      ) : (
        <Reveal key={selectedLevel} stagger immediate className="grid md:grid-cols-2 gap-5">
          {filtered.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => onOpenLesson(lesson.id)}
              className="group text-left corp-shadow-card rounded-2xl p-6 hover:-translate-y-0.5 corp-card-hover-border transition-all flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <p className="text-xs text-[#64748B] tabular-nums">
                    {lesson.levelCode}.{lesson.orderInLevel} <span aria-hidden="true">·</span> {translateLessonCategory(lesson.categoryUz, lang)} <span aria-hidden="true">·</span> {lesson.durationMinutes} {t.curriculum.minShort}
                  </p>
                  {lesson.completed && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {t.curriculum.completed}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-lg font-bold text-[#0F172A] group-hover:text-[#7A1216] transition-colors">
                  {lesson.titleTr}
                </h3>
                <p className="text-sm font-semibold text-[#334155] mt-0.5 mb-2">
                  {getLocalizedLessonTitle(lesson.id, lesson.titleUz, lang)}
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  {getLocalizedLessonSummary(lesson.id, lesson.summaryUz, lang)}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#EEF2F7] flex items-center justify-between text-xs text-[#64748B] tabular-nums">
                <span>
                  {lesson.vocabCount} {t.curriculum.wordsWord} · {lesson.exerciseCount} {t.curriculum.exercisesWord}
                  {typeof lesson.exerciseScore === 'number' ? ` · ${t.curriculum.scoreWord} ${lesson.exerciseScore}%` : ''}
                </span>
                <span className="inline-flex items-center gap-1 font-bold brand-accent-text group-hover:gap-2 transition-all">
                  {t.curriculum.openBtn}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </Reveal>
      )}

      {/* Audio Library Section */}
      {audioTracks.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-9 h-9 rounded-xl corp-icon-box flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#0F172A]">
              {t.curriculum.audioTitle} ({audioTracks.filter((tr) => selectedLevel === 'ALL' || tr.levelCode === selectedLevel).length}{t.curriculum.countSuffix ? ` ${t.curriculum.countSuffix}` : ''})
            </h2>
          </div>
          <p className="text-sm text-[#526071] mb-6">
            {t.curriculum.audioSubtitle}
          </p>
          {audioError && (
            <div className="mb-5 px-4 py-2.5 text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl">
              {audioError}
            </div>
          )}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {audioTracks
              .filter((t) => selectedLevel === 'ALL' || t.levelCode === selectedLevel)
              .map((track) => (
                <div
                  key={track.id}
                  className="corp-shadow-card rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold brand-accent-text mb-1 tabular-nums">
                      {track.levelCode} · {track.durationLabel}
                    </p>
                    <h3 className="text-sm font-bold text-[#0F172A] mb-2">
                      {getLocalizedAudioTitle(track.id, track.titleUz, lang, track.transcriptTr, track.translationUz)}
                    </h3>
                    <p className="text-sm text-[#334155] italic mb-1.5">“{track.transcriptTr}”</p>
                    <p className="text-xs text-[#64748B]">
                      {getLocalizedAudioTranslation(track.id, track.translationUz, lang, track.transcriptTr, track.titleUz)}
                    </p>
                  </div>
                  {track.audioUrl ? (
                    <div className="mt-4">
                      <audio
                        controls
                        preload="none"
                        src={track.audioUrl}
                        className="w-full h-9"
                      />
                    </div>
                  ) : (
                    <button
                      onClick={() => handlePlayTrack(track)}
                      className="mt-4 inline-flex items-center justify-center gap-2 w-full py-2.5 text-xs font-bold corp-pill-outline cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4 theme-accent-icon" />
                      {playingTrackId === track.id ? t.curriculum.ttsPlaying : t.curriculum.ttsButton}
                    </button>
                  )}
                </div>
              ))}
          </div>
        </section>
      )}
    </div>
  );
}
