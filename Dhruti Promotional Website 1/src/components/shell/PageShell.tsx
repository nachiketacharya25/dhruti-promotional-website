'use client';

import { useEffect, useRef } from 'react';
import type { ScrollModel } from '@/design-system/types';
import { SceneStack } from '@/components/scene/SceneStack';
import { Scene } from '@/components/scene/Scene';
import { useSectionIndex } from '@/lib/useSectionIndex';
import { sceneStore } from '@/lib/sceneStore';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/motion';
import styles from './PageShell.module.css';

export type SectionSlot = {
  id: string;
  /** Extra screens of scroll before the next scene covers it. Stacked only. */
  dwell?: number;
  /**
   * How much air this section gets above it under the flow models.
   *
   * `major` opens a new part of the argument; `minor` elaborates on the
   * section before it and sits closer to it. Uniform spacing between every
   * section is what makes a page read as a sequence of slides rather than a
   * document with structure.
   */
  lead?: 'major' | 'minor';
  node: React.ReactNode;
};

/**
 * Keeps the progress rail working outside the stacked model.
 *
 * SceneStack publishes the active scene itself; the flow-based models have no
 * pinning to hook into, so position comes from an IntersectionObserver instead.
 */
function SectionTracker() {
  const { index } = useSectionIndex();
  useEffect(() => sceneStore.set(index), [index]);
  return null;
}

/**
 * Depth travel for the parallax model.
 *
 * Each band is offset against the scroll by an amount that alternates and
 * decays, so bands separate in depth instead of all sliding together. Written
 * to a CSS variable and applied as one composited transform per band, so the
 * whole effect costs no layout.
 */
function useParallax(enabled: boolean, ref: React.RefObject<HTMLDivElement | null>) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = ref.current;
    if (!root || !enabled || reduced) return;

    const ctx = gsap.context(() => {
      root.querySelectorAll<HTMLElement>('[data-scene]').forEach((band, i) => {
        if (i === 0) return;
        const inner = band.querySelector<HTMLElement>('[data-scene-inner]');
        if (!inner) return;
        const reach = 26 + (i % 3) * 14;

        ScrollTrigger.create({
          trigger: band,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            const shift = (self.progress - 0.5) * -reach;
            inner.style.setProperty('--band-shift', `${shift.toFixed(2)}px`);
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [enabled, reduced, ref]);
}

/**
 * Renders the page under the scroll model the active theme asks for.
 *
 * This is the part that makes a theme a different website rather than a
 * recoloured one: the same content is arranged by a different structure.
 *
 *   stacked     pinned full-viewport scenes, each covered by the next
 *   continuous  ordinary document flow
 *   framed      flow inside a fixed window frame (Retro, Terminal)
 *   parallax    flow with depth layering (Glass)
 *   snap        hard snapping between full blocks (Brutalist)
 *
 * The four flow models deliberately share one implementation and differ by
 * CSS. Nested scroll containers would break anchor links, fight Lenis and
 * strand keyboard users, so `framed` draws its chrome as a fixed overlay over
 * the normal document rather than scrolling content inside a box.
 */
export function PageShell({
  model,
  hero,
  sections,
}: {
  model: ScrollModel;
  hero: React.ReactNode;
  sections: readonly SectionSlot[];
}) {
  const flowRef = useRef<HTMLDivElement>(null);
  useParallax(model === 'parallax', flowRef);

  if (model === 'stacked') {
    return (
      <SceneStack>
        <Scene id="hero" transparent>
          {hero}
        </Scene>
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} dwell={s.dwell}>
            {s.node}
          </Scene>
        ))}
      </SceneStack>
    );
  }

  return (
    <div className={styles.flow} data-model={model} ref={flowRef}>
      <SectionTracker />
      <section id="hero" data-scene="hero" data-transparent="" className={styles.heroBand}>
        <div data-scene-inner="">{hero}</div>
      </section>
      {sections.map((s) => (
        <section
          key={s.id}
          id={s.id}
          data-scene={s.id}
          data-lead={s.lead ?? 'major'}
          className={styles.band}
        >
          <div className={styles.bandInner} data-scene-inner="">
            {s.node}
          </div>
        </section>
      ))}
    </div>
  );
}
