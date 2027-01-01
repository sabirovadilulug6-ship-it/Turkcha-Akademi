import { Check, ChevronDown, Globe } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LANGUAGE_OPTIONS, useLanguage } from '../lib/i18n';

interface LanguageSwitcherProps {
  compact?: boolean;
}

export function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { lang, setLang, t, currentLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={t.lang.ariaLabel}
        title={`${t.lang.buttonLabel}: ${currentLanguage.nativeName}`}
        className={`inline-flex items-center gap-1.5 border border-[#E2E8F0] bg-[#F2F6FC] hover:border-[#7A1216] text-[#0F172A] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
          compact ? 'px-2.5 py-2 text-xs font-bold' : 'px-3.5 py-2 text-xs font-bold'
        }`}
      >
        <Globe className="w-3.5 h-3.5 brand-accent-text shrink-0" />
        <span className="tracking-wide tabular-nums">{currentLanguage.code}</span>
        {!compact && <ChevronDown className="w-3 h-3 text-[#64748B] shrink-0" />}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-60 bg-white border border-[#E2E8F0] rounded-2xl shadow-xl p-1.5 z-50 anim-dropdown max-h-[75vh] overflow-y-auto"
        >
          <p className="px-3 pt-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
            {t.lang.menuTitle}
          </p>
          <div className="space-y-0.5">
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = opt.id === lang;
              return (
                <button
                  type="button"
                  role="menuitem"
                  key={opt.id}
                  onClick={() => {
                    setLang(opt.id);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                    active ? 'bg-[#F2F6FC]' : 'hover:bg-[#F8FAFC]'
                  }`}
                >
                  <span className="w-9 h-7 rounded-lg border border-[#E2E8F0] bg-white text-[10px] font-bold tracking-wider text-[#0F172A] flex items-center justify-center shrink-0 tabular-nums">
                    {opt.code}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-xs font-semibold text-[#0F172A] leading-tight truncate">
                      {opt.nativeName}
                    </span>
                  </span>
                  {active && <Check className="w-4 h-4 theme-accent-icon shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
