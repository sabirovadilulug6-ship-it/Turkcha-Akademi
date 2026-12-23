import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { UserProfile } from '../types/academy';

export type AppView =
  | 'home'
  | 'curriculum'
  | 'lesson'
  | 'ai-tutor'
  | 'exams'
  | 'verify'
  | 'dashboard'
  | 'admin';

interface NavbarProps {
  activeView: AppView;
  user: UserProfile | null;
  onNavigate: (view: AppView) => void;
  onOpenAuth: (mode: 'login' | 'register' | 'admin') => void;
}

const NAV_ITEMS: Array<{ id: AppView; label: string }> = [
  { id: 'home', label: 'Bosh sahifa' },
  { id: 'curriculum', label: 'Darslar' },
  { id: 'ai-tutor', label: 'AI Ustoz' },
  { id: 'exams', label: 'Imtihonlar' },
  { id: 'verify', label: 'Tekshirish' },
];

export function Navbar({ activeView, user, onNavigate, onOpenAuth }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: AppView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single display wordmark */}
        <button
          onClick={() => handleNav('home')}
          className="font-display text-xl font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap shrink-0 cursor-pointer"
        >
          TÜRKÇE AKADEMİ
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeView === item.id || (item.id === 'curriculum' && activeView === 'lesson');
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive ? 'text-[#0B1F3A] font-semibold' : 'hover:text-[#0B1F3A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-[19px] h-[2px] bg-[#C8102E]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="hidden md:flex items-center shrink-0">
          {user ? (
            <button
              onClick={() => handleNav(user.role === 'admin' ? 'admin' : 'dashboard')}
              className="px-4 py-2 text-sm font-medium text-white bg-[#0B1F3A] rounded-lg hover:bg-[#132D52] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {user.role === 'admin' ? 'Admin panel' : 'Kabinet'}
            </button>
          ) : (
            <button
              onClick={() => onOpenAuth('login')}
              className="px-4 py-2 text-sm font-medium text-white bg-[#C8102E] rounded-lg hover:bg-[#A00C24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Kirish
            </button>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Menyuni ochish"
          className="md:hidden p-2 text-[#0B1F3A] rounded-lg hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                activeView === item.id
                  ? 'bg-[#0B1F3A]/5 text-[#0B1F3A]'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            {user ? (
              <>
                <button
                  onClick={() => handleNav('dashboard')}
                  className="w-full py-2.5 text-sm font-medium text-white bg-[#0B1F3A] rounded-lg cursor-pointer"
                >
                  Shaxsiy kabinet
                </button>
                {user.role === 'admin' && (
                  <button
                    onClick={() => handleNav('admin')}
                    className="w-full py-2.5 text-sm font-medium text-[#0B1F3A] border border-slate-200 rounded-lg cursor-pointer"
                  >
                    Admin boshqaruvi
                  </button>
                )}
              </>
            ) : (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('login');
                }}
                className="w-full py-2.5 text-sm font-medium text-white bg-[#C8102E] rounded-lg cursor-pointer"
              >
                Kirish / Roʻyxatdan oʻtish
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
