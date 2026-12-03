import type { CSSProperties } from 'react';
import styles from './Banner.module.css';

/**
 * The display banner: a full-bleed ink rectangle with one word set as large as
 * the page will take, letters all but touching. It is the system's section
 * break and its most recognisable pattern.
 *
 * Decorative — the word always repeats something a real heading already says,
 * so it is hidden from assistive tech. `--n` is the word's width in average
 * capitals, which the stylesheet uses to size it to the viewport.
 */
export function Banner({ text }: { text: string }) {
  // ponytail: width is estimated, not measured — a narrow letter counts as half.
  // Good to a few percent for short Latin words; measure with a ResizeObserver
  // if a banner ever needs to fit exactly or carry a long phrase.
  const units = [...text].reduce((n, c) => n + (/[ij ]/i.test(c) ? 0.5 : 1), 0);

  return (
    <div className={styles.banner} aria-hidden="true" style={{ '--n': units } as CSSProperties}>
      {text}
    </div>
  );
}
