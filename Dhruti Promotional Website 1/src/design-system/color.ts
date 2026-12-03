/**
 * Colour maths for the palette resolver.
 *
 * Deliberately dependency-free and pure: resolve() runs on every appearance
 * change and is unit-tested across all 100 theme x palette combinations, so it
 * cannot afford a library or any hidden state.
 */

export type RGB = { r: number; g: number; b: number };
export type HSL = { h: number; s: number; l: number };

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

export function hexToRgb(hex: string): RGB {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  return {
    r: parseInt(full.slice(0, 2), 16) / 255,
    g: parseInt(full.slice(2, 4), 16) / 255,
    b: parseInt(full.slice(4, 6), 16) / 255,
  };
}

export function rgbToHex({ r, g, b }: RGB): string {
  const c = (v: number) =>
    Math.round(clamp(v) * 255).toString(16).padStart(2, '0');
  return `#${c(r)}${c(g)}${c(b)}`;
}

export function rgbToHsl({ r, g, b }: RGB): HSL {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return { h: 0, s: 0, l };
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h: number;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return { h: h * 360, s, l };
}

export function hslToRgb({ h, s, l }: HSL): RGB {
  const hue = ((h % 360) + 360) % 360 / 360;
  if (s === 0) return { r: l, g: l, b: l };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const channel = (t: number) => {
    let v = t;
    if (v < 0) v += 1;
    if (v > 1) v -= 1;
    if (v < 1 / 6) return p + (q - p) * 6 * v;
    if (v < 1 / 2) return q;
    if (v < 2 / 3) return p + (q - p) * (2 / 3 - v) * 6;
    return p;
  };
  return { r: channel(hue + 1 / 3), g: channel(hue), b: channel(hue - 1 / 3) };
}

export const hexToHsl = (hex: string) => rgbToHsl(hexToRgb(hex));
export const hslToHex = (hsl: HSL) => rgbToHex(hslToRgb(hsl));

/** WCAG 2.1 relative luminance. */
export function luminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const lin = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** WCAG 2.1 contrast ratio, 1–21. */
export function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export function mix(a: string, b: string, t: number): string {
  const x = hexToRgb(a);
  const y = hexToRgb(b);
  return rgbToHex({
    r: x.r + (y.r - x.r) * t,
    g: x.g + (y.g - x.g) * t,
    b: x.b + (y.b - x.b) * t,
  });
}

export function rotateHue(hex: string, degrees: number): string {
  const hsl = hexToHsl(hex);
  return hslToHex({ ...hsl, h: hsl.h + degrees });
}

export function withSaturation(hex: string, factor: number): string {
  const hsl = hexToHsl(hex);
  return hslToHex({ ...hsl, s: clamp(hsl.s * factor) });
}

export function setLightness(hex: string, l: number): string {
  const hsl = hexToHsl(hex);
  return hslToHex({ ...hsl, l: clamp(l) });
}

/**
 * Push `fg` toward white or black — whichever direction actually increases
 * contrast against `bg` — until it clears `target`.
 *
 * Mixing toward an achromatic endpoint preserves hue far better than nudging
 * HSL lightness, which drifts on saturated colours. Binary search rather than a
 * fixed step so a colour is never darkened more than it needs to be: the goal
 * is the *minimum* change that makes text legible, not maximum contrast.
 */
export function ensureContrast(fg: string, bg: string, target: number): string {
  if (contrast(fg, bg) >= target) return fg;

  // Whichever endpoint can reach the target; prefer keeping the colour's own
  // direction of travel away from the background.
  const towardWhite = contrast('#ffffff', bg) >= target ? '#ffffff' : null;
  const towardBlack = contrast('#000000', bg) >= target ? '#000000' : null;

  let endpoint: string;
  if (towardWhite && towardBlack) {
    endpoint = luminance(bg) > 0.35 ? '#000000' : '#ffffff';
  } else if (towardWhite) {
    endpoint = towardWhite;
  } else if (towardBlack) {
    endpoint = towardBlack;
  } else {
    // Background is mid-grey and nothing clears the target; return the more
    // legible extreme rather than silently shipping unreadable text.
    return contrast('#ffffff', bg) >= contrast('#000000', bg) ? '#ffffff' : '#000000';
  }

  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i += 1) {
    const midpoint = (lo + hi) / 2;
    if (contrast(mix(fg, endpoint, midpoint), bg) >= target) hi = midpoint;
    else lo = midpoint;
  }
  return mix(fg, endpoint, hi);
}

/** Black or white, whichever is more legible on `bg`. */
export function onColor(bg: string): string {
  return contrast('#ffffff', bg) >= contrast('#000000', bg) ? '#ffffff' : '#000000';
}

/**
 * Makes a colour safe to use as a FILL behind text.
 *
 * A mid-lightness colour is the awkward case: neither white nor black clears
 * AA on top of it, so a button using it has no legible label whichever way you
 * go. This pushes the fill out of that dead zone, in whichever direction it is
 * already leaning, by the smallest amount that gives its text a legible option.
 */
export function ensureFillable(fill: string, target: number): string {
  const best = (c: string) => Math.max(contrast('#ffffff', c), contrast('#000000', c));
  if (best(fill) >= target) return fill;

  // Lean the way the colour already sits, so hue and character are preserved.
  const endpoint = contrast('#ffffff', fill) >= contrast('#000000', fill) ? '#000000' : '#ffffff';

  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i += 1) {
    const midpoint = (lo + hi) / 2;
    if (best(mix(fill, endpoint, midpoint)) >= target) hi = midpoint;
    else lo = midpoint;
  }
  return mix(fill, endpoint, hi);
}

/** An rgb(...) string with alpha, for borders and washes. */
export function alpha(hex: string, a: number): string {
  const { r, g, b } = hexToRgb(hex);
  const c = (v: number) => Math.round(clamp(v) * 255);
  return `rgb(${c(r)} ${c(g)} ${c(b)} / ${a})`;
}

/**
 * Nudges `fill` away from `other` in lightness so the two read as different
 * roles, without dropping below `minOnBg` against the ground.
 *
 * Needed because text and accent are seeded from the same palette hue: on a
 * light theme both resolve to a dark version of it, and an accent that matches
 * body text has stopped being an accent. Returns the original when no candidate
 * satisfies both constraints, so contrast is never traded away for separation.
 */
export function separateFrom(
  fill: string,
  other: string,
  bg: string,
  minSeparation: number,
  minOnBg: number,
): string {
  if (contrast(fill, other) >= minSeparation) return fill;
  for (let t = 0.05; t <= 0.7; t += 0.05) {
    const candidate = mix(fill, bg, t);
    if (contrast(candidate, bg) >= minOnBg && contrast(candidate, other) >= minSeparation) {
      return candidate;
    }
  }
  return fill;
}
