'use client';

import { useAppearance } from '@/components/appearance/useAppearance';
import styles from './ThemeTransition.module.css';

/**
 * Covers the swap between art directions.
 *
 * Changing a theme replaces the hero composition, the navigation and often the
 * scroll model, and the incoming variant loads lazily — so without a cover the
 * page visibly restructures mid-frame.
 *
 * The overlay draws from the *incoming* theme's own motion and colour tokens,
 * which are already applied by the time it animates. A stepped theme therefore
 * arrives with a stepped wipe and a fluid one with a slow fade, with no table
 * of per-pair transitions to maintain.
 */
export function ThemeTransition() {
  const { transitioning } = useAppearance();
  return <div className={styles.cover} data-covering={transitioning || undefined} aria-hidden="true" />;
}
