'use client';

import { useSyncExternalStore } from 'react';

export type ResolvedVisual = {
  data: string;
  algo: string;
  exec: string;
  bg: string;
  polarity: 'dark' | 'light';
};

const SERVER: ResolvedVisual = {
  data: '#737c87', algo: '#3d7bff', exec: '#17c3a2', bg: '#060708', polarity: 'dark',
};

function read(): ResolvedVisual {
  const cs = getComputedStyle(document.documentElement);
  const get = (name: string, fallback: string) => cs.getPropertyValue(name).trim() || fallback;
  return {
    data: get('--ds-text-subtle', SERVER.data),
    algo: get('--ds-accent', SERVER.algo),
    exec: get('--ds-accent-2', SERVER.exec),
    bg: get('--ds-bg', SERVER.bg),
    polarity: (document.documentElement.dataset.polarity as 'dark' | 'light') ?? 'dark',
  };
}

/**
 * Bridges CSS tokens into WebGL.
 *
 * Three.js cannot read CSS variables, so without this the field would stay on
 * the original palette while the rest of the site rethemed around it.
 *
 * useSyncExternalStore rather than an effect: the document's attributes *are*
 * the external store, and deriving them in an effect means rendering once with
 * the wrong colours and again with the right ones. The snapshot is cached and
 * invalidated only by the observer, so the returned object stays referentially
 * stable and React does not loop.
 */
let cache: ResolvedVisual | null = null;
const listeners = new Set<() => void>();
let observer: MutationObserver | null = null;

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!observer) {
    observer = new MutationObserver(() => {
      cache = null;
      listeners.forEach((l) => l());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-palette', 'data-polarity'],
    });
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      observer?.disconnect();
      observer = null;
    }
  };
}

function getSnapshot(): ResolvedVisual {
  if (!cache) cache = read();
  return cache;
}

export function useResolvedVisual(): ResolvedVisual {
  return useSyncExternalStore(subscribe, getSnapshot, () => SERVER);
}
