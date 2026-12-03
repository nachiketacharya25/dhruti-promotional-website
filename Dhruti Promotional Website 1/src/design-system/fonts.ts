import { Inter, Geist, Roboto, IBM_Plex_Sans, Manrope } from 'next/font/google';
import type { FontId } from './types';

/**
 * All five Google families are variable (wght axis), so one file per family
 * covers every weight the site uses.
 *
 * Only Inter preloads — it is the default and must be on screen at first paint.
 * The rest declare their @font-face but are fetched only when a visitor
 * actually selects them, so an unused font costs nothing.
 */
export const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const geist = Geist({
  subsets: ['latin'], variable: '--font-geist', display: 'swap', preload: false,
});
export const roboto = Roboto({
  subsets: ['latin'], variable: '--font-roboto', display: 'swap', preload: false,
});
export const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'], variable: '--font-ibm-plex-sans', display: 'swap', preload: false,
  // IBM Plex Sans is variable on wdth+wght; pinning the weights we use keeps
  // the subset small rather than shipping the full axis range.
  weight: ['400', '500', '600', '700'],
});
export const manrope = Manrope({
  subsets: ['latin'], variable: '--font-manrope', display: 'swap', preload: false,
});

/** Applied to <html> so every font variable is declared and switching is instant. */
export const fontVariables = [
  inter.variable,
  geist.variable,
  roboto.variable,
  ibmPlexSans.variable,
  manrope.variable,
].join(' ');

export type FontOption = {
  id: FontId;
  label: string;
  /** Shown under the name in the panel. */
  note: string;
  serif?: boolean;
};

export const FONTS: readonly FontOption[] = [
  { id: 'inter', label: 'Inter', note: 'Neutral grotesque · default' },
  { id: 'geist', label: 'Geist', note: 'Technical, tightly spaced' },
  { id: 'roboto', label: 'Roboto', note: 'Open, familiar' },
  { id: 'ibm-plex-sans', label: 'IBM Plex Sans', note: 'Institutional, engineered' },
  { id: 'manrope', label: 'Manrope', note: 'Geometric, editorial' },
  {
    id: 'times',
    label: 'Times New Roman',
    // Not a webfont, and shouldn't be: it ships with virtually every OS, and
    // Liberation Serif covers Linux at matching metrics.
    note: 'System serif · no download',
    serif: true,
  },
] as const;

export const DEFAULT_FONT: FontId = 'inter';
