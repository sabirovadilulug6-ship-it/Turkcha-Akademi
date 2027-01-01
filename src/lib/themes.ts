export type ThemeId = 'editorial' | 'azure' | 'crimson' | 'emerald' | 'obsidian';

export interface ThemeOption {
  id: ThemeId;
  nameUz: string;
  subtitleUz: string;
  fontLabel: string;
  bg: string;
  accent: string;
  secondary: string;
}

export const THEME_STORAGE_KEY = 'turkce-akademi-theme-v5';
export const DEFAULT_THEME_ID: ThemeId = 'crimson';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'crimson',
    nameUz: 'Yoqut Qizil',
    subtitleUz: 'Sof oq, och pushti va yoqut qizil',
    fontLabel: 'Plus Jakarta Sans',
    bg: '#FCF4F4',
    accent: '#C41E3A',
    secondary: '#7A0E1E',
  },
  {
    id: 'azure',
    nameUz: 'Qirollik Moviy',
    subtitleUz: 'Sof oq, och havorang va yorqin koʻk',
    fontLabel: 'Plus Jakarta Sans',
    bg: '#F2F6FC',
    accent: '#0B63E5',
    secondary: '#063587',
  },
  {
    id: 'editorial',
    nameUz: 'Kofe & Bronza',
    subtitleUz: 'Sof oq, qaymoq va bronza jigarrang',
    fontLabel: 'Plus Jakarta Sans',
    bg: '#F8F5F1',
    accent: '#8C5A32',
    secondary: '#523118',
  },
  {
    id: 'emerald',
    nameUz: 'Zumrad Yashil',
    subtitleUz: 'Sof oq, och yalpiz va zumrad yashil',
    fontLabel: 'Plus Jakarta Sans',
    bg: '#F1F9F5',
    accent: '#059669',
    secondary: '#065F46',
  },
  {
    id: 'obsidian',
    nameUz: 'Grafit & Qora',
    subtitleUz: 'Sof oq, yengil kulrang va mat qora',
    fontLabel: 'Plus Jakarta Sans',
    bg: '#F4F5F7',
    accent: '#18181B',
    secondary: '#27272A',
  },
];

export function isValidThemeId(value: string | null | undefined): value is ThemeId {
  return THEME_OPTIONS.some((t) => t.id === value);
}

export function getStoredTheme(): ThemeId {
  if (typeof window === 'undefined') return DEFAULT_THEME_ID;
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isValidThemeId(raw) ? raw : DEFAULT_THEME_ID;
  } catch {
    return DEFAULT_THEME_ID;
  }
}

export function applyTheme(themeId: ThemeId): void {
  if (typeof document === 'undefined') return;
  const safeTheme: ThemeId = isValidThemeId(themeId) ? themeId : DEFAULT_THEME_ID;
  document.documentElement.setAttribute('data-theme', safeTheme);
  const opt = THEME_OPTIONS.find((t) => t.id === safeTheme) || THEME_OPTIONS[0]!;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, safeTheme);
  } catch {
    // ignore storage quota / privacy mode errors
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', opt.bg);
  }
}
