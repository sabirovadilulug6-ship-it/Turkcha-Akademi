import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  Headphones,
  Loader2,
  PenLine,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../lib/api';
import { speakTurkishText, stopActiveAudio } from '../lib/audio';
import { useLanguage } from '../lib/i18n';
import { EXAMS_UI_I18N } from '../lib/app-ui-i18n';
import { getLocalizedLessonTitle } from '../lib/lesson-catalog-i18n';
import { localizeExamFeedback, localizeExamQuestion } from '../lib/exam-i18n';
import { HERO_IMAGE, LEVEL_IMAGES, STORYBOOK_SKY_BG } from '../lib/images';
import { getTurkishCertificateTitle } from '../lib/certificateSamples';
import { downloadCertificatePdf } from '../lib/pdfCertificate';
import { LevelImageOverlay } from './LevelImageLabel';
import { Reveal } from './Reveal';
import type {
  CertificateRecord,
  DashboardData,
  ExamAttemptResult,
  ExamSectionSummary,
  LevelCode,
  LevelExamPublic,
  UserProfile,
} from '../types/academy';

interface ExamsViewProps {
  user: UserProfile | null;
  dashboard: DashboardData | null;
  onRequireAuth: () => void;
  onExamCompleted: () => void;
}

interface ExamCatalogItem {
  levelCode: LevelCode;
  titleUz: string;
  descriptionUz: string;
  durationMinutes: number;
  passScore: number;
  questionCount: number;
  topicCount?: number;
  sections?: ExamSectionSummary[];
}

