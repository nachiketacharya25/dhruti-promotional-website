'use client';

/**
 * Which stage (row) of each section the visitor is looking at.
 *
 * Sections write it when a row is hovered, focused, clicked or auto-advanced;
 * the 3D object reads it every frame to decide which part of itself to light.
 * A module-level store keyed by section id, read imperatively: the canvas
 * lives outside the section tree and must not re-render React on every change.
 */
const stages = new Map<string, number>();
const listeners = new Set<() => void>();

export const stageStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => void listeners.delete(listener);
  },
  get: (sectionId: string) => stages.get(sectionId) ?? 0,
  set(sectionId: string, stage: number) {
    if (stages.get(sectionId) === stage) return;
    stages.set(sectionId, stage);
    listeners.forEach((l) => l());
  },
};
