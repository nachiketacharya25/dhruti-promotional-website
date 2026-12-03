import type { Palette, PaletteId } from './types';

/**
 * Palettes are SEEDS, not token sets.
 *
 * Each supplies one to three hex values exactly as given in the brief;
 * resolve() maps them into whatever polarity and structure the selected theme
 * asks for. That is what lets any palette combine with any theme without
 * hand-authoring a hundred variants.
 *
 *   primary   — the hue that identifies the palette; becomes the accent
 *   secondary — a second supplied hue, when the brief gave one
 *   paper     — a supplied light neutral, used as ground on light themes
 *
 * Where the brief supplied a single colour, the supporting neutrals are
 * derived from its hue rather than invented.
 */
export const PALETTES: readonly Palette[] = [
  {
    id: 'teal-sand',
    label: 'Teal & Sand Dune',
    seeds: ['#004643', '#F0EDE5'],
    primary: '#004643',
    paper: '#F0EDE5',
  },
  {
    id: 'mint',
    label: 'Mint',
    seeds: ['#E1F9F4'],
    primary: '#E1F9F4',
  },
  {
    id: 'lemon-chiffon',
    label: 'Lemon Chiffon',
    seeds: ['#FAF0CA'],
    primary: '#FAF0CA',
  },
  {
    id: 'muted-blue',
    label: 'Muted Blue',
    // Link Water, Gull Grey, Blue Jay.
    seeds: ['#DCE4EF', '#A0ADC2', '#394E6E'],
    primary: '#394E6E',
    secondary: '#A0ADC2',
    paper: '#DCE4EF',
  },
  {
    id: 'claret-dew',
    label: 'Claret & Dew',
    seeds: ['#9F3E47', '#FEF5E4'],
    primary: '#9F3E47',
    paper: '#FEF5E4',
  },
  {
    id: 'wine-milk',
    label: 'Wine & Milk',
    seeds: ['#930400', '#FFF7E6'],
    primary: '#930400',
    paper: '#FFF7E6',
  },
  {
    id: 'heavenly',
    label: 'Heavenly',
    seeds: ['#95BAEB'],
    primary: '#95BAEB',
  },
  {
    id: 'emerald-ivory',
    label: 'Emerald & Ivory',
    seeds: ['#2A5C4F', '#EDE3D1'],
    primary: '#2A5C4F',
    paper: '#EDE3D1',
  },
  {
    id: 'olive',
    label: 'Olive Green',
    seeds: ['#4D694E'],
    primary: '#4D694E',
  },
  {
    id: 'aqua-brick',
    label: 'Aqua & Brick',
    // The brief listed the second value as `#83272`, which is five digits and
    // not a valid colour. It was NOT guessed or auto-corrected here — the user
    // supplied `#832727` as the intended value, so the palette ships complete.
    seeds: ['#9CD8D6', '#832727'],
    primary: '#832727',
    secondary: '#9CD8D6',
  },
] as const;

export const PALETTE_BY_ID = Object.fromEntries(
  PALETTES.map((p) => [p.id, p]),
) as Record<PaletteId, Palette>;

export const DEFAULT_PALETTE: PaletteId = 'teal-sand';
