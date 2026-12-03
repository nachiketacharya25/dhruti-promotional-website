'use client';

import { useEffect, useState } from 'react';
import { sectionIndex } from '@/config/site';

/**
 * Tracks which section is currently in view so the nav can mark the matching
 * link and the rail label can name it. Uses IntersectionObserver rather than a
 * scroll handler so it costs nothing while idle.
 *
 * `index` is -1 until a section has been observed, and stays -1 on pages that
 * have none (the legal pages), so nothing is marked current there.
 */
export function useSectionIndex(): { index: number; label: string; id: string; group: string } {
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const els = sectionIndex
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (els.length === 0) return;

    // A hairline at the vertical centre of the viewport: whichever section it
    // crosses is the current one. Unlike an area-ratio test this stays right
    // for the tall, pinned sections.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const next = sectionIndex.findIndex((s) => s.id === entry.target.id);
          if (next !== -1) setActive(next);
        }
      },
      { threshold: 0, rootMargin: '-50% 0px -49% 0px' },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current = active >= 0 ? sectionIndex[active] : undefined;
  return {
    index: active,
    label: current?.label ?? '',
    id: current?.id ?? '',
    group: current?.group ?? '',
  };
}
