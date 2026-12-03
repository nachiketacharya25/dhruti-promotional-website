'use client';

import { useRef, useState } from 'react';
import { infrastructure } from '@/config/content';
import { useScrollDraw } from '@/lib/useScrollDraw';
import styles from './AllocationBand.module.css';

/**
 * GRAPH 03 — how a deployed instance is laid out on its server.
 *
 * A band rather than a ring on purpose: the page already carries two radial
 * diagrams (the technology constellation and the maintenance lifecycle), and a
 * third would read as a house tic rather than a chosen form. Proportion also
 * compares better along a shared baseline than around a circle.
 *
 * CLAIMS. `weight` drives geometry only and is never printed. These are the
 * proportions of an architecture diagram, not measurements of a running
 * machine; rendering them as figures would turn an illustration into a
 * fabricated statistic. Do not add percentages, sizes or units.
 */

const segments = infrastructure.allocation.segments;
const TOTAL = segments.reduce((sum, s) => sum + s.weight, 0);

export function AllocationBand() {
  const [active, setActive] = useState(0);
  const { ref, progress } = useScrollDraw<HTMLDivElement>(1300);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = segments.length - 1;
    let next: number | null = null;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = active === last ? 0 : active + 1;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = active === 0 ? last : active - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;

    if (next === null) return;
    e.preventDefault();
    setActive(next);
    btnRefs.current[next]?.focus();
  };

  const detail = segments[active];

  return (
    <div className={styles.wrap} ref={ref}>
      <div className={styles.head}>
        <span className="t-eyebrow">{infrastructure.allocation.label}</span>
        <span className={styles.caption}>{infrastructure.allocation.caption}</span>
      </div>

      <div
        className={styles.band}
        role="group"
        aria-label={infrastructure.allocation.label}
        onKeyDown={onKeyDown}
      >
        {segments.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              btnRefs.current[i] = el;
            }}
            type="button"
            className={styles.segment}
            data-active={i === active || undefined}
            data-reserved={s.id === 'headroom' || undefined}
            aria-pressed={i === active}
            aria-label={s.label}
            tabIndex={i === active ? 0 : -1}
            style={
              {
                flexGrow: s.weight / TOTAL,
                // A stepped ramp down the band. Flat fills made the middle
                // three segments read as one block, which defeats the point of
                // a proportional graphic.
                '--step': 0.58 - i * 0.09,
              } as React.CSSProperties
            }
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            {/* Each segment fills from its own left edge, staggered, so the
                band assembles left to right instead of inflating at once. */}
            <span
              className={styles.fill}
              aria-hidden="true"
              style={{ transform: `scaleX(${Math.max(0, Math.min(1, progress * 2 - i * 0.16))})` }}
            />
            <span className={styles.tick} aria-hidden="true" />
          </button>
        ))}
      </div>

      <ul className={styles.legend}>
        {segments.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              className={styles.legendItem}
              data-active={i === active || undefined}
              data-reserved={s.id === 'headroom' || undefined}
              aria-pressed={i === active}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span
                className={styles.swatch}
                aria-hidden="true"
                style={{ '--step': 0.58 - i * 0.09 } as React.CSSProperties}
              />
              {s.label}
            </button>
          </li>
        ))}
      </ul>

      <p className={styles.detail} aria-live="polite">
        <strong className={styles.detailLabel}>{detail.label}</strong>
        {detail.body}
      </p>
    </div>
  );
}
