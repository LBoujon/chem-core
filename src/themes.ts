export type CoreThemeMode = 'dark' | 'light' | 'system';

export type ThemePalette = {
  accent?: string;
  side?: string;
  soft?: string;
  ink?: string;
  line?: string;
};

export type CustomThemes = {
  dark: ThemePalette;
  light: ThemePalette;
};

export interface ThemePreset {
  id: string;
  nameEs: string;
  nameEn: string;
  palette: ThemePalette;
}

/** Shared dark presets (excluding each app's own default indigo preset label). */
export const SHARED_DARK_THEME_PRESETS: ThemePreset[] = [
  {
    id: 'obsidian-oled',
    nameEs: 'Obsidian OLED',
    nameEn: 'Obsidian OLED',
    palette: { side: '#0b0d12', soft: '#141720', ink: '#f1f5f9', line: '#232836', accent: '#7c3aed' },
  },
  {
    id: 'arctic-nord',
    nameEs: 'Nord Ártico',
    nameEn: 'Arctic Nord',
    palette: { side: '#2e3440', soft: '#3b4252', ink: '#eceff4', line: '#4c566a', accent: '#88c0d0' },
  },
  {
    id: 'emerald-lab',
    nameEs: 'Esmeralda Lab',
    nameEn: 'Emerald Lab',
    palette: { side: '#111917', soft: '#1a2623', ink: '#ecfdf5', line: '#293c36', accent: '#34d399' },
  },
  {
    id: 'radical-amber',
    nameEs: 'Ámbar Radical',
    nameEn: 'Radical Amber',
    palette: { side: '#1a1512', soft: '#261f1a', ink: '#fef3c7', line: '#3b3028', accent: '#f59e0b' },
  },
  {
    id: 'coral-abyss',
    nameEs: 'Coral Abisal',
    nameEn: 'Abyssal Coral',
    palette: { side: '#161215', soft: '#211b20', ink: '#fdf2f8', line: '#382c34', accent: '#fb7185' },
  },
];

/** Shared light presets (excluding each app's own default light preset label). */
export const SHARED_LIGHT_THEME_PRESETS: ThemePreset[] = [
  {
    id: 'obsidian-light',
    nameEs: 'Obsidian Claro',
    nameEn: 'Obsidian Light',
    palette: { side: '#ececf3', soft: '#e0e0ec', ink: '#1f1f26', line: '#cccce0', accent: '#7c3aed' },
  },
  {
    id: 'graphite-editorial',
    nameEs: 'Grafito Editorial',
    nameEn: 'Editorial Graphite',
    palette: { side: '#ededf0', soft: '#e2e2e7', ink: '#18181b', line: '#ceced6', accent: '#52525b' },
  },
  {
    id: 'mint-lab',
    nameEs: 'Menta Lab',
    nameEn: 'Mint Lab',
    palette: { side: '#eaf4f0', soft: '#dcece5', ink: '#132a23', line: '#bfd9ce', accent: '#0d9488' },
  },
  {
    id: 'warm-paper',
    nameEs: 'Papel Cálido',
    nameEn: 'Warm Paper',
    palette: { side: '#f2ece1', soft: '#e7dfd0', ink: '#292524', line: '#d5cab7', accent: '#c2410c' },
  },
  {
    id: 'strawberry-pastel',
    nameEs: 'Fresa Pastel',
    nameEn: 'Strawberry Pastel',
    palette: { side: '#fff7f9', soft: '#fdecef', ink: '#3a1c26', line: '#f3cfd9', accent: '#e14d7b' },
  },
];

export const DARK_DEFAULTS: Required<ThemePalette> = {
  accent: '#818cf8',
  side: '#171b24',
  soft: '#212735',
  ink: '#e7e9f1',
  line: '#343746',
};

export const LIGHT_DEFAULTS: Required<ThemePalette> = {
  accent: '#5d6ee5',
  side: '#eef1f6',
  soft: '#e2e7f0',
  ink: '#1e2534',
  line: '#cfd6e3',
};

export function resolveEffectiveTheme(mode: CoreThemeMode): 'dark' | 'light' {
  if (mode === 'system') {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark';
  }
  return mode;
}

const LEGACY_LIGHT_PRESET_MAP: Array<{ old: Required<ThemePalette>; next: Required<ThemePalette> }> = [
  {
    old: { side: '#f6f6f9', soft: '#ededf4', ink: '#222226', line: '#e0e0e8', accent: '#7c3aed' },
    next: { side: '#ececf3', soft: '#e0e0ec', ink: '#1f1f26', line: '#cccce0', accent: '#7c3aed' },
  },
  {
    old: { side: '#fafafa', soft: '#f1f1f4', ink: '#18181b', line: '#e4e4e7', accent: '#52525b' },
    next: { side: '#ededf0', soft: '#e2e2e7', ink: '#18181b', line: '#ceced6', accent: '#52525b' },
  },
  {
    old: { side: '#ffffff', soft: '#f0f7f4', ink: '#162c25', line: '#d4e6de', accent: '#0d9488' },
    next: { side: '#eaf4f0', soft: '#dcece5', ink: '#132a23', line: '#bfd9ce', accent: '#0d9488' },
  },
  {
    old: { side: '#fbf9f5', soft: '#f3efe6', ink: '#292524', line: '#e4ddd0', accent: '#c2410c' },
    next: { side: '#f2ece1', soft: '#e7dfd0', ink: '#292524', line: '#d5cab7', accent: '#c2410c' },
  },
  {
    old: { side: '#f9e9ee', soft: '#f2d9e1', ink: '#3a1c26', line: '#e3bcc8', accent: '#e14d7b' },
    next: { side: '#fff7f9', soft: '#fdecef', ink: '#3a1c26', line: '#f3cfd9', accent: '#e14d7b' },
  },
];

export function getResolvedPalette(
  mode: 'dark' | 'light',
  custom: CustomThemes,
  overrideDefaults?: Required<ThemePalette>,
): Required<ThemePalette> {
  const base = overrideDefaults ?? (mode === 'dark' ? DARK_DEFAULTS : LIGHT_DEFAULTS);
  let ov = custom[mode] ?? {};
  if (mode === 'light') {
    const legacy = LEGACY_LIGHT_PRESET_MAP.find(
      (entry) =>
        ov.side === entry.old.side &&
        ov.soft === entry.old.soft &&
        ov.ink === entry.old.ink &&
        ov.line === entry.old.line &&
        ov.accent === entry.old.accent,
    );
    if (legacy) ov = legacy.next;
  }
  return {
    accent: ov.accent || base.accent,
    side: ov.side || base.side,
    soft: ov.soft || base.soft,
    ink: ov.ink || base.ink,
    line: ov.line || base.line,
  };
}
