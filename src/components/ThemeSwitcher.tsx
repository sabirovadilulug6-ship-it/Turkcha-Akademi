import { Check, Palette } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../lib/i18n';
import { THEME_OPTIONS, type ThemeId } from '../lib/themes';

interface ThemeSwitcherProps {
  theme: ThemeId;
  onSelectTheme: (next: ThemeId) => void;
  compact?: boolean;
}

export function ThemeSwitcher({ theme, onSelectTheme, compact = false }: ThemeSwitcherProps) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const current = THEME_OPTIONS.find((opt) => opt.id === theme) || THEME_OPTIONS[0]!;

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
        aria-label={t.theme.ariaLabel}
        title={`${t.theme.buttonLabel}: ${current.nameUz}`}
        className={`inline-flex items-center gap-2 border border-[#DED5CA] bg-white/80 hover:border-[#C47F6D] text-[#2C221E] rounded-full transition-colors cursor-pointer whitespace-nowrap ${
          compact ? 'px-2.5 py-2' : 'px-2.5 xl:px-3 py-2 text-xs font-medium'
        }`}
      >
        <span
          aria-hidden="true"
          className="w-4 h-4 rounded-full border border-black/15 shrink-0 flex items-center justify-center overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${current.bg} 45%, ${current.accent} 45%, ${current.accent} 78%, ${current.secondary} 78%)`,
          }}
        />
        {!compact && (
          <span className="hidden xl:inline-flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5 text-[#6B5E56]" />
            <span>{t.theme.buttonLabel}</span>
          </span>
        )}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2.5 w-64 bg-white border border-[#E5D8CB] rounded-2xl shadow-xl p-2 z-50 animate-fade-in"
        >
          <p className="px-3 pt-2 pb-1.5 text-[11px] font-semibold text-[#7D7067]">
            {t.theme.menuTitle}
          </p>
          <div className="space-y-1">
            {THEME_OPTIONS.map((opt) => {
              const active = opt.id === theme;
              return (
                <button
                  type="button"
                  role="menuitem"
                  key={opt.id}
                  onClick={() => {
                    onSelectTheme(opt.id);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                    active ? 'bg-[#F5EFE9]' : 'hover:bg-[#FBF8F5]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-full border border-black/15 shrink-0 shadow-xs"
                    style={{
                      background: `linear-gradient(135deg, ${opt.bg} 42%, ${opt.accent} 42%, ${opt.accent} 75%, ${opt.secondary} 75%)`,
                    }}
                  />
                  <span className="flex-1 min-w-0">
                    <span className="block text-xs font-semibold text-[#2C221E] leading-tight">
                      {opt.nameUz}
                    </span>
                    <span className="block text-[11px] text-[#7D7067] truncate mt-0.5">
                      {opt.fontLabel} · {opt.subtitleUz}
                    </span>
                  </span>
                  {active && <Check className="w-4 h-4 text-[#C47F6D] shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
