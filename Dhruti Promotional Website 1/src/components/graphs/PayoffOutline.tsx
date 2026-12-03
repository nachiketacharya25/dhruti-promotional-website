'use client';

import { example } from '@/config/content';
import { useScrollDraw } from '@/lib/useScrollDraw';
import styles from './PayoffOutline.module.css';

/**
 * The multi-leg silhouette, now drawn rather than simply present.
 *
 * CONFIDENTIALITY-CRITICAL — unchanged rules from the original figure. A bare
 * outline: no axes, no scale, no values, no labels, no breakeven marks, no
 * adjustment or sequencing detail, and no visible numeral. Do not add any.
 * The leg markers are deliberately unlabelled; they show that a multi-leg
 * structure exists, not how one is constructed or operated.
 */

const OUTLINE = 'M20 172 L140 172 L300 52 L460 172 L580 172';
const LEGS = [140, 292, 308, 460];

export function PayoffOutline() {
  const { ref, progress } = useScrollDraw<HTMLDivElement>(1800);

  return (
    <div className={styles.wrap} ref={ref}>
      <svg
        className={styles.svg}
        viewBox="0 0 600 220"
        fill="none"
        role="img"
        aria-label={`${example.legLabel} — illustrative outline with no values shown.`}
      >
        {/* Unlabelled reference line. No scale, no values. */}
        <line x1="20" y1="132" x2="580" y2="132" className={styles.datum} strokeDasharray="3 5" />

        <path
          className={styles.fill}
          d={`${OUTLINE} L580 200 L20 200 Z`}
          style={{ opacity: Math.max(0, progress * 1.4 - 0.4) * 0.18 }}
        />

        <path
          className={styles.outline}
          d={OUTLINE}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - progress}
        />

        {LEGS.map((x, i) => (
          <line
            key={x}
            x1={x} y1="182" x2={x} y2="196"
            className={styles.leg}
            style={{ opacity: Math.max(0, progress * 2.4 - 1.2 - i * 0.05) }}
          />
        ))}

        <defs>
          <linearGradient id="payoff-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--ds-chart-2)" />
            <stop offset="100%" stopColor="var(--ds-chart-2)" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
