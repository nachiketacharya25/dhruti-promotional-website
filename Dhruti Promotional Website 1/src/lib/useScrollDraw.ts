'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './motion';

/**
 * Drives the "draw itself in" behaviour shared by every graph on the site.
 *
 * Deliberately reveal-triggered rather than bound to raw scroll offset. The
 * page runs under five different scroll models — the stacked model pins scenes
 * so a section's own bounding box stops moving mid-scroll, which makes an
 * offset-derived progress value freeze halfway through the drawing. Starting a
 * fixed-duration draw when the figure first becomes visible behaves identically
 * under all five models.
 *
 * Returns 0 → 1.
 */
export function useScrollDraw<T extends HTMLElement>(duration = 1400) {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    let frame = 0;
    let start = 0;

    const step = (now: number) => {
      if (!start) start = now;
      // easeOutCubic: fast commitment, settled finish — a line drawn by
      // something decisive rather than a linear machine sweep.
      const t = Math.min((now - start) / duration, 1);
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [duration, reduced]);

  // Reduced motion is a derived override rather than a state write: the
  // finished graph is the information, the drawing is only its delivery. Doing
  // it here also keeps the effect free of a synchronous setState.
  return { ref, progress: reduced ? 1 : progress };
}
