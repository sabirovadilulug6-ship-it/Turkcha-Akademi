import {
  Award,
  BarChart3,
  Download,
  Eye,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
  Trophy,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../lib/api';
import { CERT_DESIGN_SAMPLES } from '../lib/certificateSamples';
import { STORYBOOK_SKY_BG } from '../lib/images';
import { downloadCertificatePdf } from '../lib/pdfCertificate';
import type {
  AdminOverview,
  AdminStudentRow,
  CertificateLevel,
  CertificateRecord,
  UserProfile,
} from '../types/academy';
import { CertificatePreview } from './CertificatePreview';
import type { AppView } from './Navbar';

interface AdminAccountViewProps {
  user: UserProfile | null;
  isFounder?: boolean;
  founderUnreadCount?: number;
  onNavigate: (view: AppView) => void;
  onOpenAdminAuth: () => void;
  onOpenFounderChat: () => void;
  onLogout: () => void;
  onNotify: (msg: string) => void;
}

type SectionFilter = 'all' | 'stats' | 'ranking' | 'certificates' | 'sample';
type RankingSort = 'xp' | 'lessons' | 'score' | 'certs';

export function AdminAccountView({
  user,
  isFounder = false,
  founderUnreadCount = 0,
  onNavigate,
  onOpenAdminAuth,
  onOpenFounderChat,
  onLogout,
  onNotify,
}: AdminAccountViewProps) {
  const [section, setSection] = useState<SectionFilter>('all');
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [students, setStudents] = useState<AdminStudentRow[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Ranking state
  const [rankSort, setRankSort] = useState<RankingSort>('xp');
  const [rankSearch, setRankSearch] = useState('');
  const [includeAdminsInRank, setIncludeAdminsInRank] = useState(false);

  // Certificate filters
  const [certSearch, setCertSearch] = useState('');
  const [certLevelFilter, setCertLevelFilter] = useState<CertificateLevel | 'FILTER_ALL'>('FILTER_ALL');
  const [certStatusFilter, setCertStatusFilter] = useState<'all' | 'active' | 'revoked'>('all');

  // Certificate sample & modal preview
  const [selectedSampleLevel, setSelectedSampleLevel] = useState<CertificateLevel>('ALL');
  const [previewCert, setPreviewCert] = useState<CertificateRecord | null>(null);
  const [downloadingCertId, setDownloadingCertId] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [ovRes, stuRes, certsRes] = await Promise.allSettled([
        apiRequest<AdminOverview>('/api/admin/overview'),
        apiRequest<{ students: AdminStudentRow[] }>('/api/admin/students'),
        apiRequest<{ certificates: CertificateRecord[] }>('/api/admin/certificates'),
      ]);
      const errors: string[] = [];
      if (ovRes.status === 'fulfilled') {
        setOverview(ovRes.value);
      } else {
        errors.push(ovRes.reason instanceof Error ? ovRes.reason.message : 'Statistika yuklanmadi.');
      }
      if (stuRes.status === 'fulfilled') {
        setStudents(Array.isArray(stuRes.value?.students) ? stuRes.value.students : []);
      } else {
        errors.push(stuRes.reason instanceof Error ? stuRes.reason.message : 'Oʻquvchilar yuklanmadi.');
      }
      if (certsRes.status === 'fulfilled') {
        setCertificates(Array.isArray(certsRes.value?.certificates) ? certsRes.value.certificates : []);
      } else {
        errors.push(certsRes.reason instanceof Error ? certsRes.reason.message : 'Sertifikatlar yuklanmadi.');
      }
      if (errors.length > 0) {
        setError(errors[0]);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user?.role === 'admin') {
      void loadData();
    }
  }, [user?.role, loadData]);

  const studentById = useMemo(() => {
    const map = new Map<string, AdminStudentRow>();
    for (const s of students) map.set(s.id, s);
    return map;
  }, [students]);

  const totalCompletedAcrossStudents = useMemo(
    () =>
      students
        .filter((s) => s.role === 'student')
        .reduce((sum, s) => sum + (Number(s.completedLessons) || 0), 0),
    [students]
  );

  const totalStudentXp = useMemo(
    () =>
      students
        .filter((s) => s.role === 'student')
        .reduce((sum, s) => sum + (Number(s.xp) || 0), 0),
    [students]
  );

  const maxLevelCompletions = useMemo(() => {
    const counts = (overview?.levelStats ?? []).map((l) => Number(l.completions) || 0);
    return Math.max(1, ...counts);
  }, [overview]);

  const rankedStudents = useMemo(() => {
    const q = rankSearch.trim().toLowerCase();
    return [...students]
      .filter((s) => (includeAdminsInRank ? true : s.role === 'student'))
      .filter((s) => {
        if (!q) return true;
        return (
          (s.fullName || '').toLowerCase().includes(q) ||
          (s.email || '').toLowerCase().includes(q) ||
          (s.currentLevel || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (rankSort === 'lessons') {
          return b.completedLessons - a.completedLessons || b.xp - a.xp;
        }
        if (rankSort === 'score') {
          return (b.bestExamScore ?? -1) - (a.bestExamScore ?? -1) || b.xp - a.xp;
        }
        if (rankSort === 'certs') {
          return b.certificatesCount - a.certificatesCount || b.xp - a.xp;
        }
        return b.xp - a.xp || b.completedLessons - a.completedLessons;
      });
  }, [students, includeAdminsInRank, rankSearch, rankSort]);

  const filteredCertificates = useMemo(() => {
    const q = certSearch.trim().toLowerCase();
    return certificates.filter((c) => {
      if (certLevelFilter !== 'FILTER_ALL' && c.levelCode !== certLevelFilter) return false;
      if (certStatusFilter !== 'all' && c.status !== certStatusFilter) return false;
      if (!q) return true;
      const stu = studentById.get(c.userId);
      return (
        (c.studentName || '').toLowerCase().includes(q) ||
        (c.id || '').toLowerCase().includes(q) ||
        (stu?.email || '').toLowerCase().includes(q)
      );
    });
  }, [certificates, certLevelFilter, certStatusFilter, certSearch, studentById]);

  const certSummary = useMemo(() => {
    const total = certificates.length;
    const active = certificates.filter((c) => c.status === 'active').length;
    const revoked = total - active;
    const uniqueStudents = new Set(certificates.map((c) => c.userId)).size;
    return { total, active, revoked, uniqueStudents };
  }, [certificates]);

  const activeSampleItem = useMemo(
    () =>
      CERT_DESIGN_SAMPLES.find((s) => s.levelCode === selectedSampleLevel) ||
      CERT_DESIGN_SAMPLES[5],
    [selectedSampleLevel]
  );

  const handleDownloadPdf = async (cert: CertificateRecord) => {
    setDownloadingCertId(cert.id);
    try {
      await downloadCertificatePdf(cert);
    } catch {
      onNotify('PDF sertifikatni yuklab olishda xatolik.');
    } finally {
      setDownloadingCertId(null);
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="bg-white border border-[#E8DFD6] rounded-2xl p-10 clay-card">
          <h1 className="font-display text-2xl font-semibold text-[#2C221E] mb-3">
            Administrator shaxsiy hisobi
          </h1>
          <p className="text-sm text-[#6B5E56] mb-6">
            Statistika, oʻquvchilar reytingi, sertifikatlar va sertifikat namunalarini koʻrish uchun administrator sifatida kiring.
          </p>
          <button
            type="button"
            onClick={onOpenAdminAuth}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-[#2C221E] rounded-full hover:bg-[#3D312B] transition-colors cursor-pointer"
          >
            Administrator sifatida kirish
          </button>
        </div>
      </div>
    );
  }

  const showStats = section === 'all' || section === 'stats';
  const showRanking = section === 'all' || section === 'ranking';
  const showCerts = section === 'all' || section === 'certificates';
  const showSample = section === 'all' || section === 'sample';

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-in overflow-x-clip">
      {/* Banner */}
      <div className="clay-frame rounded-[34px] mb-8 max-w-full overflow-hidden">
        <div className="story-page-banner rounded-[26px] px-6 sm:px-9 py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <img
            src={STORYBOOK_SKY_BG}
            alt=""
            aria-hidden="true"
            className="story-banner-img absolute inset-0 w-full h-full object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 story-banner-scrim" />
          <div className="relative z-10">
            <p className="text-xs font-semibold story-banner-kicker mb-1">
              Administrator shaxsiy hisobi · Statistika va reyting
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold story-banner-title">
              Salom, {user.fullName}
            </h1>
          </div>
          <div className="relative z-10 flex flex-wrap items-center gap-2.5">
            {isFounder && (
              <button
                type="button"
                onClick={onOpenFounderChat}
                className="banner-cta-light inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-full shadow-sm transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 theme-accent-icon" />
                <span>Murojaatlar</span>
                {founderUnreadCount > 0 && (
                  <span className="px-1.5 py-0.5 text-[10px] font-bold theme-accent-badge rounded-full tabular-nums">
                    {founderUnreadCount}
                  </span>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-white/15 hover:bg-white/25 border border-white/35 backdrop-blur-xs rounded-full transition-colors cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4" />
              Boshqaruv paneli
            </button>
            <button
              type="button"
              onClick={() => void loadData()}
              disabled={loading}
              aria-label="Maʼlumotlarni yangilash"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white/95 hover:text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-full transition-colors disabled:opacity-60 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Yangilash
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-full transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Chiqish
            </button>
          </div>
        </div>
      </div>

      {/* Section Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-[#ECE4DC]/70 rounded-xl mb-8 max-w-full w-fit">
        {(
          [
            { id: 'all', label: 'Barchasi', icon: BarChart3 },
            { id: 'stats', label: 'Statistika', icon: BarChart3 },
            { id: 'ranking', label: 'Oʻquvchilar reytingi', icon: Trophy },
            { id: 'certificates', label: `Sertifikatlar (${certificates.length})`, icon: Award },
            { id: 'sample', label: 'Sertifikat namunasi', icon: Eye },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSection(item.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                section === item.id
                  ? 'bg-white text-[#2C221E] shadow-sm'
                  : 'text-[#6B5E56] hover:text-[#2C221E]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {error && (
        <div className="mb-6 px-4 py-3 text-sm text-[#944237] bg-[#B85C4F]/5 border border-[#B85C4F]/20 rounded-xl">
          {error}
        </div>
      )}

      <div className="space-y-8">
        {/* 1. Statistics */}
        {showStats && (
          <section className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              <div className="bg-white border border-[#E8DFD6] rounded-2xl p-5 clay-card">
                <p className="text-xs text-[#7D7067] mb-1">Jami oʻquvchilar</p>
                <p className="font-display text-3xl font-semibold text-[#2C221E] tabular-nums">
                  {overview?.totalStudents ?? 0}
                </p>
                <p className="text-xs text-[#7D7067] mt-1 tabular-nums">
                  Umumiy XP: {totalStudentXp}
                </p>
              </div>
              <div className="bg-white border border-[#E8DFD6] rounded-2xl p-5 clay-card">
                <p className="text-xs text-[#7D7067] mb-1">Tugallangan darslar</p>
                <p className="font-display text-3xl font-semibold text-[#2C221E] tabular-nums">
                  {totalCompletedAcrossStudents}
                </p>
                <p className="text-xs text-[#7D7067] mt-1 tabular-nums">
                  {overview?.totalLessons ?? 50} ta dars dasturda
                </p>
              </div>
              <div className="bg-white border border-[#E8DFD6] rounded-2xl p-5 clay-card">
                <p className="text-xs text-[#7D7067] mb-1">Oʻrtacha imtihon bali</p>
                <p className="font-display text-3xl font-semibold text-[#727760] tabular-nums">
                  {overview?.averageExamScore ?? 0}%
                </p>
                <p className="text-xs text-[#7D7067] mt-1 tabular-nums">
                  {overview?.totalExamAttempts ?? 0} ta topshirilgan imtihon
                </p>
              </div>
              <div className="bg-white border border-[#E8DFD6] rounded-2xl p-5 clay-card">
                <p className="text-xs text-[#7D7067] mb-1">Faol sertifikatlar</p>
                <p className="font-display text-3xl font-semibold text-[#B85C4F] tabular-nums">
                  {overview?.activeCertificates ?? 0}
                </p>
                <p className="text-xs text-[#7D7067] mt-1 tabular-nums">
                  Jami berilgan: {overview?.totalCertificates ?? 0}
                </p>
              </div>
            </div>

            {overview && (
              <div className="bg-white border border-[#E8DFD6] rounded-2xl p-6 sm:p-7 clay-card overflow-x-auto">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                  <h2 className="font-display text-xl font-semibold text-[#2C221E]">
                    Darajalar boʻyicha statistika
                  </h2>
                  <p className="text-xs text-[#7D7067] tabular-nums">
                    Audio materiallar: {overview.totalAudioTracks} · Darslar: {overview.totalLessons}
                  </p>
                </div>
                <table className="w-full text-sm text-left min-w-[540px]">
                  <thead>
                    <tr className="border-b border-[#E8DFD6] text-xs text-[#7D7067]">
                      <th className="py-2.5 pr-4 font-medium">Daraja</th>
                      <th className="py-2.5 pr-4 font-medium">Faollik</th>
                      <th className="py-2.5 pr-4 font-medium text-right">Tugallangan darslar</th>
                      <th className="py-2.5 pr-4 font-medium text-right">Imtihondan oʻtganlar</th>
                      <th className="py-2.5 font-medium text-right">Berilgan sertifikatlar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1EAE2] tabular-nums">
                    {overview.levelStats.map((st) => {
                      const barPct = Math.round((st.completions / maxLevelCompletions) * 100);
                      return (
                        <tr key={st.code}>
                          <td className="py-3 pr-4 font-semibold text-[#2C221E]">{st.code}</td>
                          <td className="py-3 pr-4 w-48">
                            <div className="h-2 w-full bg-[#F4EEE7] rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#727760] rounded-full transition-all duration-300"
                                style={{ width: `${st.completions > 0 ? Math.max(barPct, 6) : 0}%` }}
                              />
                            </div>
                          </td>
                          <td className="py-3 pr-4 text-right text-[#2C221E]">{st.completions}</td>
                          <td className="py-3 pr-4 text-right text-[#2C221E]">{st.examPassCount}</td>
                          <td className="py-3 text-right font-medium text-[#B85C4F]">
                            {st.certificatesIssued}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* 2. Student Rankings / Leaderboard */}
        {showRanking && (
          <section className="bg-white border border-[#E8DFD6] rounded-2xl p-6 sm:p-7 clay-card space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#2C221E]">
                  Oʻquvchilar reytingi
                </h2>
                <p className="text-xs text-[#6B5E56] mt-0.5">
                  Oʻquvchilar tajriba balli (XP), tugallangan darslar, imtihon natijasi va sertifikatlar soni boʻyicha saralanadi.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#ECE4DC]/70 rounded-lg w-fit">
                {(
                  [
                    { id: 'xp', label: 'XP boʻyicha' },
                    { id: 'lessons', label: 'Darslar' },
                    { id: 'score', label: 'Imtihon bali' },
                    { id: 'certs', label: 'Sertifikatlar' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setRankSort(opt.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      rankSort === opt.id
                        ? 'bg-white text-[#2C221E] shadow-sm'
                        : 'text-[#6B5E56] hover:text-[#2C221E]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#8C7F76] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={rankSearch}
                  onChange={(e) => setRankSearch(e.target.value)}
                  placeholder="Oʻquvchi ismi, email yoki darajasi boʻyicha qidirish..."
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#D9CFC5] rounded-lg focus:border-[#2C221E] focus:outline-none"
                />
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-[#6B5E56] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeAdminsInRank}
                  onChange={(e) => setIncludeAdminsInRank(e.target.checked)}
                  className="rounded border-[#D9CFC5]"
                />
                Administrator hisoblarini ham koʻrsatish
              </label>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left min-w-[680px]">
                <thead>
                  <tr className="border-b border-[#E8DFD6] text-xs text-[#7D7067]">
                    <th className="py-2.5 pr-4 font-medium w-12">Oʻrin</th>
                    <th className="py-2.5 pr-4 font-medium">Oʻquvchi</th>
                    <th className="py-2.5 pr-4 font-medium">Daraja</th>
                    <th className="py-2.5 pr-4 font-medium text-right">Darslar</th>
                    <th className="py-2.5 pr-4 font-medium text-right">Eng yuqori ball</th>
                    <th className="py-2.5 pr-4 font-medium text-right">Sertifikatlar</th>
                    <th className="py-2.5 font-medium text-right">XP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1EAE2] tabular-nums">
                  {rankedStudents.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-10 text-center text-xs text-[#7D7067]">
                        {students.length === 0
                          ? 'Hali roʻyxatdan oʻtgan oʻquvchilar mavjud emas.'
                          : 'Qidiruv boʻyicha oʻquvchi topilmadi.'}
                      </td>
                    </tr>
                  ) : (
                    rankedStudents.map((stu, idx) => {
                      const rank = idx + 1;
                      const rankColor =
                        rank === 1
                          ? 'text-[#B45309] font-bold'
                          : rank === 2
                            ? 'text-[#64748B] font-bold'
                            : rank === 3
                              ? 'text-[#9A5B32] font-bold'
                              : 'text-[#7D7067] font-medium';
                      return (
                        <tr key={stu.id} className="hover:bg-[#FBF8F5]/70">
                          <td className={`py-3 pr-4 font-mono text-sm ${rankColor}`}>
                            {rank}
                          </td>
                          <td className="py-3 pr-4">
                            <p className="font-semibold text-[#2C221E]">
                              {stu.fullName}
                              {stu.role === 'admin' && (
                                <span className="ml-2 text-xs font-normal text-[#7D7067]">
                                  · Admin
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-[#7D7067]">{stu.email}</p>
                          </td>
                          <td className="py-3 pr-4 font-medium text-[#2C221E]">
                            {stu.currentLevel}
                          </td>
                          <td className="py-3 pr-4 text-right text-[#2C221E]">
                            {stu.completedLessons} / {overview?.totalLessons ?? 50}
                          </td>
                          <td className="py-3 pr-4 text-right text-[#2C221E]">
                            {stu.bestExamScore !== null ? `${stu.bestExamScore}%` : '—'}
                          </td>
                          <td className="py-3 pr-4 text-right font-medium text-[#B85C4F]">
                            {stu.certificatesCount}
                          </td>
                          <td className="py-3 text-right font-semibold text-[#727760]">
                            {stu.xp}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* 3. Issued Student Certificates */}
        {showCerts && (
          <section className="bg-white border border-[#E8DFD6] rounded-2xl p-6 sm:p-7 clay-card space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#2C221E]">
                  Oʻquvchilar sertifikatlari
                </h2>
                <p className="text-xs text-[#6B5E56] mt-0.5 tabular-nums">
                  Jami: {certSummary.total} · Faol: {certSummary.active} · Bekor qilingan: {certSummary.revoked} · Sertifikat olganlar: {certSummary.uniqueStudents}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('admin')}
                className="text-xs font-semibold text-[#B85C4F] hover:underline self-start sm:self-auto cursor-pointer"
              >
                Boshqaruv panelida tahrirlash
              </button>
            </div>

            <div className="grid sm:grid-cols-12 gap-3">
              <div className="sm:col-span-6 relative">
                <Search className="w-4 h-4 text-[#8C7F76] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={certSearch}
                  onChange={(e) => setCertSearch(e.target.value)}
                  placeholder="Ism, email yoki sertifikat ID boʻyicha qidirish..."
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#D9CFC5] rounded-lg focus:border-[#2C221E] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-3">
                <select
                  value={certLevelFilter}
                  onChange={(e) =>
                    setCertLevelFilter(e.target.value as CertificateLevel | 'FILTER_ALL')
                  }
                  className="w-full px-3 py-2 text-sm bg-white border border-[#D9CFC5] rounded-lg focus:border-[#2C221E] focus:outline-none"
                >
                  <option value="FILTER_ALL">Barcha darajalar</option>
                  {(['A1', 'A2', 'B1', 'B2', 'C1', 'ALL'] as CertificateLevel[]).map((lv) => (
                    <option key={lv} value={lv}>
                      {lv === 'ALL' ? 'A1–C1 Umumiy' : lv}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-3">
                <select
                  value={certStatusFilter}
                  onChange={(e) =>
                    setCertStatusFilter(e.target.value as 'all' | 'active' | 'revoked')
                  }
                  className="w-full px-3 py-2 text-sm bg-white border border-[#D9CFC5] rounded-lg focus:border-[#2C221E] focus:outline-none"
                >
                  <option value="all">Barcha holatlar</option>
                  <option value="active">Haqiqiy (faol)</option>
                  <option value="revoked">Bekor qilingan</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left min-w-[680px]">
                <thead>
                  <tr className="border-b border-[#E8DFD6] text-xs text-[#7D7067]">
                    <th className="py-2.5 pr-4 font-medium">ID</th>
                    <th className="py-2.5 pr-4 font-medium">Oʻquvchi</th>
                    <th className="py-2.5 pr-4 font-medium">Daraja</th>
                    <th className="py-2.5 pr-4 font-medium text-right">Ball</th>
                    <th className="py-2.5 pr-4 font-medium">Berilgan sana</th>
                    <th className="py-2.5 pr-4 font-medium">Holat</th>
                    <th className="py-2.5 font-medium text-right">Amallar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1EAE2] tabular-nums">
                  {filteredCertificates.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-10 text-center text-xs text-[#7D7067]">
                        {certificates.length === 0
                          ? 'Hali oʻquvchilarga sertifikat berilmagan.'
                          : 'Qidiruv boʻyicha sertifikat topilmadi.'}
                      </td>
                    </tr>
                  ) : (
                    filteredCertificates.map((cert) => {
                      const stu = studentById.get(cert.userId);
                      return (
                        <tr key={cert.id} className="hover:bg-[#FBF8F5]/70">
                          <td className="py-3 pr-4 font-mono text-xs whitespace-nowrap">
                            {cert.id}
                          </td>
                          <td className="py-3 pr-4">
                            <p className="font-semibold text-[#2C221E]">{cert.studentName}</p>
                            {stu?.email && (
                              <p className="text-xs text-[#7D7067]">{stu.email}</p>
                            )}
                          </td>
                          <td className="py-3 pr-4 font-medium whitespace-nowrap">
                            {cert.levelCode === 'ALL' ? 'A1–C1' : cert.levelCode}
                          </td>
                          <td className="py-3 pr-4 text-right font-medium">{cert.score}%</td>
                          <td className="py-3 pr-4 text-xs text-[#6B5E56] whitespace-nowrap">
                            {new Date(cert.issuedAt).toLocaleDateString('uz-UZ')}
                          </td>
                          <td className="py-3 pr-4 text-xs whitespace-nowrap">
                            <span
                              className={
                                cert.status === 'active'
                                  ? 'font-semibold text-[#5C614B]'
                                  : 'font-semibold text-[#B85C4F]'
                              }
                            >
                              {cert.status === 'active' ? 'Haqiqiy' : 'Bekor qilingan'}
                            </span>
                          </td>
                          <td className="py-3 whitespace-nowrap">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setPreviewCert(cert)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#2C221E] bg-[#F5EFE9] rounded-md hover:bg-[#EAE0D6] cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                Koʻrish
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleDownloadPdf(cert)}
                                disabled={downloadingCertId === cert.id}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#4D4B3B] border border-[#D9CFC5] rounded-md hover:bg-[#F5EFE9] disabled:opacity-60 cursor-pointer"
                              >
                                <Download className="w-3.5 h-3.5" />
                                PDF
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* 4. Official Certificate Design Sample (Always Visible to Admin) */}
        {showSample && (
          <section className="bg-white border border-[#E8DFD6] rounded-2xl p-6 sm:p-7 clay-card space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#2C221E]">
                  Sertifikat koʻrinishidan namuna
                </h2>
                <p className="text-xs sm:text-sm text-[#6B5E56] mt-0.5">
                  Oʻquvchilarga beriladigan toʻq qizil va oltin lentali rasmiy sertifikat namunasi. Quyidan istalgan darajani tanlab tekshirishingiz mumkin.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewCert(activeSampleItem.sample)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#2C221E] bg-[#F5EFE9] rounded-lg hover:bg-[#EAE0D6] cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Katta koʻrinish
                </button>
                <button
                  type="button"
                  onClick={() => void handleDownloadPdf(activeSampleItem.sample)}
                  disabled={downloadingCertId === activeSampleItem.sample.id}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#4D4B3B] rounded-lg hover:bg-[#3B392C] disabled:opacity-60 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Namuna PDF yuklab olish
                </button>
              </div>
            </div>

            {/* Interactive level design switcher */}
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#ECE4DC]/70 rounded-lg w-fit">
              {CERT_DESIGN_SAMPLES.map((item) => (
                <button
                  key={item.levelCode}
                  type="button"
                  onClick={() => setSelectedSampleLevel(item.levelCode)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    selectedSampleLevel === item.levelCode
                      ? 'bg-white text-[#2C221E] shadow-sm'
                      : 'text-[#6B5E56] hover:text-[#2C221E]'
                  }`}
                >
                  {item.levelCode === 'ALL' ? 'A1–C1 Umumiy' : item.levelCode}
                </button>
              ))}
            </div>

            <div className="grid lg:grid-cols-12 gap-6 items-start min-w-0">
              <div className="lg:col-span-8 min-w-0">
                <button
                  type="button"
                  onClick={() => setPreviewCert(activeSampleItem.sample)}
                  className="block w-full max-w-full text-left rounded-xl overflow-hidden cursor-pointer"
                >
                  <CertificatePreview certificate={activeSampleItem.sample} />
                </button>
              </div>
              <div className="lg:col-span-4 space-y-4 min-w-0">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#2C221E]">
                    {activeSampleItem.label}
                  </h3>
                  <p className="text-sm text-[#6B5E56] mt-1 leading-relaxed">
                    {activeSampleItem.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#F1EAE2] space-y-2 text-xs text-[#6B5E56] tabular-nums">
                  <div className="flex items-center justify-between gap-2">
                    <span>Namuna ID</span>
                    <span className="font-mono text-[#2C221E]">{activeSampleItem.sample.id}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span>Namuna natijasi</span>
                    <span className="font-semibold text-[#2C221E]">
                      {activeSampleItem.sample.score}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span>Jami dizaynlar</span>
                    <span className="font-semibold text-[#2C221E]">6 ta (A1–C1 + Umumiy)</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span>Tekshirish usuli</span>
                    <span className="font-semibold text-[#2C221E]">QR kod va raqamli imzo</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Full Certificate Preview Modal */}
      {previewCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C221E]/65 backdrop-blur-xs animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="Sertifikat koʻrinishi"
        >
          <div className="w-full max-w-4xl bg-[#FBF8F5] rounded-2xl border border-[#E5D8CB] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
            <div className="px-5 py-3.5 bg-white border-b border-[#ECE4DC] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold text-[#2C221E] truncate">
                  {previewCert.titleUz}
                </h3>
                <p className="text-xs text-[#6B5E56] truncate">
                  {previewCert.studentName} · ID: <span className="font-mono">{previewCert.id}</span>
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => void handleDownloadPdf(previewCert)}
                  disabled={downloadingCertId === previewCert.id}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#4D4B3B] rounded-full hover:bg-[#3B392C] disabled:opacity-60 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  PDF yuklash
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Yopish"
                  className="p-2 rounded-full text-[#6B5E56] hover:bg-[#ECE4DC]/70 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-4 sm:p-6 overflow-auto bg-[#ECE7DF]/55">
              <CertificatePreview certificate={previewCert} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
