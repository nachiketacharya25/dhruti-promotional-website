'use client';

import dynamic from 'next/dynamic';
import { sectionIndex } from '@/config/site';
import { useActiveScene } from '@/lib/sceneStore';
import { THEME_BY_ID } from '@/design-system/themes';
import { useAppearance } from '@/components/appearance/useAppearance';
import styles from './FieldBackground.module.css';

const FieldCanvas = dynamic(() => import('./FieldCanvas').then((m) => m.FieldCanvas), {
  ssr: false,
});

/**
 * The field lives here rather than inside the hero: it is the one element that
 * persists across every scene, so the stack reads as chapters of a single
 * running system instead of separate pages. Scenes cover it; it shows through
 * during each handoff.
 */
export function FieldBackground() {
  const active = useActiveScene();
  const { appearance } = useAppearance();
  const theme = THEME_BY_ID[appearance.theme];
  const depth = sectionIndex.length > 1 ? active / (sectionIndex.length - 1) : 0;

  // Flat, illustrative directions switch the environment off entirely rather
  // than dimming it — a faint particle field under Retro or Brutalist reads as
  // a leftover from the previous theme, not as atmosphere. Unmounting also
  // drops the WebGL context and its render loop for those themes.
  if (!theme.field) return null;

  return (
    <div className={styles.field} aria-hidden="true">
      <div className={styles.poster} />
      <FieldCanvas depth={depth} />
    </div>
  );
}
