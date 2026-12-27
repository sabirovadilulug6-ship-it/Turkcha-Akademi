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

export const THEME_STORAGE_KEY = 'turkce-akademi-theme-v2';
export const DEFAULT_THEME_ID: ThemeId = 'editorial';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'editorial',
    nameUz: 'Kofe & Tosh',
    subtitleUz: 'Tosh kulrang, kakao va toʻq espresso',
    fontLabel: 'Playfair & Script',
    bg: '#DEDAD5',
    accent: '#2F211B',
    secondary: '#7B685B',
  },
  {
    id: 'azure',
    nameUz: 'Moviy & Marvarid',
    subtitleUz: 'Marvarid kulrang, moviy va poʻlat koʻk',
    fontLabel: 'Playfair & Script',
    bg: '#DCE0E4',
    accent: '#547CB9',
    secondary: '#365688',
  },
  {
    id: 'crimson',
    nameUz: 'Qirmizi & Marvarid',
    subtitleUz: 'Marvarid kulrang, yoqut va bordo qizil',
    fontLabel: 'Playfair & Script',
    bg: '#DFDCDA',
    accent: '#9E1F24',
    secondary: '#5E0B0E',
  },
  {
    id: 'emerald',
    nameUz: 'Zumrad & Marvarid',
    subtitleUz: 'Marvarid kulrang, barg va toʻq zumrad',
    fontLabel: 'Playfair & Script',
    bg: '#DDE2DC',
    accent: '#1F4A23',
    secondary: '#457047',
  },
  {
    id: 'obsidian',
    nameUz: 'Qora & Marvarid',
    subtitleUz: 'Marvarid kulrang, grafit va mat qora',
    fontLabel: 'Playfair & Script',
    bg: '#DFDFDC',
    accent: '#1A1A18',
    secondary: '#3B3A36',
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
