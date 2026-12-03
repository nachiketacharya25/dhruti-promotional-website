import type Lenis from 'lenis';

/**
 * The smooth-scroll instance, shared so jumps (a spine row, a tray button)
 * travel through Lenis instead of fighting it with a native smooth scroll.
 */
let instance: Lenis | null = null;

export function registerLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function scrollToY(y: number) {
  if (instance) instance.scrollTo(y, { duration: 1.3 });
  else window.scrollTo({ top: y, behavior: 'smooth' });
}
