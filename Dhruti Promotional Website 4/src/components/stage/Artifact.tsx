'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { sectionIndex } from '@/config/site';
import { sceneStore } from '@/lib/sceneStore';
import { stageStore } from '@/lib/stageStore';
import { buildStore } from '@/lib/buildStore';
import { features } from '@/config/content';
import { ALWAYS, SEGMENTS, getShape, type ShapeId } from './shapes';
import { SCENES } from './scenes';

/** Lines are drawn in ink and thin out toward the paper they are printed on. */
const INK = new THREE.Color('#1d1d1b');
const PAPER = new THREE.Color('#e2dedb');
const VERTS = SEGMENTS * 2;

/** Points of light travelling along the wireframe — the "running system". */
const PULSES = 56;

/** Which feature group each selectable module belongs to, built once. */
const ITEM_GROUP = new Map<string, number>();
features.groups.forEach((g, gi) => g.items.forEach((item) => ITEM_GROUP.set(item, gi)));

/** Picks in a group needed to unlock each tier of its cube (index = tier). */
const TIER_AT = [0, 1, 3, 5];

/** Diameter of the widest shape, in local units — used to fit it to a column. */
const EXTENT = 3.2;

type Props = {
  /** Snap between shapes instead of easing, and stop spinning. */
  reduced: boolean;
  /** Below the desktop breakpoint: a dimmed backdrop rather than a centrepiece. */
  compact: boolean;
  /** Track the pointer. */
  interactive: boolean;
};

/**
 * The centre-stage object: one ink wireframe that persists down the page and
 * changes shape with the section (and with the stage the visitor has selected
 * inside it).
 *
 * All state is read imperatively from the stores inside useFrame, so a scene
 * change never re-renders React. A single LineSegments and a single draw call.
 */
