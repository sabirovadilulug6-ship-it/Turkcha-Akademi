import { MessageCircle } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AdminAccountView } from './components/AdminAccountView';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal, type AuthMode } from './components/AuthModal';
import { CurriculumView } from './components/CurriculumView';
import { DashboardView } from './components/DashboardView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ExamsView } from './components/ExamsView';
import { FounderChatModal } from './components/FounderChatModal';
import { HomePage } from './components/HomePage';
import { LessonView } from './components/LessonView';
import { Navbar, type AppView } from './components/Navbar';
import { SiteFooter } from './components/SiteFooter';
import { VerifyCertView } from './components/VerifyCertView';
import { apiRequest, setAuthToken } from './lib/api';
import { LanguageProvider, useLanguage } from './lib/i18n';
import { applyTheme, getStoredTheme, THEME_OPTIONS, type ThemeId } from './lib/themes';
import type {
  AudioTrack,
  DashboardData,
  FounderChatStatus,
  LessonSummary,
  LevelCode,
  LevelInfo,
  UserProfile,
} from './types/academy';

const DEFAULT_FOUNDER_STATUS: FounderChatStatus = {
  isFounder: false,
  unreadCount: 0,
};

export default function App() {
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3800);
  }, []);

  const handleLanguageChanged = useCallback(
    (option: { nativeName: string }, dict: { lang: { switchedToast: string } }) => {
      notify(`${dict.lang.switchedToast} ${option.nativeName}`);
    },
    [notify]
  );

  return (
    <LanguageProvider onLanguageChanged={handleLanguageChanged}>
      <AppContent toast={toast} notify={notify} />
    </LanguageProvider>
  );
}

