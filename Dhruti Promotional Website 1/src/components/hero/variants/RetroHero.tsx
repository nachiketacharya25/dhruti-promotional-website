'use client';

import { hero } from '@/config/content';
import styles from './RetroHero.module.css';

/**
 * RETRO 80s HERO
 *
 * A different composition, not a restyle: asymmetric split with the headline
 * carrying an offset drop-shadow, curved set type arcing over an isometric
 * illustration built from long-shadowed bars, clouds and starbursts.
 *
 * The illustration is drawn from palette tokens rather than fixed 80s colours,
 * so Retro still combines with any of the ten palettes — the geometry carries
 * the era, not the hues.
 */
export function RetroHero() {
  return (
    <div className={`shell ${styles.hero}`}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{hero.eyebrow}</p>

        {/* The shadow layer is aria-hidden so the headline is announced once. */}
        <h1 className={styles.headline}>
          <span className={styles.headlineShadow} aria-hidden="true">
            {hero.headline}
          </span>
          <span className={styles.headlineFace}>{hero.headline}</span>
        </h1>

        <p className={styles.lede}>{hero.lede}</p>

        <div className={styles.actions}>
          <a className={styles.pill} href={hero.primaryCta.href}>
            {hero.primaryCta.label}
          </a>
          <a className={styles.pillGhost} href={hero.secondaryCta.href}>
            {hero.secondaryCta.label}
          </a>
        </div>
      </div>

      <div className={styles.art} aria-hidden="true">
        <svg viewBox="0 0 420 420" fill="none" className={styles.svg}>
          <defs>
            <path id="retro-arc" d="M90 150 A 120 120 0 0 1 330 150" />
            <clipPath id="retro-screen">
              <rect x="252" y="250" width="86" height="64" rx="4" />
            </clipPath>
          </defs>

          {/* Clouds — flat, stacked, no gradient. */}
          <g className={styles.clouds}>
            <ellipse cx="128" cy="286" rx="62" ry="30" />
            <ellipse cx="176" cy="272" rx="46" ry="26" />
            <ellipse cx="92" cy="272" rx="34" ry="20" />
          </g>

          {/* Isometric bars with long shadows — the era's signature move. */}
          {[
            { y: 118, fill: 'var(--ds-accent-3)' },
            { y: 158, fill: 'var(--ds-accent-2)' },
            { y: 198, fill: 'var(--ds-accent)' },
          ].map((bar, i) => (
            <g key={bar.y}>
              <path
                d={`M${196} ${bar.y + 34} L${310} ${bar.y - 22} L${402} ${bar.y + 24} L${288} ${bar.y + 80} Z`}
                fill="var(--ds-text)"
                opacity={0.14}
                transform={`translate(${-14 - i * 4}, ${26 + i * 4})`}
              />
              <path
                d={`M${196} ${bar.y + 34} L${310} ${bar.y - 22} L${402} ${bar.y + 24} L${288} ${bar.y + 80} Z`}
                fill={bar.fill}
                stroke="var(--ds-text)"
                strokeWidth="2.5"
              />
            </g>
          ))}

          {/* A small device object, echoing the reference's floating screen. */}
          <g>
            <rect x="248" y="246" width="94" height="72" rx="6" fill="var(--ds-surface)" stroke="var(--ds-text)" strokeWidth="2.5" />
            <g clipPath="url(#retro-screen)">
              <rect x="252" y="250" width="86" height="64" fill="var(--ds-accent-2)" opacity="0.35" />
              <path d="M252 300 L276 272 L298 288 L320 256 L338 268" stroke="var(--ds-accent)" strokeWidth="3" fill="none" />
            </g>
            <rect x="262" y="326" width="66" height="7" rx="3.5" fill="var(--ds-text)" opacity="0.25" />
          </g>

          {/* Starbursts. */}
          {[
            { x: 72, y: 128, r: 15, c: 'var(--ds-accent)' },
            { x: 372, y: 330, r: 12, c: 'var(--ds-accent-3)' },
            { x: 120, y: 372, r: 10, c: 'var(--ds-accent-2)' },
          ].map((s) => (
            <g key={`${s.x}-${s.y}`} className={styles.spark} style={{ transformOrigin: `${s.x}px ${s.y}px` }}>
              {[0, 45, 90, 135].map((a) => (
                <rect
                  key={a}
                  x={s.x - 2}
                  y={s.y - s.r}
                  width="4"
                  height={s.r * 2}
                  rx="2"
                  fill={s.c}
                  transform={`rotate(${a} ${s.x} ${s.y})`}
                />
              ))}
            </g>
          ))}

          {/* Curved set type, the way 80s promo art arcs a strapline. */}
          <text className={styles.arc} fill="var(--ds-text)">
            <textPath href="#retro-arc" startOffset="50%" textAnchor="middle">
              PYTHON · KITE API · VPS
            </textPath>
          </text>
        </svg>
      </div>
    </div>
  );
}
