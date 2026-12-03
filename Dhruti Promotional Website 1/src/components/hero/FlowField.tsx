'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { vertexShader, fragmentShader } from './flowField.glsl';
import { useResolvedVisual } from '@/design-system/useResolvedTokens';

/** Small, fast, deterministic PRNG — enough for scattering points. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const WIDTH = 13;
const HEIGHT = 4.2;

type Props = {
  count: number;
  reduced: boolean;
  interactive: boolean;
  /** 0 while the hero is on top, rising as later scenes cover it. */
  depth: number;
};

export function FlowField({ count, reduced, interactive, depth }: Props) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pointer = useRef(new THREE.Vector2(0, 0));
  const target = useRef(new THREE.Vector2(0, 0));
  const strength = useRef(0);
  const { viewport } = useThree();
  const visual = useResolvedVisual();

  /** Per-particle attributes. Built once — the shader does everything else. */
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const lanes = new Float32Array(count);
    const offsets = new Float32Array(count);

    // Deterministic, not Math.random(): building the field is part of render,
    // so it has to be pure. A fixed seed also means the hero looks identical on
    // every load instead of reshuffling if React recomputes the memo.
    const rand = mulberry32(0x9e3779b9);
    for (let i = 0; i < count; i += 1) {
      seeds[i] = rand();
      lanes[i] = Math.floor(rand() * 8);
      offsets[i] = rand();
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    geo.setAttribute('aLane', new THREE.BufferAttribute(lanes, 1));
    geo.setAttribute('aOffset', new THREE.BufferAttribute(offsets, 1));
    // Positions are computed in the vertex shader, so the default bounding
    // sphere is wrong and would let three.js frustum-cull the whole cloud.
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), WIDTH);
    return geo;
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      // Reduced motion renders a single representative frame mid-flow.
      uFlow: { value: reduced ? 0.5 : 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uMouseStrength: { value: 0 },
      uSize: { value: 2.4 },
      uDpr: { value: 1 },
      uWidth: { value: WIDTH },
      uHeight: { value: HEIGHT },
      // Placeholders only. The effect below writes the resolved token colours
      // before the first frame, so seeding them here would duplicate that and
      // tie this memo to a value it does not actually depend on.
      uColorData: { value: new THREE.Color() },
      uColorAlgo: { value: new THREE.Color() },
      uColorExec: { value: new THREE.Color() },
      uIntensity: { value: 1 },
    }),
    [reduced],
  );

  /**
   * Additive blending only works on dark ground — on a light theme every
   * particle would wash out to invisible. Light themes therefore switch to
   * normal blending with darkened particles, which is a real change in how the
   * field is drawn rather than a colour swap.
   */
  useEffect(() => {
    const material = materialRef.current;
    if (!material) return;
    const light = visual.polarity === 'light';

    const tone = (hex: string) => {
      const c = new THREE.Color(hex);
      // On light ground the particles must be darker than the background to
      // register at all; additive maths assumed the opposite.
      if (light) c.multiplyScalar(0.85);
      return c;
    };

    material.uniforms.uColorData.value = tone(visual.data);
    material.uniforms.uColorAlgo.value = tone(visual.algo);
    material.uniforms.uColorExec.value = tone(visual.exec);
    material.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
    material.needsUpdate = true;
  }, [visual]);

  useFrame((state, delta) => {
    const material = materialRef.current;
    if (!material || reduced) return;

    // delta is clamped: a backgrounded tab returns a huge delta on resume,
    // which would jump the whole field forward.
    const dt = Math.min(delta, 1 / 30);
    material.uniforms.uTime.value += dt;
    material.uniforms.uFlow.value += dt * 0.035;
    material.uniforms.uDpr.value = state.viewport.dpr;

    // Eased toward the target rather than snapped, so moving between scenes
    // reads as the system settling rather than a step change.
    //
    // Light themes get a much lower ceiling: the same particle density that
    // reads as atmosphere on near-black reads as noise over pale ground and
    // was competing with the hero copy.
    const ceiling = visual.polarity === 'light' ? 0.42 : 1;
    const targetIntensity = ceiling * (1 - depth * 0.72);
    const ease = 1 - Math.pow(0.02, dt);
    material.uniforms.uIntensity.value +=
      (targetIntensity - material.uniforms.uIntensity.value) * ease;

    // The camera pulls back as the stack deepens, so the field reads as
    // something the scenes are travelling over.
    state.camera.position.z += (8 + depth * 3.4 - state.camera.position.z) * ease;

    if (interactive) {
      // Pointer is in NDC; convert to the world units the shader works in.
      target.current.set(
        (state.pointer.x * viewport.width) / 2,
        (state.pointer.y * viewport.height) / 2,
      );
      pointer.current.lerp(target.current, 1 - Math.pow(0.001, dt));
      strength.current += (0.55 - strength.current) * dt * 3;
      material.uniforms.uMouse.value.copy(pointer.current);
      material.uniforms.uMouseStrength.value = strength.current;
    }
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
