export type ThemeId =
  | 'nordic-light'
  | 'ivory-amber'
  | 'ocean-breeze'
  | 'rose-quartz'
  | 'sahara-sand'
  | 'midnight-slate'
  | 'emerald-night'
  | 'indigo-night'
  | 'crimson-velvet'
  | 'royal-plum'
  | 'obsidian-gold';

export interface AppTheme {
  id: ThemeId;
  isDark: boolean;
  swatchPrimary: string;
  swatchBg: string;
  swatchAccent: string;
}

export const APP_THEMES: AppTheme[] = [
  {
    id: 'nordic-light',
    isDark: false,
    swatchPrimary: '#0F766E',
    swatchBg: '#F6F8FA',
    swatchAccent: '#0284C7',
  },
  {
    id: 'ivory-amber',
    isDark: false,
    swatchPrimary: '#B45309',
    swatchBg: '#F7F5F0',
    swatchAccent: '#D97706',
  },
  {
    id: 'ocean-breeze',
    isDark: false,
    swatchPrimary: '#0369A1',
    swatchBg: '#F0F7FF',
    swatchAccent: '#0EA5E9',
  },
  {
    id: 'rose-quartz',
    isDark: false,
    swatchPrimary: '#BE123C',
    swatchBg: '#FDF4F6',
    swatchAccent: '#F43F5E',
  },
  {
    id: 'sahara-sand',
    isDark: false,
    swatchPrimary: '#C2410C',
    swatchBg: '#FAF4EC',
    swatchAccent: '#EA580C',
  },
  {
    id: 'midnight-slate',
    isDark: true,
    swatchPrimary: '#2DD4BF',
    swatchBg: '#0B0F17',
    swatchAccent: '#38BDF8',
  },
  {
    id: 'emerald-night',
    isDark: true,
    swatchPrimary: '#34D399',
    swatchBg: '#071311',
    swatchAccent: '#10B981',
  },
  {
    id: 'indigo-night',
    isDark: true,
    swatchPrimary: '#60A5FA',
    swatchBg: '#0B1020',
    swatchAccent: '#818CF8',
  },
  {
    id: 'crimson-velvet',
    isDark: true,
    swatchPrimary: '#FB7185',
    swatchBg: '#120A0E',
    swatchAccent: '#F43F5E',
  },
  {
    id: 'royal-plum',
    isDark: true,
    swatchPrimary: '#C084FC',
    swatchBg: '#110C1C',
    swatchAccent: '#A855F7',
  },
  {
    id: 'obsidian-gold',
    isDark: true,
    swatchPrimary: '#FBBF24',
    swatchBg: '#0C0B09',
    swatchAccent: '#F59E0B',
  },
];
