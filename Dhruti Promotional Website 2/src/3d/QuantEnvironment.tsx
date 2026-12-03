import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { brand } from "@/design-system/tokens";

function NodeNetwork({ count, animate }: { count: number; animate: boolean }) {
  const group = useRef<THREE.Group>(null);

  const { positions, edges } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 * 3.1;
      const r = 2.4 + (i % 5) * 0.5;
      pts.push(
        new THREE.Vector3(
          Math.cos(a) * r,
          Math.sin(i * 1.7) * 1.5 + 0.6,
          Math.sin(a) * r * 0.75,
        ),
      );
    }
    const segs: number[] = [];
    pts.forEach((p, i) => {
      pts.slice(i + 1).forEach((q, j) => {
        if (p.distanceTo(q) < 2.2 && (i + j) % 2 === 0) {
          segs.push(p.x, p.y, p.z, q.x, q.y, q.z);
        }
      });
    });
    const edgeGeom = new THREE.BufferGeometry();
    edgeGeom.setAttribute("position", new THREE.Float32BufferAttribute(segs, 3));
    return { positions: pts, edges: edgeGeom };
  }, [count]);

  useFrame((_, delta) => {
    if (animate && group.current) group.current.rotation.y += delta * 0.12;
  });

  return (
    <group ref={group}>
      <primitive
        object={
          new THREE.LineSegments(
            edges,
            new THREE.LineBasicMaterial({ color: brand.olive, transparent: true, opacity: 0.35 }),
          )
        }
      />
      {positions.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.075, 10, 10]} />
          <meshBasicMaterial color={brand.olive} />
        </mesh>
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.9, 0]}>
        <planeGeometry args={[16, 16, 22, 22]} />
        <meshBasicMaterial color={brand.olive} wireframe transparent opacity={0.16} />
      </mesh>
    </group>
  );
}

export default function QuantEnvironment({
  reduced = false,
  mobile = false,
}: {
  reduced?: boolean;
  mobile?: boolean;
}) {
  const animate = !reduced;
  return (
    <Canvas
      flat
      dpr={[1, mobile ? 1.2 : 1.7]}
      frameloop={animate ? "always" : "demand"}
      camera={{ position: [0, 2.6, 8.5], fov: 48 }}
      gl={{ antialias: true, alpha: true }}
      role="img"
      aria-label="Illustrative three-dimensional node network floating over a wireframe landscape, representing a connected quantitative system. Drag to orbit."
    >
      <NodeNetwork count={mobile ? 26 : 54} animate={animate} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.9}
      />
    </Canvas>
  );
}
