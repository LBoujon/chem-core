const MODIFIER_ONLY_KEYS = new Set([
  'Shift',
  'Control',
  'Alt',
  'Meta',
  'OS',
  'AltGraph',
  'CapsLock',
  'NumLock',
  'ScrollLock',
]);

const BLOCKED_BASE_KEYS = new Set(['Escape', 'Tab', 'Enter', 'Backspace', 'Delete']);

export interface ShortcutNormalizeOptions {
  /** Allow Space (' ') as a standalone shortcut key (default: true). */
  allowSpace?: boolean;
  /** Disallow bare '?' so it can stay reserved for the shortcuts help modal (default: true). */
  reserveQuestionMark?: boolean;
}

/** Normalizes a stored or user-entered shortcut string (e.g. "shift+h", "ctrl+k", " "). */
export function normalizeShortcutKey(
  raw: string,
  options: ShortcutNormalizeOptions = {},
): string | null {
  const { allowSpace = true, reserveQuestionMark = true } = options;
  if (raw === '') return '';
  if (raw === ' ' || raw === 'Space' || raw === 'Spacebar') {
    return allowSpace ? ' ' : null;
  }

  const parts = raw
    .split('+')
    .map((p) => p.trim())
    .filter((p, _idx, arr) => p.length > 0 || (arr.length === 1 && p === ''));

  if (parts.length === 0) return null;

  let ctrl = false;
  let alt = false;
  let shift = false;
  let base = '';

  for (const part of parts) {
    const low = part.toLowerCase();
    if (low === 'ctrl' || low === 'control' || low === 'cmd' || low === 'meta') ctrl = true;
    else if (low === 'alt' || low === 'option') alt = true;
    else if (low === 'shift') shift = true;
    else if (low === 'space' || low === 'spacebar') base = ' ';
    else base = part;
  }

  if (!base) return null;
  if (base === ' ' && !allowSpace) return null;
  if (base !== ' ') {
    if (base.length !== 1) return null;
    if (reserveQuestionMark && base === '?' && !ctrl && !alt) return null;
    base = base.toLowerCase();
  }

  const mods: string[] = [];
  if (ctrl) mods.push('ctrl');
  if (alt) mods.push('alt');
  if (shift) mods.push('shift');

  return mods.length > 0 ? `${mods.join('+')}+${base === ' ' ? 'space' : base}` : base;
}

/**
 * Converts a DOM KeyboardEvent into a canonical shortcut combo string, or null if ignorable.
 * Handles AltGraph on Spanish/ISO layouts so symbols like '[' and ']' do not pick up synthetic ctrl+alt.
 */
export function normalizeKeyEvent(
  e: Pick<KeyboardEvent, 'key' | 'code' | 'ctrlKey' | 'metaKey' | 'altKey' | 'shiftKey'> & {
    getModifierState?: (key: string) => boolean;
  },
  options: ShortcutNormalizeOptions = {},
): string | null {
  const { allowSpace = true, reserveQuestionMark = true } = options;
  if (MODIFIER_ONLY_KEYS.has(e.key) || BLOCKED_BASE_KEYS.has(e.key)) return null;

  const isAltGraph = typeof e.getModifierState === 'function' && e.getModifierState('AltGraph');
  const ctrl = e.ctrlKey || e.metaKey;
  const alt = e.altKey;
  const shift = e.shiftKey;

  let base: string | null = null;
  if (e.key === ' ' || e.code === 'Space') {
    if (!allowSpace) return null;
    base = ' ';
  } else if (e.key.length === 1) {
    base = e.key.toLowerCase();
  } else {
    return null;
  }

  if (reserveQuestionMark && base === '?' && !ctrl && !alt) return null;

  const isAlphaNumOrSpace = base === ' ' || /^[a-z0-9]$/i.test(base);
  const treatAsPlainSymbol = isAltGraph && !isAlphaNumOrSpace;
  const includeCtrl = treatAsPlainSymbol ? false : ctrl;
  const includeAlt = treatAsPlainSymbol ? false : alt;
  const includeShift = shift && isAlphaNumOrSpace;

  const mods: string[] = [];
  if (includeCtrl) mods.push('ctrl');
  if (includeAlt) mods.push('alt');
  if (includeShift) mods.push('shift');

  if (mods.length > 0) {
    return `${mods.join('+')}+${base === ' ' ? 'space' : base}`;
  }
  return base;
}

/** Human-readable display label for a canonical shortcut string. */
export function formatShortcutKey(key: string, separator = '+'): string {
  if (!key) return '';
  if (key === ' ') return 'Space';
  if (!key.includes('+')) {
    return key.length === 1 && /^[a-z]$/i.test(key) ? key.toUpperCase() : key;
  }
  return key
    .split('+')
    .map((part) => {
      if (part === 'ctrl') return 'Ctrl';
      if (part === 'alt') return 'Alt';
      if (part === 'shift') return 'Shift';
      if (part === 'space') return 'Space';
      return part.length === 1 ? part.toUpperCase() : part[0].toUpperCase() + part.slice(1);
    })
    .join(separator);
}

/** Rebinds an action to rawKey, swapping with any conflicting action instead of silently unbinding it. */
export function rebindShortcut<TAction extends string>(
  current: Record<TAction, string>,
  actions: readonly TAction[],
  action: TAction,
  rawKey: string,
  options?: ShortcutNormalizeOptions,
): Record<TAction, string> {
  if (rawKey === '') {
    return { ...current, [action]: '' };
  }
  const key = normalizeShortcutKey(rawKey, options);
  if (key === null) return current;
  const next = { ...current };
  const prevKey = current[action] ?? '';
  for (const other of actions) {
    if (other !== action && next[other] === key) {
      next[other] = prevKey;
    }
  }
  next[action] = key;
  return next;
}

/** Sanitizes a persisted shortcut map against a known catalog of actions & defaults. */
export function sanitizeShortcutMap<TAction extends string>(
  raw: unknown,
  actions: readonly TAction[],
  defaults: Record<TAction, string>,
  options?: ShortcutNormalizeOptions,
): Record<TAction, string> {
  const result = { ...defaults };
  if (!raw || typeof raw !== 'object') return result;
  const src = raw as Record<string, unknown>;
  const used = new Set<string>();

  for (const action of actions) {
    if (typeof src[action] !== 'string') continue;
    const rawVal = src[action] as string;
    if (rawVal === '') {
      result[action] = '';
      continue;
    }
    const candidate = normalizeShortcutKey(rawVal, options);
    if (candidate !== null && candidate !== '' && !used.has(candidate)) {
      result[action] = candidate;
      used.add(candidate);
    }
  }

  for (const action of actions) {
    if (typeof src[action] === 'string') continue;
    const def = defaults[action];
    result[action] = def && !used.has(def) ? def : '';
    if (result[action]) used.add(result[action]);
  }

  return result;
}
