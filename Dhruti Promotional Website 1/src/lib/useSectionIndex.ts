'use client';

import { useEffect, useState } from 'react';
import { sectionIndex } from '@/config/site';

/**
 * Tracks which section is currently in view so the nav can show a live margin
 * index (`§03 / TECHNOLOGY`) and mark the matching link. Uses
 * IntersectionObserver rather than a scroll handler so it costs nothing while
 * idle.
 */
export function useSectionIndex(): { index: number; label: string; id: string } {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = sectionIndex
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (els.length === 0) return;

    const visible = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
          else visible.delete(entry.target.id);
        }
        let bestId: string | null = null;
        let bestRatio = 0;
        for (const [id, ratio] of visible) {
          if (ratio >= bestRatio) { bestRatio = ratio; bestId = id; }
        }
        if (bestId) {
          const next = sectionIndex.findIndex((s) => s.id === bestId);
          if (next !== -1) setActive(next);
        }
      },
      { threshold: [0.15, 0.4, 0.75], rootMargin: '-20% 0px -40% 0px' },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return {
    index: active,
    label: sectionIndex[active]?.label ?? '',
    id: sectionIndex[active]?.id ?? '',
  };
}
