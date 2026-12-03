'use client';

import { useEffect, useRef } from 'react';
import { hero, platform, infrastructure } from '@/config/content';
import { useReducedMotion } from '@/lib/motion';
import styles from './AtmosphericHero.module.css';

/**
 * GLASS HERO
 *
 * Centred statement over a full-bleed environment, with translucent panels
 * floating at different depths around it — the reference's structure, built
 * without its photography.
 *
 * The environment is the site's own WebGL field rather than a stock photo:
 * there is no licensed imagery here, and a generated environment also stays
 * on-brand and responds to the palette.
 *
 * The panels carry real product content — pipeline stages and system states
 * that already exist elsewhere on the page. Nothing here fabricates a
 * dashboard, a number or a trade, which a "floating UI" hero invites and the
 * confidentiality rules forbid.
 */
export function AtmosphericHero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Cursor-responsive depth. Panels at different depths move by different
  // amounts, which is what reads as layering rather than a flat parallax.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        root.style.setProperty('--px', String(x));
        root.style.setProperty('--py', String(y));
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <div className={styles.hero} ref={rootRef}>
      <div className={`shell ${styles.centre}`}>
        <p className={styles.eyebrow}>{hero.eyebrow}</p>
        <h1 className={styles.headline}>{hero.headline}</h1>
        <p className={styles.lede}>{hero.lede}</p>
        <div className={styles.actions}>
          <a className={styles.cta} href={hero.primaryCta.href}>
            {hero.primaryCta.label}
            <span className={styles.ctaArrow} aria-hidden="true">→</span>
          </a>
          <a className={styles.ghost} href={hero.secondaryCta.href}>
            {hero.secondaryCta.label}
          </a>
        </div>
      </div>

      {/* Floating layer. Decorative restatement of content that appears in full
          further down the page, so nothing is lost to screen readers. */}
      <div className={styles.floating} aria-hidden="true">
        <article className={styles.panel} data-depth="3" data-place="left">
          <header className={styles.panelHead}>
            <span className={styles.panelDot} />
            <span>Pipeline</span>
          </header>
          <ul className={styles.panelList}>
            {platform.stages.slice(0, 4).map((s) => (
              <li key={s.id}>{s.label}</li>
            ))}
          </ul>
        </article>

        <article className={styles.panel} data-depth="2" data-place="right">
          <header className={styles.panelHead}>
            <span className={styles.panelDot} data-exec="" />
            <span>Session state</span>
          </header>
          <div className={styles.states}>
            {infrastructure.states.map((s) => (
              <span key={s} className={styles.state}>{s}</span>
            ))}
          </div>
        </article>

        <span className={styles.chip} data-depth="1" data-place="chipA">
          Built to your specification
        </span>
        <span className={styles.chip} data-depth="4" data-place="chipB">
          Deployed and maintained
        </span>

        <div className={styles.rail} data-depth="2" data-place="rail">
          {['Python', 'Kite', 'VPS', 'Monitor'].map((r) => (
            <span key={r} className={styles.railItem}>{r}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
