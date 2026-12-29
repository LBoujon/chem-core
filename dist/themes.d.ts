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
export declare const SHARED_DARK_THEME_PRESETS: ThemePreset[];
/** Shared light presets (excluding each app's own default light preset label). */
export declare const SHARED_LIGHT_THEME_PRESETS: ThemePreset[];
export declare const DARK_DEFAULTS: Required<ThemePalette>;
export declare const LIGHT_DEFAULTS: Required<ThemePalette>;
export declare function resolveEffectiveTheme(mode: CoreThemeMode): 'dark' | 'light';
export declare function getResolvedPalette(mode: 'dark' | 'light', custom: CustomThemes, overrideDefaults?: Required<ThemePalette>): Required<ThemePalette>;
