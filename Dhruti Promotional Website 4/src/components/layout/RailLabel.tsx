'use client';

import { sectionIndex } from '@/config/site';
import { useActiveScene } from '@/lib/sceneStore';
import styles from './RailLabel.module.css';

/**
 * The vertical label running down the right edge — the system's "serial
 * number", translated to a running section name. Decorative: the same
 * information is in the page's headings.
 *
 * Deliberately carries no numerals; the `example` section must contain none.
 */
export function RailLabel() {
  const active = useActiveScene();
  const label = sectionIndex[active]?.label ?? sectionIndex[0].label;

  return (
    <p className={styles.rail} aria-hidden="true">
      Dhruti — {label}
    </p>
  );
}