export function ExamsView({ user, dashboard, onRequireAuth, onExamCompleted }: ExamsViewProps) {
  const { lang } = useLanguage();
  const ex = EXAMS_UI_I18N[lang];
  const getLocalizedSection = (s: string) => ex.sections[s] || s;
  const getLocalizedSectionShort = (s: string) => ex.sectionShort[s] || s;
  const [catalog, setCatalog] = useState<ExamCatalogItem[]>([]);
  const [activeExam, setActiveExam] = useState<LevelExamPublic | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<ExamAttemptResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [timeLeftSec, setTimeLeftSec] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('ALL');
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [audioError, setAudioError] = useState('');
  const [confirmUnanswered, setConfirmUnanswered] = useState(false);
  const [expandedPassages, setExpandedPassages] = useState<Record<string, boolean>>({});
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');

  useEffect(() => {
    apiRequest<{ exams: ExamCatalogItem[] }>('/api/exams')
      .then((res) => setCatalog(res.exams))
      .catch(() => setError(ex.loadError))
      .finally(() => setLoading(false));
  }, [ex.loadError]);

  useEffect(() => {
    return () => {
      stopActiveAudio();
    };
  }, []);

  useEffect(() => {
    if (!activeExam || result || timeLeftSec <= 0) return;
    const timer = window.setInterval(() => {
      setTimeLeftSec((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeExam, result, timeLeftSec]);

  const sections = useMemo<ExamSectionSummary[]>(() => {
    if (!activeExam) return [];
    if (activeExam.sections && activeExam.sections.length > 0) return activeExam.sections;
    const map = new Map<string, number>();
    for (const q of activeExam.questions) {
      map.set(q.sectionUz, (map.get(q.sectionUz) ?? 0) + 1);
    }
    return Array.from(map.entries()).map(([sectionUz, count]) => ({ sectionUz, count }));
  }, [activeExam]);

  const startExam = async (level: LevelCode) => {
    if (!user) {
      onRequireAuth();
      return;
    }
    stopActiveAudio();
    setSpeakingKey(null);
    setAudioError('');
    setError('');
    setResult(null);
    setAnswers({});
    setActiveSection('ALL');
    setConfirmUnanswered(false);
    setExpandedPassages({});
    setReviewFilter('all');
    try {
      const res = await apiRequest<{ exam: LevelExamPublic }>(`/api/exams/${level}`);
      setActiveExam(res.exam);
      setTimeLeftSec(res.exam.durationMinutes * 60);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err instanceof Error ? err.message : ex.startError);
    }
  };

  const exitExam = () => {
    stopActiveAudio();
    setSpeakingKey(null);
    setAudioError('');
    setConfirmUnanswered(false);
    setActiveExam(null);
    setResult(null);
  };

  const handlePlayAudio = async (key: string, textTr: string, speed = 1.0) => {
    if (speakingKey === key) {
      stopActiveAudio();
      setSpeakingKey(null);
      return;
    }
    setAudioError('');
    setSpeakingKey(key);
    try {
      await speakTurkishText(textTr, 'dialogue', speed, 'female');
    } catch (err) {
      setAudioError(
        err instanceof Error ? err.message : ex.audioError
      );
    } finally {
      setSpeakingKey((prev) => (prev === key ? null : prev));
    }
  };

  const submitNow = async () => {
    if (!activeExam || submitting) return;
    stopActiveAudio();
    setSpeakingKey(null);
    setConfirmUnanswered(false);
    setSubmitting(true);
    setError('');
    try {
      const res = await apiRequest<ExamAttemptResult>(`/api/exams/${activeExam.levelCode}/submit`, {
        method: 'POST',
        body: { answers },
      });
      setResult(res);
      setReviewFilter('all');
      onExamCompleted();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err instanceof Error ? err.message : ex.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitClick = () => {
    if (!activeExam || submitting) return;
    const unanswered = activeExam.questionCount - Object.keys(answers).length;
    if (unanswered > 0 && !confirmUnanswered && timeLeftSec > 0) {
      setConfirmUnanswered(true);
      return;
    }
    void submitNow();
  };

  const jumpToQuestion = (qId: string, sectionUz: string) => {
    if (activeSection !== 'ALL' && activeSection !== sectionUz) {
      setActiveSection('ALL');
    }
    window.setTimeout(() => {
      const el = document.getElementById(`exam-q-${qId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 40);
  };

  const jumpToFirstUnanswered = () => {
    if (!activeExam) return;
    const missing = activeExam.questions.find((q) => answers[q.id] === undefined);
    if (missing) jumpToQuestion(missing.id, missing.sectionUz);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center text-sm text-[#7D7067]">
        {ex.loading}
      </div>
    );
  }

  // Active Exam Runner
  if (activeExam && !result) {
    const answeredCount = Object.keys(answers).length;
    const unansweredCount = Math.max(0, activeExam.questionCount - answeredCount);
    const progressPct =
      activeExam.questionCount > 0
        ? Math.round((answeredCount / activeExam.questionCount) * 100)
        : 0;
    const isLowTime = timeLeftSec > 0 && timeLeftSec <= 300;
    const isTimeUp = timeLeftSec === 0;

    const visibleQuestions =
      activeSection === 'ALL'
        ? activeExam.questions
        : activeExam.questions.filter((q) => q.sectionUz === activeSection);

    // Track which reading passages have already been shown in the current filtered view
    const shownPassages = new Set<string>();

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 animate-fade-in">
        {/* Sticky Top Exam Header */}
        <div className="sticky top-[72px] z-20 px-5 sm:px-6 py-4 bg-white border border-[#E5DFDC] rounded-[10px] shadow-xs mb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <button
                type="button"
                onClick={exitExam}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7D7067] hover:text-[#2C221E] mb-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {ex.exitExam}
              </button>
              <h1 className="font-display text-xl sm:text-2xl font-semibold text-[#2C221E] truncate">
                {ex.levelExamTitle[activeExam.levelCode] || activeExam.titleUz}
              </h1>
            </div>
            <div className="flex items-center gap-3 text-xs sm:text-sm tabular-nums shrink-0">
              <span className="text-[#6B5E56] font-medium">
                {answeredCount}/{activeExam.questionCount} ({progressPct}%)
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs font-semibold ${
                  isTimeUp
                    ? 'bg-[#B85C4F] text-white'
                    : isLowTime
                      ? 'bg-[#B85C4F]/10 text-[#B85C4F] border border-[#B85C4F]/30'
                      : 'bg-[#2C221E] text-white'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                {isTimeUp ? ex.timeUp : formatTimer(timeLeftSec)}
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-3 h-1.5 bg-[#E8DFD6] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#2C221E] transition-all duration-300 anim-bar-grow"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Section Filter Tabs */}
          {sections.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setActiveSection('ALL')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer tabular-nums ${
                  activeSection === 'ALL'
                    ? 'bg-[#2C221E] text-white border-[#2C221E]'
                    : 'bg-white text-[#6B5E56] border-[#E8DFD6] hover:border-[#2C221E]'
                }`}
              >
                {ex.allLabel} ({answeredCount}/{activeExam.questionCount})
              </button>
              {sections.map((sec) => {
                const secQuestions = activeExam.questions.filter(
                  (q) => q.sectionUz === sec.sectionUz
                );
                const secDone = secQuestions.filter((q) => answers[q.id] !== undefined).length;
                const active = activeSection === sec.sectionUz;
                return (
                  <button
                    key={sec.sectionUz}
                    type="button"
                    onClick={() => setActiveSection(sec.sectionUz)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer tabular-nums ${
                      active
                        ? 'bg-[#2C221E] text-white border-[#2C221E]'
                        : secDone === sec.count
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:border-emerald-400'
                          : 'bg-white text-[#6B5E56] border-[#E8DFD6] hover:border-[#2C221E]'
                    }`}
                  >
                    {getLocalizedSectionShort(sec.sectionUz)} ({secDone}/{sec.count})
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Question Number Quick Navigator */}
        <div className="bg-white border border-[#E8DFD6] rounded-xl p-4 mb-6">
          <p className="text-xs font-medium text-[#7D7067] mb-2.5 tabular-nums">
            {ex.quickNav(activeExam.questionCount, activeExam.topicCount || 10)}
          </p>
          <div className="flex flex-wrap gap-1">
            {activeExam.questions.map((q, idx) => {
              const isAnswered = answers[q.id] !== undefined;
              const lqNav = localizeExamQuestion(q, lang);
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => jumpToQuestion(q.id, q.sectionUz)}
                  title={ex.questionTooltip(idx + 1, getLocalizedSectionShort(q.sectionUz), lqNav.topicUz)}
                  className={`w-7 h-7 rounded-md text-[11px] font-semibold tabular-nums border transition-colors cursor-pointer ${
                    isAnswered
                      ? 'bg-[#2C221E] text-white border-[#2C221E]'
                      : 'bg-white text-[#6B5E56] border-[#E8DFD6] hover:border-[#2C221E]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {(error || audioError) && (
          <div className="mb-6 px-4 py-3 text-sm text-[#944237] bg-[#B85C4F]/5 border border-[#B85C4F]/20 rounded-lg">
            {error || audioError}
          </div>
        )}

        {/* Questions List */}
        <div className="space-y-5">
          {visibleQuestions.map((q) => {
            const globalIdx = activeExam.questions.findIndex((item) => item.id === q.id);
            const lq = localizeExamQuestion(q, lang);
            const passageKey = q.passageTitleUz || '';
            const isFirstOfPassage =
              Boolean(passageKey && lq.contextTr) && !shownPassages.has(passageKey);
            if (isFirstOfPassage) {
              shownPassages.add(passageKey);
            }
            const showPassageText =
              Boolean(lq.contextTr) &&
              (!passageKey || isFirstOfPassage || Boolean(expandedPassages[q.id]));

            const slowKey = `${q.id}-slow`;
            const normKey = `${q.id}-norm`;

            return (
              <div key={q.id} id={`exam-q-${q.id}`} className="space-y-4">
                {isFirstOfPassage && lq.contextTr && (
                  <div className="reading-passage-card rounded-[10px] p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold reading-passage-title mb-2.5">
                      <BookOpen className="w-4 h-4 text-[#C47F6D] shrink-0" />
                      <span>{lq.passageTitleUz || passageKey}</span>
                    </div>
                    <p className="text-[15px] sm:text-base reading-passage-body leading-[1.8] font-serif">
                      {lq.contextTr}
                    </p>
                  </div>
                )}

                <div className="bg-white border border-[#E8DFD6] rounded-xl p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-xs font-semibold text-[#B85C4F] tabular-nums inline-flex items-center gap-1.5">
                        {q.sectionUz === 'Dinleme' && <Headphones className="w-3.5 h-3.5" />}
                        {q.sectionUz === 'Okuma' && <BookOpen className="w-3.5 h-3.5" />}
                        {q.sectionUz === 'Yazma' && <PenLine className="w-3.5 h-3.5" />}
                        {ex.questionLabel(globalIdx + 1, getLocalizedSection(q.sectionUz))}
                      </p>
                      {lq.topicUz && (
                        <span className="text-[11px] font-medium text-[#7D7067] bg-[#F4EEE7] border border-[#E8DFD6] rounded px-2 py-0.5">
                          {lq.topicUz}
                        </span>
                      )}
                    </div>
                    {passageKey && !isFirstOfPassage && lq.contextTr && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedPassages((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                        }
                        className="text-xs font-medium text-[#2C221E] hover:underline cursor-pointer"
                      >
                        {expandedPassages[q.id] ? ex.closePassage : ex.viewPassage}
                      </button>
                    )}
                  </div>

                  {/* Listening Audio Player */}
                  {q.audioTextTr && (
                    <div className="mb-4 p-4 rounded-xl bg-[#FBF8F5] border border-[#E8DFD6] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 text-sm text-[#2C221E]">
                        <Volume2 className="w-4 h-4 text-[#B85C4F] shrink-0" />
                        <span className="font-medium">
                          {ex.listenCarefully}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void handlePlayAudio(normKey, q.audioTextTr!, 1.0)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#2C221E] rounded-lg hover:bg-[#3D312B] transition-colors cursor-pointer"
                        >
                          {speakingKey === normKey ? (
                            <>
                              <Square className="w-3.5 h-3.5" />
                              {ex.stopBtn}
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" />
                              {ex.listenBtn}
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handlePlayAudio(slowKey, q.audioTextTr!, 0.8)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#2C221E] bg-white border border-[#D9CFC5] rounded-lg hover:border-[#2C221E] transition-colors cursor-pointer"
                        >
                          {speakingKey === slowKey ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : null}
                          {ex.slowBtn}
                        </button>
                      </div>
                    </div>
                  )}

                  <p className="text-base font-semibold text-[#2C221E] mb-3">{lq.promptUz}</p>

                  {/* Non-grouped context (e.g., word order tiles hint, dialogue offer, or re-opened passage) */}
                  {showPassageText && !isFirstOfPassage && lq.contextTr && (
                    <p className="text-sm sm:text-[15px] reading-passage-card reading-passage-body rounded-xl p-4 mb-4 leading-[1.75] font-serif">
                      {lq.contextTr}
                    </p>
                  )}

                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {lq.options.map((opt, optIdx) => {
                      const selected = answers[q.id] === optIdx;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                            setConfirmUnanswered(false);
                          }}
                          className={`text-left px-4 py-3 text-sm border rounded-lg transition-colors cursor-pointer flex items-start gap-2.5 ${
                            selected
                              ? 'bg-[#2C221E] text-white border-[#2C221E] font-medium'
                              : 'bg-white text-[#4E423B] border-[#E8DFD6] hover:border-[#2C221E]'
                          }`}
                        >
                          <span
                            className={`text-xs font-mono font-semibold shrink-0 mt-0.5 ${
                              selected ? 'text-white/80' : 'text-[#9A8D84]'
                            }`}
                          >
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Inline Unanswered Warning */}
        {confirmUnanswered && unansweredCount > 0 && (
          <div className="mt-6 p-4 rounded-xl border border-[#C99B2E]/50 bg-[#C99B2E]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm font-medium text-[#7A580A] tabular-nums">
              {ex.unansweredWarning(unansweredCount)}
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={jumpToFirstUnanswered}
                className="px-3.5 py-2 text-xs font-semibold text-[#2C221E] bg-white border border-[#D9CFC5] rounded-lg hover:border-[#2C221E] cursor-pointer"
              >
                {ex.goToUnanswered}
              </button>
              <button
                type="button"
                onClick={() => void submitNow()}
                disabled={submitting}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-[#B85C4F] rounded-lg hover:bg-[#944237] disabled:opacity-60 cursor-pointer"
              >
                {ex.yesSubmit}
              </button>
            </div>
          </div>
        )}

        {/* Submit Footer */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#E8DFD6] rounded-xl p-5 sm:p-6">
          <div className="text-sm text-[#6B5E56] tabular-nums">
            <p>
              {ex.answeredCountLabel} <strong className="text-[#2C221E]">{answeredCount}</strong> /{' '}
              {activeExam.questionCount} · {ex.passScoreLabel} {activeExam.passScore}%
            </p>
            {unansweredCount > 0 && !confirmUnanswered && (
              <button
                type="button"
                onClick={jumpToFirstUnanswered}
                className="text-xs font-medium text-[#727760] hover:underline mt-0.5 cursor-pointer"
              >
                {ex.remainingJump(unansweredCount)}
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={handleSubmitClick}
            disabled={submitting}
            className="px-6 py-3 text-sm font-semibold text-white bg-[#B85C4F] rounded-lg hover:bg-[#944237] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {submitting ? ex.submitting : ex.submitBtn}
          </button>
        </div>
      </div>
    );
  }

  // Exam Result View
  if (activeExam && result) {
    const renderCertCard = (cert: CertificateRecord, label: string) => (
      <div
        key={cert.id}
        className="p-5 border border-[#C47F6D] bg-[#F6E5DE]/50 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <p className="font-mono text-xs text-[#727760] tabular-nums">
            {label} · {cert.id}
          </p>
          <p className="font-display text-lg font-semibold text-[#2C221E] mt-0.5">
            {getTurkishCertificateTitle(cert.levelCode)}
          </p>
          <p className="text-xs text-[#6B5E56] mt-0.5">
            {ex.resultScorePrefix} {cert.score}% · ID: {cert.signatureHash}
          </p>
        </div>
        <button
          type="button"
          onClick={() => downloadCertificatePdf(cert)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#2C221E] rounded-lg hover:bg-[#3D312B] transition-colors shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          {ex.downloadPdf}
        </button>
      </div>
    );

    const reviewItems = activeExam.questions
      .map((q, idx) => ({
        q,
        idx,
        fb: result.feedback?.find((f) => f.questionId === q.id),
      }))
      .filter(({ fb }) => (reviewFilter === 'wrong' ? !fb?.isCorrect : true));

    const wrongCount = activeExam.questions.filter(
      (q) => !result.feedback?.find((f) => f.questionId === q.id)?.isCorrect
    ).length;

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
        <div className="bg-white border border-[#E8DFD6] rounded-xl p-8 text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-4 bg-[#F4EEE7]">
            {result.passed ? (
              <Award className="w-7 h-7 text-[#727760]" />
            ) : (
              <XCircle className="w-7 h-7 text-[#B85C4F]" />
            )}
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#2C221E] mb-2">
            {result.passed ? ex.resultPassedTitle : ex.resultFailedTitle}
          </h1>
          <p className="font-mono text-4xl font-semibold text-[#2C221E] tabular-nums my-3">
            {result.score}%
          </p>
          <p className="text-sm text-[#6B5E56] tabular-nums">
            {ex.correctCountLabel} {result.correctCount} / {result.totalCount} · {ex.passScoreLabel}{' '}
            {activeExam.passScore}%
          </p>
        </div>

        {/* Per-section Score Breakdown */}
        {result.sectionScores && result.sectionScores.length > 0 && (
          <div className="bg-white border border-[#E8DFD6] rounded-xl p-6 mb-6">
            <h2 className="font-display text-xl font-semibold text-[#2C221E] mb-4">
              {ex.sectionResultsTitle}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {result.sectionScores.map((sec) => (
                <div
                  key={sec.sectionUz}
                  className="p-3.5 rounded-lg border border-[#E8DFD6] bg-[#FBF8F5]"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-[#2C221E] mb-1.5 tabular-nums">
                    <span>{getLocalizedSection(sec.sectionUz)}</span>
                    <span
                      className={
                        sec.score >= activeExam.passScore
                          ? 'text-emerald-700'
                          : 'text-[#B85C4F]'
                      }
                    >
                      {sec.correctCount}/{sec.totalCount} ({sec.score}%)
                    </span>
                  </div>
                  <div className="h-1.5 bg-[#E8DFD6] rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        sec.score >= activeExam.passScore ? 'bg-emerald-600' : 'bg-[#B85C4F]'
                      }`}
                      style={{ width: `${sec.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Per-topic Score Breakdown (all 10 lessons!) */}
        {result.topicScores && result.topicScores.length > 0 && (
          <div className="bg-white border border-[#E8DFD6] rounded-xl p-6 mb-6">
            <h2 className="font-display text-xl font-semibold text-[#2C221E] mb-1">
              {ex.topicResultsTitle}
            </h2>
            <p className="text-xs text-[#7D7067] mb-4">
              {ex.topicResultsDesc}
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {result.topicScores.map((ts) => (
                <div
                  key={ts.lessonId}
                  className="p-3.5 rounded-lg border border-[#E8DFD6] bg-[#FBF8F5]"
                >
                  <div className="flex items-start justify-between gap-2 text-xs font-semibold text-[#2C221E] mb-1.5">
                    <span className="leading-snug">{getLocalizedLessonTitle(ts.lessonId, ts.topicUz, lang)}</span>
                    <span
                      className={`tabular-nums shrink-0 ${
                        ts.score >= activeExam.passScore
                          ? 'text-emerald-700'
                          : 'text-[#B85C4F]'
                      }`}
                    >
                      {ts.correctCount}/{ts.totalCount} ({ts.score}%)
                    </span>
                  </div>
                  <div className="h-1.5 bg-[#E8DFD6] rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        ts.score >= activeExam.passScore ? 'bg-emerald-600' : 'bg-[#B85C4F]'
                      }`}
                      style={{ width: `${ts.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(result.issuedCertificate || result.issuedMasterCertificate) && (
          <div className="space-y-4 mb-6">
            {result.issuedCertificate &&
              renderCertCard(result.issuedCertificate, ex.levelCertIssued)}
            {result.issuedMasterCertificate &&
              renderCertCard(
                result.issuedMasterCertificate,
                ex.masterCertIssued
              )}
          </div>
        )}

        {result.feedback && (
          <div className="bg-white border border-[#E8DFD6] rounded-xl p-6 mb-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold text-[#2C221E]">
                {ex.reviewTitle}
              </h2>
              {wrongCount > 0 && (
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setReviewFilter('all')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer tabular-nums ${
                      reviewFilter === 'all'
                        ? 'bg-[#2C221E] text-white border-[#2C221E]'
                        : 'bg-white text-[#6B5E56] border-[#E8DFD6]'
                    }`}
                  >
                    {ex.allLabel} ({activeExam.questions.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewFilter('wrong')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer tabular-nums ${
                      reviewFilter === 'wrong'
                        ? 'bg-[#B85C4F] text-white border-[#B85C4F]'
                        : 'bg-white text-[#B85C4F] border-[#B85C4F]/30'
                    }`}
                  >
                    {ex.wrongOnly(wrongCount)}
                  </button>
                </div>
              )}
            </div>

            {reviewItems.map(({ q, idx, fb }) => {
              const unanswered = !fb || fb.selectedIndex < 0;
              const lq = localizeExamQuestion(q, lang);
              const localizedExplanation = fb
                ? localizeExamFeedback(q, fb, lang, lq)
                : '';
              return (
                <div
                  key={q.id}
                  className="pt-4 border-t border-[#F1EAE2] first:pt-0 first:border-t-0"
                >
                  <div className="flex items-start gap-2.5">
                    {fb?.isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1 shrink-0" />
                    ) : unanswered ? (
                      <Clock className="w-4 h-4 text-[#727760] mt-1 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#B85C4F] mt-1 shrink-0" />
                    )}
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-[11px] font-semibold text-[#9A8D84] tabular-nums">
                        {ex.questionLabel(idx + 1, getLocalizedSection(q.sectionUz))}
                        {lq.topicUz ? ` · ${lq.topicUz}` : ''}
                      </p>
                      <p className="text-sm font-semibold text-[#2C221E]">{lq.promptUz}</p>

                      {fb?.transcriptTr && (
                        <p className="text-xs text-[#6B5E56] italic bg-[#FBF8F5] border border-[#E8DFD6] rounded-lg px-3 py-2">
                          {ex.audioTranscript} “{fb.transcriptTr}”
                        </p>
                      )}

                      {fb && !fb.isCorrect && (
                        <p
                          className={`text-xs font-medium ${
                            unanswered ? 'text-[#727760]' : 'text-[#944237]'
                          }`}
                        >
                          {unanswered
                            ? ex.unansweredLabel
                            : `${ex.yourAnswer} "${lq.options[fb.selectedIndex] ?? ''}"`}
                        </p>
                      )}

                      <p className="text-xs text-emerald-700 font-medium">
                        {ex.correctAnswer}{' '}
                        <span className="font-semibold">
                          {fb ? lq.options[fb.correctIndex] : ''}
                        </span>
                      </p>
                      {localizedExplanation && (
                        <p className="text-xs text-[#7D7067]">{localizedExplanation}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={exitExam}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#2C221E] rounded-lg hover:bg-[#3D312B] cursor-pointer"
          >
            {ex.backToExams}
          </button>
          <button
            type="button"
            onClick={() => startExam(activeExam.levelCode)}
            className="px-5 py-2.5 text-sm font-semibold text-[#B85C4F] border border-[#B85C4F]/40 rounded-lg hover:bg-[#B85C4F]/5 cursor-pointer"
          >
            {ex.retakeBtn}
          </button>
        </div>
      </div>
    );
  }

  // Exams Catalog View
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-in">
      <div className="story-page-banner rounded-2xl mb-10 px-6 sm:px-9 py-9 sm:py-11 shadow-lg">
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
        <div className="relative z-10 max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] story-banner-kicker mb-2">{ex.kicker}</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold story-banner-title mb-3 leading-tight">
            {ex.bannerTitle}
          </h1>
          <p className="text-sm sm:text-base story-banner-text leading-relaxed">
            {ex.bannerDescPrefix}<strong className="text-white">{ex.bannerDescStrong}</strong>
            {ex.bannerDescSuffix}
          </p>
        </div>
      </div>

      {error && (
        <div className="mb-6 px-4 py-3 text-sm text-[#944237] bg-[#B85C4F]/5 border border-[#B85C4F]/20 rounded-lg">
          {error}
        </div>
      )}

      <Reveal stagger immediate className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {catalog.map((exam) => {
          const lvlProg = dashboard?.levelProgress.find((l) => l.code === exam.levelCode);
          return (
            <div
              key={exam.levelCode}
              className="corp-shadow-card rounded-2xl overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1"
            >
              <div>
                <div className="aspect-[3/2] bg-[#F2F6FC] overflow-hidden relative">
                  <img
                    src={LEVEL_IMAGES[exam.levelCode]}
                    alt={`${exam.levelCode} — ${ex.levelExamTitle[exam.levelCode] || exam.titleUz}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <LevelImageOverlay levelCode={exam.levelCode} size="default" />
                  {lvlProg?.examPassed && (
                    <span className="absolute top-3 right-3 px-3 py-1 text-xs font-bold text-white bg-emerald-600/95 rounded-full shadow-xs">
                      {ex.passedBadge}
                    </span>
                  )}
                </div>
                <div className="p-6 pb-4">
                  <p className="text-xs font-semibold brand-accent-text mb-2 tabular-nums">
                    {ex.cardMeta(exam.questionCount, exam.topicCount, exam.durationMinutes, exam.passScore)}
                  </p>
                  <h2 className="font-display text-xl font-extrabold text-[#0F172A] mb-2">
                    {ex.levelExamTitle[exam.levelCode] || exam.titleUz}
                  </h2>
                  <p className="text-sm text-[#526071] leading-relaxed mb-4">
                    {ex.levelExamDesc[exam.levelCode] || exam.descriptionUz}
                  </p>

                  {exam.sections && exam.sections.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {exam.sections.map((sec) => (
                        <span
                          key={sec.sectionUz}
                          className="px-2.5 py-0.5 text-[11px] font-semibold bg-[#F2F6FC] text-[#526071] rounded-full border border-[#E2E8F0] tabular-nums"
                        >
                          {getLocalizedSectionShort(sec.sectionUz)}: {sec.count}
                        </span>
                      ))}
                    </div>
                  )}

                  {lvlProg && lvlProg.bestExamScore !== null && (
                    <p
                      className={`text-xs font-bold tabular-nums ${
                        lvlProg.examPassed ? 'text-emerald-600' : 'brand-accent-text'
                      }`}
                    >
                      {ex.bestScore(lvlProg.bestExamScore, lvlProg.examPassed)}
                    </p>
                  )}
                </div>
              </div>
              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => startExam(exam.levelCode)}
                  className="w-full py-2.5 px-4 text-sm font-bold corp-pill-btn cursor-pointer"
                >
                  {user
                    ? lvlProg?.examPassed
                      ? ex.retakeBtn
                      : ex.startExamBtn
                    : ex.signInToStartBtn}
                </button>
              </div>
            </div>
          );
        })}

        {/* 6th Master Certificate Info Card */}
        <div className="corp-gradient-card text-white rounded-2xl overflow-hidden flex flex-col justify-between">
          <div>
            <div className="aspect-[3/2] relative overflow-hidden bg-black/15 p-3">
              <img
                src={HERO_IMAGE}
                alt={ex.masterTitle}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain object-center"
              />
              <span className="absolute top-3 left-3 px-3 py-1 text-[11px] font-bold uppercase tracking-wide brand-accent-text bg-white rounded-full">
                {ex.masterBadge}
              </span>
            </div>
            <div className="p-6 pb-4">
              <p className="text-[11px] uppercase tracking-[0.14em] text-white/80 font-bold mb-2">{ex.masterKicker}</p>
              <h2 className="font-display text-xl font-extrabold text-white mb-2">
                {ex.masterTitle}
              </h2>
              <p className="text-sm text-white/85 leading-relaxed">
                {ex.masterDesc}
              </p>
            </div>
          </div>
          <div className="px-6 pb-6">
            <p className="pt-4 border-t border-white/15 font-mono text-xs text-white/90 tabular-nums">
              {ex.passedLevelsProgress(dashboard ? dashboard.levelProgress.filter((l) => l.examPassed).length : 0)}
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
