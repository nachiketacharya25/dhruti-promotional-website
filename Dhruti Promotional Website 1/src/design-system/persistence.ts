import type { Appearance, FontId, PaletteId, ThemeId } from './types';
import { THEMES, DEFAULT_THEME } from './themes';
import { PALETTES, DEFAULT_PALETTE } from './palettes';
import { FONTS, DEFAULT_FONT } from './fonts';

export const STORAGE_KEY = 'dhruti:appearance';

export const DEFAULT_APPEARANCE: Appearance = {
  font: DEFAULT_FONT,
  theme: DEFAULT_THEME,
  palette: DEFAULT_PALETTE,
};

const THEME_IDS = THEMES.map((t) => t.id) as readonly string[];
const PALETTE_IDS = PALETTES.map((p) => p.id) as readonly string[];
const FONT_IDS = FONTS.map((f) => f.id) as readonly string[];

/**
 * Stored ids are validated against the live registries, not merely defaulted
 * when absent.
 *
 * Theme ids change as directions are added and renamed, so a returning visitor
 * can hold a selection that no longer exists. Trusting it produced an undefined
 * theme and a crash on the first property read. Anything unrecognised falls
 * back to the default for that axis alone, so a stale theme does not also
 * discard a still-valid palette or font.
 */
function valid<T extends string>(value: unknown, allowed: readonly string[], fallback: T): T {
  return typeof value === 'string' && allowed.includes(value) ? (value as T) : fallback;
}

/** Never throws: private mode and blocked site data both make this unavailable. */
export function readAppearance(): Appearance {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_APPEARANCE;
    const parsed = JSON.parse(raw) as Partial<Appearance>;
    return {
      font: valid<FontId>(parsed.font, FONT_IDS, DEFAULT_APPEARANCE.font),
      theme: valid<ThemeId>(parsed.theme, THEME_IDS, DEFAULT_APPEARANCE.theme),
      palette: valid<PaletteId>(parsed.palette, PALETTE_IDS, DEFAULT_APPEARANCE.palette),
    };
  } catch {
    return DEFAULT_APPEARANCE;
  }
}

export function writeAppearance(value: Appearance): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    /* Storage unavailable — the selection still applies for this session. */
  }
}

const DARK_THEMES = THEMES.filter((t) => t.polarity === 'dark').map((t) => t.id);

/**
 * The attributes the server renders on <html>.
 *
 * Rendering the defaults rather than nothing means the static HTML already
 * describes a valid appearance: a first-time visitor's markup matches what
 * React hydrates, and a visitor with JavaScript disabled still gets the shipped
 * identity instead of an unstyled page.
 */
export const DEFAULT_HTML_ATTRS = {
  'data-theme': DEFAULT_THEME,
  'data-palette': DEFAULT_PALETTE,
  'data-font': DEFAULT_FONT,
  'data-polarity': DARK_THEMES.includes(DEFAULT_THEME) ? 'dark' : 'light',
} as const;

/**
 * Runs blocking in <head>, before first paint.
 *
 * Colours live in a generated stylesheet keyed on these attributes, so setting
 * them here is enough — there is no colour maths on the client and no flash of
 * the default palette before hydration. Without this, every returning visitor
 * would see Editorial Dark for a frame before their own choice applied.
 *
 * The dark-theme list is injected from THEMES rather than hard-coded, so it
 * cannot drift out of sync with the theme definitions.
 */
export const PRE_PAINT_SCRIPT = `(function(){try{
var d=${JSON.stringify(DARK_THEMES)},r=document.documentElement,
T=${JSON.stringify(THEME_IDS)},P=${JSON.stringify(PALETTE_IDS)},F=${JSON.stringify(FONT_IDS)},
s=localStorage.getItem(${JSON.stringify(STORAGE_KEY)});
var a=s?JSON.parse(s):null;
var v=function(x,l,f){return l.indexOf(x)>-1?x:f};
var t=v(a&&a.theme,T,${JSON.stringify(DEFAULT_THEME)});
r.dataset.theme=t;
r.dataset.palette=v(a&&a.palette,P,${JSON.stringify(DEFAULT_PALETTE)});
r.dataset.font=v(a&&a.font,F,${JSON.stringify(DEFAULT_FONT)});
r.dataset.polarity=d.indexOf(t)>-1?'dark':'light';
}catch(e){}})();`;