function AppContent({ toast, notify }: { toast: string | null; notify: (msg: string) => void }) {
  const { t } = useLanguage();
  const [view, setView] = useState<AppView>('home');
  const [levels, setLevels] = useState<LevelInfo[]>([]);
  const [lessons, setLessons] = useState<LessonSummary[]>([]);
  const [audioTracks, setAudioTracks] = useState<AudioTrack[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<LevelCode | 'ALL'>('ALL');
  const [activeLessonId, setActiveLessonId] = useState<string>('a1-01');
  const [verifyParam, setVerifyParam] = useState<string>('');

  const [user, setUser] = useState<UserProfile | null>(null);
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [founderChatOpen, setFounderChatOpen] = useState(false);
  const [founderStatus, setFounderStatus] = useState<FounderChatStatus>(DEFAULT_FOUNDER_STATUS);
  const [theme, setTheme] = useState<ThemeId>(() => getStoredTheme());
  const [schemaPending, setSchemaPending] = useState(false);
  const [recheckingSchema, setRecheckingSchema] = useState(false);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const handleSelectTheme = useCallback(
    (next: ThemeId) => {
      setTheme(next);
      applyTheme(next);
      const label = THEME_OPTIONS.find((opt) => opt.id === next)?.nameUz || next;
      notify(`${t.theme.switchedToast} ${label}`);
    },
    [notify, t.theme.switchedToast]
  );

  const loadFounderStatus = useCallback(async () => {
    try {
      const next = await apiRequest<FounderChatStatus>('/api/founder-chat/status');
      setFounderStatus(next);
    } catch {
      setFounderStatus(DEFAULT_FOUNDER_STATUS);
    }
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
      notify(t.toasts.curriculumError);
    }
  }, [notify, t.toasts.curriculumError]);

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

  const handleAuthenticated = async (token: string, nextUser: UserProfile, usedMode?: AuthMode) => {
    setAuthToken(token);
    setUser(nextUser);
    setAuthModalOpen(false);
    const effectiveMode = usedMode || authMode;
    if (nextUser.role === 'admin' && effectiveMode === 'admin') {
      setView('admin');
    } else if (nextUser.role === 'admin') {
      setView('admin-account');
    } else if (view === 'home') {
      setView('dashboard');
    }
    notify(`${t.toasts.welcome} ${nextUser.fullName}!`);
    await Promise.all([loadDashboard(), loadCurriculum(), loadFounderStatus()]);
  };

  const handleLogout = async () => {
    await apiRequest('/api/auth/logout', { method: 'POST' }).catch(() => {});
    setAuthToken(null);
    setUser(null);
    setDashboard(null);
    setFounderStatus(DEFAULT_FOUNDER_STATUS);
    setFounderChatOpen(false);
    setView('home');
    await loadCurriculum();
    notify(t.toasts.logout);
  };

  const handleNavigate = (nextView: AppView) => {
    if (nextView === 'dashboard' && !user) {
      handleOpenAuth('login');
      return;
    }
    if (nextView === 'admin-account' && (!user || user.role !== 'admin')) {
      handleOpenAuth('admin');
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
      <div className="min-h-screen flex flex-col bg-white text-[#0F172A] overflow-x-clip">
        <Navbar
          activeView={view}
          user={user}
          theme={theme}
          onSelectTheme={handleSelectTheme}
          onNavigate={handleNavigate}
          onOpenAuth={handleOpenAuth}
          onOpenFounderChat={() => setFounderChatOpen(true)}
        />

        {schemaPending && (
          <div className="bg-[#F6E5DE] border-b border-[#C47F6D]/25 px-4 py-3">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#2C221E]">
              <p>
                <strong>{t.toasts.schemaPendingTitle}</strong> {t.toasts.schemaPendingBody}
              </p>
              <button
                type="button"
                onClick={handleRecheckSchema}
                disabled={recheckingSchema}
                className="shrink-0 px-4 py-1.5 text-xs font-semibold text-white bg-[#4D4B3B] rounded-[6px] hover:bg-[#3B392C] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {recheckingSchema ? t.toasts.schemaChecking : t.toasts.schemaRecheck}
              </button>
            </div>
          </div>
        )}

        <main className="flex-1">
          <div key={view === 'lesson' ? `lesson-${activeLessonId}` : view} className="page-enter">
          {view === 'home' && (
            <HomePage
              levels={levels}
              user={user}
              dashboard={dashboard}
              onStartLearning={() => (user ? handleNavigate('dashboard') : handleOpenAuth('register'))}
              onSelectLevel={handleSelectLevel}
              onNavigate={handleNavigate}
              onOpenAuth={handleOpenAuth}
              onAuthenticated={handleAuthenticated}
              onVerifyWithId={(id) => {
                setVerifyParam(id);
                setView('verify');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenFounderChat={() => setFounderChatOpen(true)}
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
              onProgressUpdated={async (msg) => {
                await Promise.all([loadDashboard(), loadCurriculum()]);
                if (msg) notify(msg);
              }}
            />
          )}

          {view === 'exams' && (
            <ExamsView
              user={user}
              dashboard={dashboard}
              onRequireAuth={() => handleOpenAuth('login')}
              onExamCompleted={async () => {
                await loadDashboard();
                notify(t.toasts.examSaved);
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
              onOpenFounderChat={() => setFounderChatOpen(true)}
            />
          )}

          {view === 'admin-account' && (
            <AdminAccountView
              user={user}
              isFounder={founderStatus.isFounder}
              founderUnreadCount={founderStatus.unreadCount}
              onNavigate={handleNavigate}
              onOpenAdminAuth={() => handleOpenAuth('admin')}
              onOpenFounderChat={() => setFounderChatOpen(true)}
              onLogout={handleLogout}
              onNotify={notify}
            />
          )}

          {view === 'admin' && (
            <AdminDashboard
              user={user}
              isFounder={founderStatus.isFounder}
              founderUnreadCount={founderStatus.unreadCount}
              onOpenFounderChat={() => setFounderChatOpen(true)}
              onOpenAdminAuth={() => handleOpenAuth('admin')}
              onNavigate={handleNavigate}
              onDataChanged={loadCurriculum}
              onNotify={notify}
            />
          )}
          </div>
        </main>

        <SiteFooter
          levels={levels}
          onNavigate={handleNavigate}
          onSelectLevel={handleSelectLevel}
          onOpenAuth={handleOpenAuth}
          onVerifyWithId={(id) => {
            setVerifyParam(id);
            setView('verify');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenFounderChat={() => setFounderChatOpen(true)}
        />

        {/* Floating dedicated button to contact the founder */}
        <div className="fixed bottom-5 right-5 z-40">
          <span aria-hidden="true" className="anim-fab-pulse" />
          <button
            type="button"
            onClick={() => setFounderChatOpen(true)}
            className="corp-pill-btn relative inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold hover:scale-[1.03] cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">
              {founderStatus.isFounder ? t.nav.appeals : t.nav.founderContact}
            </span>
            {user && founderStatus.unreadCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.5 text-[10px] font-bold bg-white brand-accent-text rounded-full tabular-nums">
                {founderStatus.unreadCount}
              </span>
            )}
          </button>
        </div>

        <FounderChatModal
          open={founderChatOpen}
          user={user}
          status={founderStatus}
          onClose={() => setFounderChatOpen(false)}
          onRequireAuth={() => handleOpenAuth('login')}
          onStatusUpdated={setFounderStatus}
        />

        <AuthModal
          open={authModalOpen}
          initialMode={authMode}
          onClose={() => setAuthModalOpen(false)}
          onAuthenticated={handleAuthenticated}
        />

        {toast && (
          <div
            role="status"
            className="fixed bottom-20 right-5 z-50 max-w-sm corp-gradient-card text-white text-sm font-medium px-5 py-3 rounded-xl shadow-xl border border-white/15 animate-fade-in"
          >
            {toast}
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}
