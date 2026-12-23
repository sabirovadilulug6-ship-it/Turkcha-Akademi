import { ArrowRight, Award, CheckCircle2, Download, LogOut, MessageSquare, Trophy } from 'lucide-react';
import { useState } from 'react';
import { downloadCertificatePdf } from '../lib/pdfCertificate';
import type { CertificateRecord, DashboardData, LevelCode } from '../types/academy';
import type { AppView } from './Navbar';

interface DashboardViewProps {
  data: DashboardData;
  onOpenLesson: (lessonId: string) => void;
  onSelectLevel: (level: LevelCode) => void;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function DashboardView({
  data,
  onOpenLesson,
  onSelectLevel,
  onNavigate,
  onLogout,
}: DashboardViewProps) {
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
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-slate-200 mb-10">
        <div>
          <p className="text-xs font-medium text-[#9E7311] mb-1">
            Talaba shaxsiy kabineti · Joriy daraja: {data.profile.currentLevel}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
            Salom, {data.profile.fullName}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {data.profile.role === 'admin' && (
            <button
              onClick={() => onNavigate('admin')}
              className="px-4 py-2 text-sm font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:border-[#0B1F3A] transition-colors cursor-pointer"
            >
              Admin panel
            </button>
          )}
          <button
            onClick={onLogout}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:text-[#C8102E] hover:border-[#C8102E]/40 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Chiqish
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500 mb-1">Umumiy natija</p>
          <p className="font-display text-3xl font-semibold text-[#0B1F3A] tabular-nums">
            {data.overallPercent}%
          </p>
          <p className="text-xs text-slate-500 mt-1 tabular-nums">
            {data.completedLessonIds.length} / {data.totalLessons} dars tugatildi
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500 mb-1">Oʻzlashtirilgan soʻzlar</p>
          <p className="font-display text-3xl font-semibold text-[#0B1F3A] tabular-nums">
            {data.masteredVocabIds.length}
          </p>
          <p className="text-xs text-slate-500 mt-1">Lugʻat kartochkalari</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500 mb-1">Tajriba balli (XP)</p>
          <p className="font-display text-3xl font-semibold text-[#9E7311] tabular-nums">
            {data.profile.xp}
          </p>
          <p className="text-xs text-slate-500 mt-1 tabular-nums">
            {data.achievements.filter((a) => a.unlocked).length} / {data.achievements.length} yutuq
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500 mb-1">Olingan sertifikatlar</p>
          <p className="font-display text-3xl font-semibold text-[#C8102E] tabular-nums">
            {data.certificates.length} / 6
          </p>
          <p className="text-xs text-slate-500 mt-1">QR bilan tasdiqlangan</p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {/* Next Lesson CTA */}
          {data.nextLesson && (
            <div className="bg-[#0B1F3A] text-white rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="text-xs text-[#C9A23F] mb-2">
                  Keyingi tavsiya etilgan dars · {data.nextLesson.levelCode}.{data.nextLesson.orderInLevel}
                </p>
                <h2 className="font-display text-2xl font-semibold mb-1">
                  {data.nextLesson.titleTr}
                </h2>
                <p className="text-sm text-slate-200">
                  {data.nextLesson.titleUz} · {data.nextLesson.durationMinutes} daqiqa
                </p>
              </div>
              <button
                onClick={() => onOpenLesson(data.nextLesson!.id)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#C8102E] rounded-lg hover:bg-[#A00C24] transition-colors shrink-0 cursor-pointer"
              >
                Darsni davom ettirish
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Level Progress Breakdown */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl font-semibold text-[#0B1F3A]">
                Darajalar boʻyicha oʻsish (A1–C1)
              </h2>
              <button
                onClick={() => onNavigate('curriculum')}
                className="text-xs font-medium text-[#C8102E] hover:underline cursor-pointer"
              >
                Barcha darslar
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
                        className="text-left text-sm font-semibold text-[#0B1F3A] hover:text-[#C8102E] transition-colors cursor-pointer"
                      >
                        {lvl.code} — {lvl.titleUz}
                      </button>
                      <div className="flex items-center gap-3 text-xs text-slate-500 tabular-nums shrink-0">
                        <span>{lvl.completedCount}/{lvl.totalCount} dars</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {lvl.examPassed
                            ? `Imtihon: ${lvl.bestExamScore}% (Oʻtdi)`
                            : lvl.bestExamScore !== null
                              ? `Imtihon: ${lvl.bestExamScore}%`
                              : 'Imtihon topshirilmagan'}
                        </span>
                      </div>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          lvl.examPassed ? 'bg-[#9E7311]' : 'bg-[#0B1F3A]'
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
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-[#9E7311]" />
                <h2 className="font-display text-xl font-semibold text-[#0B1F3A]">
                  Mening sertifikatlarim
                </h2>
              </div>
              <button
                onClick={() => onNavigate('exams')}
                className="text-xs font-medium text-[#C8102E] hover:underline cursor-pointer"
              >
                Imtihon topshirish
              </button>
            </div>
            {data.certificates.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center border border-dashed border-slate-200 rounded-lg">
                Hali sertifikat olinmagan. Istalgan daraja final imtihonidan 70%+ ball bilan oʻtsangiz, QR-kodli PDF sertifikat avtomatik beriladi.
              </p>
            ) : (
              <div className="space-y-4">
                {data.certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-slate-200 rounded-lg"
                  >
                    <div>
                      <p className="font-mono text-xs text-[#9E7311] tabular-nums">
                        {cert.id} · {cert.status === 'active' ? 'Haqiqiy' : 'Bekor qilingan'}
                      </p>
                      <h3 className="text-sm font-semibold text-[#0B1F3A] mt-0.5">{cert.titleUz}</h3>
                      <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                        Natija: {cert.score}% · {new Date(cert.issuedAt).toLocaleDateString('uz-UZ')}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDownload(cert)}
                      disabled={downloadingId === cert.id}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#132D52] disabled:opacity-60 transition-colors shrink-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      {downloadingId === cert.id ? 'Tayyorlanmoqda...' : 'PDF yuklab olish'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar: Quick Actions & Achievements */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="font-display text-lg font-semibold text-[#0B1F3A] mb-4">
              Tezkor amallar
            </h3>
            <div className="space-y-2.5">
              <button
                onClick={() => onNavigate('ai-tutor')}
                className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-[#0B1F3A] bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-[#C8102E]" />
                  AI Ustoz bilan mashq
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </button>
              <button
                onClick={() => onNavigate('exams')}
                className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-[#0B1F3A] bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-[#9E7311]" />
                  Final imtihonlar (5 ta)
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-4 h-4 text-[#9E7311]" />
              <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">Yutuqlar</h3>
            </div>
            <div className="space-y-3">
              {data.achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`flex items-start gap-3 pb-3 border-b border-slate-100 last:border-b-0 last:pb-0 ${
                    ach.unlocked ? 'opacity-100' : 'opacity-50'
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      ach.unlocked ? 'text-[#9E7311]' : 'text-slate-300'
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0B1F3A]">
                      {ach.titleUz} <span className="font-normal text-xs text-slate-500">· +{ach.xpReward} XP</span>
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed">{ach.descriptionUz}</p>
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
