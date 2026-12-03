'use client';

import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, PerformanceMonitor } from '@react-three/drei';
import { Artifact } from './Artifact';
import { QuantSurface } from './QuantSurface';
import { useReducedMotion, useDeviceProfile, useIsDesktop } from '@/lib/motion';

export function FieldCanvas() {
  const reduced = useReducedMotion();
  const profile = useDeviceProfile();
  const desktop = useIsDesktop();
  const [degraded, setDegraded] = useState(false);

  return (
    <Canvas
      // Reduced motion renders a single still frame per change (the object
      // requests its own frames when the scene or stage changes).
      frameloop={reduced ? 'demand' : 'always'}
      dpr={degraded ? [1, 1] : profile.dpr}
      // Antialiasing is affordable now that the scene is line work rather than
      // tens of thousands of points, and hairlines look broken without it.
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 8], fov: 42 }}
      style={{ pointerEvents: 'none' }}
    >
      {/* Pins DPR to 1 and drops the surface if the frame rate sags. */}
      <PerformanceMonitor onDecline={() => setDegraded(true)} />
      <AdaptiveDpr pixelated={false} />
      {!degraded && <QuantSurface reduced={reduced} />}
      <Artifact
        reduced={reduced}
        compact={!desktop}
        interactive={profile.interactive && desktop && !reduced}
      />
    </Canvas>
  );
}
