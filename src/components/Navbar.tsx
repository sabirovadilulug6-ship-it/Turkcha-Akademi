import {
  ArrowRight,
  Globe,
  Instagram,
  Menu,
  Phone,
  Search,
  Send,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../lib/i18n';
import { BRAND_LOGO } from '../lib/images';
import type { ThemeId } from '../lib/themes';
import type { UserProfile } from '../types/academy';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeSwitcher } from './ThemeSwitcher';

export type AppView =
  | 'home'
  | 'curriculum'
  | 'lesson'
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
  onOpenFounderChat?: () => void;
}

export function Navbar({
  activeView,
  user,
  theme,
  onSelectTheme,
  onNavigate,
  onOpenAuth,
  onOpenFounderChat,
}: NavbarProps) {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ id: AppView; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'curriculum', label: t.nav.curriculum },
    { id: 'exams', label: t.nav.exams },
    { id: 'verify', label: t.nav.verify },
  ];

  const handleNav = (view: AppView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <>
      {/* Top Institutional Utility Bar (scrolls naturally to preserve mobile viewport) */}
      <div className="hidden md:block brand-deep-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-6 text-[11.5px] font-medium">
          <div className="flex items-center gap-5 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-white/90 whitespace-nowrap">
              <Globe className="w-3.5 h-3.5 text-white/80 shrink-0" />
              <span>A1 · A2 · B1 · B2 · C1</span>
            </span>
            <a
              href="tel:+998940885524"
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-white/80 shrink-0" />
              <span>+998 94 088 55 24</span>
            </a>
            <a
              href="https://t.me/turkdili_multilevel"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-white transition-colors whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5 text-white/80 shrink-0" />
              <span>@turkdili_multilevel</span>
            </a>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {onOpenFounderChat && (
              <button
                type="button"
                onClick={onOpenFounderChat}
                className="text-white/90 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.nav.founderContact}
              </button>
            )}
            <button
              type="button"
              onClick={() => onOpenAuth('admin')}
              className="text-white/90 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.nav.adminPanel}
            </button>
            <div className="flex items-center gap-1.5 pl-1">
              <a
                href="https://instagram.com/turkdilimultilevelkitaplari"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-5 h-5 rounded-full bg-white brand-accent-text flex items-center justify-center hover:bg-white/90 transition-colors"
              >
                <Instagram className="w-3 h-3" />
              </a>
              <a
                href="https://t.me/turkdili_multilevel"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="w-5 h-5 rounded-full bg-white brand-accent-text flex items-center justify-center hover:bg-white/90 transition-colors"
              >
                <Send className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Crisp White Navigation Bar */}
      <header className="sticky top-0 z-40 site-header backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4 xl:gap-8">
          {/* Zone 1: Academy Emblem + Crisp Serif Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer group text-left"
          >
            <img
              src={BRAND_LOGO}
              alt="Türkçe Akademi"
              referrerPolicy="no-referrer"
              className="w-10 h-10 sm:w-11 sm:h-11 object-contain shrink-0"
            />
            <span className="leading-none">
              <span className="block font-display text-lg sm:text-[21px] font-bold tracking-[0.03em] brand-accent-text uppercase">
                Türkçe
              </span>
              <span className="block text-[10px] sm:text-[10.5px] font-semibold tracking-[0.18em] text-[#2C221E] uppercase mt-0.5">
                Akademi
              </span>
            </span>
          </button>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-[12.5px] font-semibold tracking-[0.04em] uppercase text-[#0F172A] min-w-0">
            {navItems.map((item) => {
              const isActive =
                activeView === item.id || (item.id === 'curriculum' && activeView === 'lesson');
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive ? 'brand-accent-text' : 'hover-accent'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full brand-accent-bg"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language + Theme + Primary Pill CTA + Search */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <LanguageSwitcher />
            <ThemeSwitcher theme={theme} onSelectTheme={onSelectTheme} />
            {user ? (
              user.role === 'admin' ? (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleNav('admin-account')}
                    className={`relative px-2 py-1 text-[12.5px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeView === 'admin-account'
                        ? 'brand-accent-text'
                        : 'text-[#0F172A] hover-accent'
                    }`}
                  >
                    {t.nav.myAccount}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('admin')}
                    className="corp-pill-btn inline-flex items-center gap-1.5 px-4 xl:px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.05em] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.nav.adminPanel}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => handleNav('dashboard')}
                  className="corp-pill-btn inline-flex items-center gap-1.5 px-4 xl:px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.05em] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.nav.cabinet}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )
            ) : (
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="corp-pill-btn inline-flex items-center gap-1.5 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.05em] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.nav.login}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => handleNav('curriculum')}
              aria-label={t.home.searchPlaceholder}
              title={t.home.searchPlaceholder}
              className="p-2 text-[#0F172A] hover-accent rounded-full hover:bg-[#F2F6FC] transition-colors shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile/Tablet controls */}
          <div className="lg:hidden flex items-center gap-1.5 shrink-0">
            <LanguageSwitcher compact />
            <ThemeSwitcher theme={theme} onSelectTheme={onSelectTheme} compact />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={t.nav.openMenu}
              className="p-2 text-[#0F172A] rounded-full hover:bg-[#F2F6FC] transition-colors shrink-0 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Dropdown */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-[#E2E8F0] px-4 py-4 space-y-1 shadow-xl anim-mobile-drawer">
            {navItems.map((item) => {
              const isActive =
                activeView === item.id || (item.id === 'curriculum' && activeView === 'lesson');
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`block w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#7A1216]/10 brand-accent-text'
                      : 'text-[#0F172A] hover:bg-[#F2F6FC]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-3 border-t border-[#E2E8F0] flex flex-col gap-2">
              {user ? (
                <>
                  {user.role === 'admin' && (
                    <button
                      type="button"
                      onClick={() => handleNav('admin-account')}
                      className="corp-pill-btn w-full py-2.5 text-sm font-semibold cursor-pointer"
                    >
                      {t.nav.adminAccountMobile}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleNav('dashboard')}
                    className={`w-full py-2.5 text-sm font-semibold cursor-pointer ${
                      user.role === 'admin' ? 'corp-pill-outline' : 'corp-pill-btn'
                    }`}
                  >
                    {t.nav.dashboardMobile}
                  </button>
                  {user.role === 'admin' && (
                    <button
                      type="button"
                      onClick={() => handleNav('admin')}
                      className="corp-pill-outline w-full py-2.5 text-sm font-semibold cursor-pointer"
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
                  className="corp-pill-btn w-full py-2.5 text-sm font-semibold cursor-pointer"
                >
                  {t.nav.loginRegisterMobile}
                </button>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
