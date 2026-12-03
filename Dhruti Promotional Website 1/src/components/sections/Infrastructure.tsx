'use client';

import { useEffect, useState } from 'react';
import { infrastructure } from '@/config/content';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { AllocationBand } from '@/components/graphs/AllocationBand';
import { useInView } from '@/lib/useInView';
import { useReducedMotion } from '@/lib/motion';
import styles from './Infrastructure.module.css';

/**
 * A system running, rather than a system described — the temporal counterpart
 * to the structural pipeline in "What We Build".
 *
 * Each stage shows a cycling state word. Deliberately NOT a counter or a
 * metric: a ticking number here would be a fabricated statistic, whereas state
 * words convey a live system while asserting nothing. See config/content.ts.
 */
export function Infrastructure() {
  const [tick, setTick] = useState(0);
  const reduced = useReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 }, false);

  useEffect(() => {
    if (reduced || !inView) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 900);
    return () => window.clearInterval(id);
  }, [reduced, inView]);

  const states = infrastructure.states;

  return (
    <>
      <div className="shell">
        <SectionHeader
          index={infrastructure.index}
          eyebrow={infrastructure.eyebrow}
          title={infrastructure.title}
          lede={infrastructure.lede}
          variant="compact"
        />

        <div className={styles.layout}>
          <div className={styles.pipeline} ref={ref}>
          {infrastructure.stages.map((stage, i) => {
            // Staggered so the stages read as a wave passing down the pipeline.
            const state = states[(tick + states.length - i) % states.length];
            return (
              <article key={stage.id} className={styles.stage}>
                <div className={styles.rail} aria-hidden="true">
                  <span className={styles.railDot} />
                  <span className={styles.railLine} />
                </div>

                <div className={styles.head}>
                  <h3 className={styles.stageTitle}>{stage.label}</h3>
                  {/* aria-hidden: decorative activity, not information a
                      screen-reader user needs announced every 900ms. */}
                  <span className={styles.state} aria-hidden="true" data-state={state}>
                    {state}
                  </span>
                </div>

                <p className={styles.stageBody}>{stage.body}</p>
              </article>
            );
          })}
          </div>

          <aside className={styles.aside}>
            <AllocationBand />
          </aside>
        </div>
      </div>
    </>
  );
}
