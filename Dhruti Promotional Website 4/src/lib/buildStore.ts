'use client';

import { useSyncExternalStore } from 'react';

/**
 * Holds the modules a visitor has selected in the Feature Library so the
 * contact form can open pre-filled with their specification.
 *
 * A module-level store with useSyncExternalStore rather than context: the two
 * consumers sit in different sections of the page with no useful common
 * ancestor below the page root, and this avoids re-rendering the whole tree on
 * every toggle.
 */
let selection: readonly string[] = [];
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());

export const buildStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => void listeners.delete(listener);
  },
  get: () => selection,
  toggle(item: string) {
    selection = selection.includes(item)
      ? selection.filter((i) => i !== item)
      : [...selection, item];
    emit();
  },
  clear() {
    selection = [];
    emit();
  },
};

/** Stable empty array so the static-export server render matches first hydration. */
const EMPTY: readonly string[] = [];

export function useBuildSelection(): readonly string[] {
  return useSyncExternalStore(buildStore.subscribe, buildStore.get, () => EMPTY);
}
