'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/motion';
import { sceneStore } from '@/lib/sceneStore';
import styles from './Scene.module.css';

/**
 * Drives the depth handoff between stacked scenes.
 *
 * The stacking itself is pure CSS (`position: sticky` on every scene inside one
 * tall container). This adds the cinematic part, in two halves: the incoming
 * scene's contents lag behind its frame and settle as it takes the viewport,
 * and the outgoing scene recedes — scales back, dims, and clears its background
 * so the WebGL field shows through the gap before the incoming scene seals it.
 * That glimpse of the field between chapters is what makes it read as one
 * continuous system rather than a sequence of pages.
 */
export function SceneStack({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Must match the CSS stacking query exactly, or the handoff would run
      // against scenes that are laid out in normal flow.
      mm.add('(min-width: 64rem) and (min-height: 40rem)', () => {
        const scenes = Array.from(root.querySelectorAll<HTMLElement>('[data-scene]'));

        scenes.forEach((scene, i) => {
          const inner = scene.querySelector<HTMLElement>('[data-scene-inner]');
          const next = scenes[i + 1];

          // Report which scene is on top, for the rail and the field.
          ScrollTrigger.create({
            trigger: scene,
            start: 'top top+=1',
            end: next ? 'bottom top' : 'bottom bottom',
            onToggle: (self) => self.isActive && sceneStore.set(i),
          });

          if (!inner) return;

          // The arrival. The scene's frame is carried up by the scroll itself;
          // this lags its contents behind that frame and settles them as the
          // scene takes the viewport, so the handoff has two halves instead of
          // one. The hero is skipped — it is the landing view, not an arrival.
          //
          // This and the recede below both write to `inner`, but their scroll
          // ranges cannot overlap: this one ends when the scene reaches the top
          // and the recede only begins once the scene after it appears.
          if (i > 0) {
            ScrollTrigger.create({
              trigger: scene,
              start: 'top bottom',
              end: 'top top',
              scrub: 0.5,
              onUpdate: (self) => {
                const p = self.progress;
                gsap.set(inner, { y: (1 - p) * 32, opacity: 0.45 + p * 0.55 });
              },
            });
          }

          if (!next) return;

          // The recede, scrubbed against the incoming scene's travel: starts
          // when the next scene's top enters the viewport, completes when it
          // has fully covered this one.
          //
          // scrub is a smoothing time rather than `true`: tied rigidly to the
          // wheel, the depth change inherits every jitter in the input device.
          ScrollTrigger.create({
            trigger: next,
            start: 'top bottom',
            end: 'top top',
            scrub: 0.5,
            onUpdate: (self) => {
              const p = self.progress;
              gsap.set(inner, {
                scale: 1 - p * 0.09,
                opacity: 1 - p * 0.75,
                filter: `blur(${p * 4}px)`,
              });
              scene.style.setProperty('--scene-bg', String(1 - p));
            },
          });
        });
      });
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div className={styles.stack} ref={rootRef} data-stack="">
      {children}
    </div>
  );
}
