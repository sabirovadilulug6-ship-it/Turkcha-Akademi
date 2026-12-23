import { X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { apiRequest } from '../lib/api';
import type { LevelCode, UserProfile } from '../types/academy';

export type AuthMode = 'login' | 'register' | 'reset' | 'admin';

interface AuthModalProps {
  open: boolean;
  initialMode: AuthMode;
  onClose: () => void;
  onAuthenticated: (token: string, user: UserProfile) => void;
}

export function AuthModal({ open, initialMode, onClose, onAuthenticated }: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [startingLevel, setStartingLevel] = useState<LevelCode>('A1');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [adminStatus, setAdminStatus] = useState<{
    envConfigured: boolean;
    claimed: boolean;
    storageMode?: 'supabase' | 'local_server_store';
  } | null>(null);

  useEffect(() => {
    setMode(initialMode);
    setError('');
    setInfo('');
  }, [initialMode, open]);

  useEffect(() => {
    if (!open || mode !== 'admin') return;
    apiRequest<{
      envConfigured: boolean;
      claimed: boolean;
      storageMode?: 'supabase' | 'local_server_store';
    }>('/api/admin/bootstrap-status')
      .then(setAdminStatus)
      .catch(() => setAdminStatus(null));
  }, [open, mode]);

  if (!open) return null;

  const isSupabaseMode = adminStatus?.storageMode === 'supabase';
  const isFirstRunClaim =
    mode === 'admin' && !isSupabaseMode && adminStatus && !adminStatus.envConfigured && !adminStatus.claimed;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setInfo('');
    setLoading(true);
    try {
      if (mode === 'register') {
        const res = await apiRequest<{ token: string; user: UserProfile }>('/api/auth/register', {
          method: 'POST',
          body: { fullName, email, password, startingLevel },
        });
        onAuthenticated(res.token, res.user);
      } else if (mode === 'login') {
        const res = await apiRequest<{ token: string; user: UserProfile }>('/api/auth/login', {
          method: 'POST',
          body: { email, password },
        });
        onAuthenticated(res.token, res.user);
      } else if (mode === 'reset') {
        const res = await apiRequest<{ message: string }>('/api/auth/password-reset-request', {
          method: 'POST',
          body: { email },
        });
        setInfo(res.message);
      } else if (mode === 'admin') {
        if (isFirstRunClaim) {
          const res = await apiRequest<{ token: string; user: UserProfile }>('/api/admin/claim', {
            method: 'POST',
            body: { fullName: fullName || 'Dilnoza Sabirova', email, password },
          });
          onAuthenticated(res.token, res.user);
        } else {
          const res = await apiRequest<{ token: string; user: UserProfile }>('/api/admin/login', {
            method: 'POST',
            body: { email: email || undefined, passcode: password },
          });
          onAuthenticated(res.token, res.user);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Amalni bajarishda xatolik.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071529]/60 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md bg-white rounded-xl border border-slate-200 shadow-2xl p-6 sm:p-8 animate-fade-in">
        <button
          onClick={onClose}
          aria-label="Yopish"
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-[#0B1F3A] rounded-lg transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-1">
          {mode === 'login' && 'Shaxsiy kabinetga kirish'}
          {mode === 'register' && 'Talaba sifatida roʻyxatdan oʻtish'}
          {mode === 'reset' && 'Parolni tiklash'}
          {mode === 'admin' && (isFirstRunClaim ? 'Administrator hisobini faollashtirish' : 'Administrator kirishi')}
        </h2>
        <p className="text-sm text-slate-500 mb-6">
          {mode === 'login' && 'Darslar, natijalar va sertifikatlaringizni davom ettiring.'}
          {mode === 'register' && 'Bepul hisob oching va A1 dan C1 gacha 50 darsni boshlang.'}
          {mode === 'reset' && 'Roʻyxatdan oʻtgan elektron pochta manzilingizni kiriting.'}
          {mode === 'admin' &&
            (isFirstRunClaim
              ? 'Birinchi marta sozlash: boshqaruv paneli uchun shaxsiy administrator parolini oʻrnating.'
              : isSupabaseMode
                ? 'Administrator huquqiga ega elektron pochta va parol bilan kiring.'
                : 'Darslar, imtihonlar va sertifikatlarni boshqarish paneli.')}
        </p>

        {/* Mode Switcher */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg mb-6">
          {(['login', 'register', 'admin'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setMode(tab);
                setError('');
                setInfo('');
              }}
              className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                mode === tab
                  ? 'bg-white text-[#0B1F3A] shadow-sm'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              {tab === 'login' ? 'Kirish' : tab === 'register' ? 'Roʻyxatdan oʻtish' : 'Admin'}
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-4 px-4 py-3 text-sm text-[#A00C24] bg-[#C8102E]/5 border border-[#C8102E]/20 rounded-lg">
            {error}
          </div>
        )}
        {info && (
          <div className="mb-4 px-4 py-3 text-sm text-[#0B1F3A] bg-[#0B1F3A]/5 border border-[#0B1F3A]/15 rounded-lg">
            {info}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {(mode === 'register' || isFirstRunClaim) && (
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Toʻliq ism-familiya
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={isFirstRunClaim ? 'Dilnoza Sabirova' : 'Masalan: Malika Karimova'}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-[#0B1F3A] focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Elektron pochta {mode === 'admin' && !isFirstRunClaim && !isSupabaseMode ? '(ixtiyoriy)' : ''}
            </label>
            <input
              type="email"
              required={mode !== 'admin' || Boolean(isFirstRunClaim) || isSupabaseMode}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ismingiz@email.com"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-[#0B1F3A] focus:outline-none"
            />
          </div>

          {mode !== 'reset' && (
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {mode === 'admin'
                  ? isFirstRunClaim
                    ? 'Yangi admin paroli (kamida 8 belgi)'
                    : isSupabaseMode
                      ? 'Parol'
                      : 'Administrator paroli'
                  : 'Parol'}
              </label>
              <input
                type="password"
                required
                minLength={mode === 'register' ? 6 : isFirstRunClaim ? 8 : 1}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-[#0B1F3A] focus:outline-none"
              />
            </div>
          )}

          {mode === 'register' && (
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Boshlangʻich darajangiz
              </label>
              <select
                value={startingLevel}
                onChange={(e) => setStartingLevel(e.target.value as LevelCode)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:border-[#0B1F3A] focus:outline-none"
              >
                <option value="A1">A1 — Boshlangʻich (Noldan)</option>
                <option value="A2">A2 — Asosiy daraja</option>
                <option value="B1">B1 — Oʻrta daraja</option>
                <option value="B2">B2 — Yuqori oʻrta</option>
                <option value="C1">C1 — Mukammal daraja</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#132D52] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {loading
              ? 'Yuklanmoqda...'
              : mode === 'login'
                ? 'Tizimga kirish'
                : mode === 'register'
                  ? 'Hisob yaratish'
                  : mode === 'reset'
                    ? 'Tiklash soʻrovini yuborish'
                    : isFirstRunClaim
                      ? 'Admin parolini oʻrnatish va kirish'
                      : 'Admin panelga kirish'}
          </button>
        </form>

        {mode === 'login' && (
          <button
            type="button"
            onClick={() => setMode('reset')}
            className="mt-4 w-full text-center text-xs text-slate-500 hover:text-[#0B1F3A] transition-colors cursor-pointer"
          >
            Parolni unutdingizmi?
          </button>
        )}
      </div>
    </div>
  );
}
