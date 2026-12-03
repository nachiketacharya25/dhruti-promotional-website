'use client';

import type { CSSProperties } from 'react';
import { infrastructure } from '@/config/content';
import { VoidSection } from './VoidSection';
import styles from './Infrastructure.module.css';

/**
 * A row's state word, cycling through IDLE → OK.
 *
 * State words only — never counters. A ticking number would be a fabricated
 * statistic; a word conveys a running system and claims nothing. Pure CSS, so
 * it costs no timer, and each row runs a beat behind the one above so the
 * states cascade down the pipeline.
 */
function StateWords({ row }: { row: number }) {
  const last = infrastructure.states.length - 1;
  return (
    <span className={styles.states} aria-hidden="true" style={{ '--row': row } as CSSProperties}>
      {infrastructure.states.map((state, k) => (
        <span
          key={state}
          className={styles.state}
          style={{ '--k': k } as CSSProperties}
          data-last={k === last || undefined}
        >
          {state}
        </span>
      ))}
    </span>
  );
}

export function Infrastructure() {
  return (
    <VoidSection
      id="infrastructure"
      eyebrow={infrastructure.eyebrow}
      title={infrastructure.title}
      lede={infrastructure.lede}
      stages={infrastructure.stages}
      listLabel="Stages of an order"
      rowTag={(_, i) => <StateWords row={i} />}
    />
  );
}
