'use client';

import { useEffect } from 'react';
import { useSectionIndex } from '@/lib/useSectionIndex';
import { sceneStore } from '@/lib/sceneStore';

/**
 * Publishes the section in view to sceneStore, which the 3D stage and the rail
 * label read. Renders nothing.
 */
export function SectionTracker() {
  const { index } = useSectionIndex();
  useEffect(() => {
    if (index >= 0) sceneStore.set(index);
  }, [index]);
  return null;
}
