import { ArrowLeft, Award, CheckCircle2, Clock, Download, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { apiRequest } from '../lib/api';
import { downloadCertificatePdf } from '../lib/pdfCertificate';
import type {
  CertificateRecord,
  DashboardData,
  ExamAttemptResult,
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
}

export function ExamsView({ user, dashboard, onRequireAuth, onExamCompleted }: ExamsViewProps) {
  const [catalog, setCatalog] = useState<ExamCatalogItem[]>([]);
  const [activeExam, setActiveExam] = useState<LevelExamPublic | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<ExamAttemptResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [timeLeftSec, setTimeLeftSec] = useState(0);

  useEffect(() => {
    apiRequest<{ exams: ExamCatalogItem[] }>('/api/exams')
      .then((res) => setCatalog(res.exams))
      .catch(() => setError('Imtihonlar roʻyxatini yuklab boʻlmadi.'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!activeExam || result || timeLeftSec <= 0) return;
    const timer = window.setInterval(() => {
      setTimeLeftSec((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeExam, result, timeLeftSec]);

  const startExam = async (level: LevelCode) => {
    if (!user) {
      onRequireAuth();
      return;
    }
    setError('');
    setResult(null);
    setAnswers({});
    try {
      const res = await apiRequest<{ exam: LevelExamPublic }>(`/api/exams/${level}`);
      setActiveExam(res.exam);
      setTimeLeftSec(res.exam.durationMinutes * 60);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Imtihonni boshlab boʻlmadi.');
    }
  };

  const handleSubmit = async () => {
    if (!activeExam || submitting) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await apiRequest<ExamAttemptResult>(`/api/exams/${activeExam.levelCode}/submit`, {
        method: 'POST',
        body: { answers },
      });
      setResult(res);
      onExamCompleted();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Imtihonni yuborishda xatolik.');
    } finally {
      setSubmitting(false);
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center text-sm text-slate-500">
        Imtihonlar yuklanmoqda...
      </div>
    );
  }

  // Active Exam Runner
  if (activeExam && !result) {
    const answeredCount = Object.keys(answers).length;
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 mb-8">
          <div>
            <button
              onClick={() => setActiveExam(null)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#0B1F3A] mb-2 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Imtihonlardan chiqish
            </button>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
              {activeExam.titleUz}
            </h1>
          </div>
          <div className="flex items-center gap-4 text-sm tabular-nums">
            <span className="text-slate-600">
              Javoblar: {answeredCount}/{activeExam.questionCount}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0B1F3A] text-white rounded-lg font-mono text-xs">
              <Clock className="w-3.5 h-3.5" />
              {formatTimer(timeLeftSec)}
            </span>
          </div>
        </div>

        {error && (
          <div className="mb-6 px-4 py-3 text-sm text-[#A00C24] bg-[#C8102E]/5 border border-[#C8102E]/20 rounded-lg">
            {error}
          </div>
        )}

        <div className="space-y-6">
          {activeExam.questions.map((q, idx) => (
            <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-6">
              <p className="text-xs text-slate-500 mb-2 tabular-nums">
                {idx + 1}-savol · {q.sectionUz}
              </p>
              <p className="text-base font-semibold text-[#0B1F3A] mb-3">{q.promptUz}</p>
              {q.contextTr && (
                <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4 italic">
                  “{q.contextTr}”
                </p>
              )}
              <div className="grid sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const selected = answers[q.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`text-left px-4 py-3 text-sm border rounded-lg transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] font-medium'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-[#0B1F3A]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-6">
          <p className="text-sm text-slate-600 tabular-nums">
            Barcha savollar serverda avtomatik tekshiriladi. Oʻtish bali: {activeExam.passScore}%.
          </p>
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="px-6 py-3 text-sm font-semibold text-white bg-[#C8102E] rounded-lg hover:bg-[#A00C24] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {submitting ? 'Baholanmoqda...' : 'Imtihonni yakunlash va tekshirish'}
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
        className="p-5 border border-[#C9A23F] bg-[#F7F1E1]/50 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <p className="font-mono text-xs text-[#9E7311] tabular-nums">{label} · {cert.id}</p>
          <p className="font-display text-lg font-semibold text-[#0B1F3A] mt-0.5">{cert.titleUz}</p>
          <p className="text-xs text-slate-600 mt-0.5">
            Natija: {cert.score}% · Raqamli imzo: {cert.signatureHash}
          </p>
        </div>
        <button
          onClick={() => downloadCertificatePdf(cert)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#132D52] transition-colors shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          PDF yuklab olish
        </button>
      </div>
    );

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-4 bg-slate-100">
            {result.passed ? (
              <Award className="w-7 h-7 text-[#9E7311]" />
            ) : (
              <XCircle className="w-7 h-7 text-[#C8102E]" />
            )}
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#0B1F3A] mb-2">
            {result.passed
              ? 'Tabriklaymiz! Imtihondan oʻtdingiz'
              : 'Bu safar ball yetarli boʻlmadi'}
          </h1>
          <p className="font-mono text-4xl font-semibold text-[#0B1F3A] tabular-nums my-3">
            {result.score}%
          </p>
          <p className="text-sm text-slate-600 tabular-nums">
            Toʻgʻri javoblar: {result.correctCount} / {result.totalCount} · Oʻtish bali: {activeExam.passScore}%
          </p>
        </div>

        {(result.issuedCertificate || result.issuedMasterCertificate) && (
          <div className="space-y-4 mb-8">
            {result.issuedCertificate &&
              renderCertCard(result.issuedCertificate, 'Daraja sertifikati berildi')}
            {result.issuedMasterCertificate &&
              renderCertCard(result.issuedMasterCertificate, '6-chi Umumiy A1–C1 sertifikati berildi!')}
          </div>
        )}

        {result.feedback && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 mb-8 space-y-4">
            <h2 className="font-display text-xl font-semibold text-[#0B1F3A]">Savollar tahlili</h2>
            {activeExam.questions.map((q, idx) => {
              const fb = result.feedback?.find((f) => f.questionId === q.id);
              return (
                <div key={q.id} className="pt-4 border-t border-slate-100 first:pt-0 first:border-t-0">
                  <div className="flex items-start gap-2.5">
                    {fb?.isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#C8102E] mt-1 shrink-0" />
                    )}
                    <div>
                      <p className="text-sm font-semibold text-[#0B1F3A]">
                        {idx + 1}. {q.promptUz}
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        Toʻgʻri javob:{' '}
                        <span className="font-semibold text-[#0B1F3A]">
                          {fb ? q.options[fb.correctIndex] : ''}
                        </span>
                      </p>
                      {fb?.explanationUz && (
                        <p className="text-xs text-slate-500 mt-0.5">{fb.explanationUz}</p>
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
            onClick={() => {
              setActiveExam(null);
              setResult(null);
            }}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#132D52] cursor-pointer"
          >
            Imtihonlar roʻyxatiga qaytish
          </button>
          {!result.passed && (
            <button
              onClick={() => startExam(activeExam.levelCode)}
              className="px-5 py-2.5 text-sm font-semibold text-[#C8102E] border border-[#C8102E]/40 rounded-lg hover:bg-[#C8102E]/5 cursor-pointer"
            >
              Qayta topshirish
            </button>
          )}
        </div>
      </div>
    );
  }

  // Exams Catalog View
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-in">
      <div className="max-w-3xl mb-10">
        <p className="text-xs font-medium text-[#C8102E] mb-2">Rasmiy baholash tizimi</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] mb-3">
          5 ta final daraja imtihoni (A1–C1)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Har bir imtihon serverda xavfsiz tekshiriladi. 70% va undan yuqori natija bilan oʻtsangiz, QR-kodli PDF sertifikat avtomatik yaratiladi. Barcha 5 ta darajadan oʻtgach, 6-chi umumiy A1–C1 sertifikati beriladi.
        </p>
      </div>

      {error && (
        <div className="mb-6 px-4 py-3 text-sm text-[#A00C24] bg-[#C8102E]/5 border border-[#C8102E]/20 rounded-lg">
          {error}
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {catalog.map((exam) => {
          const lvlProg = dashboard?.levelProgress.find((l) => l.code === exam.levelCode);
          return (
            <div
              key={exam.levelCode}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-slate-500 mb-2 tabular-nums">
                  {exam.levelCode} · {exam.questionCount} savol · {exam.durationMinutes} daqiqa
                </p>
                <h2 className="font-display text-xl font-semibold text-[#0B1F3A] mb-2">
                  {exam.titleUz}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {exam.descriptionUz}
                </p>
                {lvlProg && lvlProg.bestExamScore !== null && (
                  <p
                    className={`text-xs font-semibold tabular-nums mb-4 ${
                      lvlProg.examPassed ? 'text-[#9E7311]' : 'text-[#C8102E]'
                    }`}
                  >
                    Eng yaxshi natijangiz: {lvlProg.bestExamScore}%{' '}
                    {lvlProg.examPassed ? '(Oʻtilgan)' : '(Qayta topshiring)'}
                  </p>
                )}
              </div>
              <button
                onClick={() => startExam(exam.levelCode)}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#132D52] transition-colors cursor-pointer"
              >
                {user
                  ? lvlProg?.examPassed
                    ? 'Qayta topshirish'
                    : 'Imtihonni boshlash'
                  : 'Kirib boshlash'}
              </button>
            </div>
          );
        })}

        {/* 6th Master Certificate Info Card */}
        <div className="bg-[#0B1F3A] text-white rounded-xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs text-[#C9A23F] mb-2">6-chi yakuniy sertifikat</p>
            <h2 className="font-display text-xl font-semibold mb-2">
              A1–C1 Umumiy Mukammallik Sertifikati
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              A1, A2, B1, B2 va C1 final imtihonlarining barchasidan oʻtgach, sizga avtomatik ravishda oliy toifali A1–C1 umumiy PDF sertifikati taqdim etiladi.
            </p>
          </div>
          <p className="mt-6 pt-4 border-t border-white/15 font-mono text-xs text-[#E8CF8A] tabular-nums">
            Oʻtilgan darajalar:{' '}
            {dashboard ? dashboard.levelProgress.filter((l) => l.examPassed).length : 0} / 5
          </p>
        </div>
      </div>
    </div>
  );
}
