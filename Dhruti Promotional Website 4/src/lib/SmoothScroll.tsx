'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/motion';
import { registerLenis } from '@/lib/scrollTo';

/**
 * Smooth scrolling, driven by the GSAP ticker so Lenis and ScrollTrigger share
 * one RAF loop rather than fighting over two. Disabled outright under reduced
 * motion — native scrolling is the accessible behaviour, not a degraded one.
 *
 * `anchors` makes same-page `/#section` links glide instead of jumping; links
 * to another page (the legal pages linking home) fall through to the browser.
 */
export function SmoothScroll() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.6,
      anchors: true,
    });

    registerLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      registerLenis(null);
      lenis.destroy();
    };
  }, [reduced]);

  return null;
}
