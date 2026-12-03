import { Bodoni_Moda, Pirata_One, Playfair_Display, Source_Serif_4 } from 'next/font/google';

/**
 * The style reference specifies four licensed faces that are not in this
 * repository, and names a substitute for each. If the real files are ever
 * licensed, swap these for `next/font/local` here — the CSS variables are the
 * only thing the rest of the site reads.
 *
 *   Editorial New    → Source Serif 4    body, nav, labels (weight 300)
 *   Canopee          → Bodoni Moda       display headings and banners
 *   Domaine Display  → Playfair Display  mid headings (weight 500)
 *   Germgoth         → Pirata One        the footer nameplate, and nothing else
 */
export const editorial = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-editorial',
  display: 'swap',
});

/** `opsz` lets the hairlines thin out at banner sizes, as a display cut should. */
export const canopee = Bodoni_Moda({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-canopee',
  display: 'swap',
});

export const domaine = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-domaine',
  display: 'swap',
});

/** Used once, at the bottom of the page, so it is not worth a preload. */
export const germgoth = Pirata_One({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-germgoth',
  display: 'swap',
  preload: false,
});

export const fontVariables = [editorial, canopee, domaine, germgoth].map((f) => f.variable).join(' ');
