'use client';

import { useSyncExternalStore } from 'react';

/**
 * Single source of truth for `prefers-reduced-motion`.
 *
 * Implemented with useSyncExternalStore rather than a context provider: it
 * gives every consumer the same value from one subscription, stays correct if
 * the user flips the OS setting mid-session, and returns a stable server
 * snapshot so static export hydrates without a mismatch.
 */
const REDUCED = '(prefers-reduced-motion: reduce)';

function subscribeTo(query: string) {
  return (onChange: () => void) => {
    if (typeof window === 'undefined') return () => {};
    const mql = window.matchMedia(query);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  };
}

const subscribeReduced = subscribeTo(REDUCED);

/** Server and first client render agree on `false`, then the real value applies. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
}

/**
 * The breakpoint at which the layout becomes text / object / text. Below it the
 * object stops being a centrepiece and becomes a dimmed backdrop, so the 3D
 * scene also drops its pointer tracking and pixel-ratio ceiling.
 *
 * Must match `--bp-void` in globals.css (72rem).
 */
const DESKTOP = '(min-width: 72rem)';
const subscribeDesktop = subscribeTo(DESKTOP);

export function useIsDesktop(): boolean {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP).matches,
    () => true,
  );
}

/**
 * Whether a section can pin and be driven by scroll: the desktop layout AND a
 * viewport tall enough to hold its content without clipping.
 */
const PINNABLE = '(min-width: 72rem) and (min-height: 40rem)';
const subscribePinnable = subscribeTo(PINNABLE);

export function usePinnable(): boolean {
  return useSyncExternalStore(
    subscribePinnable,
    () => window.matchMedia(PINNABLE).matches,
    () => true,
  );
}

export type DeviceProfile = {
  /** Device pixel ratio clamp passed to the R3F canvas. */
  dpr: [number, number];
  /** Whether the scene should track the cursor. */
  interactive: boolean;
};

const SERVER_PROFILE: DeviceProfile = { dpr: [1, 1.5], interactive: false };

let cachedProfile: DeviceProfile | null = null;

function subscribeProfile(onChange: () => void) {
  return subscribeDesktop(() => {
    cachedProfile = null;
    onChange();
  });
}

function getProfileSnapshot(): DeviceProfile {
  if (cachedProfile === null) {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const small = window.innerWidth < 768;
    const cores = navigator.hardwareConcurrency ?? 8;
    const low = coarse || small || cores <= 4;
    cachedProfile = {
      dpr: low ? [1, 1.5] : [1, 2],
      interactive: !low && window.matchMedia('(pointer: fine)').matches,
    };
  }
  return cachedProfile;
}

/**
 * The scene's render budget, read from the device rather than from React state.
 * The snapshot is cached so the returned object is referentially stable
 * between renders.
 */
export function useDeviceProfile(): DeviceProfile {
  return useSyncExternalStore(subscribeProfile, getProfileSnapshot, () => SERVER_PROFILE);
}
