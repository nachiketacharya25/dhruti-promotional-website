'use client';

import { useCallback, useSyncExternalStore } from 'react';
import type { Appearance } from '@/design-system/types';
import { THEME_BY_ID } from '@/design-system/themes';
import { applyAppearance } from '@/design-system/resolve';
import {
  DEFAULT_APPEARANCE, readAppearance, writeAppearance,
} from '@/design-system/persistence';

/**
 * Owns the three selections as an external store.
 *
 * localStorage is the external system here, so reading it in an effect and
 * calling setState would render once with the defaults and again with the
 * stored value — a cascading render. Snapshots are cached so they stay
 * referentially stable between renders.
 *
 * `transitioning` is set by the update that changes the theme rather than
 * observed afterwards by an effect. Changing a theme swaps the hero, the
 * navigation and often the scroll model, so the cover is a consequence of the
 * action, not a reaction to it.
 */
type State = { appearance: Appearance; transitioning: boolean };

let state: State | null = null;
const listeners = new Set<() => void>();
let timer = 0;

const SERVER: State = { appearance: DEFAULT_APPEARANCE, transitioning: false };

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

function getSnapshot(): State {
  if (!state) state = { appearance: readAppearance(), transitioning: false };
  return state;
}

function emit() {
  listeners.forEach((l) => l());
}

export function useAppearance() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => SERVER);

  const update = useCallback((patch: Partial<Appearance>) => {
    const current = getSnapshot();
    const next = { ...current.appearance, ...patch };
    const themeChanged = next.theme !== current.appearance.theme;

    applyAppearance(document.documentElement, THEME_BY_ID[next.theme], next.palette, next.font);
    writeAppearance(next);

    state = { appearance: next, transitioning: themeChanged };
    emit();

    if (themeChanged) {
      window.clearTimeout(timer);
      // Long enough for the lazy variant to mount behind the cover, short
      // enough that the switch still feels immediate.
      timer = window.setTimeout(() => {
        state = { appearance: next, transitioning: false };
        emit();
      }, 260);
    }
  }, []);

  return { appearance: snapshot.appearance, transitioning: snapshot.transitioning, update };
}
