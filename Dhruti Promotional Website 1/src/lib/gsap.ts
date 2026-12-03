'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Registers plugins exactly once and exposes the shared motion vocabulary.
 * Import `gsap` and `ScrollTrigger` from here, never from the package directly,
 * so registration can't be missed.
 */
let registered = false;
if (typeof window !== 'undefined' && !registered) {
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

/** Mirrors the --ease-* / --dur-* tokens in globals.css. */
export const EASE = {
  out: 'expo.out',
  inOut: 'power3.inOut',
} as const;

export const DUR = {
  fast: 0.18,
  mid: 0.42,
  slow: 0.9,
} as const;

export { gsap, ScrollTrigger };
