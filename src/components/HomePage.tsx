import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronRight,
  Headphones,
  Instagram,
  Languages,
  Loader2,
  MessageCircle,
  MessageSquare,
  Pause,
  Phone,
  Play,
  Search,
  Send,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { speakTurkishText, stopActiveAudio } from '../lib/audio';
import { useLanguage } from '../lib/i18n';
import {
  HERO_IMAGE,
  LEVEL_IMAGES,
  STORYBOOK_BOSPHORUS_BG,
  STORYBOOK_SKY_BG,
} from '../lib/images';
import type { LevelCode, LevelInfo, UserProfile } from '../types/academy';
import type { AppView } from './Navbar';
import { ReviewsSection } from './ReviewsSection';

interface HomePageProps {
  levels: LevelInfo[];
  user?: UserProfile | null;
  onStartLearning: () => void;
  onSelectLevel: (level: LevelCode) => void;
  onNavigate: (view: AppView) => void;
  onOpenAuth: (mode: 'login' | 'register' | 'admin') => void;
  onOpenFounderChat: () => void;
}

const GREETING_TR = "Merhaba! Türkçe Akademi'ye hoş geldiniz. Birlikte Türkçe öğrenelim!";

export function HomePage({
  levels,
  user,
  onStartLearning,
  onSelectLevel,
  onNavigate,
  onOpenAuth,
  onOpenFounderChat,
}: HomePageProps) {
  const { t } = useLanguage();
  const firstName = user?.fullName?.trim().split(/\s+/)[0] || '';
  const [quickQuery, setQuickQuery] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [speechProgress, setSpeechProgress] = useState(0);
  const [audioError, setAudioError] = useState('');
  const playSessionRef = useRef(0);

  const toolTiles = [
    { title: t.home.tool1Title, subtitle: t.home.tool1Sub, icon: BookOpen, target: 'curriculum' as AppView, surface: 'bg-[#F3DDD4]', iconColor: 'text-[#2C221E]' },
    { title: t.home.tool2Title, subtitle: t.home.tool2Sub, icon: Languages, target: 'curriculum' as AppView, surface: 'bg-[#DFE0D5]', iconColor: 'text-[#2C221E]' },
    { title: t.home.tool3Title, subtitle: t.home.tool3Sub, icon: Headphones, target: 'curriculum' as AppView, surface: 'bg-[#ECE4DC]', iconColor: 'text-[#2C221E]' },
    { title: t.home.tool4Title, subtitle: t.home.tool4Sub, icon: MessageSquare, target: 'ai-tutor' as AppView, surface: 'bg-[#F3DDD4]', iconColor: 'text-[#C47F6D]' },
  ];

  const stopGreeting = () => {
    playSessionRef.current += 1;
    stopActiveAudio();
    setIsSpeaking(false);
    setIsLoadingAudio(false);
    setSpeechProgress(0);
  };

  useEffect(() => {
    return () => {
      playSessionRef.current += 1;
      stopActiveAudio();
    };
  }, []);

  const toggleGreetingAudio = async () => {
    if (isSpeaking || isLoadingAudio) {
      stopGreeting();
      return;
    }
    const sessionId = ++playSessionRef.current;
    setAudioError('');
    setIsLoadingAudio(true);
    setSpeechProgress(0);

    try {
      await speakTurkishText(GREETING_TR, 'sentence', 1.0, 'female', {
        onPlaying: () => {
          if (playSessionRef.current !== sessionId) return;
          setIsLoadingAudio(false);
          setIsSpeaking(true);
        },
        onProgress: (pct) => {
          if (playSessionRef.current !== sessionId) return;
          setSpeechProgress(pct);
        },
      });
    } catch (err) {
      if (playSessionRef.current === sessionId) {
        setAudioError(
          err instanceof Error ? err.message : t.home.audioError
        );
      }
    } finally {
      if (playSessionRef.current === sessionId) {
        setIsSpeaking(false);
        setIsLoadingAudio(false);
        setSpeechProgress(0);
      }
    }
  };

  const handleQuickSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = quickQuery.trim().toUpperCase();
    const matched = levels.find((l) => q.includes(l.code));
    if (matched) {
      onSelectLevel(matched.code);
      return;
    }
    onNavigate('curriculum');
  };

  return (
    <div className="min-h-screen bg-[#FBF8F5] text-[#2C221E] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-9 pb-14 space-y-10 sm:space-y-12">
        {/* 1. Editorial Greeting Row + Minimal Stone Search */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium tracking-[0.14em] text-[#6B5E56]">
              {t.home.kicker}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-[#2C221E] leading-[1.12]">
              {t.home.greetingPrefix}{' '}
              <span className="font-script font-normal text-[1.18em] text-[#C47F6D] leading-none">
                {firstName ? `${firstName}!` : t.home.greetingScript}
              </span>
            </h1>
            <p className="text-sm sm:text-[15px] text-[#6B5E56] max-w-[60ch]">
              {t.home.subtitle}
            </p>
          </div>

          <form
            onSubmit={handleQuickSearch}
            className="clay-pill flex items-center gap-2.5 px-4 py-2.5 rounded-full w-full md:w-80 shrink-0"
          >
            <Search className="w-4 h-4 text-[#6B5E56] shrink-0" />
            <input
              type="text"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder={t.home.searchPlaceholder}
              className="w-full bg-transparent text-sm text-[#2C221E] placeholder:text-[#8C7F76] focus:outline-none"
            />
          </form>
        </section>

        {/* 2. Signature Diagonal Split Editorial Hero Bento */}
        <section className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 8 Cols: Deep Espresso & Alabaster Split Showcase */}
          <div className="lg:col-span-8">
            <div className="relative rounded-[22px] overflow-hidden border border-[#DED7CC] bg-[#FEF5E9] shadow-[0_18px_42px_-24px_rgba(34,23,19,0.34)] h-full min-h-[390px] sm:min-h-[440px] flex flex-col md:flex-row">
              {/* Dark Espresso / Royal Blue Editorial Wing with seamless diagonal chevron edge */}
              <div className="relative md:w-[54%] editorial-dark-panel editorial-chevron-wing p-6 sm:p-8 lg:p-9 flex flex-col justify-between z-10 shrink-0">
                <div className="space-y-4">
                  <p className="text-[11px] sm:text-xs font-medium tracking-[0.14em] editorial-accent-text">
                    {t.home.heroLevels}
                  </p>
                  <h2 className="font-display text-3xl sm:text-[38px] font-semibold leading-[1.08] tracking-tight editorial-on-dark">
                    {t.home.heroTitleBefore}{' '}
                    <span className="font-script font-normal text-[1.22em] editorial-accent-text block -mt-1">
                      {t.home.heroTitleScript}
                    </span>
                    {t.home.heroTitleAfter}
                  </h2>
                  <p className="text-xs sm:text-sm editorial-muted-text leading-relaxed max-w-[34ch]">
                    {t.home.heroDesc}
                  </p>
                </div>

                <div className="pt-6 space-y-5">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] sm:text-xs editorial-muted-text tabular-nums">
                    <span>{t.home.heroStatLessons}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.home.heroStatExams}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.home.heroStatCerts}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={onStartLearning}
                      className="banner-cta-light inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-semibold rounded-full transition-transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                    >
                      <span>{t.home.startBtn}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onOpenFounderChat}
                      className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold editorial-on-dark border border-white/30 hover:bg-white/12 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5 editorial-accent-text" />
                      <span>{t.home.contactBtn}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Crisp Alabaster Wing: Transparent Brand Emblem + Level Thumbnails */}
              <div className="relative flex-1 bg-[#FEF5E9] md:-ml-8 md:pl-11 p-6 sm:p-8 flex flex-col justify-between items-center text-center">
                <div className="w-full flex items-center justify-end">
                  <span className="text-[11px] font-medium tracking-[0.12em] text-[#6B5E56]">
                    TÜRKÇE AKADEMİ
                  </span>
                </div>

                <div className="my-auto py-3 w-full flex items-center justify-center md:pl-4">
                  <img
                    src={HERO_IMAGE}
                    alt="TÜRKÇE AKADEMİ — Dilnoza Sabirova"
                    referrerPolicy="no-referrer"
                    className="w-full max-w-[340px] aspect-[3/2] max-h-[240px] object-contain object-center hero-emblem-img"
                  />
                </div>

                <div className="w-full flex items-center justify-center md:justify-end gap-2 pt-2">
                  <div className="flex items-center -space-x-2.5">
                    {levels.slice(0, 5).map((lvl) => (
                      <button
                        type="button"
                        key={lvl.code}
                        onClick={() => onSelectLevel(lvl.code)}
                        title={`${lvl.code} — ${t.levelTitles[lvl.code] || lvl.titleUz}`}
                        className="hero-level-avatar w-10 h-10 rounded-full overflow-hidden hover:-translate-y-1 transition-transform cursor-pointer shrink-0"
                      >
                        <img
                          src={LEVEL_IMAGES[lvl.code]}
                          alt={lvl.code}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover editorial-level-img"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Calligraphic Accent + Cocoa Taupe Banner + Final Exams Card */}
          <div className="lg:col-span-4 flex flex-col gap-5 justify-between">
            <div className="hidden lg:flex items-center justify-center pt-1">
              <p className="font-script text-[44px] leading-none text-[#2C221E] -rotate-3">
                {t.home.rightScript}
              </p>
            </div>

            {/* Warm Cocoa Taupe Editorial Feature Card */}
            <button
              type="button"
              onClick={() => onNavigate('curriculum')}
              className="group relative rounded-[20px] overflow-hidden border border-[#DED7CC] shadow-[0_14px_30px_-20px_rgba(34,23,19,0.34)] min-h-[185px] p-6 text-left flex flex-col justify-between editorial-taupe-panel cursor-pointer transition-transform duration-200 hover:-translate-y-1"
            >
              <img
                src={STORYBOOK_SKY_BG}
                alt=""
                aria-hidden="true"
                className="story-banner-img absolute inset-0 w-full h-full object-cover object-center opacity-35 mix-blend-luminosity group-hover:scale-105 transition-transform duration-500"
              />
              <div className="relative z-10 flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] editorial-accent-text">
                    {t.home.curriculumKicker}
                  </p>
                  <p className="font-display text-5xl font-semibold tracking-tight leading-none editorial-on-dark mt-1.5 tabular-nums">
                    50
                  </p>
                  <p className="text-sm font-medium editorial-muted-text mt-1.5">
                    {t.home.curriculumLabel}
                  </p>
                </div>
                <span className="font-script text-3xl editorial-accent-text leading-none pt-1">
                  {t.home.curriculumScript}
                </span>
              </div>
              <div className="relative z-10 banner-cta-light inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full w-fit">
                <span>{t.home.curriculumRange}</span>
                <ChevronRight className="w-3.5 h-3.5 theme-accent-icon" />
              </div>
            </button>

            {/* Crisp Alabaster Final Exams Card */}
            <button
              type="button"
              onClick={() => onNavigate('exams')}
              className="group clay-card rounded-[20px] p-5 text-left cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <h2 className="font-display text-lg font-semibold text-[#2C221E]">
                  {t.home.finalExamsTitle}
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6B5E56] group-hover:text-[#2C221E] transition-colors">
                  <span>{t.home.allLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="flex items-center gap-3.5">
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-[#DED7CC] bg-[#ECE4DC]">
                  <img
                    src={LEVEL_IMAGES.A1}
                    alt={t.home.finalExamsTitle}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover editorial-level-img"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#2C221E] truncate">
                    {t.home.finalExamsSub1}
                  </p>
                  <p className="text-xs text-[#6B5E56] mt-0.5 tabular-nums">
                    {t.home.finalExamsSub2}
                  </p>
                  <p className="text-xs font-medium text-[#727760] mt-0.5">
                    {t.home.finalExamsSub3}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-full bg-[#ECE4DC] text-[#2C221E] flex items-center justify-center shrink-0 group-hover:bg-[#2C221E] group-hover:text-white transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* 3. Magazine Carousel Strip: About Academy */}
        <section className="rounded-[22px] overflow-hidden border border-[#DED7CC] shadow-[0_18px_40px_-26px_rgba(34,23,19,0.28)] bg-white">
          <div className="grid lg:grid-cols-12 items-stretch">
            {/* Left Alabaster Editorial Narrative */}
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-4">
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#6B5E56]">
                  {t.home.aboutKicker}
                </p>
                <span className="h-px flex-1 max-w-[72px] bg-[#D9CFC5]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2C221E] tracking-tight leading-[1.18]">
                {t.home.aboutTitleBefore}{' '}
                <span className="font-script font-normal text-[1.22em] text-[#C47F6D]">
                  {t.home.aboutTitleScript}
                </span>{' '}
                {t.home.aboutTitleAfter}
              </h2>
              <p className="text-sm sm:text-[15px] text-[#4E423B] leading-relaxed max-w-[60ch]">
                {t.home.aboutBody}
              </p>
            </div>

            {/* Right Deep Espresso / Royal Blue 2x2 Architectural Metrics Block */}
            <div className="lg:col-span-6 editorial-dark-panel grid grid-cols-2">
              <div className="p-6 sm:p-8 flex flex-col justify-between border-r border-b border-white/15">
                <p className="font-display text-4xl sm:text-5xl font-semibold editorial-on-dark leading-none tabular-nums">
                  50
                </p>
                <div className="mt-4">
                  <p className="text-sm font-semibold editorial-on-dark">{t.home.metric1Title}</p>
                  <p className="text-xs editorial-muted-text mt-0.5">{t.home.metric1Sub}</p>
                </div>
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between border-b border-white/15">
                <p className="font-display text-4xl sm:text-5xl font-semibold editorial-accent-text leading-none tabular-nums">
                  5×80
                </p>
                <div className="mt-4">
                  <p className="text-sm font-semibold editorial-on-dark">{t.home.metric2Title}</p>
                  <p className="text-xs editorial-muted-text mt-0.5">{t.home.metric2Sub}</p>
                </div>
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between border-r border-white/15">
                <p className="font-display text-4xl sm:text-5xl font-semibold editorial-accent-text leading-none tabular-nums">
                  6
                </p>
                <div className="mt-4">
                  <p className="text-sm font-semibold editorial-on-dark">{t.home.metric3Title}</p>
                  <p className="text-xs editorial-muted-text mt-0.5">{t.home.metric3Sub}</p>
                </div>
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between">
                <p className="font-display text-4xl sm:text-5xl font-semibold editorial-on-dark leading-none tabular-nums">
                  24/7
                </p>
                <div className="mt-4">
                  <p className="text-sm font-semibold editorial-on-dark">{t.home.metric4Title}</p>
                  <p className="text-xs editorial-muted-text mt-0.5">{t.home.metric4Sub}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Clean Numbered Editorial Pillars Strip */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E8DFD6] border-t border-[#E8DFD6] bg-[#F5EFE9]">
            <div className="p-5 sm:p-6 space-y-1.5">
              <p className="font-display text-lg font-semibold text-[#6B5E56] tabular-nums">01.</p>
              <h3 className="text-sm font-semibold text-[#2C221E]">{t.home.pillar1Title}</h3>
              <p className="text-xs text-[#6B5E56] leading-relaxed">{t.home.pillar1Body}</p>
            </div>
            <div className="p-5 sm:p-6 space-y-1.5">
              <p className="font-display text-lg font-semibold text-[#6B5E56] tabular-nums">02.</p>
              <h3 className="text-sm font-semibold text-[#2C221E]">{t.home.pillar2Title}</h3>
              <p className="text-xs text-[#6B5E56] leading-relaxed">{t.home.pillar2Body}</p>
            </div>
            <div className="p-5 sm:p-6 space-y-1.5">
              <p className="font-display text-lg font-semibold text-[#6B5E56] tabular-nums">03.</p>
              <h3 className="text-sm font-semibold text-[#2C221E]">{t.home.pillar3Title}</h3>
              <p className="text-xs text-[#6B5E56] leading-relaxed">{t.home.pillar3Body}</p>
            </div>
            <div className="p-5 sm:p-6 space-y-1.5">
              <p className="font-display text-lg font-semibold text-[#6B5E56] tabular-nums">04.</p>
              <h3 className="text-sm font-semibold text-[#2C221E]">{t.home.pillar4Title}</h3>
              <p className="text-xs text-[#6B5E56] leading-relaxed">{t.home.pillar4Body}</p>
            </div>
          </div>
        </section>

        {/* 4. Levels Showcase: Editorial Stone & Espresso Cards */}
        <section className="pt-4 border-t border-[#D9CFC5] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#6B5E56] mb-1">
                {t.home.levelsKicker}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2C221E] tracking-tight">
                {t.home.levelsTitle}
              </h2>
              <p className="text-sm text-[#6B5E56] mt-1">
                {t.home.levelsSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('curriculum')}
              className="clay-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#2C221E] rounded-full hover:opacity-90 transition-opacity cursor-pointer shrink-0 w-fit"
            >
              <span>{t.home.allLessonsBtn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {levels.map((level) => (
              <button
                type="button"
                key={level.code}
                onClick={() => onSelectLevel(level.code)}
                className="group clay-card rounded-[20px] p-3 text-left flex flex-col justify-between cursor-pointer"
              >
                <div className="relative rounded-[14px] overflow-hidden aspect-[3/2] bg-[#ECE4DC]">
                  <img
                    src={LEVEL_IMAGES[level.code]}
                    alt={`${level.code} — ${t.levelTitles[level.code] || level.titleUz}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover editorial-level-img group-hover:scale-[1.04]"
                  />
                </div>
                <div className="px-2 pt-3.5 pb-1.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold text-[#2C221E] truncate">
                      {level.code} — {t.levelTitles[level.code] || level.titleUz}
                    </h3>
                    <p className="text-xs text-[#6B5E56] truncate mt-0.5">{level.titleTr}</p>
                    <p className="text-xs font-medium text-[#7D7067] mt-1.5 flex items-center gap-1 tabular-nums">
                      <Star className="w-3.5 h-3.5 text-[#727760] fill-[#727760] shrink-0" />
                      <span>
                        {level.totalLessons} {t.home.lessonsWord} · {t.home.passWord} {level.examPassScore}%
                      </span>
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full bg-[#ECE4DC] text-[#2C221E] flex items-center justify-center shrink-0 group-hover:bg-[#2C221E] group-hover:text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}

            {/* 6th Master Certificate Card */}
            <button
              type="button"
              onClick={() => onNavigate('exams')}
              className="group clay-card rounded-[20px] p-3 text-left flex flex-col justify-between cursor-pointer"
            >
              <div className="relative rounded-[14px] overflow-hidden aspect-[3/2] hero-thumb-surface p-3 flex items-center justify-center border border-[#ECE4DC]">
                <img
                  src={HERO_IMAGE}
                  alt={t.home.masterCertTitle}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain hero-emblem-img"
                />
              </div>
              <div className="px-2 pt-3.5 pb-1.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold text-[#2C221E] truncate">
                    {t.home.masterCertTitle}
                  </h3>
                  <p className="text-xs text-[#6B5E56] truncate mt-0.5">
                    {t.home.masterCertSub}
                  </p>
                  <p className="text-xs font-medium text-[#7D7067] mt-1.5 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-[#727760] shrink-0" />
                    <span>{t.home.masterCertQr}</span>
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-full bg-[#ECE4DC] text-[#2C221E] flex items-center justify-center shrink-0 group-hover:bg-[#2C221E] group-hover:text-white transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* 5. Alternating Espresso / Taupe / Stone Editorial Bento */}
        <section className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 6 cols: Espresso Quote Banner + Live Audio Player */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="relative rounded-[22px] overflow-hidden border border-[#DED7CC] shadow-[0_18px_38px_-24px_rgba(34,23,19,0.34)] editorial-dark-panel flex-1 min-h-[230px] p-7 sm:p-9 flex flex-col justify-center">
              <img
                src={STORYBOOK_SKY_BG}
                alt=""
                aria-hidden="true"
                className="story-banner-img absolute inset-0 w-full h-full object-cover object-bottom opacity-20 mix-blend-luminosity"
              />
              <div className="relative z-10 max-w-md space-y-2.5">
                <p className="font-script text-3xl editorial-accent-text leading-none">
                  {t.home.quoteKicker}
                </p>
                <blockquote className="font-display text-2xl sm:text-[28px] font-semibold editorial-on-dark leading-snug">
                  “Bir lisan bir insan, iki lisan iki insan.”
                </blockquote>
                <p className="text-sm editorial-muted-text">
                  {t.home.quoteMeaning}
                </p>
              </div>
            </div>

            {/* Real Interactive Turkish Greeting Player */}
            <div className="clay-card rounded-[20px] p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-[#DED7CC]">
                <img
                  src={STORYBOOK_BOSPHORUS_BG}
                  alt={t.home.audioTitle}
                  className="story-banner-img w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#2C221E] truncate">
                  {t.home.audioTitle}
                </p>
                <p className="text-xs text-[#6B5E56] truncate">
                  {audioError || (isLoadingAudio ? t.home.audioLoading : t.home.audioPrompt)}
                </p>
                <div className="mt-2 h-1.5 w-full rounded-full bg-[#ECE4DC] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#C47F6D] transition-all duration-150"
                    style={{ width: `${isSpeaking ? speechProgress : 0}%` }}
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={toggleGreetingAudio}
                aria-label={isSpeaking || isLoadingAudio ? t.home.audioStop : t.home.audioPlay}
                className="clay-btn-primary w-11 h-11 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
              >
                {isLoadingAudio ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : isSpeaking ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 ml-0.5" />
                )}
              </button>
            </div>
          </div>

          {/* Right 6 cols: 4 Cohesive Editorial Tool Tiles + Accent Action Banner */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {toolTiles.map((tile) => {
                const Icon = tile.icon;
                return (
                  <button
                    type="button"
                    key={tile.title}
                    onClick={() => onNavigate(tile.target)}
                    className="clay-icon-tile rounded-[18px] p-4 flex flex-col items-center text-center cursor-pointer"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl border border-[#DED7CC] flex items-center justify-center mb-2.5 ${tile.surface} ${tile.iconColor}`}
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <span className="text-xs font-semibold text-[#2C221E]">{tile.title}</span>
                    <span className="text-[11px] text-[#7D7067] mt-0.5">{tile.subtitle}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative rounded-[22px] overflow-hidden border border-[#DED7CC] shadow-[0_18px_38px_-24px_rgba(34,23,19,0.34)] editorial-taupe-panel flex-1 min-h-[205px] p-6 sm:p-8 flex flex-col justify-between">
              <img
                src={STORYBOOK_BOSPHORUS_BG}
                alt=""
                aria-hidden="true"
                className="story-banner-img absolute inset-0 w-full h-full object-cover object-right opacity-25 mix-blend-luminosity"
              />
              <div className="relative z-10 max-w-sm">
                <p className="text-[11px] font-medium tracking-[0.14em] editorial-accent-text mb-1.5">
                  {t.home.verifyKicker}
                </p>
                <h2 className="font-display text-2xl font-semibold editorial-on-dark leading-tight">
                  {t.home.verifyTitle}
                </h2>
                <p className="text-xs sm:text-sm editorial-muted-text mt-1.5 leading-relaxed">
                  {t.home.verifyDesc}
                </p>
              </div>
              <div className="relative z-10 flex flex-wrap items-center gap-2.5 pt-4">
                <button
                  type="button"
                  onClick={() => onNavigate('verify')}
                  className="banner-cta-light inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-full transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 theme-accent-icon" />
                  <span>{t.home.verifyBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenFounderChat}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold editorial-on-dark bg-white/14 hover:bg-white/24 border border-white/35 rounded-full transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{t.nav.founderContact}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Student Reviews, 5-Star Rating & Live Student Count */}
        <ReviewsSection user={user} onOpenAuth={onOpenAuth} />

        {/* 7. Reference-Inspired Centered Editorial Statement & Dominant Pill CTA */}
        <section className="pt-8 pb-4 text-center space-y-6">
          <p className="max-w-2xl mx-auto text-lg sm:text-2xl leading-snug text-[#6A5349] font-normal text-balance">
            <strong className="font-bold">{t.home.bottomBold1}</strong>{' '}
            {t.home.bottomMid}{' '}
            <strong className="font-bold">{t.home.bottomBold2}</strong>
          </p>
          <div className="flex justify-center">
            <button
              type="button"
              onClick={onStartLearning}
              className="clay-btn-primary inline-flex items-center gap-2.5 px-9 py-4 text-sm font-semibold tracking-[0.06em] rounded-full cursor-pointer whitespace-nowrap"
            >
              <span>{t.home.bottomCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>

      {/* Authoritative Footer Anchor */}
      <footer className="site-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 space-y-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-5 border-b footer-divider">
            <div className="flex items-center gap-3">
              <span className="font-display text-xl font-semibold footer-accent">
                TA<span className="footer-strong">.</span>
              </span>
              <span className="text-xs footer-strong opacity-85">
                TÜRKÇE AKADEMİ · {t.home.footerAuthor}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium">
              <button
                type="button"
                onClick={() => onNavigate('curriculum')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t.nav.curriculum}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('ai-tutor')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t.nav.aiTutor}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('exams')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t.nav.exams}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('verify')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t.nav.verify}
              </button>
              <button
                type="button"
                onClick={onOpenFounderChat}
                className="footer-accent hover:text-white transition-colors cursor-pointer font-semibold"
              >
                {t.nav.founderContact}
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('admin')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t.nav.adminPanel}
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center justify-center gap-5">
              <a
                href="https://instagram.com/turkdilimultilevelkitaplari"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 footer-strong hover:opacity-80 transition-opacity font-medium"
              >
                <Instagram className="w-4 h-4 footer-accent" />
                <span>@turkdilimultilevelkitaplari</span>
              </a>
              <a
                href="https://t.me/turkdili_multilevel"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 footer-strong hover:opacity-80 transition-opacity font-medium"
              >
                <Send className="w-4 h-4 footer-accent" />
                <span>@turkdili_multilevel</span>
              </a>
            </div>

            <a
              href="tel:+998940885524"
              className="inline-flex items-center gap-1.5 footer-strong hover:opacity-80 transition-opacity font-medium tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 footer-accent" />
              <span>+998 94 088 55 24</span>
            </a>

            <p className="opacity-75">
              © {new Date().getFullYear()} {t.home.footerRights}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
