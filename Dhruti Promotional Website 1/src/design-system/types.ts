/** The three independent axes a visitor can set. */
export type FontId =
  | 'inter'
  | 'geist'
  | 'roboto'
  | 'ibm-plex-sans'
  | 'manrope'
  | 'times';

export type ThemeId =
  | 'editorial-dark'
  | 'retro-80s'
  | 'glass'
  | 'neo-brutalist'
  | 'swiss-editorial'
  | 'newspaper'
  | 'cyber-quant'
  | 'soft-luxury'
  | 'terminal'
  | 'organic'
  | 'future-institutional';

export type PaletteId =
  | 'teal-sand'
  | 'mint'
  | 'lemon-chiffon'
  | 'muted-blue'
  | 'claret-dew'
  | 'wine-milk'
  | 'heavenly'
  | 'emerald-ivory'
  | 'olive'
  | 'aqua-brick';

export type Appearance = { font: FontId; theme: ThemeId; palette: PaletteId };

/** Whether a theme builds on dark or light ground. Owned by the theme. */
export type Polarity = 'dark' | 'light';

/**
 * How a theme structures the page itself.
 *
 *   stacked     pinned full-viewport scenes, each covered by the next
 *   continuous  ordinary document flow, read top to bottom
 *   snap        hard snapping between full blocks
 *   parallax    layered depth, foreground moving over background
 *   framed      an outer chrome frame with the content scrolling inside it
 */
export type ScrollModel = 'stacked' | 'continuous' | 'snap' | 'parallax' | 'framed';

/** Which composition renders the hero. Not a style — a different DOM. */
export type HeroVariant =
  | 'default'
  | 'grid'
  | 'masthead'
  | 'boot'
  | 'poster'
  | 'atmospheric'
  | 'retro';

/** Which navigation treatment renders. */
export type NavVariant =
  | 'default'
  | 'grid'
  | 'masthead'
  | 'command'
  | 'floating'
  | 'editorial'
  | 'browser';

/** How bordered surfaces and cards present themselves. */
export type SurfaceVariant =
  | 'hairline'
  | 'rule'
  | 'paper'
  | 'terminal'
  | 'block'
  | 'glass'
  | 'window'
  | 'module'
  | 'soft';

/** The theme's motion character. Drives duration, easing and reveal style. */
export type MotionVariant =
  | 'precise'
  | 'editorial'
  | 'typed'
  | 'sharp'
  | 'fluid'
  | 'cinematic'
  | 'stepped'
  | 'data';

export type Density = 'low' | 'medium' | 'high';

export type Theme = {
  id: ThemeId;
  label: string;
  /** One line shown in the panel. */
  note: string;

  // ---- colour inputs, consumed by resolve() ----
  polarity: Polarity;
  /** How far the resolved surfaces sit from pure black/white, 0–1. */
  surfaceLift: number;
  /** How much of the palette hue bleeds into neutral surfaces, 0–1. */
  tint: number;
  /** Multiplier on accent saturation — Soft Luxury mutes, Cyber Quant pushes. */
  chroma: number;

  // ---- presentation, consumed by the variant registry ----
  /**
   * A theme is an art direction, not a colour preset. These fields let it
   * change the page's structure and swap whole compositions, which is the
   * difference between "same site, different colours" and a different site.
   */
  scroll: ScrollModel;
  hero: HeroVariant;
  nav: NavVariant;
  surface: SurfaceVariant;
  motion: MotionVariant;
  density: Density;
  /**
   * Whether the WebGL particle environment runs behind this theme. Retro and
   * Brutalist are flat, illustrative directions — a particle field would read
   * as a leftover from another design, not as atmosphere.
   */
  field: boolean;
  /**
   * False while a direction is still specified but not yet built. Such a theme
   * is selectable and coherent, but reuses a neighbouring composition rather
   * than pretending to an art direction it does not have yet.
   */
  artDirected: boolean;
};

export type Palette = {
  id: PaletteId;
  label: string;
  /** The hex values exactly as supplied in the brief. */
  seeds: string[];
  /** Drives the resolved accent. */
  primary: string;
  /** Optional second seed; derived from primary when the brief gave only one. */
  secondary?: string;
  /** Set when the brief supplied a light "paper" value rather than a hue. */
  paper?: string;
};

/** The semantic tokens resolve() writes to :root. */
export type Tokens = Record<string, string>;
