import { useCallback, useEffect, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { AITutorView } from './components/AITutorView';
import { AuthModal, type AuthMode } from './components/AuthModal';
import { CurriculumView } from './components/CurriculumView';
import { DashboardView } from './components/DashboardView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ExamsView } from './components/ExamsView';
import { HomePage } from './components/HomePage';
import { LessonView } from './components/LessonView';
import { Navbar, type AppView } from './components/Navbar';
import { VerifyCertView } from './components/VerifyCertView';
import { apiRequest, setAuthToken } from './lib/api';
import type {
  AudioTrack,
  DashboardData,
  Lesson,
  LessonSummary,
  LevelCode,
  LevelInfo,
  UserProfile,
} from './types/academy';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [levels, setLevels] = useState<LevelInfo[]>([]);
  const [lessons, setLessons] = useState<LessonSummary[]>([]);
  const [audioTracks, setAudioTracks] = useState<AudioTrack[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<LevelCode | 'ALL'>('ALL');
  const [activeLessonId, setActiveLessonId] = useState<string>('a1-01');
  const [tutorLesson, setTutorLesson] = useState<Lesson | null>(null);
  const [verifyParam, setVerifyParam] = useState<string>('');

  const [user, setUser] = useState<UserProfile | null>(null);
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [toast, setToast] = useState<string | null>(null);
  const [schemaPending, setSchemaPending] = useState(false);
  const [recheckingSchema, setRecheckingSchema] = useState(false);

  const notify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3800);
  }, []);

  const loadCurriculum = useCallback(async () => {
    try {
      const [meta, cur, aud] = await Promise.all([
        apiRequest<{ supabaseConfigured?: boolean; supabaseSchemaReady?: boolean }>('/api/meta'),
        apiRequest<{ levels: LevelInfo[]; lessons: LessonSummary[]; schemaPending?: boolean }>('/api/curriculum'),
        apiRequest<{ tracks: AudioTrack[] }>('/api/audio-library'),
      ]);
      setSchemaPending(Boolean(meta.supabaseConfigured && meta.supabaseSchemaReady === false) || Boolean(cur.schemaPending));
      setLevels(cur.levels);
      setLessons(cur.lessons);
      setAudioTracks(aud.tracks);
    } catch {
      notify('Oʻquv dasturini yuklashda xatolik yuz berdi.');
    }
  }, [notify]);

  const handleRecheckSchema = useCallback(async () => {
    setRecheckingSchema(true);
    try {
      const meta = await apiRequest<{ supabaseConfigured?: boolean; supabaseSchemaReady?: boolean }>(
        '/api/meta?recheck=1'
      );
      if (meta.supabaseSchemaReady !== false) {
        setSchemaPending(false);
        await loadCurriculum();
        notify('Supabase jadvallari ulandi va oʻquv dasturi tayyor!');
      } else {
        notify('Jadvallar hali topilmadi. Avval /supabase/schema.sql skriptini Supabase SQL Editor da ishga tushiring.');
      }
    } catch {
      notify('Tekshirishda xatolik yuz berdi.');
    } finally {
      setRecheckingSchema(false);
    }
  }, [loadCurriculum, notify]);

  const loadDashboard = useCallback(async () => {
    try {
      const data = await apiRequest<DashboardData>('/api/dashboard');
      setDashboard(data);
      setUser(data.profile);
    } catch {
      // ignore when signed out
    }
  }, []);

  useEffect(() => {
    loadCurriculum();
    // Handle direct QR verification URLs: /?verify=TA-A1-XXXXXX
    const params = new URLSearchParams(window.location.search);
    const verifyId = params.get('verify');
    if (verifyId) {
      setVerifyParam(verifyId);
      setView('verify');
    }
  }, [loadCurriculum]);

  const handleOpenAuth = (mode: AuthMode) => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleAuthenticated = async (token: string, nextUser: UserProfile) => {
    setAuthToken(token);
    setUser(nextUser);
    setAuthModalOpen(false);
    await Promise.all([loadDashboard(), loadCurriculum()]);
    notify(`Xush kelibsiz, ${nextUser.fullName}!`);
    if (nextUser.role === 'admin' && authMode === 'admin') {
      setView('admin');
    } else if (view === 'home') {
      setView('dashboard');
    }
  };

  const handleLogout = async () => {
    await apiRequest('/api/auth/logout', { method: 'POST' }).catch(() => {});
    setAuthToken(null);
    setUser(null);
    setDashboard(null);
    setView('home');
    await loadCurriculum();
    notify('Tizimdan muvaffaqiyatli chiqdingiz.');
  };

  const handleNavigate = (nextView: AppView) => {
    if (nextView === 'dashboard' && !user) {
      handleOpenAuth('login');
      return;
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLevel = (level: LevelCode) => {
    setSelectedLevel(level);
    setView('curriculum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setView('lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeIdx = lessons.findIndex((l) => l.id === activeLessonId);
  const prevLessonId = activeIdx > 0 ? lessons[activeIdx - 1].id : null;
  const nextLessonId = activeIdx >= 0 && activeIdx < lessons.length - 1 ? lessons[activeIdx + 1].id : null;

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B1F3A]">
        <Navbar
          activeView={view}
          user={user}
          onNavigate={handleNavigate}
          onOpenAuth={handleOpenAuth}
        />

        {schemaPending && (
          <div className="bg-[#FFFBEB] border-b border-[#F59E0B]/30 px-4 py-3">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#78350F]">
              <p>
                <strong>Supabase ulandi, ammo jadvallar hali yaratilmagan.</strong> Roʻyxatdan oʻtish, natijalar va sertifikatlarni yoqish uchun <code className="font-mono text-xs bg-[#FEF3C7] px-1.5 py-0.5 rounded">/supabase/schema.sql</code> skriptini Supabase SQL Editor boʻlimida bir marta ishga tushiring.
              </p>
              <button
                type="button"
                onClick={handleRecheckSchema}
                disabled={recheckingSchema}
                className="shrink-0 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#132D52] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {recheckingSchema ? 'Tekshirilmoqda...' : 'Qayta tekshirish'}
              </button>
            </div>
          </div>
        )}

        <main className="flex-1">
          {view === 'home' && (
            <HomePage
              levels={levels}
              onStartLearning={() => (user ? handleNavigate('dashboard') : handleOpenAuth('register'))}
              onSelectLevel={handleSelectLevel}
              onNavigate={handleNavigate}
              onOpenAuth={handleOpenAuth}
            />
          )}

          {view === 'curriculum' && (
            <CurriculumView
              levels={levels}
              lessons={lessons}
              audioTracks={audioTracks}
              initialLevel={selectedLevel}
              onOpenLesson={handleOpenLesson}
            />
          )}

          {view === 'lesson' && (
            <LessonView
              lessonId={activeLessonId}
              user={user}
              isCompleted={Boolean(dashboard?.completedLessonIds.includes(activeLessonId))}
              masteredVocabIds={dashboard?.masteredVocabIds || []}
              prevLessonId={prevLessonId}
              nextLessonId={nextLessonId}
              onBack={() => handleNavigate('curriculum')}
              onOpenLesson={handleOpenLesson}
              onRequireAuth={() => handleOpenAuth('login')}
              onOpenTutorWithLesson={(lesson) => {
                setTutorLesson(lesson);
                handleNavigate('ai-tutor');
              }}
              onProgressUpdated={async (msg) => {
                await Promise.all([loadDashboard(), loadCurriculum()]);
                if (msg) notify(msg);
              }}
            />
          )}

          {view === 'ai-tutor' && (
            <AITutorView
              user={user}
              contextLesson={tutorLesson}
              onClearContextLesson={() => setTutorLesson(null)}
              onRequireAuth={() => handleOpenAuth('login')}
              onNotify={notify}
            />
          )}

          {view === 'exams' && (
            <ExamsView
              user={user}
              dashboard={dashboard}
              onRequireAuth={() => handleOpenAuth('login')}
              onExamCompleted={async () => {
                await loadDashboard();
                notify('Imtihon natijalari saqlandi.');
              }}
            />
          )}

          {view === 'verify' && <VerifyCertView initialCertId={verifyParam} />}

          {view === 'dashboard' && dashboard && (
            <DashboardView
              data={dashboard}
              onOpenLesson={handleOpenLesson}
              onSelectLevel={handleSelectLevel}
              onNavigate={handleNavigate}
              onLogout={handleLogout}
            />
          )}

          {view === 'admin' && (
            <AdminDashboard
              user={user}
              onOpenAdminAuth={() => handleOpenAuth('admin')}
              onDataChanged={loadCurriculum}
              onNotify={notify}
            />
          )}
        </main>

        <AuthModal
          open={authModalOpen}
          initialMode={authMode}
          onClose={() => setAuthModalOpen(false)}
          onAuthenticated={handleAuthenticated}
        />

        {toast && (
          <div
            role="status"
            className="fixed bottom-6 right-6 z-50 max-w-sm bg-[#0B1F3A] text-white text-sm font-medium px-5 py-3 rounded-lg shadow-xl border border-white/10 animate-fade-in"
          >
            {toast}
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}
