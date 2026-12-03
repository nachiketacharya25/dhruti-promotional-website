'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneStore } from '@/lib/sceneStore';
import { vertexShader, fragmentShader } from './quantSurface.glsl';

/**
 * GRAPH 04 — a quant surface, the hero's full-bleed image.
 *
 * It shares the object's WebGL context deliberately: a second <Canvas> would
 * mean a second context, a second render loop and a second DPR budget for one
 * decorative layer.
 *
 * The lattice is generated from sine terms (see quantSurface.glsl) and reads
 * no data. It is the visual idea of a modelled surface, not a plot of one —
 * and it must stay that way, because a surface drawn from anything resembling
 * real figures would be a claim about results.
 *
 * Ridges are Warm Cream, troughs Driftwood: the system's two warm neutrals,
 * so the surface belongs to the palette instead of borrowing an accent.
 */

const EXTENT = new THREE.Vector2(9, 6);
const COLS = 56;
const ROWS = 34;

/** A representative still for reduced motion — mid-wave, not flat. */
const STILL_TIME = 2.4;

/** Ceiling is low by design: this sits behind the one <h1> on the site. */
const CEILING = 0.55;

type Props = { reduced: boolean };

export function QuantSurface({ reduced }: Props) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  /**
   * An indexed line grid rather than a wireframe material: wireframing a plane
   * draws the triangulation diagonals too, which reads as a mesh of triangles
   * instead of a lattice.
   */
  const geometry = useMemo(() => {
    const positions = new Float32Array(COLS * ROWS * 3);
    for (let j = 0; j < ROWS; j += 1) {
      for (let i = 0; i < COLS; i += 1) {
        const k = (j * COLS + i) * 3;
        positions[k] = (i / (COLS - 1) - 0.5) * 2 * EXTENT.x;
        positions[k + 1] = (j / (ROWS - 1) - 0.5) * 2 * EXTENT.y;
        positions[k + 2] = 0;
      }
    }

    const indices: number[] = [];
    for (let j = 0; j < ROWS; j += 1) {
      for (let i = 0; i < COLS; i += 1) {
        const a = j * COLS + i;
        if (i < COLS - 1) indices.push(a, a + 1);
        if (j < ROWS - 1) indices.push(a, a + COLS);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setIndex(indices);
    // Heights are applied in the vertex shader, so the derived bounds would be
    // a flat plane and three.js could cull the surface at a steep camera.
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), EXTENT.length() + 2);
    return geo;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: reduced ? STILL_TIME : 0 },
      uAmp: { value: 1.15 },
      uExtent: { value: EXTENT.clone() },
      uColorLow: { value: new THREE.Color('#6c5f51') },
      uColorHigh: { value: new THREE.Color('#ffedd7') },
      uOpacity: { value: 0 },
    }),
    [reduced],
  );

  useFrame((_, delta) => {
    const material = materialRef.current;
    if (!material) return;

    // Only the hero owns the surface; the object takes over from the next scene.
    const targetOpacity = sceneStore.get() === 0 ? CEILING : 0;

    if (reduced) {
      material.uniforms.uOpacity.value = targetOpacity;
      return;
    }

    const dt = Math.min(delta, 1 / 30);
    material.uniforms.uTime.value += dt;

    const ease = 1 - Math.pow(0.02, dt);
    material.uniforms.uOpacity.value +=
      (targetOpacity - material.uniforms.uOpacity.value) * ease;
  });

  return (
    <lineSegments
      geometry={geometry}
      frustumCulled={false}
      // Laid down to horizontal, then tipped back a little so the ridges read
      // in perspective rather than as a flat contour map.
      rotation={[-Math.PI / 2 + 0.3, 0, 0]}
      position={[0, -2.5, -1.5]}
    >
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}
