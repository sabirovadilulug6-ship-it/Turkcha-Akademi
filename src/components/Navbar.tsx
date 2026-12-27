import { ArrowRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../lib/i18n';
import type { ThemeId } from '../lib/themes';
import type { UserProfile } from '../types/academy';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeSwitcher } from './ThemeSwitcher';

export type AppView =
  | 'home'
  | 'curriculum'
  | 'lesson'
  | 'ai-tutor'
  | 'exams'
  | 'verify'
  | 'dashboard'
  | 'admin-account'
  | 'admin';

interface NavbarProps {
  activeView: AppView;
  user: UserProfile | null;
  theme: ThemeId;
  onSelectTheme: (theme: ThemeId) => void;
  onNavigate: (view: AppView) => void;
  onOpenAuth: (mode: 'login' | 'register' | 'admin') => void;
}

export function Navbar({
  activeView,
  user,
  theme,
  onSelectTheme,
  onNavigate,
  onOpenAuth,
}: NavbarProps) {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ id: AppView; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'curriculum', label: t.nav.curriculum },
    { id: 'ai-tutor', label: t.nav.aiTutor },
    { id: 'exams', label: t.nav.exams },
    { id: 'verify', label: t.nav.verify },
  ];

  const handleNav = (view: AppView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 site-header backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Single display wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-2xl font-semibold tracking-tight text-[#C47F6D] whitespace-nowrap shrink-0 cursor-pointer"
        >
          TA<span className="text-[#2C221E]">.</span>
          <span className="ml-2 text-base font-medium tracking-normal text-[#2C221E] hidden sm:inline">
            Türkçe Akademi
          </span>
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-7 text-[13px] font-medium text-[#6B5E56] min-w-0">
          {navItems.map((item) => {
            const isActive =
              activeView === item.id || (item.id === 'curriculum' && activeView === 'lesson');
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive ? 'text-[#2C221E] font-semibold' : 'hover:text-[#2C221E]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-[#C47F6D] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language switcher + Theme switcher + primary action button */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <LanguageSwitcher />
          <ThemeSwitcher theme={theme} onSelectTheme={onSelectTheme} />
          {user ? (
            user.role === 'admin' ? (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleNav('admin-account')}
                  className={`relative px-2 py-1 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeView === 'admin-account'
                      ? 'text-[#2C221E] font-semibold'
                      : 'text-[#6B5E56] hover:text-[#2C221E]'
                  }`}
                >
                  {t.nav.myAccount}
                  {activeView === 'admin-account' && (
                    <span className="absolute left-2 right-2 -bottom-1 h-[1.5px] bg-[#C47F6D] rounded-full" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('admin')}
                  className="inline-flex items-center gap-1.5 px-4 xl:px-5 py-2.5 text-[13px] font-medium text-white bg-[#4D4B3B] rounded-full hover:bg-[#3B392C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.nav.adminPanel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => handleNav('dashboard')}
                className="inline-flex items-center gap-1.5 px-4 xl:px-5 py-2.5 text-[13px] font-medium text-white bg-[#4D4B3B] rounded-full hover:bg-[#3B392C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.nav.cabinet}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )
          ) : (
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="inline-flex items-center gap-1.5 px-4 xl:px-5 py-2.5 text-[13px] font-medium text-white bg-[#C47F6D] rounded-full hover:bg-[#A96857] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.login}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Mobile/Tablet language switcher + theme switcher + menu button */}
        <div className="lg:hidden flex items-center gap-1.5 shrink-0">
          <LanguageSwitcher compact />
          <ThemeSwitcher theme={theme} onSelectTheme={onSelectTheme} compact />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={t.nav.openMenu}
            className="p-2 text-[#2C221E] rounded-full hover:bg-[#ECE4DC]/60 transition-colors shrink-0 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile/Tablet Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FBF8F5] border-t border-[#ECE4DC] px-4 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive =
              activeView === item.id || (item.id === 'curriculum' && activeView === 'lesson');
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#F1D8CE]/70 text-[#2C221E]'
                    : 'text-[#6B5E56] hover:bg-[#ECE4DC]/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-3 border-t border-[#ECE4DC] flex flex-col gap-2">
            {user ? (
              <>
                {user.role === 'admin' && (
                  <button
                    type="button"
                    onClick={() => handleNav('admin-account')}
                    className="w-full py-2.5 text-sm font-medium text-white bg-[#4D4B3B] rounded-full cursor-pointer"
                  >
                    {t.nav.adminAccountMobile}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleNav('dashboard')}
                  className={`w-full py-2.5 text-sm font-medium rounded-full cursor-pointer ${
                    user.role === 'admin'
                      ? 'text-[#2C221E] border border-[#D9DACF]'
                      : 'text-white bg-[#4D4B3B]'
                  }`}
                >
                  {t.nav.dashboardMobile}
                </button>
                {user.role === 'admin' && (
                  <button
                    type="button"
                    onClick={() => handleNav('admin')}
                    className="w-full py-2.5 text-sm font-medium text-[#2C221E] border border-[#D9DACF] rounded-full cursor-pointer"
                  >
                    {t.nav.adminManageMobile}
                  </button>
                )}
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('login');
                }}
                className="w-full py-2.5 text-sm font-medium text-white bg-[#C47F6D] rounded-full cursor-pointer"
              >
                {t.nav.loginRegisterMobile}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
