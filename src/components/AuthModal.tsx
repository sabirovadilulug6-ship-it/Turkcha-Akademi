import { AlertTriangle, Eye, EyeOff, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { apiRequest } from '../lib/api';
import { useLanguage } from '../lib/i18n';
import { AUTH_EXTRA_I18N } from '../lib/app-ui-i18n';
import type { LevelCode, UserProfile } from '../types/academy';

export type AuthMode = 'login' | 'register' | 'reset' | 'admin';

interface AuthModalProps {
  open: boolean;
  initialMode: AuthMode;
  onClose: () => void;
  onAuthenticated: (token: string, user: UserProfile, usedMode?: AuthMode) => void;
}

export function AuthModal({ open, initialMode, onClose, onAuthenticated }: AuthModalProps) {
  const { lang, t } = useLanguage();
  const authExtra = AUTH_EXTRA_I18N[lang];
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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
    setShowPassword(false);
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
        onAuthenticated(res.token, res.user, 'register');
      } else if (mode === 'login') {
        const res = await apiRequest<{ token: string; user: UserProfile }>('/api/auth/login', {
          method: 'POST',
          body: { email, password },
        });
        onAuthenticated(res.token, res.user, 'login');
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
          onAuthenticated(res.token, res.user, 'admin');
        } else {
          const res = await apiRequest<{ token: string; user: UserProfile }>('/api/admin/login', {
            method: 'POST',
            body: { email: email || undefined, passcode: password },
          });
          onAuthenticated(res.token, res.user, 'admin');
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : authExtra.genericError);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/55 backdrop-blur-xs p-4 anim-modal-backdrop">
      <div className="relative w-full max-w-md bg-white border border-[#E2E8F0] rounded-2xl shadow-2xl overflow-hidden anim-modal-panel">
        <div className="corp-gradient-card h-1.5 w-full" aria-hidden="true" />
        <div className="relative p-6 sm:p-8">
        <button
          onClick={onClose}
          aria-label={t.auth.close}
          className="absolute top-4 right-4 p-2 text-[#64748B] hover:text-[#0F172A] hover:bg-[#F2F6FC] rounded-full transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="font-display text-2xl font-extrabold text-[#0F172A] mb-1">
          {mode === 'login' && t.auth.titleLogin}
          {mode === 'register' && t.auth.titleRegister}
          {mode === 'reset' && t.auth.titleReset}
          {mode === 'admin' && (isFirstRunClaim ? t.auth.titleAdminClaim : t.auth.titleAdmin)}
        </h2>
        <p className="text-sm text-[#526071] mb-6">
          {mode === 'login' && t.auth.subLogin}
          {mode === 'register' && t.auth.subRegister}
          {mode === 'reset' && t.auth.subReset}
          {mode === 'admin' &&
            (isFirstRunClaim
              ? t.auth.subAdminClaim
              : isSupabaseMode
                ? t.auth.subAdminSupabase
                : t.auth.subAdminLocal)}
        </p>

        {/* Mode Switcher */}
        <div className="flex items-center gap-1 p-1 bg-[#F2F6FC] border border-[#E2E8F0] rounded-full mb-6">
          {(['login', 'register', 'admin'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setMode(tab);
                setError('');
                setInfo('');
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap cursor-pointer ${
                mode === tab
                  ? 'brand-accent-bg text-white shadow-sm'
                  : 'text-[#526071] hover:text-[#0F172A]'
              }`}
            >
              {tab === 'login' ? t.auth.tabLogin : tab === 'register' ? t.auth.tabRegister : t.auth.tabAdmin}
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-4 px-4 py-3 text-sm text-[#944237] bg-[#B85C4F]/5 border border-[#B85C4F]/20 rounded-lg">
            {error}
          </div>
        )}
        {info && (
          <div className="mb-4 px-4 py-3 text-sm text-[#2C221E] bg-[#2C221E]/5 border border-[#2C221E]/15 rounded-lg">
            {info}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {(mode === 'register' || isFirstRunClaim) && (
            <div>
              <label className="block text-xs font-medium text-[#4E423B] mb-1.5">
                {t.auth.fullName}
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={isFirstRunClaim ? 'Dilnoza Sabirova' : t.auth.fullNamePlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9CFC5] rounded-lg focus:border-[#2C221E] focus:outline-none"
              />
              {mode === 'register' && (
                <div
                  role="note"
                  className="mt-2 flex items-start gap-2 rounded-lg border border-amber-300/90 bg-amber-50/90 px-3 py-2 text-xs leading-relaxed text-amber-950"
                >
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
                  <span className="font-medium">{t.auth.fullNameCertWarning}</span>
                </div>
              )}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[#4E423B] mb-1.5">
              {t.auth.email} {mode === 'admin' && !isFirstRunClaim && !isSupabaseMode ? t.auth.optional : ''}
            </label>
            <input
              type="email"
              name="email"
              autoComplete="email"
              required={mode !== 'admin' || Boolean(isFirstRunClaim) || isSupabaseMode}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={authExtra.emailPlaceholder}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9CFC5] rounded-lg focus:border-[#2C221E] focus:outline-none"
            />
          </div>

          {mode !== 'reset' && (
            <div>
              <label className="block text-xs font-medium text-[#4E423B] mb-1.5">
                {mode === 'admin'
                  ? isFirstRunClaim
                    ? t.auth.newAdminPassword
                    : isSupabaseMode
                      ? t.auth.password
                      : t.auth.adminPassword
                  : t.auth.password}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete={mode === 'register' || isFirstRunClaim ? 'new-password' : 'current-password'}
                  required
                  minLength={mode === 'register' ? 6 : isFirstRunClaim ? 8 : 1}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-3.5 pr-11 py-2.5 text-sm bg-white border border-[#D9CFC5] rounded-lg focus:border-[#2C221E] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? t.auth.hidePassword : t.auth.showPassword}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#7D7067] hover:text-[#2C221E] rounded-md transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          {mode === 'register' && (
            <div>
              <label className="block text-xs font-medium text-[#4E423B] mb-1.5">
                {t.auth.startingLevel}
              </label>
              <select
                value={startingLevel}
                onChange={(e) => setStartingLevel(e.target.value as LevelCode)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D9CFC5] rounded-lg focus:border-[#2C221E] focus:outline-none"
              >
                <option value="A1">{t.auth.levelA1}</option>
                <option value="A2">{t.auth.levelA2}</option>
                <option value="B1">{t.auth.levelB1}</option>
                <option value="B2">{t.auth.levelB2}</option>
                <option value="C1">{t.auth.levelC1}</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 text-sm font-bold corp-pill-btn disabled:opacity-60 cursor-pointer"
          >
            {loading
              ? t.auth.loading
              : mode === 'login'
                ? t.auth.submitLogin
                : mode === 'register'
                  ? t.auth.submitRegister
                  : mode === 'reset'
                    ? t.auth.submitReset
                    : isFirstRunClaim
                      ? t.auth.submitAdminClaim
                      : t.auth.submitAdmin}
          </button>
        </form>

        {mode === 'login' && (
          <button
            type="button"
            onClick={() => setMode('reset')}
            className="mt-4 w-full text-center text-xs text-[#7D7067] hover:text-[#2C221E] transition-colors cursor-pointer"
          >
            {t.auth.forgotPassword}
          </button>
        )}
        </div>
      </div>
    </div>
  );
}
