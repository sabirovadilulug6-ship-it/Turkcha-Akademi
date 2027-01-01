import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Globe,
  GraduationCap,
  Headphones,
  Languages,
  Loader2,
  MessageCircle,
  Mic,
  Pause,
  Play,
  Quote,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { apiRequest } from '../lib/api';
import { speakTurkishText, stopActiveAudio } from '../lib/audio';
import { useLanguage } from '../lib/i18n';
import {
  ACADEMY_CAMPUS_ABOUT,
  ACADEMY_HERO_BANNER,
  ACADEMY_MODULE_SPEAKING,
  LEVEL_IMAGES,
} from '../lib/images';
import type {
  DashboardData,
  LevelCode,
  LevelInfo,
  ReviewsSummaryResponse,
  UserProfile,
} from '../types/academy';
import type { AuthMode } from './AuthModal';
import { LevelImageOverlay } from './LevelImageLabel';
import type { AppView } from './Navbar';
import { Reveal } from './Reveal';
import { ReviewsSection } from './ReviewsSection';

interface HomePageProps {
  levels: LevelInfo[];
  user?: UserProfile | null;
  dashboard?: DashboardData | null;
  onStartLearning: () => void;
  onSelectLevel: (level: LevelCode) => void;
  onNavigate: (view: AppView) => void;
  onOpenAuth: (mode: AuthMode) => void;
  onAuthenticated?: (token: string, user: UserProfile, usedMode?: AuthMode) => void;
  onVerifyWithId?: (certId: string) => void;
  onOpenFounderChat: () => void;
}

const GREETING_TR = "Merhaba! Türkçe Akademi'ye hoş geldiniz. Birlikte Türkçe öğrenelim!";

