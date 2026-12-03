'use client';

import { useRef, useState } from 'react';
import { technology } from '@/config/content';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useReducedMotion } from '@/lib/motion';
import styles from './Technology.module.css';

/** Evenly spaced around a circle, starting at twelve o'clock. */
const RADIUS = 36;
const points = technology.satellites.map((sat, i) => {
  const angle = (i / technology.satellites.length) * Math.PI * 2 - Math.PI / 2;
  return {
    ...sat,
    x: 50 + Math.cos(angle) * RADIUS,
    y: 50 + Math.sin(angle) * RADIUS,
  };
});

/**
 * An ecosystem around a central system, not a logo wall.
 *
 * Built with CSS 3D and SVG rather than a second WebGL context — the hero owns
 * the only canvas on the page, which is what keeps this affordable on mid-range
 * hardware. The stage tilts toward the cursor for depth; hovering a node
 * illuminates its link to the centre.
 */
export function Technology() {
  const [active, setActive] = useState<string | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const onMove = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', `${px * 14}deg`);
    el.style.setProperty('--rx', `${-py * 14}deg`);
  };

  const reset = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--rx', '0deg');
  };

  const current = points.find((p) => p.id === active);

  return (
    <>
      <div className="grid-lines" aria-hidden="true" />
      <div className="shell">
        <SectionHeader
          index={technology.index}
          eyebrow={technology.eyebrow}
          title={technology.title}
          lede={technology.lede}
          variant="compact"
        />

        <div className={styles.layout}>
          <div
            className={styles.stage}
            ref={stageRef}
            onPointerMove={onMove}
            onPointerLeave={() => {
              reset();
              setActive(null);
            }}
          >
            <div className={styles.plane}>
              {/* Links from each satellite to the centre. */}
              <svg className={styles.links} viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r={RADIUS} stroke="var(--line)" strokeWidth="0.25" fill="none" />
                {points.map((p) => (
                  <line
                    key={p.id}
                    x1="50" y1="50" x2={p.x} y2={p.y}
                    stroke={active === p.id ? 'var(--signal)' : 'var(--line)'}
                    strokeWidth={active === p.id ? 0.5 : 0.25}
                  />
                ))}
              </svg>

              <div className={styles.centre} data-lit={active !== null || undefined}>
                <span className={styles.centreDot} aria-hidden="true" />
                <span className={styles.centreLabel}>{technology.centre}</span>
              </div>

              <ul className={styles.nodes}>
                {points.map((p) => (
                  <li
                    key={p.id}
                    className={styles.nodeWrap}
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  >
                    <button
                      type="button"
                      className={styles.node}
                      data-active={active === p.id || undefined}
                      // The node shows an abbreviation so the labels don't
                      // collide on the ring; the accessible name stays the
                      // full one, since the list that carried it is hidden here.
                      aria-label={p.label}
                      aria-describedby="tech-detail"
                      onMouseEnter={() => setActive(p.id)}
                      onFocus={() => setActive(p.id)}
                      onClick={() => setActive(p.id)}
                    >
                      {p.short}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.detail} id="tech-detail" aria-live="polite">
            {current ? (
              <>
                <h3 className={styles.detailTitle}>{current.label}</h3>
                <p className={styles.detailBody}>{current.body}</p>
              </>
            ) : (
              <p className={styles.detailHint}>
                Select a component to see how it fits into the system.
              </p>
            )}
          </div>
        </div>

        {/* The same information as a plain list: the source of truth on small
            screens, and the accessible equivalent of the constellation. */}
        <dl className={styles.list}>
          {technology.satellites.map((sat) => (
            <div key={sat.id} className={styles.listItem}>
              <dt className={styles.listTerm}>{sat.label}</dt>
              <dd className={styles.listDesc}>{sat.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
