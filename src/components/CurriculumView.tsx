import { ArrowRight, CheckCircle2, Headphones, Search, Volume2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { speakTurkishText } from '../lib/audio';
import { LEVEL_IMAGES } from '../lib/images';
import type { AudioTrack, LessonSummary, LevelCode, LevelInfo } from '../types/academy';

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
  const [selectedLevel, setSelectedLevel] = useState<LevelCode | 'ALL'>(initialLevel);
  const [searchQuery, setSearchQuery] = useState('');
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [audioError, setAudioError] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return lessons.filter((l) => {
      if (selectedLevel !== 'ALL' && l.levelCode !== selectedLevel) return false;
      if (!q) return true;
      return (
        l.titleTr.toLowerCase().includes(q) ||
        l.titleUz.toLowerCase().includes(q) ||
        l.categoryUz.toLowerCase().includes(q) ||
        l.summaryUz.toLowerCase().includes(q)
      );
    });
  }, [lessons, selectedLevel, searchQuery]);

  const activeLevelInfo = selectedLevel !== 'ALL' ? levels.find((l) => l.code === selectedLevel) : null;

  const handlePlayTrack = async (track: AudioTrack) => {
    setPlayingTrackId(track.id);
    setAudioError('');
    try {
      await speakTurkishText(track.transcriptTr, 'dialogue');
    } catch (err) {
      setAudioError(err instanceof Error ? err.message : 'Turkcha audioni ijro etib boʻlmadi.');
    } finally {
      setPlayingTrackId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-in">
      {/* Header */}
      <div className="max-w-3xl mb-8">
        <p className="text-xs font-medium text-[#C8102E] mb-2">Toʻliq oʻquv dasturi</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] mb-3">
          A1–C1: 50 ta tizimli turk tili darsi
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Har bir darajada aniq 10 tadan dars. Oʻzbekcha grammatika tushuntirishlari, lugʻat, dialog, audio tinglash va interaktiv mashqlarni bosqichma-bosqich bajaring.
        </p>
      </div>

      {/* Controls: Level Filter Tabs + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start">
          {(['ALL', 'A1', 'A2', 'B1', 'B2', 'C1'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(lvl)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                selectedLevel === lvl
                  ? 'bg-white text-[#0B1F3A] shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              {lvl === 'ALL' ? `Barchasi (${lessons.length})` : lvl}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Mavzu yoki soʻz qidirish..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:border-[#0B1F3A] focus:outline-none"
          />
        </div>
      </div>

      {/* Selected Level Banner */}
      {activeLevelInfo && (
        <div className="mb-10 bg-white border border-slate-200 rounded-xl overflow-hidden grid md:grid-cols-12 items-stretch">
          <div className="md:col-span-4 aspect-[4/3] md:aspect-auto bg-slate-100">
            <img
              src={LEVEL_IMAGES[activeLevelInfo.code]}
              alt={activeLevelInfo.titleUz}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-center">
            <p className="text-xs text-[#9E7311] font-medium mb-1">
              {activeLevelInfo.code} · {activeLevelInfo.titleTr}
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-2">
              {activeLevelInfo.titleUz}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
              {activeLevelInfo.descriptionUz}
            </p>
          </div>
        </div>
      )}

      {/* Lessons List */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <p className="text-sm text-slate-500">Qidiruv boʻyicha dars topilmadi.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => onOpenLesson(lesson.id)}
              className="group text-left bg-white border border-slate-200 rounded-xl p-6 hover:border-[#0B1F3A]/40 transition-colors flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <p className="text-xs text-slate-500 tabular-nums">
                    {lesson.levelCode}.{lesson.orderInLevel} <span aria-hidden="true">·</span> {lesson.categoryUz} <span aria-hidden="true">·</span> {lesson.durationMinutes} daq
                  </p>
                  {lesson.completed && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#9E7311] shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Tugatildi
                    </span>
                  )}
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0B1F3A] group-hover:text-[#C8102E] transition-colors">
                  {lesson.titleTr}
                </h3>
                <p className="text-sm font-medium text-slate-700 mt-0.5 mb-2">
                  {lesson.titleUz}
                </p>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {lesson.summaryUz}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                <span>
                  {lesson.vocabCount} soʻz · {lesson.exerciseCount} mashq
                  {typeof lesson.exerciseScore === 'number' ? ` · Natija: ${lesson.exerciseScore}%` : ''}
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-[#0B1F3A] group-hover:text-[#C8102E]">
                  Ochish
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Audio Library Section */}
      {audioTracks.length > 0 && (
        <section className="mt-16 pt-12 border-t border-slate-200">
          <div className="flex items-center gap-2 mb-2">
            <Headphones className="w-5 h-5 text-[#C8102E]" />
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              Audio darslar kutubxonasi ({audioTracks.filter((t) => selectedLevel === 'ALL' || t.levelCode === selectedLevel).length} ta)
            </h2>
          </div>
          <p className="text-sm text-slate-600 mb-6">
            Har bir daraja uchun tayyorlangan jonli turkcha Dinleme yozuvlarini tinglang.
          </p>
          {audioError && (
            <div className="mb-5 px-4 py-2.5 text-xs font-medium text-[#A00C24] bg-[#FFF5F5] border border-[#C8102E]/25 rounded-lg">
              {audioError}
            </div>
          )}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {audioTracks
              .filter((t) => selectedLevel === 'ALL' || t.levelCode === selectedLevel)
              .map((track) => (
                <div
                  key={track.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs text-slate-500 mb-1 tabular-nums">
                      {track.levelCode} · {track.durationLabel}
                    </p>
                    <h3 className="text-sm font-semibold text-[#0B1F3A] mb-2">{track.titleUz}</h3>
                    <p className="text-sm text-slate-800 italic mb-1.5">“{track.transcriptTr}”</p>
                    <p className="text-xs text-slate-500">{track.translationUz}</p>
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
                      className="mt-4 inline-flex items-center justify-center gap-2 w-full py-2 text-xs font-semibold text-[#0B1F3A] bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4 text-[#C8102E]" />
                      {playingTrackId === track.id ? 'Ijro etilmoqda...' : 'Ovozli oʻqish (TTS)'}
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
