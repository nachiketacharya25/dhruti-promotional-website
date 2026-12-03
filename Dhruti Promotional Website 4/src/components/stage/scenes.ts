import type { ShapeId } from './shapes';

export type SceneConfig = {
  /**
   * The shape shown for each stage of the section. One entry means the shape is
   * fixed; several mean the stage picks which one, so the object morphs as the
   * visitor moves through the list.
   */
  shapes: readonly ShapeId[];
  /** Light the part of the object that matches the selected stage. */
  highlight?: boolean;
  /** Yaw speed in radians per second. */
  spin?: number;
};

/**
 * Which shape each section shows. The hero is absent on purpose: it owns the
 * lattice surface instead, and the object fades in on the section after it.
 */
export const SCENES: Record<string, SceneConfig> = {
  platform: { shapes: ['stack'], highlight: true },
  features: { shapes: ['modules'], highlight: true, spin: 0.08 },
  // Requirement → logic → system → integration → deployment.
  solutions: { shapes: ['scatter', 'graph', 'stack', 'pipeline', 'cube'] },
  engagement: { shapes: ['cube'] },
  technology: { shapes: ['constellation'], highlight: true },
  infrastructure: { shapes: ['pipeline'], highlight: true },
  example: { shapes: ['structure'], spin: 0.12 },
  services: { shapes: ['cycle'], highlight: true, spin: 0.3 },
  contact: { shapes: ['cube'], spin: 0.1 },
};
