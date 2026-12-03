'use client';

import { example } from '@/config/content';
import { useScrollDraw } from '@/lib/useScrollDraw';
import styles from './MarketStructure.module.css';

/**
 * GRAPH 01 — the data surface a system of this class reads.
 *
 * CONFIDENTIALITY + CLAIMS CRITICAL. Read the rules in config/content.ts under
 * `example.structure` before changing anything here.
 *
 *  - The series is SYNTHETIC and generated from fixed sine terms below. It is
 *    not market data and never touches any.
 *  - It must stay OSCILLATING around a level. A curve that trends upward would
 *    read as an equity or P&L curve, i.e. a performance representation.
 *  - No axis, no scale, no tick values, no dates, no numerals of any kind.
 *  - Deliberately NOT interactive. A crosshair and tooltip here would imply the
 *    system's reading of the market is on display; it is not, and in this
 *    section that implication is a liability rather than a feature.
 */

const W = 600;
const H = 220;
const MID = 112;
const X0 = 20;
const X1 = 580;
const SAMPLES = 150;

const TAU = Math.PI * 2;

/** Slow component — the structure the envelope is built around. */
const slow = (t: number) => Math.sin(t * TAU * 1.15 + 0.4) * 30;

/** Fast components — detail, so the line does not read as a drawn curve. */
const fast = (t: number) =>
  Math.sin(t * TAU * 3.1 + 1.1) * 10 +
  Math.sin(t * TAU * 6.7 + 0.3) * 4.5 +
  Math.sin(t * TAU * 13.1 + 2.2) * 2;

/** Half-width of the volatility envelope; breathes independently of the series. */
const env = (t: number) => 21 + Math.sin(t * TAU * 1.9 + 0.9) * 7;

const xAt = (t: number) => X0 + t * (X1 - X0);

const samples = Array.from({ length: SAMPLES }, (_, i) => {
  const t = i / (SAMPLES - 1);
  return {
    x: xAt(t),
    y: MID - (slow(t) + fast(t)),
    upper: MID - slow(t) - env(t),
    lower: MID - slow(t) + env(t),
  };
});

const line = (pts: readonly { x: number; y: number }[]) =>
  pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

const SERIES = line(samples);

const BAND = [
  ...samples.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.upper.toFixed(1)}`),
  ...samples
    .slice()
    .reverse()
    .map((p) => `L${p.x.toFixed(1)} ${p.lower.toFixed(1)}`),
  'Z',
].join(' ');

/** The window sits over the most recent stretch — a region, never a duration. */
const WIN_A = 404;
const WIN_B = 566;

export function MarketStructure() {
  const { ref, progress } = useScrollDraw<HTMLDivElement>(1800);

  return (
    <div className={styles.wrap} ref={ref}>
      <svg
        className={styles.svg}
        viewBox={`0 0 ${W} ${H}`}
        fill="none"
        role="img"
        aria-label={`${example.structure.label} — illustrative synthetic series with no values shown.`}
      >
        {/* Unlabelled reference level. No scale, no value. */}
        <line
          x1={X0} y1={MID} x2={X1} y2={MID}
          className={styles.datum}
          strokeDasharray="2 6"
        />

        {/* Evaluation window: a region of interest, drawn before the series so
            the line stays the top-most mark. */}
        <g className={styles.window} style={{ opacity: Math.max(0, progress * 1.6 - 0.6) }}>
          <rect x={WIN_A} y={24} width={WIN_B - WIN_A} height={H - 56} />
          <line x1={WIN_A} y1={24} x2={WIN_A} y2={H - 32} />
          <line x1={WIN_B} y1={24} x2={WIN_B} y2={H - 32} />
        </g>

        <path
          className={styles.band}
          d={BAND}
          style={{ opacity: Math.max(0, Math.min(1, progress * 1.4 - 0.2)) * 0.14 }}
        />

        <path
          className={styles.series}
          d={SERIES}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - progress}
        />
      </svg>

      <ul className={styles.legend}>
        {example.structure.legend.map((item, i) => (
          <li key={item} className={styles.legendItem} data-mark={i}>
            <span className={styles.swatch} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
