'use client';

import dynamic from 'next/dynamic';
import { CanvasBoundary } from './CanvasBoundary';
import styles from './FieldBackground.module.css';

const FieldCanvas = dynamic(() => import('./FieldCanvas').then((m) => m.FieldCanvas), {
  ssr: false,
});

/**
 * The stage. One fixed canvas behind the whole page: sections are transparent,
 * so the object shows through the middle column of each and persists from one
 * to the next.
 */
export function FieldBackground() {
  return (
    <div className={styles.field} aria-hidden="true">
      <CanvasBoundary>
        <FieldCanvas />
      </CanvasBoundary>
    </div>
  );
}
