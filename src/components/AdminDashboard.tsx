import {
  Award,
  BookOpen,
  Download,
  Eye,
  Headphones,
  LayoutDashboard,
  MessageCircle,
  Plus,
  Search,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { apiRequest } from '../lib/api';
import { ADMIN_DASHBOARD_I18N } from '../lib/admin-dashboard-i18n';
import { EXAMS_UI_I18N } from '../lib/app-ui-i18n';
import { getLocalizedAudioTitle } from '../lib/audio-catalog-i18n';
import { CERT_DESIGN_SAMPLES, FEATURED_CERT_SAMPLE } from '../lib/certificateSamples';
import { useLanguage } from '../lib/i18n';
import { STORYBOOK_BOSPHORUS_BG } from '../lib/images';
import { downloadCertificatePdf } from '../lib/pdfCertificate';
import type {
  AdminOverview,
  AdminStudentRow,
  AudioTrack,
  CertificateLevel,
  CertificateRecord,
  Lesson,
  LessonSummary,
  LevelCode,
  LevelExamFull,
  UserProfile,
} from '../types/academy';
import { CertificatePreview } from './CertificatePreview';
import type { AppView } from './Navbar';

interface AdminDashboardProps {
  user: UserProfile | null;
  isFounder?: boolean;
  founderUnreadCount?: number;
  onOpenFounderChat?: () => void;
  onOpenAdminAuth: () => void;
  onNavigate?: (view: AppView) => void;
  onDataChanged: () => void;
  onNotify: (msg: string) => void;
}

type AdminTab = 'overview' | 'students' | 'lessons' | 'exams' | 'audio' | 'certificates';
type CertSubTab = 'issued' | 'designs';

export function AdminDashboard({
  user,
  isFounder = false,
  founderUnreadCount = 0,
  onOpenFounderChat,
  onOpenAdminAuth,
  onNavigate,
  onDataChanged,
  onNotify,
}: AdminDashboardProps) {
  const { lang } = useLanguage();
  const a = ADMIN_DASHBOARD_I18N[lang];
  const ex = EXAMS_UI_I18N[lang];
  const [tab, setTab] = useState<AdminTab>('overview');
  const [certSubTab, setCertSubTab] = useState<CertSubTab>('designs');
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [students, setStudents] = useState<AdminStudentRow[]>([]);
  const [lessons, setLessons] = useState<LessonSummary[]>([]);
  const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
  const [audioTracks, setAudioTracks] = useState<AudioTrack[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [selectedExamLevel, setSelectedExamLevel] = useState<LevelCode>('A1');
  const [activeExam, setActiveExam] = useState<LevelExamFull | null>(null);
  const [error, setError] = useState('');

  // Certificates filter & preview modal
  const [certSearch, setCertSearch] = useState('');
  const [certFilterLevel, setCertFilterLevel] = useState<CertificateLevel | 'FILTER_ALL'>('FILTER_ALL');
  const [certFilterStatus, setCertFilterStatus] = useState<'all' | 'active' | 'revoked'>('all');
  const [previewCert, setPreviewCert] = useState<CertificateRecord | null>(null);
  const [downloadingCertId, setDownloadingCertId] = useState<string | null>(null);

  // New audio form
  const [newAudioTitle, setNewAudioTitle] = useState('');
  const [newAudioLevel, setNewAudioLevel] = useState<LevelCode>('A1');
  const [newAudioTr, setNewAudioTr] = useState('');
  const [newAudioUz, setNewAudioUz] = useState('');
  const [newAudioFile, setNewAudioFile] = useState<File | null>(null);
  const [uploadingAudio, setUploadingAudio] = useState(false);

  // Manual cert issue form
  const [certUserId, setCertUserId] = useState('');
  const [certLevel, setCertLevel] = useState<CertificateLevel>('A1');

  const studentById = useMemo(() => {
    const map = new Map<string, AdminStudentRow>();
    for (const s of students) map.set(s.id, s);
    return map;
  }, [students]);

  const filteredCertificates = useMemo(() => {
    const q = certSearch.trim().toLowerCase();
    return certificates.filter((c) => {
      if (certFilterLevel !== 'FILTER_ALL' && c.levelCode !== certFilterLevel) return false;
      if (certFilterStatus !== 'all' && c.status !== certFilterStatus) return false;
      if (!q) return true;
      const stu = studentById.get(c.userId);
      return (
        c.studentName.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        (stu?.email || '').toLowerCase().includes(q)
      );
    });
  }, [certificates, certSearch, certFilterLevel, certFilterStatus, studentById]);

  const certStats = useMemo(() => {
    const total = certificates.length;
    const active = certificates.filter((c) => c.status === 'active').length;
    const revoked = total - active;
    const uniqueStudents = new Set(certificates.map((c) => c.userId)).size;
    return { total, active, revoked, uniqueStudents };
  }, [certificates]);

  const handleDownloadCert = async (cert: CertificateRecord) => {
    setDownloadingCertId(cert.id);
    try {
      await downloadCertificatePdf(cert);
    } catch {
      onNotify(a.errDownloadPdf);
    } finally {
      setDownloadingCertId(null);
    }
  };

  const loadAll = async () => {
    setError('');
    const [ovRes, stuRes, curRes, audRes, certsRes] = await Promise.allSettled([
      apiRequest<AdminOverview>('/api/admin/overview'),
      apiRequest<{ students: AdminStudentRow[] }>('/api/admin/students'),
      apiRequest<{ lessons: LessonSummary[] }>('/api/curriculum'),
      apiRequest<{ tracks: AudioTrack[] }>('/api/audio-library'),
      apiRequest<{ certificates: CertificateRecord[] }>('/api/admin/certificates'),
    ]);
    const errors: string[] = [];
    if (ovRes.status === 'fulfilled') setOverview(ovRes.value);
    else errors.push(ovRes.reason instanceof Error ? ovRes.reason.message : a.errLoadStats);
    if (stuRes.status === 'fulfilled') {
      const list = Array.isArray(stuRes.value?.students) ? stuRes.value.students : [];
      setStudents(list);
      if (list.length > 0 && !certUserId) {
        setCertUserId(list[0].id);
      }
    } else {
      errors.push(stuRes.reason instanceof Error ? stuRes.reason.message : a.errLoadStudents);
    }
    if (curRes.status === 'fulfilled') {
      setLessons(Array.isArray(curRes.value?.lessons) ? curRes.value.lessons : []);
    } else {
      errors.push(curRes.reason instanceof Error ? curRes.reason.message : a.errLoadLessons);
    }
    if (audRes.status === 'fulfilled') {
      setAudioTracks(Array.isArray(audRes.value?.tracks) ? audRes.value.tracks : []);
    } else {
      errors.push(audRes.reason instanceof Error ? audRes.reason.message : a.errLoadAudio);
    }
    if (certsRes.status === 'fulfilled') {
      setCertificates(Array.isArray(certsRes.value?.certificates) ? certsRes.value.certificates : []);
    } else {
      errors.push(certsRes.reason instanceof Error ? certsRes.reason.message : a.errLoadCerts);
    }
    if (errors.length > 0) {
      setError(errors[0]);
    }
  };

  useEffect(() => {
    if (user?.role === 'admin') {
      loadAll();
    }
  }, [user?.role]);

  useEffect(() => {
    if (user?.role === 'admin' && tab === 'exams') {
      apiRequest<{ exam: LevelExamFull }>(`/api/admin/exams/${selectedExamLevel}`)
        .then((res) => setActiveExam(res.exam))
        .catch(() => setActiveExam(null));
    }
  }, [user?.role, tab, selectedExamLevel]);

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="bg-white border border-[#E8DFD6] rounded-xl p-10">
          <h1 className="font-display text-2xl font-semibold text-[#2C221E] mb-3">
            {a.gateTitle}
          </h1>
          <p className="text-sm text-[#6B5E56] mb-6">
            {a.gateDesc}
          </p>
          <button
            onClick={onOpenAdminAuth}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-[#2C221E] rounded-lg hover:bg-[#3D312B] transition-colors cursor-pointer"
          >
            {a.gateBtn}
          </button>
        </div>
      </div>
    );
  }

  const openLessonEditor = async (lessonId: string) => {
    try {
      const res = await apiRequest<{ lesson: Lesson }>(`/api/lessons/${encodeURIComponent(lessonId)}`);
      setEditingLesson(res.lesson);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : a.errOpenLesson);
    }
  };

  const handleSaveLesson = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingLesson) return;
    try {
      await apiRequest(`/api/admin/lessons/${encodeURIComponent(editingLesson.id)}`, {
        method: 'PUT',
        body: {
          titleTr: editingLesson.titleTr,
          titleUz: editingLesson.titleUz,
          categoryUz: editingLesson.categoryUz,
          durationMinutes: editingLesson.durationMinutes,
          summaryUz: editingLesson.summaryUz,
          grammarTitleUz: editingLesson.grammarTitleUz,
          grammarExplanationUz: editingLesson.grammarExplanationUz,
          listeningScriptTr: editingLesson.listeningScriptTr,
          listeningTranslationUz: editingLesson.listeningTranslationUz,
        },
      });
      onNotify(a.msgLessonSaved);
      setEditingLesson(null);
      await loadAll();
      onDataChanged();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : a.errSave);
    }
  };

  const handleChangeRole = async (targetUser: AdminStudentRow, nextRole: 'student' | 'admin') => {
    try {
      await apiRequest(`/api/admin/students/${encodeURIComponent(targetUser.id)}/role`, {
        method: 'PATCH',
        body: { role: nextRole },
      });
      onNotify(a.msgRoleUpdated(targetUser.fullName));
      await loadAll();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : a.errRoleUpdate);
    }
  };

  const handleAddAudio = async (e: FormEvent) => {
    e.preventDefault();
    setUploadingAudio(true);
    try {
      if (newAudioFile) {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result || ''));
          reader.onerror = () => reject(new Error(a.errReadFile));
          reader.readAsDataURL(newAudioFile);
        });
        await apiRequest('/api/admin/audio/upload', {
          method: 'POST',
          body: {
            levelCode: newAudioLevel,
            titleUz: newAudioTitle,
            transcriptTr: newAudioTr,
            translationUz: newAudioUz,
            durationLabel: 'audio',
            fileName: newAudioFile.name,
            mimeType: newAudioFile.type || 'audio/mpeg',
            dataBase64: dataUrl,
          },
        });
      } else {
        await apiRequest('/api/admin/audio', {
          method: 'POST',
          body: {
            levelCode: newAudioLevel,
            titleUz: newAudioTitle,
            transcriptTr: newAudioTr,
            translationUz: newAudioUz,
            durationLabel: 'TTS',
          },
        });
      }
      setNewAudioTitle('');
      setNewAudioTr('');
      setNewAudioUz('');
      setNewAudioFile(null);
      onNotify(newAudioFile ? a.msgAudioUploaded : a.msgAudioAddedTts);
      await loadAll();
      onDataChanged();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : a.errAddAudio);
    } finally {
      setUploadingAudio(false);
    }
  };

  const handleDeleteAudio = async (id: string) => {
    try {
      await apiRequest(`/api/admin/audio/${encodeURIComponent(id)}`, { method: 'DELETE' });
      onNotify(a.msgAudioDeleted);
      await loadAll();
      onDataChanged();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : a.errDeleteAudio);
    }
  };

  const handleIssueCert = async (e: FormEvent) => {
    e.preventDefault();
    if (!certUserId) return;
    try {
      await apiRequest('/api/admin/certificates/issue', {
        method: 'POST',
        body: { userId: certUserId, levelCode: certLevel },
      });
      onNotify(a.msgCertIssued);
      await loadAll();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : a.errCertIssue);
    }
  };

  const handleToggleCertStatus = async (cert: CertificateRecord) => {
    const nextStatus = cert.status === 'active' ? 'revoked' : 'active';
    try {
      await apiRequest(`/api/admin/certificates/${encodeURIComponent(cert.id)}/revoke`, {
        method: 'POST',
        body: { status: nextStatus },
      });
      onNotify(nextStatus === 'revoked' ? a.msgCertRevoked : a.msgCertActivated);
      await loadAll();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : a.errCertStatus);
    }
  };

  const handleSaveExam = async () => {
    if (!activeExam) return;
    try {
      await apiRequest(`/api/admin/exams/${activeExam.levelCode}/questions`, {
        method: 'PUT',
        body: { questions: activeExam.questions },
      });
      onNotify(a.msgExamSaved(activeExam.levelCode));
    } catch (err) {
      onNotify(err instanceof Error ? err.message : a.errExamSave);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in overflow-x-clip">
      <div className="clay-frame rounded-[34px] mb-8 max-w-full overflow-hidden">
        <div className="story-page-banner rounded-[26px] px-6 sm:px-9 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <img
            src={STORYBOOK_BOSPHORUS_BG}
            alt=""
            aria-hidden="true"
            className="story-banner-img absolute inset-0 w-full h-full object-cover object-right"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 story-banner-scrim"
          />
          <div className="relative z-10">
            <p className="text-xs font-semibold story-banner-kicker mb-1">
              {a.bannerKicker}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold story-banner-title">
              {a.bannerTitle}
            </h1>
          </div>
          <div className="relative z-10 flex flex-wrap items-center gap-2.5 shrink-0">
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('admin-account')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-white/15 hover:bg-white/25 border border-white/35 backdrop-blur-xs rounded-full transition-colors cursor-pointer"
              >
                <Users className="w-4 h-4" />
                {a.myAccountBtn}
              </button>
            )}
            {isFounder && onOpenFounderChat ? (
              <button
                type="button"
                onClick={onOpenFounderChat}
                className="banner-cta-light inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-full shadow-sm shrink-0 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 theme-accent-icon" />
                <span>{a.founderChatBtn}</span>
                {founderUnreadCount > 0 && (
                  <span className="px-1.5 py-0.5 text-[10px] font-bold theme-accent-badge rounded-full tabular-nums">
                    {founderUnreadCount}
                  </span>
                )}
              </button>
            ) : (
              <p className="text-[11px] text-white/95 bg-white/15 border border-white/30 backdrop-blur-xs px-3 py-1.5 rounded-full">
                {a.founderOnlyNote}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-[#ECE4DC]/70 rounded-lg mb-8 max-w-full w-fit">
        {(
          [
            { id: 'overview', label: a.tabOverview, icon: LayoutDashboard },
            { id: 'students', label: a.tabStudents, icon: Users },
            { id: 'lessons', label: a.tabLessons(lessons.length || 50), icon: BookOpen },
            { id: 'exams', label: a.tabExams, icon: Award },
            { id: 'audio', label: a.tabAudio, icon: Headphones },
            { id: 'certificates', label: a.tabCertificates, icon: Award },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                tab === item.id ? 'bg-white text-[#2C221E] shadow-sm' : 'text-[#6B5E56] hover:text-[#2C221E]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {error && (
        <div className="mb-6 px-4 py-3 text-sm text-[#944237] bg-[#B85C4F]/5 border border-[#B85C4F]/20 rounded-lg">
          {error}
        </div>
      )}

      {/* Overview */}
      {tab === 'overview' && overview && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-[#E8DFD6] rounded-xl p-5">
              <p className="text-xs text-[#7D7067] mb-1">{a.kpiStudents}</p>
              <p className="font-display text-3xl font-semibold text-[#2C221E] tabular-nums">
                {overview.totalStudents}
              </p>
            </div>
            <div className="bg-white border border-[#E8DFD6] rounded-xl p-5">
              <p className="text-xs text-[#7D7067] mb-1">{a.kpiLessons}</p>
              <p className="font-display text-3xl font-semibold text-[#2C221E] tabular-nums">
                {overview.totalLessons}
              </p>
            </div>
            <div className="bg-white border border-[#E8DFD6] rounded-xl p-5">
              <p className="text-xs text-[#7D7067] mb-1">{a.kpiAvgExamScore}</p>
              <p className="font-display text-3xl font-semibold text-[#727760] tabular-nums">
                {overview.averageExamScore}%
              </p>
            </div>
            <div className="bg-white border border-[#E8DFD6] rounded-xl p-5">
              <p className="text-xs text-[#7D7067] mb-1">{a.kpiActiveCerts}</p>
              <p className="font-display text-3xl font-semibold text-[#B85C4F] tabular-nums">
                {overview.activeCertificates}
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#E8DFD6] rounded-xl p-6 overflow-x-auto">
            <h2 className="font-display text-lg font-semibold text-[#2C221E] mb-4">
              {a.levelStatsTitle}
            </h2>
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-[#E8DFD6] text-xs text-[#7D7067]">
                  <th className="py-2 pr-4 font-medium">{a.colLevel}</th>
                  <th className="py-2 pr-4 font-medium">{a.colCompletedLessons}</th>
                  <th className="py-2 pr-4 font-medium">{a.colExamPassed}</th>
                  <th className="py-2 font-medium">{a.colCertsIssued}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1EAE2] tabular-nums">
                {overview.levelStats.map((st) => (
                  <tr key={st.code}>
                    <td className="py-3 pr-4 font-semibold text-[#2C221E]">{st.code}</td>
                    <td className="py-3 pr-4">{st.completions}</td>
                    <td className="py-3 pr-4">{st.examPassCount}</td>
                    <td className="py-3">{st.certificatesIssued}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Always-visible Official Certificate Design Preview for Admin */}
          <div className="bg-white border border-[#E8DFD6] rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#2C221E]">
                  {a.certSampleTitle}
                </h2>
                <p className="text-xs text-[#6B5E56] mt-0.5">
                  {a.certSampleDesc}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleDownloadCert(FEATURED_CERT_SAMPLE)}
                  disabled={downloadingCertId === FEATURED_CERT_SAMPLE.id}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#2C221E] bg-[#F5EFE9] rounded-lg hover:bg-[#EAE0D6] disabled:opacity-60 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  {a.samplePdfBtn}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTab('certificates');
                    setCertSubTab('designs');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#2C221E] rounded-lg hover:bg-[#3D312B] cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  {a.allSixDesignsBtn}
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPreviewCert(FEATURED_CERT_SAMPLE)}
              className="block w-full max-w-2xl text-left cursor-pointer rounded-xl overflow-hidden transition-transform hover:scale-[1.01]"
            >
              <CertificatePreview certificate={FEATURED_CERT_SAMPLE} />
            </button>
          </div>
        </div>
      )}

      {/* Students */}
      {tab === 'students' && (
        <div className="bg-white border border-[#E8DFD6] rounded-xl p-6 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-[#E8DFD6] text-xs text-[#7D7067]">
                <th className="py-2.5 pr-4 font-medium">{a.colName}</th>
                <th className="py-2.5 pr-4 font-medium">{a.colEmail}</th>
                <th className="py-2.5 pr-4 font-medium">{a.colRole}</th>
                <th className="py-2.5 pr-4 font-medium">{a.colLevel}</th>
                <th className="py-2.5 pr-4 font-medium">{a.colLessons}</th>
                <th className="py-2.5 pr-4 font-medium">{a.colXp}</th>
                <th className="py-2.5 font-medium">{a.colCertificates}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1EAE2] tabular-nums">
              {students.map((stu) => (
                <tr key={stu.id}>
                  <td className="py-3 pr-4 font-semibold text-[#2C221E]">{stu.fullName}</td>
                  <td className="py-3 pr-4 text-[#6B5E56]">{stu.email}</td>
                  <td className="py-3 pr-4 text-xs">
                    <select
                      value={stu.role}
                      disabled={stu.id === user.id}
                      onChange={(e) => handleChangeRole(stu, e.target.value as 'student' | 'admin')}
                      className="px-2 py-1 text-xs border border-[#E8DFD6] rounded bg-white disabled:opacity-60"
                    >
                      <option value="student">{a.roleStudent}</option>
                      <option value="admin">{a.roleAdmin}</option>
                    </select>
                  </td>
                  <td className="py-3 pr-4 font-medium">{stu.currentLevel}</td>
                  <td className="py-3 pr-4">{stu.completedLessons} / 50</td>
                  <td className="py-3 pr-4">{stu.xp}</td>
                  <td className="py-3">{stu.certificatesCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Lessons Editor */}
      {tab === 'lessons' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white border border-[#E8DFD6] rounded-xl p-4 max-h-[600px] overflow-y-auto space-y-1.5">
            {lessons.map((l) => (
              <button
                key={l.id}
                onClick={() => openLessonEditor(l.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm transition-colors cursor-pointer ${
                  editingLesson?.id === l.id
                    ? 'bg-[#2C221E] text-white'
                    : 'hover:bg-[#FBF8F5] text-[#2C221E]'
                }`}
              >
                <span className="font-mono text-xs opacity-75 mr-2">{l.levelCode}.{l.orderInLevel}</span>
                <span className="font-medium">{l.titleTr}</span>
              </button>
            ))}
          </div>
          <div className="lg:col-span-7 bg-white border border-[#E8DFD6] rounded-xl p-6">
            {editingLesson ? (
              <form onSubmit={handleSaveLesson} className="space-y-4">
                <h3 className="font-display text-xl font-semibold text-[#2C221E]">
                  {a.editLessonTitle(editingLesson.levelCode, editingLesson.orderInLevel)}
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#6B5E56] mb-1">{a.labelTitleTr}</label>
                    <input
                      value={editingLesson.titleTr}
                      onChange={(e) => setEditingLesson({ ...editingLesson, titleTr: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-[#D9CFC5] rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#6B5E56] mb-1">{a.labelTitleUz}</label>
                    <input
                      value={editingLesson.titleUz}
                      onChange={(e) => setEditingLesson({ ...editingLesson, titleUz: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-[#D9CFC5] rounded-lg"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6B5E56] mb-1">{a.labelSummaryUz}</label>
                  <textarea
                    rows={2}
                    value={editingLesson.summaryUz}
                    onChange={(e) => setEditingLesson({ ...editingLesson, summaryUz: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#D9CFC5] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6B5E56] mb-1">{a.labelGrammarUz}</label>
                  <textarea
                    rows={10}
                    value={editingLesson.grammarExplanationUz}
                    onChange={(e) =>
                      setEditingLesson({ ...editingLesson, grammarExplanationUz: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#D9CFC5] rounded-lg font-mono leading-relaxed"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6B5E56] mb-1">{a.labelListeningTr}</label>
                  <textarea
                    rows={2}
                    value={editingLesson.listeningScriptTr}
                    onChange={(e) =>
                      setEditingLesson({ ...editingLesson, listeningScriptTr: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#D9CFC5] rounded-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#2C221E] rounded-lg hover:bg-[#3D312B] cursor-pointer"
                >
                  {a.saveChangesBtn}
                </button>
              </form>
            ) : (
              <p className="text-sm text-[#7D7067] py-16 text-center">
                {a.selectLessonHint}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Exams Manager */}
      {tab === 'exams' && (
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            {(['A1', 'A2', 'B1', 'B2', 'C1'] as LevelCode[]).map((lv) => (
              <button
                key={lv}
                onClick={() => setSelectedExamLevel(lv)}
                className={`px-4 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
                  selectedExamLevel === lv
                    ? 'bg-[#2C221E] text-white border-[#2C221E]'
                    : 'bg-white text-[#4E423B] border-[#E8DFD6]'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>

          {activeExam && (
            <div className="bg-white border border-[#E8DFD6] rounded-xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-[#2C221E]">
                  {ex.levelExamTitle[activeExam.levelCode] || activeExam.titleUz}
                </h2>
                <button
                  onClick={handleSaveExam}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#B85C4F] rounded-lg hover:bg-[#944237] cursor-pointer"
                >
                  {a.saveQuestionsBtn}
                </button>
              </div>
              {activeExam.questions.map((q, idx) => (
                <div key={q.id} className="p-4 border border-[#E8DFD6] rounded-lg space-y-2.5">
                  <input
                    value={q.promptUz}
                    onChange={(e) => {
                      const next = [...activeExam.questions];
                      next[idx] = { ...q, promptUz: e.target.value };
                      setActiveExam({ ...activeExam, questions: next });
                    }}
                    className="w-full px-3 py-2 text-sm font-medium border border-[#E8DFD6] rounded-lg"
                  />
                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oi) => (
                      <input
                        key={oi}
                        value={opt}
                        onChange={(e) => {
                          const next = [...activeExam.questions];
                          const opts = [...q.options];
                          opts[oi] = e.target.value;
                          next[idx] = { ...q, options: opts };
                          setActiveExam({ ...activeExam, questions: next });
                        }}
                        className={`px-3 py-1.5 text-xs border rounded ${
                          q.correctIndex === oi
                            ? 'border-emerald-500 bg-emerald-50'
                            : 'border-[#E8DFD6]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Audio Manager */}
      {tab === 'audio' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <form onSubmit={handleAddAudio} className="lg:col-span-5 bg-white border border-[#E8DFD6] rounded-xl p-6 space-y-4 h-fit">
            <h2 className="font-display text-lg font-semibold text-[#2C221E] flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#B85C4F]" />
              {a.newAudioTitle}
            </h2>
            <select
              value={newAudioLevel}
              onChange={(e) => setNewAudioLevel(e.target.value as LevelCode)}
              className="w-full px-3 py-2 text-sm border border-[#D9CFC5] rounded-lg"
            >
              {(['A1', 'A2', 'B1', 'B2', 'C1'] as LevelCode[]).map((lv) => (
                <option key={lv} value={lv}>{lv}</option>
              ))}
            </select>
            <input
              required
              value={newAudioTitle}
              onChange={(e) => setNewAudioTitle(e.target.value)}
              placeholder={a.audioTitlePlaceholder}
              className="w-full px-3 py-2 text-sm border border-[#D9CFC5] rounded-lg"
            />
            <textarea
              required
              rows={3}
              value={newAudioTr}
              onChange={(e) => setNewAudioTr(e.target.value)}
              placeholder={a.audioTrPlaceholder}
              className="w-full px-3 py-2 text-sm border border-[#D9CFC5] rounded-lg"
            />
            <textarea
              required
              rows={2}
              value={newAudioUz}
              onChange={(e) => setNewAudioUz(e.target.value)}
              placeholder={a.audioUzPlaceholder}
              className="w-full px-3 py-2 text-sm border border-[#D9CFC5] rounded-lg"
            />
            <div>
              <label className="block text-xs font-medium text-[#6B5E56] mb-1">
                {a.audioFileLabel}
              </label>
              <input
                type="file"
                accept="audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/webm,audio/mp4,audio/x-m4a"
                onChange={(e) => setNewAudioFile(e.target.files?.[0] ?? null)}
                className="w-full text-xs text-[#6B5E56] file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-medium file:bg-[#F4EEE7] file:text-[#2C221E] hover:file:bg-[#E8DFD6]"
              />
            </div>
            <button
              type="submit"
              disabled={uploadingAudio}
              className="w-full py-2.5 text-sm font-semibold text-white bg-[#2C221E] rounded-lg hover:bg-[#3D312B] disabled:opacity-60 cursor-pointer"
            >
              {uploadingAudio ? a.audioUploadingBtn : newAudioFile ? a.audioUploadSaveBtn : a.audioAddTtsBtn}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {audioTracks.map((t) => (
              <div
                key={t.id}
                className="bg-white border border-[#E8DFD6] rounded-xl p-4 flex items-start justify-between gap-4"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#7D7067]">
                    {t.levelCode} · {t.storagePath ? a.audioStorageBadge : a.audioTtsBadge} · {t.durationLabel}
                  </p>
                  <p className="text-sm font-semibold text-[#2C221E]">
                    {getLocalizedAudioTitle(t.id, t.titleUz, lang, t.transcriptTr, t.translationUz)}
                  </p>
                  <p className="text-xs text-[#6B5E56] mt-1 italic">“{t.transcriptTr}”</p>
                  {t.audioUrl && (
                    <audio controls preload="none" src={t.audioUrl} className="w-full h-8 mt-2.5" />
                  )}
                </div>
                <button
                  onClick={() => handleDeleteAudio(t.id)}
                  aria-label={a.deleteAria}
                  className="p-2 text-[#9A8D84] hover:text-[#B85C4F] cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certificates Registry & Design Gallery */}
      {tab === 'certificates' && (
        <div className="space-y-6">
          {/* Sub-tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-1 p-1 bg-[#ECE4DC]/70 rounded-lg w-fit">
              <button
                type="button"
                onClick={() => setCertSubTab('issued')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  certSubTab === 'issued'
                    ? 'bg-white text-[#2C221E] shadow-sm'
                    : 'text-[#6B5E56] hover:text-[#2C221E]'
                }`}
              >
                {a.subTabIssued(certificates.length)}
              </button>
              <button
                type="button"
                onClick={() => setCertSubTab('designs')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  certSubTab === 'designs'
                    ? 'bg-white text-[#2C221E] shadow-sm'
                    : 'text-[#6B5E56] hover:text-[#2C221E]'
                }`}
              >
                {a.subTabDesigns}
              </button>
            </div>
          </div>

          {certSubTab === 'issued' ? (
            <div className="space-y-6">
              {/* Summary Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-[#E8DFD6] rounded-xl p-4">
                  <p className="text-xs text-[#7D7067] mb-1">{a.certStatTotal}</p>
                  <p className="font-display text-2xl font-semibold text-[#2C221E] tabular-nums">
                    {certStats.total}
                  </p>
                </div>
                <div className="bg-white border border-[#E8DFD6] rounded-xl p-4">
                  <p className="text-xs text-[#7D7067] mb-1">{a.certStatActive}</p>
                  <p className="font-display text-2xl font-semibold text-[#5C614B] tabular-nums">
                    {certStats.active}
                  </p>
                </div>
                <div className="bg-white border border-[#E8DFD6] rounded-xl p-4">
                  <p className="text-xs text-[#7D7067] mb-1">{a.certStatRevoked}</p>
                  <p className="font-display text-2xl font-semibold text-[#B85C4F] tabular-nums">
                    {certStats.revoked}
                  </p>
                </div>
                <div className="bg-white border border-[#E8DFD6] rounded-xl p-4">
                  <p className="text-xs text-[#7D7067] mb-1">{a.certStatUniqueStudents}</p>
                  <p className="font-display text-2xl font-semibold text-[#2C221E] tabular-nums">
                    {certStats.uniqueStudents}
                  </p>
                </div>
              </div>

              {/* Manual Issue Form */}
              <form
                onSubmit={handleIssueCert}
                className="bg-white border border-[#E8DFD6] rounded-xl p-6 grid sm:grid-cols-3 gap-3 items-end"
              >
                <div>
                  <label className="block text-xs font-medium text-[#6B5E56] mb-1">{a.labelStudent}</label>
                  <select
                    value={certUserId}
                    onChange={(e) => setCertUserId(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#D9CFC5] rounded-lg"
                  >
                    {students.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.fullName} ({s.email})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6B5E56] mb-1">{a.colLevel}</label>
                  <select
                    value={certLevel}
                    onChange={(e) => setCertLevel(e.target.value as CertificateLevel)}
                    className="w-full px-3 py-2 text-sm border border-[#D9CFC5] rounded-lg"
                  >
                    {(['A1', 'A2', 'B1', 'B2', 'C1', 'ALL'] as CertificateLevel[]).map((lv) => (
                      <option key={lv} value={lv}>
                        {lv === 'ALL' ? a.levelAllLabel : lv}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="py-2 px-4 text-sm font-semibold text-white bg-[#2C221E] rounded-lg hover:bg-[#3D312B] cursor-pointer"
                >
                  {a.issueCertBtn}
                </button>
                <p className="sm:col-span-3 text-xs text-[#7D7067]">
                  {a.issueCertHint}
                </p>
              </form>

              {/* Filters & Issued Table */}
              <div className="bg-white border border-[#E8DFD6] rounded-xl p-6 space-y-4">
                <div className="grid sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-6 relative">
                    <Search className="w-4 h-4 text-[#8C7F76] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={certSearch}
                      onChange={(e) => setCertSearch(e.target.value)}
                      placeholder={a.searchCertPlaceholder}
                      className="w-full pl-9 pr-3 py-2 text-sm border border-[#D9CFC5] rounded-lg"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <select
                      value={certFilterLevel}
                      onChange={(e) =>
                        setCertFilterLevel(e.target.value as CertificateLevel | 'FILTER_ALL')
                      }
                      className="w-full px-3 py-2 text-sm border border-[#D9CFC5] rounded-lg"
                    >
                      <option value="FILTER_ALL">{a.filterAllLevels}</option>
                      {(['A1', 'A2', 'B1', 'B2', 'C1', 'ALL'] as CertificateLevel[]).map((lv) => (
                        <option key={lv} value={lv}>
                          {lv === 'ALL' ? a.levelAllLabel : lv}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-3">
                    <select
                      value={certFilterStatus}
                      onChange={(e) =>
                        setCertFilterStatus(e.target.value as 'all' | 'active' | 'revoked')
                      }
                      className="w-full px-3 py-2 text-sm border border-[#D9CFC5] rounded-lg"
                    >
                      <option value="all">{a.filterAllStatuses}</option>
                      <option value="active">{a.statusActiveFull}</option>
                      <option value="revoked">{a.statusRevoked}</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead>
                      <tr className="border-b border-[#E8DFD6] text-xs text-[#7D7067]">
                        <th className="py-2 pr-4 font-medium">{a.colId}</th>
                        <th className="py-2 pr-4 font-medium">{a.labelStudent}</th>
                        <th className="py-2 pr-4 font-medium">{a.colLevel}</th>
                        <th className="py-2 pr-4 font-medium">{a.colScore}</th>
                        <th className="py-2 pr-4 font-medium">{a.colIssuedDate}</th>
                        <th className="py-2 pr-4 font-medium">{a.colStatus}</th>
                        <th className="py-2 font-medium text-right">{a.colActions}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1EAE2] tabular-nums">
                      {filteredCertificates.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="py-8 text-center text-[#7D7067] text-xs">
                            {certificates.length === 0 ? a.emptyCerts : a.emptyCertsFiltered}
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
                                <p className="font-medium text-[#2C221E]">{cert.studentName}</p>
                                {stu?.email && (
                                  <p className="text-[11px] text-[#7D7067]">{stu.email}</p>
                                )}
                              </td>
                              <td className="py-3 pr-4 font-medium whitespace-nowrap">
                                {cert.levelCode === 'ALL' ? 'A1–C1' : cert.levelCode}
                              </td>
                              <td className="py-3 pr-4 font-medium">{cert.score}%</td>
                              <td className="py-3 pr-4 text-xs text-[#6B5E56] whitespace-nowrap">
                                {new Date(cert.issuedAt).toLocaleDateString(a.locale)}
                              </td>
                              <td className="py-3 pr-4 text-xs whitespace-nowrap">
                                <span
                                  className={
                                    cert.status === 'active'
                                      ? 'font-semibold text-[#5C614B]'
                                      : 'font-semibold text-[#B85C4F]'
                                  }
                                >
                                  {cert.status === 'active' ? a.statusActiveShort : a.statusRevoked}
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
                                    {a.actionView}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => void handleDownloadCert(cert)}
                                    disabled={downloadingCertId === cert.id}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#4D4B3B] border border-[#D9CFC5] rounded-md hover:bg-[#F5EFE9] disabled:opacity-60 cursor-pointer"
                                  >
                                    <Download className="w-3.5 h-3.5" />
                                    {a.actionPdf}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleToggleCertStatus(cert)}
                                    className="text-xs font-medium text-[#B85C4F] hover:underline px-1 cursor-pointer"
                                  >
                                    {cert.status === 'active' ? a.actionRevoke : a.actionActivate}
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
              </div>
            </div>
          ) : (
            /* 6 Official Certificate Designs Gallery */
            <div className="space-y-4">
              <div className="bg-white border border-[#E8DFD6] rounded-xl p-5">
                <h2 className="font-display text-xl font-semibold text-[#2C221E] mb-1">
                  {a.designsGalleryTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[#6B5E56]">
                  {a.designsGalleryDesc}
                </p>
              </div>

              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {CERT_DESIGN_SAMPLES.map((item) => (
                  <div
                    key={item.levelCode}
                    className="bg-white border border-[#E8DFD6] rounded-xl p-4 flex flex-col gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => setPreviewCert(item.sample)}
                      className="block w-full text-left cursor-pointer group rounded-lg overflow-hidden border border-[#E8DFD6] transition-transform hover:scale-[1.01]"
                    >
                      <CertificatePreview certificate={item.sample} compact />
                    </button>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-[#2C221E]">
                        {a.designLabels[item.levelCode]}
                      </h3>
                      <p className="text-xs text-[#6B5E56] mt-0.5 leading-relaxed">
                        {a.designDescriptions[item.levelCode]}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 pt-2 border-t border-[#F1EAE2]">
                      <button
                        type="button"
                        onClick={() => setPreviewCert(item.sample)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-[#2C221E] bg-[#F5EFE9] rounded-lg hover:bg-[#EAE0D6] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        {a.fullViewBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDownloadCert(item.sample)}
                        disabled={downloadingCertId === item.sample.id}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-white bg-[#4D4B3B] rounded-lg hover:bg-[#3B392C] disabled:opacity-60 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        {a.samplePdfBtn}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Full Certificate Preview Modal */}
      {previewCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C221E]/65 backdrop-blur-xs animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={a.modalAria}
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
                  onClick={() => void handleDownloadCert(previewCert)}
                  disabled={downloadingCertId === previewCert.id}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#4D4B3B] rounded-full hover:bg-[#3B392C] disabled:opacity-60 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  {a.downloadPdfBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label={a.closeAria}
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
