'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { stageStore } from './stageStore';
import { useReducedMotion, usePinnable } from './motion';
import { scrollToY } from './scrollTo';

/** How long each stage holds before an un-pinned section advances by itself. */
const ADVANCE_MS = 5200;

/** Extra scroll, in viewport heights, a pinned section spends per stage. */
export const PER_STAGE_VH = 45;

/**
 * Drives a multi-stage section.
 *
 * On desktop the section is tall and its content is pinned: scroll position
 * *is* the stage, so the visitor never has to find something to hover. Below
 * the desktop layout, or with reduced motion, it degrades to a normal-height
 * section whose stages advance on their own until the visitor picks one.
 *
 * `--fill` (0..1) is written straight to the section element while pinned, so
 * the spine animates every frame without re-rendering React.
 */
export function useScrollStages(id: string, count: number) {
  const ref = useRef<HTMLElement>(null);
  const pinnable = usePinnable();
  const reduced = useReducedMotion();
  const pinned = count > 1 && pinnable && !reduced;

  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    stageStore.set(id, active);
  }, [id, active]);

  // Pinned: stage from scroll position.
  useEffect(() => {
    const el = ref.current;
    if (!pinned || !el) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      // The spine's fill reaches stage i's node exactly as that stage is
      // centred in its slice of the scroll.
      const fill = Math.min(1, Math.max(0, (p * count - 0.5) / (count - 1)));
      el.style.setProperty('--fill', fill.toFixed(4));
      setActive(Math.min(count - 1, Math.floor(p * count)));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [pinned, count]);

  // Un-pinned: know when the section is on screen so the timer only runs then.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (pinned || count < 2 || reduced || touched || !inView) return;
    const timer = window.setInterval(() => setActive((a) => (a + 1) % count), ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [pinned, count, reduced, touched, inView]);

  const select = useCallback(
    (index: number) => {
      setTouched(true);
      const el = ref.current;
      if (pinned && el) {
        // Jump the scroll to the middle of that stage's slice.
        const r = el.getBoundingClientRect();
        const span = r.height - window.innerHeight;
        scrollToY(window.scrollY + r.top + ((index + 0.5) / count) * span);
      } else {
        setActive(index);
      }
    },
    [pinned, count],
  );

  const style = (
    pinned
      ? { '--n': count - 1 }
      : { '--fill': count > 1 ? active / (count - 1) : 0 }
  ) as unknown as React.CSSProperties;

  return { ref, active, pinned, touched, select, style };
}
