import type { LevelCode } from '../types/academy';

export const TURKISH_LEVEL_TITLES: Record<LevelCode, string> = {
  A1: 'Başlangıç Seviyesi',
  A2: 'Temel Seviye',
  B1: 'Orta Seviye',
  B2: 'Orta Üstü Seviye',
  C1: 'İleri Seviye',
};

interface LevelImageOverlayProps {
  levelCode: LevelCode;
  titleTr?: string;
  size?: 'compact' | 'default' | 'large';
}

export function LevelImageOverlay({
  levelCode,
  titleTr,
  size = 'default',
}: LevelImageOverlayProps) {
  const turkishTitle = titleTr || TURKISH_LEVEL_TITLES[levelCode];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-end level-overlay-scrim px-3.5 pb-3 pt-11"
    >
      <span
        className={`font-display font-bold tracking-tight text-white leading-none drop-shadow-sm ${
          size === 'large'
            ? 'text-4xl sm:text-[42px]'
            : size === 'compact'
              ? 'text-2xl sm:text-3xl'
              : 'text-3xl'
        }`}
      >
        {levelCode}
      </span>
      <span
        className={`mt-1 font-semibold uppercase tracking-[0.12em] text-white/95 leading-tight drop-shadow-sm ${
          size === 'large'
            ? 'text-[11px] sm:text-xs'
            : size === 'compact'
              ? 'text-[10px]'
              : 'text-[11px]'
        }`}
      >
        {turkishTitle}
      </span>
    </div>
  );
}
