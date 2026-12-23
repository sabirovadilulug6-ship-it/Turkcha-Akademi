import { Award, BookOpen, Headphones, LayoutDashboard, Plus, Trash2, Users } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { apiRequest } from '../lib/api';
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

interface AdminDashboardProps {
  user: UserProfile | null;
  onOpenAdminAuth: () => void;
  onDataChanged: () => void;
  onNotify: (msg: string) => void;
}

type AdminTab = 'overview' | 'students' | 'lessons' | 'exams' | 'audio' | 'certificates';

export function AdminDashboard({ user, onOpenAdminAuth, onDataChanged, onNotify }: AdminDashboardProps) {
  const [tab, setTab] = useState<AdminTab>('overview');
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [students, setStudents] = useState<AdminStudentRow[]>([]);
  const [lessons, setLessons] = useState<LessonSummary[]>([]);
  const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
  const [audioTracks, setAudioTracks] = useState<AudioTrack[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [selectedExamLevel, setSelectedExamLevel] = useState<LevelCode>('A1');
  const [activeExam, setActiveExam] = useState<LevelExamFull | null>(null);
  const [error, setError] = useState('');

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

  const loadAll = async () => {
    setError('');
    try {
      const [ov, stu, cur, aud, certs] = await Promise.all([
        apiRequest<AdminOverview>('/api/admin/overview'),
        apiRequest<{ students: AdminStudentRow[] }>('/api/admin/students'),
        apiRequest<{ lessons: LessonSummary[] }>('/api/curriculum'),
        apiRequest<{ tracks: AudioTrack[] }>('/api/audio-library'),
        apiRequest<{ certificates: CertificateRecord[] }>('/api/admin/certificates'),
      ]);
      setOverview(ov);
      setStudents(stu.students);
      setLessons(cur.lessons);
      setAudioTracks(aud.tracks);
      setCertificates(certs.certificates);
      if (stu.students.length > 0 && !certUserId) {
        setCertUserId(stu.students[0].id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Admin maʼlumotlarini yuklab boʻlmadi.');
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
        <div className="bg-white border border-slate-200 rounded-xl p-10">
          <h1 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-3">
            Administrator boshqaruv paneli
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            Darslar, talabalar, imtihon savollari, audio materiallar va sertifikatlarni boshqarish uchun administrator sifatida kiring.
          </p>
          <button
            onClick={onOpenAdminAuth}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#132D52] transition-colors cursor-pointer"
          >
            Admin sifatida kirish / sozlash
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
      onNotify(err instanceof Error ? err.message : 'Darsni ochib boʻlmadi');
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
      onNotify('Dars muvaffaqiyatli yangilandi.');
      setEditingLesson(null);
      await loadAll();
      onDataChanged();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Saqlashda xatolik.');
    }
  };

  const handleChangeRole = async (targetUser: AdminStudentRow, nextRole: 'student' | 'admin') => {
    try {
      await apiRequest(`/api/admin/students/${encodeURIComponent(targetUser.id)}/role`, {
        method: 'PATCH',
        body: { role: nextRole },
      });
      onNotify(`${targetUser.fullName} roli yangilandi.`);
      await loadAll();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Rolni oʻzgartirib boʻlmadi.');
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
          reader.onerror = () => reject(new Error('Faylni oʻqib boʻlmadi.'));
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
      onNotify(
        newAudioFile
          ? 'Audio fayl Supabase Storage ga yuklandi.'
          : 'Yangi audio yozuv (TTS) qoʻshildi.'
      );
      await loadAll();
      onDataChanged();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Qoʻshishda xatolik.');
    } finally {
      setUploadingAudio(false);
    }
  };

  const handleDeleteAudio = async (id: string) => {
    try {
      await apiRequest(`/api/admin/audio/${encodeURIComponent(id)}`, { method: 'DELETE' });
      onNotify('Audio oʻchirildi.');
      await loadAll();
      onDataChanged();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Oʻchirishda xatolik.');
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
      onNotify('Sertifikat rasman yaratildi.');
      await loadAll();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Sertifikat yaratishda xatolik.');
    }
  };

  const handleToggleCertStatus = async (cert: CertificateRecord) => {
    const nextStatus = cert.status === 'active' ? 'revoked' : 'active';
    try {
      await apiRequest(`/api/admin/certificates/${encodeURIComponent(cert.id)}/revoke`, {
        method: 'POST',
        body: { status: nextStatus },
      });
      onNotify(nextStatus === 'revoked' ? 'Sertifikat bekor qilindi.' : 'Sertifikat qayta faollashtirildi.');
      await loadAll();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Holatni oʻzgartirib boʻlmadi.');
    }
  };

  const handleSaveExam = async () => {
    if (!activeExam) return;
    try {
      await apiRequest(`/api/admin/exams/${activeExam.levelCode}/questions`, {
        method: 'PUT',
        body: { questions: activeExam.questions },
      });
      onNotify(`${activeExam.levelCode} imtihon savollari saqlandi.`);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Savollarni saqlashda xatolik.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <div className="pb-6 border-b border-slate-200 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#9E7311] mb-1">
            Administrator boshqaruvi · Dilnoza Sabirova
          </p>
          <h1 className="font-display text-3xl font-semibold text-[#0B1F3A]">
            TÜRKÇE AKADEMİ — Boshqaruv paneli
          </h1>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg mb-8 w-fit">
        {(
          [
            { id: 'overview', label: 'Umumiy', icon: LayoutDashboard },
            { id: 'students', label: 'Talabalar', icon: Users },
            { id: 'lessons', label: 'Darslar (50)', icon: BookOpen },
            { id: 'exams', label: 'Imtihonlar', icon: Award },
            { id: 'audio', label: 'Audio', icon: Headphones },
            { id: 'certificates', label: 'Sertifikatlar', icon: Award },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                tab === item.id ? 'bg-white text-[#0B1F3A] shadow-sm' : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {error && (
        <div className="mb-6 px-4 py-3 text-sm text-[#A00C24] bg-[#C8102E]/5 border border-[#C8102E]/20 rounded-lg">
          {error}
        </div>
      )}

      {/* Overview */}
      {tab === 'overview' && overview && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500 mb-1">Talabalar</p>
              <p className="font-display text-3xl font-semibold text-[#0B1F3A] tabular-nums">
                {overview.totalStudents}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500 mb-1">Darslar</p>
              <p className="font-display text-3xl font-semibold text-[#0B1F3A] tabular-nums">
                {overview.totalLessons}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500 mb-1">Oʻrtacha imtihon bali</p>
              <p className="font-display text-3xl font-semibold text-[#9E7311] tabular-nums">
                {overview.averageExamScore}%
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500 mb-1">Faol sertifikatlar</p>
              <p className="font-display text-3xl font-semibold text-[#C8102E] tabular-nums">
                {overview.activeCertificates}
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 overflow-x-auto">
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A] mb-4">
              Darajalar boʻyicha statistika
            </h2>
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-2 pr-4 font-medium">Daraja</th>
                  <th className="py-2 pr-4 font-medium">Tugallangan darslar</th>
                  <th className="py-2 pr-4 font-medium">Imtihondan oʻtganlar</th>
                  <th className="py-2 font-medium">Berilgan sertifikatlar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {overview.levelStats.map((st) => (
                  <tr key={st.code}>
                    <td className="py-3 pr-4 font-semibold text-[#0B1F3A]">{st.code}</td>
                    <td className="py-3 pr-4">{st.completions}</td>
                    <td className="py-3 pr-4">{st.examPassCount}</td>
                    <td className="py-3">{st.certificatesIssued}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Students */}
      {tab === 'students' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-2.5 pr-4 font-medium">Ism</th>
                <th className="py-2.5 pr-4 font-medium">Email</th>
                <th className="py-2.5 pr-4 font-medium">Rol</th>
                <th className="py-2.5 pr-4 font-medium">Daraja</th>
                <th className="py-2.5 pr-4 font-medium">Darslar</th>
                <th className="py-2.5 pr-4 font-medium">XP</th>
                <th className="py-2.5 font-medium">Sertifikatlar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              {students.map((stu) => (
                <tr key={stu.id}>
                  <td className="py-3 pr-4 font-semibold text-[#0B1F3A]">{stu.fullName}</td>
                  <td className="py-3 pr-4 text-slate-600">{stu.email}</td>
                  <td className="py-3 pr-4 text-xs">
                    <select
                      value={stu.role}
                      disabled={stu.id === user.id}
                      onChange={(e) => handleChangeRole(stu, e.target.value as 'student' | 'admin')}
                      className="px-2 py-1 text-xs border border-slate-200 rounded bg-white disabled:opacity-60"
                    >
                      <option value="student">Talaba</option>
                      <option value="admin">Admin</option>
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
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-4 max-h-[600px] overflow-y-auto space-y-1.5">
            {lessons.map((l) => (
              <button
                key={l.id}
                onClick={() => openLessonEditor(l.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm transition-colors cursor-pointer ${
                  editingLesson?.id === l.id
                    ? 'bg-[#0B1F3A] text-white'
                    : 'hover:bg-slate-50 text-[#0B1F3A]'
                }`}
              >
                <span className="font-mono text-xs opacity-75 mr-2">{l.levelCode}.{l.orderInLevel}</span>
                <span className="font-medium">{l.titleTr}</span>
              </button>
            ))}
          </div>
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
            {editingLesson ? (
              <form onSubmit={handleSaveLesson} className="space-y-4">
                <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                  Tahrirlash: {editingLesson.levelCode}.{editingLesson.orderInLevel}
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Turkcha sarlavha</label>
                    <input
                      value={editingLesson.titleTr}
                      onChange={(e) => setEditingLesson({ ...editingLesson, titleTr: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Oʻzbekcha sarlavha</label>
                    <input
                      value={editingLesson.titleUz}
                      onChange={(e) => setEditingLesson({ ...editingLesson, titleUz: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Qisqa mazmuni (oʻzbekcha)</label>
                  <textarea
                    rows={2}
                    value={editingLesson.summaryUz}
                    onChange={(e) => setEditingLesson({ ...editingLesson, summaryUz: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Grammatika tushuntirishi (oʻzbekcha)</label>
                  <textarea
                    rows={10}
                    value={editingLesson.grammarExplanationUz}
                    onChange={(e) =>
                      setEditingLesson({ ...editingLesson, grammarExplanationUz: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-mono leading-relaxed"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Tinglash matni (turkcha)</label>
                  <textarea
                    rows={2}
                    value={editingLesson.listeningScriptTr}
                    onChange={(e) =>
                      setEditingLesson({ ...editingLesson, listeningScriptTr: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#132D52] cursor-pointer"
                >
                  Oʻzgarishlarni saqlash
                </button>
              </form>
            ) : (
              <p className="text-sm text-slate-500 py-16 text-center">
                Tahrirlash uchun chap roʻyxatdan istalgan darsni tanlang.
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
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>

          {activeExam && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-[#0B1F3A]">
                  {activeExam.titleUz}
                </h2>
                <button
                  onClick={handleSaveExam}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#C8102E] rounded-lg hover:bg-[#A00C24] cursor-pointer"
                >
                  Savollarni saqlash
                </button>
              </div>
              {activeExam.questions.map((q, idx) => (
                <div key={q.id} className="p-4 border border-slate-200 rounded-lg space-y-2.5">
                  <input
                    value={q.promptUz}
                    onChange={(e) => {
                      const next = [...activeExam.questions];
                      next[idx] = { ...q, promptUz: e.target.value };
                      setActiveExam({ ...activeExam, questions: next });
                    }}
                    className="w-full px-3 py-2 text-sm font-medium border border-slate-200 rounded-lg"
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
                            : 'border-slate-200'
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
          <form onSubmit={handleAddAudio} className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4 h-fit">
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A] flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#C8102E]" />
              Yangi audio material
            </h2>
            <select
              value={newAudioLevel}
              onChange={(e) => setNewAudioLevel(e.target.value as LevelCode)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            >
              {(['A1', 'A2', 'B1', 'B2', 'C1'] as LevelCode[]).map((lv) => (
                <option key={lv} value={lv}>{lv}</option>
              ))}
            </select>
            <input
              required
              value={newAudioTitle}
              onChange={(e) => setNewAudioTitle(e.target.value)}
              placeholder="Sarlavha (oʻzbekcha)"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
            <textarea
              required
              rows={3}
              value={newAudioTr}
              onChange={(e) => setNewAudioTr(e.target.value)}
              placeholder="Turkcha matn (audio uchun)"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
            <textarea
              required
              rows={2}
              value={newAudioUz}
              onChange={(e) => setNewAudioUz(e.target.value)}
              placeholder="Oʻzbekcha tarjimasi"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Audio fayl (ixtiyoriy, MP3/WAV/OGG/M4A, maks 8 MB — Supabase Storage)
              </label>
              <input
                type="file"
                accept="audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/webm,audio/mp4,audio/x-m4a"
                onChange={(e) => setNewAudioFile(e.target.files?.[0] ?? null)}
                className="w-full text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-medium file:bg-slate-100 file:text-[#0B1F3A] hover:file:bg-slate-200"
              />
            </div>
            <button
              type="submit"
              disabled={uploadingAudio}
              className="w-full py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#132D52] disabled:opacity-60 cursor-pointer"
            >
              {uploadingAudio ? 'Yuklanmoqda...' : newAudioFile ? 'Faylni yuklash va saqlash' : 'Audio qoʻshish (TTS)'}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {audioTracks.map((t) => (
              <div
                key={t.id}
                className="bg-white border border-slate-200 rounded-xl p-4 flex items-start justify-between gap-4"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-500">
                    {t.levelCode} · {t.storagePath ? 'Supabase Storage' : 'TTS matn'} · {t.durationLabel}
                  </p>
                  <p className="text-sm font-semibold text-[#0B1F3A]">{t.titleUz}</p>
                  <p className="text-xs text-slate-600 mt-1 italic">“{t.transcriptTr}”</p>
                  {t.audioUrl && (
                    <audio controls preload="none" src={t.audioUrl} className="w-full h-8 mt-2.5" />
                  )}
                </div>
                <button
                  onClick={() => handleDeleteAudio(t.id)}
                  aria-label="Oʻchirish"
                  className="p-2 text-slate-400 hover:text-[#C8102E] cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certificates Registry */}
      {tab === 'certificates' && (
        <div className="space-y-6">
          <form onSubmit={handleIssueCert} className="bg-white border border-slate-200 rounded-xl p-6 grid sm:grid-cols-3 gap-3 items-end">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Talaba</label>
              <select
                value={certUserId}
                onChange={(e) => setCertUserId(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              >
                {students.map((s) => (
                  <option key={s.id} value={s.id}>{s.fullName}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Daraja</label>
              <select
                value={certLevel}
                onChange={(e) => setCertLevel(e.target.value as CertificateLevel)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              >
                {(['A1', 'A2', 'B1', 'B2', 'C1', 'ALL'] as CertificateLevel[]).map((lv) => (
                  <option key={lv} value={lv}>{lv === 'ALL' ? 'A1–C1 Umumiy' : lv}</option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="py-2 px-4 text-sm font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#132D52] cursor-pointer"
            >
              Sertifikat berish
            </button>
            <p className="sm:col-span-3 text-xs text-slate-500">
              Sertifikat faqat tegishli final imtihondan oʻtgan talabaga beriladi va natija serverdagi eng yuqori tasdiqlangan ball asosida olinadi.
            </p>
          </form>

          <div className="bg-white border border-slate-200 rounded-xl p-6 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-2 pr-4 font-medium">ID</th>
                  <th className="py-2 pr-4 font-medium">Talaba</th>
                  <th className="py-2 pr-4 font-medium">Daraja</th>
                  <th className="py-2 pr-4 font-medium">Ball</th>
                  <th className="py-2 pr-4 font-medium">Holat</th>
                  <th className="py-2 font-medium">Amal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {certificates.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-500 text-xs">
                      Hali sertifikat yaratilmagan.
                    </td>
                  </tr>
                ) : (
                  certificates.map((cert) => (
                    <tr key={cert.id}>
                      <td className="py-3 pr-4 font-mono text-xs">{cert.id}</td>
                      <td className="py-3 pr-4 font-medium text-[#0B1F3A]">{cert.studentName}</td>
                      <td className="py-3 pr-4">{cert.levelCode}</td>
                      <td className="py-3 pr-4">{cert.score}%</td>
                      <td className="py-3 pr-4 text-xs">
                        {cert.status === 'active' ? 'Haqiqiy' : 'Bekor qilingan'}
                      </td>
                      <td className="py-3">
                        <button
                          onClick={() => handleToggleCertStatus(cert)}
                          className="text-xs font-medium text-[#C8102E] hover:underline cursor-pointer"
                        >
                          {cert.status === 'active' ? 'Bekor qilish' : 'Faollashtirish'}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
