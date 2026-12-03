'use client';

import { useSyncExternalStore } from 'react';

/**
 * Which scene is currently on top of the stack.
 *
 * Published by SceneStack and consumed by the persistent WebGL field and the
 * progress rail. A module-level store rather than context: the field sits in a
 * fixed layer outside the scene tree, and a context would force the whole page
 * to re-render on every scene change.
 */
let active = 0;
const listeners = new Set<() => void>();

export const sceneStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => void listeners.delete(listener);
  },
  get: () => active,
  set(next: number) {
    if (next === active) return;
    active = next;
    listeners.forEach((l) => l());
  },
};

export function useActiveScene(): number {
  return useSyncExternalStore(sceneStore.subscribe, sceneStore.get, () => 0);
}