const LEVEL_ICONS = {
  A1: BookOpen,
  A2: Languages,
  B1: GraduationCap,
  B2: ClipboardCheck,
  C1: Award,
} as const;

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'TA';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] || ''}${parts[parts.length - 1]![0] || ''}`.toUpperCase();
}

export function HomePage({
  levels,
  user,
  dashboard,
  onStartLearning,
  onSelectLevel,
  onNavigate,
  onOpenAuth,
  onAuthenticated,
  onOpenFounderChat,
}: HomePageProps) {
  const { t } = useLanguage();

  // Quick Registration form state (real /api/auth/register)
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [startingLevel, setStartingLevel] = useState<LevelCode>('A1');
  const [regBusy, setRegBusy] = useState(false);
  const [regError, setRegError] = useState('');

  // Live Turkish greeting audio player
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [speechProgress, setSpeechProgress] = useState(0);
  const [audioError, setAudioError] = useState('');
  const playSessionRef = useRef(0);

  // Real reviews spotlight
  const [reviewSummary, setReviewSummary] = useState<ReviewsSummaryResponse | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    let active = true;
    apiRequest<ReviewsSummaryResponse>('/api/reviews')
      .then((res) => {
        if (active) setReviewSummary(res);
      })
      .catch(() => {
        // leave null on offline/error
      });
    return () => {
      active = false;
    };
  }, [user?.id]);

  const featuredReviews = (reviewSummary?.reviews ?? []).slice(0, 5);
  const safeSlide = featuredReviews.length > 0 ? activeSlide % featuredReviews.length : 0;
  const activeReview = featuredReviews[safeSlide] || null;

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
        setAudioError(err instanceof Error ? err.message : t.home.audioError);
      }
    } finally {
      if (playSessionRef.current === sessionId) {
        setIsSpeaking(false);
        setIsLoadingAudio(false);
        setSpeechProgress(0);
      }
    }
  };

  const handleQuickRegister = async (e: FormEvent) => {
    e.preventDefault();
    setRegError('');
    if (!fullName.trim() || !email.trim() || password.length < 6) {
      setRegError(t.auth.subRegister);
      return;
    }
    setRegBusy(true);
    try {
      const res = await apiRequest<{ token: string; user: UserProfile }>('/api/auth/register', {
        method: 'POST',
        body: { fullName: fullName.trim(), email: email.trim(), password, startingLevel },
      });
      if (onAuthenticated) {
        onAuthenticated(res.token, res.user, 'register');
      } else {
        onOpenAuth('login');
      }
    } catch (err) {
      setRegError(err instanceof Error ? err.message : t.toasts.curriculumError);
    } finally {
      setRegBusy(false);
    }
  };

  const completedCount = dashboard?.completedLessonIds.length ?? 0;

  // Staggered 2×2 Checkerboard Feature Cards (2 royal-blue gradient + 2 crisp white)
  const featureGrid = [
    {
      title: t.home.tool1Title,
      desc: t.home.metric1Sub,
      icon: BookOpen,
      featured: true,
      onClick: () => onNavigate('curriculum'),
    },
    {
      title: t.home.tool3Title,
      desc: t.home.metric4Sub,
      icon: Headphones,
      featured: false,
      onClick: () => {
        const el = document.getElementById('greeting-audio');
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      },
    },
    {
      title: t.home.pillar2Title,
      desc: t.home.heroStatLessons,
      icon: Mic,
      featured: false,
      onClick: () => onNavigate('curriculum'),
    },
    {
      title: t.home.tool4Title,
      desc: t.home.metric2Sub,
      icon: Award,
      featured: true,
      onClick: () => onNavigate('exams'),
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#0F172A] overflow-x-clip">
      {/* =========================================================
          BAND 1: Soft Ice-Blue Modern Hero (Tanda-style 2-Column)
          ========================================================= */}
      <section className="corp-hero-band relative overflow-hidden">
        {/* Subtle decorative concentric glow rings behind right visual */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute right-[10%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border corp-ring-outer anim-ring-breathe"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute right-[14%] top-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full border-[22px] corp-ring-inner anim-ring-breathe-slow"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column: Clean Kicker, Two-Tone Bold Heading, Pill CTA */}
            <div className="lg:col-span-6 space-y-5">
              <p className="hero-enter-1 text-xs sm:text-[13px] font-semibold text-[#0F172A]/80 tracking-[0.04em]">
                {t.home.kicker}
              </p>

              <h1 className="hero-enter-2 font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.025em] leading-[1.08] text-[#0F172A]">
                {t.home.heroTitleBefore}
                <span className="brand-accent-text block mt-1.5">
                  {t.home.heroTitleScript}
                </span>
                {t.home.heroTitleAfter && (
                  <span className="text-[#1E293B] block mt-1 text-[0.68em] font-bold">
                    {t.home.heroTitleAfter}
                  </span>
                )}
              </h1>

              <p className="hero-enter-3 text-[15px] sm:text-base text-[#526071] leading-relaxed max-w-[46ch]">
                {t.home.heroDesc}
              </p>

              <div className="hero-enter-4 flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={onStartLearning}
                  className="corp-pill-btn group inline-flex items-center gap-3 pl-7 pr-3 py-2.5 text-sm font-semibold cursor-pointer"
                >
                  <span>{t.home.startBtn}</span>
                  <span className="w-7 h-7 rounded-full bg-white brand-accent-text flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('curriculum')}
                  className="corp-pill-outline inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold cursor-pointer"
                >
                  <span>{t.home.allLessonsBtn}</span>
                </button>
              </div>
            </div>

            {/* Right Column: Bright Academy Visual inside Soft Blue Glow Motif */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-end hero-visual-enter">
              <div className="relative w-full max-w-[500px]">
                {/* Soft glowing circular backdrop */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-[36px] corp-hero-glow blur-xl anim-glow-pulse"
                />
                <div className="relative rounded-[28px] overflow-hidden corp-photo-shadow border-4 border-white aspect-[4/3] bg-[#E6EFFD] group">
                  <img
                    src={ACADEMY_HERO_BANNER}
                    alt="Türkçe Akademi"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Floating crisp white academy badge */}
                <div className="hidden sm:flex items-center gap-3.5 corp-shadow-card rounded-2xl px-5 py-3.5 absolute -bottom-5 -left-5 bg-white anim-float-badge">
                  <div className="w-11 h-11 rounded-xl corp-icon-box flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display text-lg font-extrabold text-[#0F172A] leading-none tabular-nums">
                      A1 – C1
                    </p>
                    <p className="text-xs font-medium text-[#526071] mt-1">
                      50 {t.home.lessonsWord} · QR {t.home.verifyBtn}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          BAND 2: About Split — Overlapping Dual Photos + Icon Rows
          ========================================================= */}
      <section className="relative bg-white py-16 lg:py-24 overflow-hidden">
        {/* Decorative subtle blue wave curve on far left */}
        <svg
          aria-hidden="true"
          viewBox="0 0 320 260"
          className="pointer-events-none hidden xl:block absolute left-0 top-1/2 -translate-y-1/2 w-64 opacity-25 corp-wave-svg anim-wave-drift"
          fill="none"
        >
          <path d="M-20 40C60 10 120 120 200 100C250 88 280 50 320 70" stroke="currentColor" strokeWidth="1.5" />
          <path d="M-20 75C70 40 130 148 210 128C260 116 285 80 320 98" stroke="currentColor" strokeWidth="1.5" />
          <path d="M-20 110C80 72 140 175 220 156C270 144 290 110 320 126" stroke="currentColor" strokeWidth="1.5" />
          <path d="M-20 145C90 104 150 202 230 184C280 172 295 140 320 154" stroke="currentColor" strokeWidth="1.5" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left: Two Staggered Overlapping Photos + Floating Stat Square */}
            <Reveal variant="left" className="lg:col-span-6 relative pb-12 sm:pb-16">
              <div className="relative max-w-[490px] mx-auto">
                <div className="w-[74%] rounded-2xl overflow-hidden corp-photo-shadow border-4 border-white aspect-[4/3] bg-[#F2F6FC] group">
                  <img
                    src={ACADEMY_CAMPUS_ABOUT}
                    alt="Türkçe Akademi"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="w-[68%] rounded-2xl overflow-hidden corp-photo-shadow border-4 border-white aspect-[4/3] bg-[#F2F6FC] ml-auto -mt-16 sm:-mt-20 relative z-10 group">
                  <img
                    src={ACADEMY_MODULE_SPEAKING}
                    alt="Türkçe Akademi speaking"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Floating crisp white stat square matching reference */}
                <div className="corp-shadow-card bg-white rounded-2xl px-6 py-5 absolute right-0 sm:right-2 top-8 sm:top-12 z-20 text-center max-w-[168px] anim-float-badge-slow">
                  <p className="font-display text-3xl font-extrabold brand-accent-text leading-none tabular-nums">
                    50+
                  </p>
                  <p className="text-xs sm:text-[13px] font-bold text-[#0F172A] mt-1.5 leading-snug">
                    {t.home.metric1Title}
                  </p>
                  <p className="text-[11px] text-[#64748B] mt-0.5">A1 · A2 · B1 · B2 · C1</p>
                </div>
              </div>
            </Reveal>

            {/* Right: Headline, Copy, 2 Icon-Feature Rows & Founder Credit */}
            <Reveal variant="right" delay={120} className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-bold tracking-[0.14em] uppercase brand-accent-text">
                  {t.home.aboutKicker}
                </p>
                <h2 className="font-display text-3xl sm:text-[36px] font-extrabold text-[#0F172A] leading-[1.18] tracking-[-0.02em]">
                  {t.home.aboutTitleBefore} {t.home.aboutTitleScript} {t.home.aboutTitleAfter}
                </h2>
                <p className="text-[15px] text-[#526071] leading-relaxed max-w-[54ch]">
                  {t.home.aboutBody}
                </p>
              </div>

              <div className="space-y-5 pt-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl corp-icon-box flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6" strokeWidth={1.7} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A]">{t.home.verifyTitle}</h3>
                    <p className="text-sm text-[#526071] mt-1 leading-relaxed">
                      {t.home.verifyDesc}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl corp-icon-box flex items-center justify-center shrink-0">
                    <Award className="w-6 h-6" strokeWidth={1.7} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A]">{t.home.finalExamsTitle}</h3>
                    <p className="text-sm text-[#526071] mt-1 leading-relaxed">
                      {t.home.finalExamsSub2}
                    </p>
                  </div>
                </div>
              </div>

              {/* Founder Attribution Strip */}
              <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full corp-gradient-card flex items-center justify-center text-xs font-bold shrink-0">
                    DS
                  </div>
                  <div>
                    <p className="font-script text-2xl leading-none brand-accent-text">
                      Dilnoza Sabirova
                    </p>
                    <p className="text-xs text-[#64748B] font-medium mt-0.5">
                      {t.home.footerAuthor}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('curriculum')}
                  className="corp-pill-outline px-5 py-2 text-xs font-bold uppercase tracking-[0.06em] cursor-pointer"
                >
                  {t.home.allLessonsBtn}
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================================
          BAND 3: Why Choose Us — Dashed Kicker + Audio Button + 2×2 Checkerboard Grid
          ========================================================= */}
      <section className="corp-soft-band border-y corp-soft-border py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Side: Kicker, Heading, Description & Circular Audio Play Button */}
            <Reveal variant="left" className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.14em] uppercase text-[#0F172A]">
                <span className="w-8 h-[2px] brand-accent-bg inline-block rounded-full" />
                <span>{t.home.curriculumKicker}</span>
              </div>

              <h2 className="font-display text-3xl sm:text-[36px] font-extrabold text-[#0F172A] leading-[1.18] tracking-[-0.02em]">
                {t.home.curriculumLabel}
              </h2>

              <p className="text-[15px] text-[#526071] leading-relaxed">
                {t.home.heroDesc}
              </p>

              {/* Interactive Live Turkish Audio Greeting Player */}
              <div id="greeting-audio" className="pt-2 space-y-3">
                <button
                  type="button"
                  onClick={toggleGreetingAudio}
                  className="group inline-flex items-center gap-4 text-left cursor-pointer"
                >
                  <span className="relative w-14 h-14 rounded-full corp-gradient-card flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
                    {isSpeaking && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border-2 corp-pulse-ring lesson-pulse-ring"
                      />
                    )}
                    {isLoadingAudio ? (
                      <Loader2 className="w-5 h-5 animate-spin text-white" />
                    ) : isSpeaking ? (
                      <Pause className="w-5 h-5 text-white" />
                    ) : (
                      <Play className="w-5 h-5 ml-0.5 text-white" />
                    )}
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-[0.1em] brand-accent-text">
                      {isSpeaking || isLoadingAudio ? t.home.audioStop : t.home.audioPlay}
                    </span>
                    <span className="block text-xs text-[#526071] mt-0.5">
                      {audioError || (isLoadingAudio ? t.home.audioLoading : t.home.audioTitle)}
                    </span>
                  </span>
                </button>

                <div className="h-1.5 max-w-xs rounded-full corp-audio-track overflow-hidden">
                  <div
                    className="h-full rounded-full brand-accent-bg transition-all duration-150"
                    style={{ width: `${isSpeaking ? speechProgress : 0}%` }}
                  />
                </div>
              </div>
            </Reveal>

            {/* Right Side: Staggered 2×2 Checkerboard Cards */}
            <div className="lg:col-span-7">
              <Reveal stagger className="grid sm:grid-cols-2 gap-6 items-start">
                {featureGrid.map((card, idx) => {
                  const Icon = card.icon;
                  const staggerOffset = idx % 2 === 1 ? 'sm:translate-y-7' : '';
                  return (
                    <button
                      type="button"
                      key={idx}
                      onClick={card.onClick}
                      className={`group rounded-2xl p-7 text-center flex flex-col items-center justify-center transition-all duration-200 hover:-translate-y-1 cursor-pointer min-h-[210px] ${staggerOffset} ${
                        card.featured
                          ? 'corp-gradient-card text-white'
                          : 'corp-shadow-card bg-white text-[#0F172A] corp-card-hover-border'
                      }`}
                    >
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-105 ${
                          card.featured
                            ? 'bg-white/16 text-white'
                            : 'corp-icon-box'
                        }`}
                      >
                        <Icon className="w-7 h-7" strokeWidth={1.6} />
                      </div>
                      <h3
                        className={`font-display text-lg font-bold leading-snug ${
                          card.featured ? 'text-white' : 'text-[#0F172A]'
                        }`}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={`text-sm mt-2 leading-relaxed max-w-[26ch] ${
                          card.featured ? 'text-white/85' : 'text-[#526071]'
                        }`}
                      >
                        {card.desc}
                      </p>
                    </button>
                  );
                })}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          BAND 4: Centered Kicker + Blue Divider + 5-Column A1–C1 Levels
          ========================================================= */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="text-center space-y-2.5">
            <p className="text-xs font-bold tracking-[0.16em] uppercase brand-accent-text">
              {t.home.levelsKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-[36px] font-extrabold text-[#0F172A] tracking-[-0.02em]">
              {t.home.levelsTitle}
            </h2>
            <div className="pt-1">
              <span className="corp-blue-divider" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {levels.map((level) => {
              const LvlIcon = LEVEL_ICONS[level.code] || BookOpen;
              return (
                <button
                  type="button"
                  key={level.code}
                  onClick={() => onSelectLevel(level.code)}
                  className="group corp-shadow-card rounded-2xl overflow-hidden text-left flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 cursor-pointer"
                >
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#EBF1FA]">
                      <img
                        src={LEVEL_IMAGES[level.code]}
                        alt={`${level.code} — ${level.titleTr}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <LevelImageOverlay
                        levelCode={level.code}
                        titleTr={level.titleTr}
                        size="compact"
                      />
                      <span
                        className="brand-accent-bg w-9 h-9 rounded-xl flex items-center justify-center absolute top-3 left-3 shadow-md"
                        aria-hidden="true"
                      >
                        <LvlIcon className="w-4 h-4 text-white" strokeWidth={1.8} />
                      </span>
                    </div>

                    <div className="p-4 space-y-1.5">
                      <h3 className="font-display text-[15px] font-bold text-[#0F172A] leading-snug">
                        {level.code} · {t.levelTitles[level.code] || level.titleUz}
                      </h3>
                      <p className="text-[11.5px] font-semibold text-[#526071] truncate">
                        {level.titleTr}
                      </p>
                      <p className="text-xs text-[#64748B] tabular-nums">
                        {level.totalLessons} {t.home.lessonsWord} · {t.home.passWord}{' '}
                        {level.examPassScore}%
                      </p>
                    </div>
                  </div>

                  <div className="px-4 py-3 border-t border-[#EEF2F7] flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] brand-accent-text group-hover:gap-2.5 transition-all">
                    <span>{t.home.allLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          BAND 5: Full-Width Theme Gradient Stats Banner
          ========================================================= */}
      <section className="corp-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9">
          <Reveal stagger className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-white/20">
            {[
              { icon: BookOpen, value: '50+', label: t.home.metric1Title },
              { icon: ClipboardCheck, value: '400+', label: t.home.metric2Title },
              { icon: GraduationCap, value: '5', label: 'CEFR A1–C1' },
              { icon: Globe, value: '8', label: t.home.tool2Title },
              { icon: ShieldCheck, value: '100%', label: t.home.metric4Title },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="flex items-center justify-center gap-3.5 px-4 py-4 lg:py-2"
                >
                  <Icon className="w-9 h-9 text-white/90 shrink-0" strokeWidth={1.4} />
                  <div>
                    <p className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-none tabular-nums">
                      {item.value}
                    </p>
                    <p className="text-[11.5px] text-white/85 mt-1 leading-tight">{item.label}</p>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          BAND 6: 3-Column Bento — Review Spotlight + Quick Registration + Gradient CTA
          ========================================================= */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal stagger className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Col 1: Real Student Review Spotlight */}
            <div className="lg:col-span-4 corp-shadow-card rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-xs font-bold tracking-[0.12em] uppercase brand-accent-text mb-4">
                  {t.reviews.title}
                </h2>

                {activeReview ? (
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Quote className="w-7 h-7 brand-accent-text/70 shrink-0 mt-0.5" />
                      <p className="text-sm text-[#475569] leading-relaxed line-clamp-4">
                        {activeReview.comment}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <div className="w-11 h-11 rounded-full corp-gradient-card flex items-center justify-center text-xs font-bold shrink-0">
                        {getInitials(activeReview.authorName)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#0F172A] truncate">
                          {activeReview.authorName}
                        </p>
                        <p className="text-xs text-[#64748B]">{activeReview.levelCode}</p>
                        <div className="flex items-center gap-0.5 mt-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-3.5 h-3.5 ${
                                star <= activeReview.rating
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-[#CBD5E1]'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 py-2">
                    <p className="text-sm text-[#526071] leading-relaxed">{t.reviews.emptyDesc}</p>
                    <button
                      type="button"
                      onClick={() => onOpenAuth('login')}
                      className="corp-pill-outline px-4 py-2 text-xs font-semibold cursor-pointer"
                    >
                      {t.reviews.guestLoginBtn}
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-5 flex items-center justify-between gap-3">
                {featuredReviews.length > 1 ? (
                  <div className="flex items-center gap-1.5">
                    {featuredReviews.map((rev, idx) => (
                      <button
                        type="button"
                        key={rev.id}
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`${idx + 1}`}
                        className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                          idx === safeSlide ? 'brand-accent-bg' : 'bg-[#CBD5E1]'
                        }`}
                      />
                    ))}
                  </div>
                ) : (
                  <span />
                )}
                <a
                  href="#reviews-section"
                  className="text-xs font-bold brand-accent-text hover:underline whitespace-nowrap"
                >
                  {t.home.allLabel} →
                </a>
              </div>
            </div>

            {/* Col 2: Real Quick Registration / Logged-in Progress Card */}
            <div className="lg:col-span-4 corp-shadow-card rounded-2xl overflow-hidden flex flex-col">
              <div className="px-6 py-4 bg-[#F2F6FC] border-b border-[#E2E8F0]">
                <h2 className="font-display text-base font-bold text-[#0F172A]">
                  {user ? user.fullName : t.auth.titleRegister}
                </h2>
                <p className="text-xs text-[#526071] mt-0.5">
                  {user
                    ? `${user.currentLevel} · ${completedCount} / 50 ${t.home.lessonsWord}`
                    : t.auth.subRegister}
                </p>
              </div>

              {user ? (
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="bg-[#F2F6FC] rounded-xl p-4">
                      <p className="font-display text-2xl font-extrabold brand-accent-text tabular-nums">
                        {user.currentLevel}
                      </p>
                      <p className="text-[11px] font-medium text-[#526071] mt-1">
                        {t.nav.curriculum}
                      </p>
                    </div>
                    <div className="bg-[#F2F6FC] rounded-xl p-4">
                      <p className="font-display text-2xl font-extrabold text-[#0F172A] tabular-nums">
                        {completedCount}
                      </p>
                      <p className="text-[11px] font-medium text-[#526071] mt-1">
                        {t.home.lessonsWord}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={() => onNavigate(user.role === 'admin' ? 'admin' : 'dashboard')}
                      className="corp-pill-btn w-full py-2.5 text-xs font-bold uppercase tracking-[0.06em] cursor-pointer"
                    >
                      {user.role === 'admin' ? t.nav.adminPanel : t.nav.cabinet}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('curriculum')}
                      className="corp-pill-outline w-full py-2.5 text-xs font-bold uppercase tracking-[0.06em] cursor-pointer"
                    >
                      {t.home.allLessonsBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickRegister} className="p-5 sm:p-6 space-y-3 flex-1 flex flex-col justify-center">
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.auth.fullNamePlaceholder}
                    aria-label={t.auth.fullName}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none accent-ring-focus"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.auth.email}
                    aria-label={t.auth.email}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none accent-ring-focus"
                  />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t.auth.password}
                    aria-label={t.auth.password}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none accent-ring-focus"
                  />
                  <select
                    value={startingLevel}
                    onChange={(e) => setStartingLevel(e.target.value as LevelCode)}
                    aria-label={t.auth.startingLevel}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-xl text-[#0F172A] focus:outline-none accent-ring-focus"
                  >
                    <option value="A1">{t.auth.levelA1}</option>
                    <option value="A2">{t.auth.levelA2}</option>
                    <option value="B1">{t.auth.levelB1}</option>
                    <option value="B2">{t.auth.levelB2}</option>
                    <option value="C1">{t.auth.levelC1}</option>
                  </select>

                  {regError && (
                    <p role="alert" className="text-xs text-rose-600 font-medium leading-snug">
                      {regError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={regBusy}
                    className="corp-pill-btn w-full py-2.5 text-xs font-bold uppercase tracking-[0.06em] disabled:opacity-60 inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {regBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>{regBusy ? t.auth.loading : t.auth.submitRegister}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Col 3: Solid Royal-Blue Gradient Action Card */}
            <div className="lg:col-span-4 relative overflow-hidden rounded-2xl corp-gradient-card p-7 flex flex-col justify-between">
              <ShieldCheck
                aria-hidden="true"
                className="w-40 h-40 text-white/10 absolute -right-8 -bottom-8 pointer-events-none"
                strokeWidth={1.1}
              />
              <div className="relative z-10 space-y-2.5 max-w-[26ch]">
                <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-white/80">
                  {t.home.verifyKicker}
                </p>
                <h2 className="font-display text-2xl sm:text-[26px] font-extrabold text-white leading-tight">
                  {t.home.verifyTitle}
                </h2>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  {t.home.verifyDesc}
                </p>
              </div>
              <div className="relative z-10 pt-6 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate('verify')}
                  className="bg-white hover:bg-[#F2F6FC] brand-accent-text inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.05em] rounded-full shadow-sm transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t.home.verifyBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenFounderChat}
                  className="border border-white/40 hover:bg-white/12 text-white inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-full transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{t.nav.founderContact}</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          FULL INTERACTIVE REVIEWS & 5-STAR RATING SECTION
          ========================================================= */}
      <div id="reviews-section" className="corp-soft-band border-t corp-soft-border py-16">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ReviewsSection user={user} onOpenAuth={onOpenAuth} />
        </Reveal>
      </div>
    </div>
  );
}
