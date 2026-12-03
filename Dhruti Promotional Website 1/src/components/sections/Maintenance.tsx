'use client';

import { useState } from 'react';
import { services } from '@/config/content';
import { SectionHeader } from '@/components/ui/SectionHeader';
import styles from './Maintenance.module.css';

const R = 86;
const CX = 120;
const CY = 120;

/** Stages placed clockwise from twelve o'clock. */
const nodes = services.cycle.map((stage, i) => {
  const angle = (i / services.cycle.length) * Math.PI * 2 - Math.PI / 2;
  return { ...stage, x: CX + Math.cos(angle) * R, y: CY + Math.sin(angle) * R };
});

/**
 * The lifecycle as a closed loop with a marker that never stops.
 *
 * The unbroken circle is the message: maintenance is an ongoing engagement, not
 * a support tier bolted onto a finished project. The marker orbits in CSS, so
 * it costs one composited transform rather than a JS animation loop.
 */
export function Maintenance() {
  const [active, setActive] = useState(0);

  return (
    <>
      <div className="grid-lines" aria-hidden="true" />
      <div className="shell">
        <SectionHeader
          index={services.index}
          eyebrow={services.eyebrow}
          title={services.title}
          lede={services.lede}
          variant="compact"
        />

        <div className={styles.layout}>
          <div className={styles.loopWrap}>
            <svg className={styles.loop} viewBox="0 0 240 240" aria-hidden="true">
              <circle cx={CX} cy={CY} r={R} stroke="var(--line)" strokeWidth="1" fill="none" />
              <circle
                cx={CX} cy={CY} r={R}
                stroke="var(--attn)" strokeWidth="1" fill="none"
                strokeDasharray="30 510" className={styles.trace}
              />
              {nodes.map((n, i) => (
                <circle
                  key={n.id}
                  cx={n.x} cy={n.y} r={i === active ? 5.5 : 3.5}
                  fill={i === active ? 'var(--attn)' : 'var(--ink-000)'}
                  stroke="var(--attn)"
                  strokeWidth="1"
                  className={styles.node}
                />
              ))}
            </svg>

            <ul className={styles.labels}>
              {nodes.map((n, i) => (
                <li
                  key={n.id}
                  className={styles.labelWrap}
                  style={{ left: `${(n.x / 240) * 100}%`, top: `${(n.y / 240) * 100}%` }}
                >
                  <button
                    type="button"
                    className={styles.label}
                    data-active={i === active || undefined}
                    aria-pressed={i === active}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.detail}>
            <h3 className={styles.detailTitle}>{services.cycle[active].label}</h3>
            <p className={styles.detailBody} aria-live="polite">
              {services.cycle[active].body}
            </p>

            <div className={styles.included}>
              <h4 className="t-eyebrow">Included in annual maintenance</h4>
              <ul>
                {services.included.map((item) => (
                  <li key={item}>
                    <span className={styles.bullet} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
