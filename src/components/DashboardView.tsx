import { ArrowRight, Award, CheckCircle2, Download, Eye, LogOut, MessageSquare, Trophy } from 'lucide-react';
import { useState } from 'react';
import { FEATURED_CERT_SAMPLE } from '../lib/certificateSamples';
import { useLanguage } from '../lib/i18n';
import { getLocalizedLessonTitle } from '../lib/lesson-catalog-i18n';
import { STORYBOOK_SKY_BG } from '../lib/images';
import { downloadCertificatePdf } from '../lib/pdfCertificate';
import type { CertificateRecord, DashboardData, LevelCode } from '../types/academy';
import { CertificatePreview } from './CertificatePreview';
import type { AppView } from './Navbar';

interface DashboardViewProps {
  data: DashboardData;
  onOpenLesson: (lessonId: string) => void;
  onSelectLevel: (level: LevelCode) => void;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
  onOpenFounderChat: () => void;
}

export function DashboardView({
  data,
  onOpenLesson,
  onSelectLevel,
  onNavigate,
  onLogout,
  onOpenFounderChat,
}: DashboardViewProps) {
  const { lang, t, dateLocale } = useLanguage();
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleDownload = async (cert: CertificateRecord) => {
    setDownloadingId(cert.id);
    try {
      await downloadCertificatePdf(cert);
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-in">
      {/* Painterly Storybook Welcome Banner */}
      <div className="clay-frame rounded-[34px] mb-8">
        <div className="story-page-banner rounded-[26px] px-6 sm:px-9 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
          <div className="relative z-10">
            <p className="text-xs font-semibold story-banner-kicker mb-1">
              {t.dashboard.kicker} · {t.dashboard.levelPrefix} {data.profile.currentLevel}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold story-banner-title">
              {t.dashboard.hello} {data.profile.fullName}
            </h1>
          </div>
          <div className="relative z-10 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenFounderChat}
              className="banner-cta-light inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-full shadow-sm transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 theme-accent-icon" />
              {t.nav.founderContact}
            </button>
            {data.profile.role === 'admin' && (
              <>
                <button
                  onClick={() => onNavigate('admin-account')}
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-white/15 hover:bg-white/25 border border-white/35 backdrop-blur-xs rounded-full transition-colors cursor-pointer"
                >
                  {t.dashboard.adminAccount}
                </button>
                <button
                  onClick={() => onNavigate('admin')}
                  className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-white/15 hover:bg-white/25 border border-white/35 backdrop-blur-xs rounded-full transition-colors cursor-pointer"
                >
                  {t.dashboard.adminPanel}
                </button>
              </>
            )}
            <button
              onClick={onLogout}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-full transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              {t.dashboard.logout}
            </button>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
        <div className="bg-white border border-[#E8DFD6] rounded-xl p-5">
          <p className="text-xs text-[#7D7067] mb-1">{t.dashboard.kpiOverall}</p>
          <p className="font-display text-3xl font-semibold text-[#2C221E] tabular-nums">
            {data.overallPercent}%
          </p>
          <p className="text-xs text-[#7D7067] mt-1 tabular-nums">
            {data.completedLessonIds.length} / {data.totalLessons} {t.dashboard.kpiLessonsDone}
          </p>
        </div>
        <div className="bg-white border border-[#E8DFD6] rounded-xl p-5">
          <p className="text-xs text-[#7D7067] mb-1">{t.dashboard.kpiWords}</p>
          <p className="font-display text-3xl font-semibold text-[#2C221E] tabular-nums">
            {data.masteredVocabIds.length}
          </p>
          <p className="text-xs text-[#7D7067] mt-1">{t.dashboard.kpiFlashcards}</p>
        </div>
        <div className="bg-white border border-[#E8DFD6] rounded-xl p-5">
          <p className="text-xs text-[#7D7067] mb-1">{t.dashboard.kpiXp}</p>
          <p className="font-display text-3xl font-semibold text-[#727760] tabular-nums">
            {data.profile.xp}
          </p>
          <p className="text-xs text-[#7D7067] mt-1 tabular-nums">
            {data.achievements.filter((a) => a.unlocked).length} / {data.achievements.length} {t.dashboard.kpiAchievements}
          </p>
        </div>
        <div className="bg-white border border-[#E8DFD6] rounded-xl p-5">
          <p className="text-xs text-[#7D7067] mb-1">{t.dashboard.kpiCerts}</p>
          <p className="font-display text-3xl font-semibold text-[#B85C4F] tabular-nums">
            {data.certificates.length} / 6
          </p>
          <p className="text-xs text-[#7D7067] mt-1">{t.dashboard.kpiQrVerified}</p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {/* Next Lesson CTA */}
          {data.nextLesson && (
            <div className="bg-[#2C221E] text-white rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="text-xs text-[#C47F6D] mb-2">
                  {t.dashboard.nextLessonKicker} · {data.nextLesson.levelCode}.{data.nextLesson.orderInLevel}
                </p>
                <h2 className="font-display text-2xl font-semibold mb-1">
                  {data.nextLesson.titleTr}
                </h2>
                <p className="text-sm text-[#EAE2D9]">
                  {getLocalizedLessonTitle(data.nextLesson.id, data.nextLesson.titleUz, lang)} · {data.nextLesson.durationMinutes} {t.dashboard.minutesWord}
                </p>
              </div>
              <button
                onClick={() => onOpenLesson(data.nextLesson!.id)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#B85C4F] rounded-lg hover:bg-[#944237] transition-colors shrink-0 cursor-pointer"
              >
                {t.dashboard.continueBtn}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Level Progress Breakdown */}
          <div className="bg-white border border-[#E8DFD6] rounded-xl p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl font-semibold text-[#2C221E]">
                {t.dashboard.progressTitle}
              </h2>
              <button
                onClick={() => onNavigate('curriculum')}
                className="text-xs font-medium text-[#B85C4F] hover:underline cursor-pointer"
              >
                {t.dashboard.allLessons}
              </button>
            </div>
            <div className="space-y-5">
              {data.levelProgress.map((lvl) => {
                const pct = lvl.totalCount > 0 ? Math.round((lvl.completedCount / lvl.totalCount) * 100) : 0;
                return (
                  <div key={lvl.code} className="space-y-2">
                    <div className="flex items-center justify-between gap-4">
                      <button
                        onClick={() => onSelectLevel(lvl.code)}
                        className="text-left text-sm font-semibold text-[#2C221E] hover:text-[#B85C4F] transition-colors cursor-pointer"
                      >
                        {lvl.code} — {t.levelTitles[lvl.code] || lvl.titleUz}
                      </button>
                      <div className="flex items-center gap-3 text-xs text-[#7D7067] tabular-nums shrink-0">
                        <span>{lvl.completedCount}/{lvl.totalCount} {t.home.lessonsWord}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {lvl.examPassed
                            ? `${t.dashboard.examScore} ${lvl.bestExamScore}% (${t.dashboard.examPassed})`
                            : lvl.bestExamScore !== null
                              ? `${t.dashboard.examScore} ${lvl.bestExamScore}%`
                              : t.dashboard.examNone}
                        </span>
                      </div>
                    </div>
                    <div className="h-2 w-full bg-[#F4EEE7] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          lvl.examPassed ? 'bg-[#727760]' : 'bg-[#2C221E]'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Certificates */}
          <div className="bg-white border border-[#E8DFD6] rounded-xl p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-[#727760]" />
                <h2 className="font-display text-xl font-semibold text-[#2C221E]">
                  {t.dashboard.certsTitle}
                </h2>
              </div>
              <button
                onClick={() => onNavigate('exams')}
                className="text-xs font-medium text-[#B85C4F] hover:underline cursor-pointer"
              >
                {t.dashboard.takeExam}
              </button>
            </div>
            {data.certificates.length === 0 ? (
              <p className="text-sm text-[#7D7067] py-6 text-center border border-dashed border-[#E8DFD6] rounded-lg">
                {t.dashboard.noCerts}
              </p>
            ) : (
              <div className="space-y-4">
                {data.certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-[#E8DFD6] rounded-lg"
                  >
                    <div>
                      <p className="font-mono text-xs text-[#727760] tabular-nums">
                        {cert.id} · {cert.status === 'active' ? t.dashboard.activeStatus : t.dashboard.revokedStatus}
                      </p>
                      <h3 className="text-sm font-semibold text-[#2C221E] mt-0.5">{cert.titleUz}</h3>
                      <p className="text-xs text-[#7D7067] mt-0.5 tabular-nums">
                        {t.dashboard.scoreLabel} {cert.score}% · {new Date(cert.issuedAt).toLocaleDateString(dateLocale)}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDownload(cert)}
                      disabled={downloadingId === cert.id}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#2C221E] rounded-lg hover:bg-[#3D312B] disabled:opacity-60 transition-colors shrink-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      {downloadingId === cert.id ? t.dashboard.preparingPdf : t.dashboard.downloadPdf}
                    </button>
                  </div>
                ))}
              </div>
            )}

            {data.profile.role === 'admin' && (
              <div className="mt-6 pt-6 border-t border-[#E8DFD6] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-[#2C221E]">
                      {t.dashboard.sampleTitle}
                    </h3>
                    <p className="text-xs text-[#6B5E56]">
                      {t.dashboard.sampleDesc}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void handleDownload(FEATURED_CERT_SAMPLE)}
                      disabled={downloadingId === FEATURED_CERT_SAMPLE.id}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#2C221E] bg-[#F5EFE9] rounded-lg hover:bg-[#EAE0D6] disabled:opacity-60 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      {t.dashboard.samplePdf}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('admin')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#2C221E] rounded-lg hover:bg-[#3D312B] cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      {t.dashboard.allDesigns}
                    </button>
                  </div>
                </div>
                <div className="max-w-xl">
                  <CertificatePreview certificate={FEATURED_CERT_SAMPLE} />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar: Quick Actions & Achievements */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-[#E8DFD6] rounded-xl p-6">
            <h3 className="font-display text-lg font-semibold text-[#2C221E] mb-4">
              {t.dashboard.quickActions}
            </h3>
            <div className="space-y-2.5">
              <button
                onClick={() => onNavigate('ai-tutor')}
                className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-[#2C221E] bg-[#FBF8F5] rounded-lg hover:bg-[#F4EEE7] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-[#B85C4F]" />
                  {t.dashboard.practiceTutor}
                </span>
                <ArrowRight className="w-4 h-4 text-[#9A8D84]" />
              </button>
              <button
                onClick={() => onNavigate('exams')}
                className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-[#2C221E] bg-[#FBF8F5] rounded-lg hover:bg-[#F4EEE7] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-[#727760]" />
                  {t.dashboard.finalExamsBtn}
                </span>
                <ArrowRight className="w-4 h-4 text-[#9A8D84]" />
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#E8DFD6] rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-4 h-4 text-[#727760]" />
              <h3 className="font-display text-lg font-semibold text-[#2C221E]">{t.dashboard.achievementsTitle}</h3>
            </div>
            <div className="space-y-3">
              {data.achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`flex items-start gap-3 pb-3 border-b border-[#F1EAE2] last:border-b-0 last:pb-0 ${
                    ach.unlocked ? 'opacity-100' : 'opacity-50'
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      ach.unlocked ? 'text-[#727760]' : 'text-[#DDD4CB]'
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#2C221E]">
                      {ach.titleUz} <span className="font-normal text-xs text-[#7D7067]">· +{ach.xpReward} XP</span>
                    </p>
                    <p className="text-xs text-[#7D7067] leading-relaxed">{ach.descriptionUz}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