export function Artifact({ reduced, compact, interactive }: Props) {
  const rig = useRef<THREE.Group>(null);
  const material = useRef<THREE.LineBasicMaterial>(null);
  const invalidate = useThree((s) => s.invalidate);

  // Which shape is on show, kept across the hero (where the object is faded
  // out) so it does not jump to a different shape while disappearing.
  const shapeId = useRef<ShapeId>('stack');
  const yaw = useRef(0.6);
  const pitch = useRef(0.9);
  const look = useRef({ x: 0, y: 0 });
  const pulseMat = useRef<THREE.PointsMaterial>(null);
  // Picks per feature group, and a decaying "thump" fired on every pick.
  const counts = useRef<number[]>(features.groups.map(() => 0));
  const lastSelection = useRef<readonly string[]>([]);
  const burst = useRef(0);
  const clock = useRef(0);
  // Indices of the current shape's non-degenerate segments, per shape.
  const live = useRef<{ id: ShapeId | null; idx: number[] }>({ id: null, idx: [] });

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const position = new THREE.BufferAttribute(new Float32Array(VERTS * 3), 3);
    const color = new THREE.BufferAttribute(new Float32Array(VERTS * 3), 3);
    position.setUsage(THREE.DynamicDrawUsage);
    color.setUsage(THREE.DynamicDrawUsage);
    // Start every line at paper colour, so the object inks in rather than
    // flashing solid black on its first frames.
    for (let v = 0; v < VERTS; v += 1) color.setXYZ(v, PAPER.r, PAPER.g, PAPER.b);
    geo.setAttribute('position', position);
    geo.setAttribute('color', color);
    // Positions are rewritten every frame; a fixed sphere avoids re-deriving it.
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 4);
    return geo;
  }, []);

  const pulseGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(PULSES * 3), 3));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 4);
    return geo;
  }, []);

  useEffect(
    () => () => {
      geometry.dispose();
      pulseGeometry.dispose();
    },
    [geometry, pulseGeometry],
  );

  // Under `frameloop="demand"` nothing renders unless asked: a scene or stage
  // change has to request its own frame.
  useEffect(() => {
    const unsubScene = sceneStore.subscribe(() => invalidate());
    const unsubStage = stageStore.subscribe(() => invalidate());
    const unsubBuild = buildStore.subscribe(() => {
      burst.current = 1;
      invalidate();
    });
    return () => {
      unsubScene();
      unsubStage();
      unsubBuild();
    };
  }, [invalidate]);

  useFrame((state, delta) => {
    const group = rig.current;
    const mat = material.current;
    if (!group || !mat) return;

    const sceneIdx = sceneStore.get();
    const sceneId = sectionIndex[sceneIdx]?.id ?? 'hero';
    const config = SCENES[sceneId];
    const stage = stageStore.get(sceneId);

    if (config) {
      shapeId.current = config.shapes[Math.min(stage, config.shapes.length - 1)];
    }
    const shape = getShape(shapeId.current);
    const activeGroup = config?.highlight ? stage : -1;

    const dt = Math.min(delta, 1 / 30);
    const ease = reduced ? 1 : 1 - Math.exp(-dt * 4.5);

    // --- morph positions and colours toward the target shape ---
    const position = geometry.getAttribute('position') as THREE.BufferAttribute;
    const color = geometry.getAttribute('color') as THREE.BufferAttribute;
    const pos = position.array as Float32Array;
    const col = color.array as Float32Array;
    const target = shape.pos;

    // --- what the visitor has built so far, per feature group ---
    const selection = buildStore.get();
    if (selection !== lastSelection.current) {
      lastSelection.current = selection;
      const next = features.groups.map(() => 0);
      for (const item of selection) {
        const g = ITEM_GROUP.get(item);
        if (g !== undefined) next[g] += 1;
      }
      counts.current = next;
    }
    const picks = counts.current;
    const isModules = shapeId.current === 'modules';
    const isTier = (gid: number) => isModules && gid >= 10 && gid < 40;
    // A tier is hidden until its group has enough picks.
    const tierHidden = (gid: number) => isTier(gid) && picks[gid % 10] < TIER_AT[Math.floor(gid / 10)];

    let moved = false;
    for (let s = 0; s < SEGMENTS; s += 1) {
      // Hidden tiers collapse to the origin and grow back out when unlocked.
      const hide = tierHidden(shape.group[s]);
      for (let j = 0; j < 6; j += 1) {
        const i = s * 6 + j;
        const d = (hide ? 0 : target[i]) - pos[i];
        if (d * d > 1e-9) {
          pos[i] += d * ease;
          moved = true;
        }
      }
    }

    for (let s = 0; s < SEGMENTS; s += 1) {
      const g = shape.group[s];
      let level: number;
      if (isTier(g)) level = tierHidden(g) ? 0 : 1;
      else if (activeGroup < 0) level = 0.8;
      else if (g === ALWAYS) level = 0.42;
      else if (g === activeGroup) level = 1;
      else level = isModules && picks[g] > 0 ? 0.6 : 0.16;

      // On a light ground "dim" means closer to the paper, not closer to black.
      const r = PAPER.r + (INK.r - PAPER.r) * level;
      const gr = PAPER.g + (INK.g - PAPER.g) * level;
      const b = PAPER.b + (INK.b - PAPER.b) * level;
      const base = s * 6;
      for (let v = 0; v < 2; v += 1) {
        const o = base + v * 3;
        if (
          Math.abs(col[o] - r) > 1e-3 ||
          Math.abs(col[o + 1] - gr) > 1e-3 ||
          Math.abs(col[o + 2] - b) > 1e-3
        ) {
          col[o] += (r - col[o]) * ease;
          col[o + 1] += (gr - col[o + 1]) * ease;
          col[o + 2] += (b - col[o + 2]) * ease;
          moved = true;
        }
      }
    }

    if (moved) {
      position.needsUpdate = true;
      color.needsUpdate = true;
    }

    // --- pulses: light riding random edges of whatever shape is on show ---
    if (live.current.id !== shapeId.current) {
      const idx: number[] = [];
      for (let sIdx = 0; sIdx < SEGMENTS; sIdx += 1) {
        const o = sIdx * 6;
        const dx = target[o + 3] - target[o];
        const dy = target[o + 4] - target[o + 1];
        const dz = target[o + 5] - target[o + 2];
        if (dx * dx + dy * dy + dz * dz > 1e-4) idx.push(sIdx);
      }
      live.current = { id: shapeId.current, idx };
    }
    const pulsePos = pulseGeometry.getAttribute('position') as THREE.BufferAttribute;
    const pp = pulsePos.array as Float32Array;
    const pool = live.current.idx;
    if (!reduced) clock.current += dt;
    for (let k = 0; k < PULSES; k += 1) {
      const phase = clock.current * 0.45 + k * 0.618034;
      const cycle = Math.floor(phase);
      const t = phase - cycle;
      const seg = pool.length ? pool[(cycle * 7919 + k * 104729) % pool.length] : 0;
      const o = seg * 6;
      pp[k * 3] = pos[o] + (pos[o + 3] - pos[o]) * t;
      pp[k * 3 + 1] = pos[o + 1] + (pos[o + 4] - pos[o + 1]) * t;
      pp[k * 3 + 2] = pos[o + 2] + (pos[o + 5] - pos[o + 2]) * t;
    }
    pulsePos.needsUpdate = true;
    const pm = pulseMat.current;
    if (pm) pm.opacity = reduced ? 0 : mat.opacity;

    // --- presence: hidden over the hero, dimmed to a backdrop when compact ---
    const wanted = config ? (compact ? 0.16 : 1) : 0;
    mat.opacity += (wanted - mat.opacity) * (reduced ? 1 : 1 - Math.exp(-dt * 3));
    group.visible = mat.opacity > 0.01;

    // --- fit to the middle column ---
    const { width, height } = state.viewport;
    const fit = compact
      ? Math.min(width * 0.86, height * 0.5) / EXTENT
      : Math.min(width * 0.34, height * 0.56) / EXTENT;
    burst.current = reduced ? 0 : burst.current * Math.exp(-dt * 5);
    group.scale.setScalar(fit * (1 + burst.current * 0.07));

    // --- orientation: top-down at the start of the page, three-quarter later ---
    const depth = sceneIdx / Math.max(1, sectionIndex.length - 1);
    const pitchTarget = 0.85 - depth * 0.5;
    pitch.current += (pitchTarget - pitch.current) * ease;
    if (!reduced) yaw.current += dt * (config?.spin ?? 0.16);

    const lk = look.current;
    const px = interactive ? state.pointer.x : 0;
    const py = interactive ? state.pointer.y : 0;
    lk.x += (px - lk.x) * (reduced ? 1 : 0.06);
    lk.y += (py - lk.y) * (reduced ? 1 : 0.06);

    group.rotation.set(pitch.current - lk.y * 0.12, yaw.current + lk.x * 0.3, 0);
  });

  return (
    <group ref={rig} visible={false}>
      <lineSegments geometry={geometry} frustumCulled={false}>
        <lineBasicMaterial
          ref={material}
          vertexColors
          transparent
          opacity={0}
          depthWrite={false}
        />
      </lineSegments>
      <points geometry={pulseGeometry} frustumCulled={false}>
        <pointsMaterial
          ref={pulseMat}
          color="#1d1d1b"
          size={3.5}
          sizeAttenuation={false}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
