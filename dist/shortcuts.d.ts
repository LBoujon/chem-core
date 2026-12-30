export interface ShortcutNormalizeOptions {
    /** Allow Space (' ') as a standalone shortcut key (default: true). */
    allowSpace?: boolean;
    /** Disallow bare '?' so it can stay reserved for the shortcuts help modal (default: true). */
    reserveQuestionMark?: boolean;
}
/** Normalizes a stored or user-entered shortcut string (e.g. "shift+h", "ctrl+k", " "). */
export declare function normalizeShortcutKey(raw: string, options?: ShortcutNormalizeOptions): string | null;
/**
 * Converts a DOM KeyboardEvent into a canonical shortcut combo string, or null if ignorable.
 * Handles AltGraph on Spanish/ISO layouts so symbols like '[' and ']' do not pick up synthetic ctrl+alt.
 */
export declare function normalizeKeyEvent(e: Pick<KeyboardEvent, 'key' | 'code' | 'ctrlKey' | 'metaKey' | 'altKey' | 'shiftKey'> & {
    getModifierState?: (key: string) => boolean;
}, options?: ShortcutNormalizeOptions): string | null;
/** Human-readable display label for a canonical shortcut string. */
export declare function formatShortcutKey(key: string, separator?: string): string;
/** Rebinds an action to rawKey, swapping with any conflicting action instead of silently unbinding it. */
export declare function rebindShortcut<TAction extends string>(current: Record<TAction, string>, actions: readonly TAction[], action: TAction, rawKey: string, options?: ShortcutNormalizeOptions): Record<TAction, string>;
/** Sanitizes a persisted shortcut map against a known catalog of actions & defaults. */
export declare function sanitizeShortcutMap<TAction extends string>(raw: unknown, actions: readonly TAction[], defaults: Record<TAction, string>, options?: ShortcutNormalizeOptions): Record<TAction, string>;
