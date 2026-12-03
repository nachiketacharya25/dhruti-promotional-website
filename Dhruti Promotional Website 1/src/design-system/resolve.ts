import type { Palette, Theme, Tokens } from './types';
import {
  alpha, ensureContrast, ensureFillable, hexToHsl, hslToHex, mix,
  onColor, rotateHue, separateFrom, withSaturation,
} from './color';

/**
 * Maps a palette's seed hues into a theme's structure and emits the full
 * semantic token set.
 *
 * Contrast is enforced here rather than trusted: every text token is pushed
 * until it clears its target against the surface it actually sits on. That is
 * what makes 100 theme x palette combinations safe without hand-authoring them.
 */

/** Text targets. All sit above 4.5:1, so even small text passes WCAG AA. */
const TARGET = {
  text: 9,
  muted: 5.2,
  subtle: 4.6,
  accent: 4.6,
} as const;

export function resolve(theme: Theme, palette: Palette): Tokens {
  const { h, s: seedSat } = hexToHsl(palette.primary);
  const dark = theme.polarity === 'dark';

  // ---- ground ------------------------------------------------------------
  let bg: string;
  let surface: string;
  let surface2: string;

  if (dark) {
    // Built from HSL directly so lightness stays under control; mixing a
    // near-black with a saturated seed would lift it unpredictably.
    const l = 0.028 + theme.surfaceLift * 0.25;
    bg = hslToHex({ h, s: theme.tint * 0.45, l });
    surface = hslToHex({ h, s: theme.tint * 0.42, l: l + 0.022 + theme.surfaceLift * 0.25 });
    surface2 = hslToHex({ h, s: theme.tint * 0.38, l: l + 0.05 + theme.surfaceLift * 0.35 });
  } else {
    // A supplied paper value is the ground when the brief gave one; otherwise
    // derive a near-white that carries the palette's hue.
    bg = palette.paper ?? hslToHex({ h, s: Math.min(seedSat, 0.55) * theme.tint * 2.2, l: 0.965 });
    surface = mix(bg, '#ffffff', 0.55);
    surface2 = mix(bg, '#000000', 0.045 + theme.surfaceLift * 0.3);
  }

  // ---- text --------------------------------------------------------------
  // Seeded from the palette so text carries its hue, then forced to contrast.
  const textSeed = dark
    ? (palette.paper ?? hslToHex({ h, s: theme.tint * 0.25, l: 0.93 }))
    // theme.tint scales how much palette hue carries into body text. This was
    // a boolean gate, which pinned saturation at 0.5 on every light theme and
    // made text a saturated version of the accent hue rather than near-neutral.
    : hslToHex({ h, s: Math.min(seedSat, 0.5) * theme.tint * 2, l: 0.12 });

  const text = ensureContrast(textSeed, bg, TARGET.text);
  const muted = ensureContrast(mix(text, bg, 0.34), bg, TARGET.muted);
  const subtle = ensureContrast(mix(text, bg, 0.5), bg, TARGET.subtle);

  // ---- accents -----------------------------------------------------------
  // Always the palette's declared identity hue, never "whichever seed happens
  // to contrast best". Picking by contrast made Teal & Sand resolve to cream on
  // dark themes, which threw away the teal the palette is named for.
  // ensureContrast below lifts it into legibility while preserving the hue.
  const accentSeed = withSaturation(palette.primary, theme.chroma);
  // Two constraints, applied in order: the accent must read as text on the
  // ground, AND be usable as a button fill with legible text on top of it.
  const accentBase = ensureFillable(
    ensureContrast(accentSeed, bg, TARGET.accent),
    TARGET.accent,
  );

  // A supplied second hue is used when there is one; otherwise rotate far
  // enough to read as a distinct signal rather than a shade of the first.
  const accent2Seed = withSaturation(palette.secondary ?? rotateHue(palette.primary, 150), theme.chroma);
  const accent2 = ensureFillable(ensureContrast(accent2Seed, bg, TARGET.accent), TARGET.accent);

  // Warm, for "needs attention". Always derived — no palette supplies a third.
  const accent3Seed = withSaturation(rotateHue(palette.primary, 45), theme.chroma * 0.95);
  const accent3 = ensureFillable(ensureContrast(accent3Seed, bg, TARGET.accent), TARGET.accent);

  // Text and accent are seeded from the same hue, so on light themes both land
  // dark and the accent stops reading as one. Separate them, never at the cost
  // of the contrast floor.
  const accent = separateFrom(accentBase, text, bg, 1.45, TARGET.accent);

  // ---- lines and washes --------------------------------------------------
  // Derived from text, so they invert automatically with polarity — a white
  // overlay would be invisible on a light theme.
  const border = alpha(text, dark ? 0.14 : 0.18);
  const borderStrong = alpha(text, dark ? 0.28 : 0.34);

  return {
    '--ds-bg': bg,
    '--ds-surface': surface,
    '--ds-surface-2': surface2,

    '--ds-text': text,
    '--ds-text-muted': muted,
    '--ds-text-subtle': subtle,
    '--ds-text-on-accent': onColor(accent),
    // Themes fill chrome with the secondary accents too (Retro's title bar,
    // Brutalist's ground), so each needs its own legible foreground.
    '--ds-text-on-accent-2': onColor(accent2),
    '--ds-text-on-accent-3': onColor(accent3),

    '--ds-border': border,
    '--ds-border-strong': borderStrong,

    '--ds-accent': accent,
    '--ds-accent-2': accent2,
    '--ds-accent-3': accent3,
    '--ds-accent-soft': alpha(accent, dark ? 0.14 : 0.12),

    '--ds-overlay': alpha(text, dark ? 0.06 : 0.05),
    '--ds-overlay-weak': alpha(text, dark ? 0.03 : 0.028),

    '--ds-chart-1': accent,
    '--ds-chart-2': accent2,
    '--ds-chart-3': accent3,
  };
}

/**
 * Applies a selection to <html>.
 *
 * Only attributes — the colour tokens for every combination are already in the
 * generated stylesheet, keyed on exactly these attributes. That keeps the
 * switch to a single style recalculation with no colour maths on the client.
 */
export function applyAppearance(
  root: HTMLElement,
  theme: Theme,
  paletteId: string,
  font: string,
): void {
  root.dataset.theme = theme.id;
  root.dataset.palette = paletteId;
  root.dataset.font = font;
  // Read by the WebGL field, which cannot use CSS: additive blending only works
  // on dark ground and has to switch to normal blending on light themes.
  root.dataset.polarity = theme.polarity;

  // Mobile browser chrome should match the theme rather than staying on the
  // near-black shipped in the static metadata.
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    const bg = getComputedStyle(root).getPropertyValue('--ds-bg').trim();
    if (bg) meta.setAttribute('content', bg);
  }
}
