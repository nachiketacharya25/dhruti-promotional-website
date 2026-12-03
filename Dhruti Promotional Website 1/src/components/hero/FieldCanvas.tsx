'use client';

import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, PerformanceMonitor } from '@react-three/drei';
import { FlowField } from './FlowField';
import { QuantSurface } from './QuantSurface';
import { useReducedMotion, useDeviceProfile } from '@/lib/motion';

type Props = {
  /** 0 at the hero, 1 at the last scene. Drives intensity and camera depth. */
  depth: number;
};

export function FieldCanvas({ depth }: Props) {
  const reduced = useReducedMotion();
  const profile = useDeviceProfile();
  const [degraded, setDegraded] = useState(false);

  return (
    <Canvas
      // The field is always on screen now, so it runs whenever motion is
      // allowed; 'demand' renders a single still frame for reduced motion.
      frameloop={reduced ? 'demand' : 'always'}
      dpr={degraded ? [1, 1] : profile.dpr}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 8], fov: 42 }}
      style={{ pointerEvents: 'none' }}
    >
      {/* Halves the field and pins DPR to 1 if the frame rate sags. */}
      <PerformanceMonitor onDecline={() => setDegraded(true)} />
      <AdaptiveDpr pixelated={false} />
      <FlowField
        count={degraded ? Math.round(profile.count / 2) : profile.count}
        reduced={reduced}
        interactive={profile.interactive && !reduced}
        depth={depth}
      />
      {/* The surface is the hero's object, so it is skipped entirely once the
          frame rate has already been judged tight — the particle field is the
          load-bearing half of this composition. */}
      {!degraded && <QuantSurface depth={depth} reduced={reduced} />}
    </Canvas>
  );
}
