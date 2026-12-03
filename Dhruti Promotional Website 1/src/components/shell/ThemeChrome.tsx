'use client';

import { THEME_BY_ID } from '@/design-system/themes';
import { useAppearance } from '@/components/appearance/useAppearance';
import styles from './ThemeChrome.module.css';

/**
 * The outer frame for `framed` themes.
 *
 * Retro treats the whole page as an application window, so the frame is drawn
 * as a fixed overlay rather than a wrapper with its own scroller: nesting a
 * scroll container would break anchor links, fight Lenis and trap keyboard
 * users inside the frame.
 */
export function ThemeChrome() {
  const { appearance } = useAppearance();
  const theme = THEME_BY_ID[appearance.theme];

  if (theme.scroll !== 'framed') return null;

  return <div className={styles.frame} aria-hidden="true" />;
}
