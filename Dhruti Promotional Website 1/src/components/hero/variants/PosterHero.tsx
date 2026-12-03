'use client';

import { hero, platform, infrastructure } from '@/config/content';
import styles from './PosterHero.module.css';

/**
 * NEO-BRUTALIST HERO
 *
 * An editorial poster, not a landing section. The headline IS the composition:
 * it is split mid-word, the first part solid and the second drawn in outline
 * only, with the outlined half running over a hard-edged block — the reference's
 * central device.
 *
 * The block is geometric rather than photographic: there is no licensed imagery
 * here, and an untreated geometric field is truer to the direction than stock
 * would be.
 */

/** Splits the headline so the outline half starts partway through a word. */
function splitHeadline(text: string) {
  const cut = Math.ceil(text.length * 0.52);
  return [text.slice(0, cut), text.slice(cut)];
}

export function PosterHero() {
  const [solid, outline] = splitHeadline(hero.headline.replace(/\.$/, ''));

  return (
    <div className={styles.hero}>
      <div className={styles.block}>
        <h1 className={styles.headline}>
          <span className={styles.solid}>{solid}</span>
          <span className={styles.outline} aria-hidden="true">{outline}</span>
          {/* The outline half is decorative twice over, so the accessible name
              still reads as one continuous headline. */}
          <span className="sr-only">{outline}</span>
        </h1>

        <div className={styles.sub}>
          <p className={styles.subText}>{hero.eyebrow}</p>
          <a className={styles.arrow} href={hero.primaryCta.href} aria-label={hero.primaryCta.label}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 10h13M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </svg>
          </a>
        </div>

        <div className={styles.lower}>
          {/* Raw underlined lists — untreated text as a graphic element. */}
          <ul className={styles.list}>
            {platform.stages.slice(0, 4).map((s) => (
              <li key={s.id}>{s.label}</li>
            ))}
          </ul>
          <ul className={styles.list}>
            {infrastructure.stages.slice(0, 3).map((s) => (
              <li key={s.id}>{s.label}</li>
            ))}
          </ul>

          <p className={styles.lede}>{hero.lede}</p>

          {/* Untreated geometric field: hard rectangle, no radius, no shading. */}
          <div className={styles.slab} aria-hidden="true">
            <svg viewBox="0 0 240 150" preserveAspectRatio="none" className={styles.slabArt}>
              {Array.from({ length: 13 }, (_, i) => (
                <rect
                  key={i}
                  x={i * 19}
                  y={0}
                  width="9"
                  height={150}
                  fill="var(--ds-text)"
                  opacity={i % 3 === 0 ? 0.9 : 0.16}
                />
              ))}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
