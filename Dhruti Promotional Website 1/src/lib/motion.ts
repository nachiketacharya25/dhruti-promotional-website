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
const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mql = window.matchMedia(QUERY);
  mql.addEventListener('change', onChange);
  return () => mql.removeEventListener('change', onChange);
}

const getSnapshot = () => window.matchMedia(QUERY).matches;

/** Server and first client render agree on `false`, then the real value applies. */
const getServerSnapshot = () => false;

export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Coarse pointer / small viewport / few cores — used to scale down 3D work. */
function isLowPowerDevice(): boolean {
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const small = window.innerWidth < 768;
  const cores = navigator.hardwareConcurrency ?? 8;
  return coarse || small || cores <= 4;
}

export type DeviceProfile = {
  /** Particle count for the hero field. */
  count: number;
  /** Device pixel ratio clamp passed to the R3F canvas. */
  dpr: [number, number];
  /** Whether the hero field should track the cursor. */
  interactive: boolean;
};

/**
 * The hero's render budget, read from the device rather than from React state.
 *
 * useSyncExternalStore rather than an effect: deriving this in an effect means
 * rendering once at the wrong size and then again at the right one, and React
 * now flags that as a cascading render. The snapshot is cached so the returned
 * object is referentially stable between renders.
 */
const SERVER_PROFILE: DeviceProfile = { count: 6000, dpr: [1, 1.5], interactive: false };

let cachedProfile: DeviceProfile | null = null;

function subscribeProfile(onChange: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mql = window.matchMedia('(min-width: 768px)');
  const handle = () => {
    cachedProfile = null;
    onChange();
  };
  mql.addEventListener('change', handle);
  return () => mql.removeEventListener('change', handle);
}

function getProfileSnapshot(): DeviceProfile {
  if (cachedProfile === null) {
    const low = isLowPowerDevice();
    cachedProfile = {
      count: low ? 6000 : 20000,
      dpr: low ? [1, 1.5] : [1, 2],
      interactive: !low && window.matchMedia('(pointer: fine)').matches,
    };
  }
  return cachedProfile;
}

export function useDeviceProfile(): DeviceProfile {
  return useSyncExternalStore(subscribeProfile, getProfileSnapshot, () => SERVER_PROFILE);
}
