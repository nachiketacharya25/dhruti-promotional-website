'use client';

import { useEffect, useState } from 'react';
import { solutions } from '@/config/content';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MorphStages } from '@/components/diagram/MorphStages';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/motion';
import styles from './CustomDevelopment.module.css';

/**
 * One object moving through five states while the scene is pinned.
 *
 * The scroll trigger is the scene's dwell spacer rather than the scene itself:
 * the scene is `position: sticky`, and ScrollTrigger cannot measure a sticky
 * element reliably. The dwell sits in normal flow and spans exactly the scroll
 * during which this scene is pinned and uncovered, which is the window we want
 * to scrub against.
 */
export function CustomDevelopment() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const dwell = document.querySelector<HTMLElement>('[data-dwell-for="solutions"]');
    if (!dwell) return;

    const ctx = gsap.context(() => {
      gsap.matchMedia().add('(min-width: 64rem)', () => {
        const steps = solutions.stages.length;
        ScrollTrigger.create({
          trigger: dwell,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) =>
            setActive(Math.min(steps - 1, Math.floor(self.progress * steps))),
        });
      });
    });

    return () => ctx.revert();
  }, [reduced]);

  const stage = solutions.stages[active];

  return (
    <>
      <div className="grid-lines" aria-hidden="true" />
      <div className="shell">
        <SectionHeader
          index={solutions.index}
          eyebrow={solutions.eyebrow}
          title={solutions.title}
          lede={solutions.lede}
        />

        <div className={styles.layout}>
          <div className={styles.visual}>
            <MorphStages active={active} />
          </div>

          <div className={styles.detail}>
            <ol className={styles.ticks}>
              {solutions.stages.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    className={styles.tick}
                    data-active={i === active || undefined}
                    data-passed={i < active || undefined}
                    aria-current={i === active ? 'step' : undefined}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                  >
                    <span className="sr-only">{s.label}</span>
                    <span className={styles.tickNum} aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className={styles.tickBar} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ol>

            {/* Keyed so the copy swaps rather than mutating in place. */}
            <div className={styles.stage} key={stage.id}>
              <h3 className={styles.stageTitle}>{stage.label}</h3>
              <p className={styles.stageBody}>{stage.body}</p>
            </div>
          </div>
        </div>

        {/* The engagement model. Carries the regulatory positioning. */}
        <div className={styles.model}>
          <h3 className="t-eyebrow">{solutions.model.title}</h3>
          <dl className={styles.modelGrid}>
            {solutions.model.points.map((point) => (
              <div key={point.label} className={styles.modelItem}>
                <dt className={styles.modelTerm}>{point.label}</dt>
                <dd className={styles.modelDesc}>{point.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </>
  );
}
