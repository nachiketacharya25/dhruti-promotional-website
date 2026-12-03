import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { brand } from "@/design-system/tokens";

function noise(x: number, z: number, t: number) {
  return (
    Math.sin(x * 0.45 + t * 0.35) * 0.45 +
    Math.sin(z * 0.32 - t * 0.22) * 0.35 +
    Math.sin((x + z) * 0.22 + t * 0.5) * 0.25
  );
}

/** Deforming wireframe "market surface". Abstract by design — no real data. */
function Surface({ segments, animate }: { segments: number; animate: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  const geom = useMemo(
    () => new THREE.PlaneGeometry(26, 16, segments, Math.round(segments * 0.6)),
    [segments],
  );
  const base = useMemo(() => Float32Array.from(geom.attributes["position"]!.array), [geom]);

  const deform = (t: number) => {
    const pos = geom.attributes["position"] as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3]!;
      const y = base[i * 3 + 1]!;
      pos.setZ(i, noise(x, y, t));
    }
    pos.needsUpdate = true;
  };

  useMemo(() => deform(0), [geom]);

  useFrame(({ clock }) => {
    if (!animate) return;
    deform(clock.elapsedTime);
  });

  return (
    <mesh ref={ref} geometry={geom} rotation={[-Math.PI / 2.35, 0, 0]} position={[0, -1.6, 0]}>
      <meshBasicMaterial
        color={brand.olive}
        wireframe
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </mesh>
  );
}

const STAGES = ["Market Data", "Algorithm", "Execution", "Monitoring"] as const;

function FlowPath({ animate }: { animate: boolean }) {
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-9, -0.4, 3.2),
        new THREE.Vector3(-3.2, 0.9, 1.2),
        new THREE.Vector3(2.6, 0.2, -0.6),
        new THREE.Vector3(8.6, 1.3, -2.6),
      ]),
    [],
  );
  const line = useMemo(() => new THREE.BufferGeometry().setFromPoints(curve.getPoints(80)), [curve]);
  const pulses = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!pulses.current) return;
    const t = animate ? clock.elapsedTime * 0.12 : 0.35;
    pulses.current.children.forEach((child, i) => {
      const p = curve.getPoint(((t + i / 3) % 1 + 1) % 1);
      child.position.copy(p);
    });
  });

  return (
    <group>
      <primitive object={new THREE.Line(line, new THREE.LineBasicMaterial({ color: brand.olive, transparent: true, opacity: 0.6 }))} />
      <group ref={pulses}>
        {[0, 1, 2].map((i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.13, 12, 12]} />
            <meshBasicMaterial color={brand.olive} />
          </mesh>
        ))}
      </group>
      {STAGES.map((_, i) => {
        const p = curve.getPoint(i / (STAGES.length - 1));
        return (
          <mesh key={i} position={[p.x, p.y, p.z]}>
            <ringGeometry args={[0.18, 0.24, 24]} />
            <meshBasicMaterial color={brand.olive} transparent opacity={0.9} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
    </group>
  );
}

function Rig({ animate, parallax }: { animate: boolean; parallax: boolean }) {
  const { camera, pointer } = useThree();
  const scrollRef = useRef(0);

  useFrame((_, delta) => {
    if (!animate) return;
    scrollRef.current = typeof window === "undefined" ? 0 : Math.min(window.scrollY / 900, 1);
    const tx = parallax ? pointer.x * 1.1 : 0;
    const ty = parallax ? 3.4 + pointer.y * 0.6 : 3.4;
    const target = new THREE.Vector3(tx, ty, 12 - scrollRef.current * 3.5);
    camera.position.lerp(target, 1 - Math.exp(-2.4 * delta));
    camera.lookAt(0, -0.4, 0);
  });
  return null;
}

export default function HeroScene({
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
      dpr={[1, mobile ? 1.3 : 1.8]}
      frameloop={animate ? "always" : "demand"}
      camera={{ position: [0, 3.4, 12], fov: 46 }}
      gl={{ antialias: true, alpha: true }}
      role="img"
      aria-label="Abstract olive wireframe surface representing a computational market field, with pulses flowing along a path from market data to algorithm to execution to monitoring."
    >
      <fog attach="fog" args={[brand.sand, 16, 34]} />
      <Surface segments={mobile ? 34 : 68} animate={animate} />
      <FlowPath animate={animate} />
      <Rig animate={animate} parallax={!mobile} />
    </Canvas>
  );
}
