import { Suspense, lazy, useEffect, useState, type ComponentType } from "react";

import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const HeroScene = lazy(() => import("@/3d/HeroScene"));
const QuantEnvironment = lazy(() => import("@/3d/QuantEnvironment"));

const scenes: Record<string, ComponentType<{ reduced?: boolean; mobile?: boolean }>> = {
  hero: HeroScene,
  quant: QuantEnvironment,
};

function StaticFallback({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
      <svg viewBox="0 0 400 200" className="h-full w-full opacity-40">
        <g stroke="var(--color-primary)" strokeWidth="0.5" fill="none">
          {Array.from({ length: 14 }).map((_, i) => (
            <path key={`h${i}`} d={`M0 ${20 + i * 13} Q200 ${8 + i * 13} 400 ${24 + i * 13}`} />
          ))}
          {Array.from({ length: 20 }).map((_, i) => (
            <path key={`v${i}`} d={`M${i * 21} 20 L${i * 21} 200`} opacity="0.5" />
          ))}
        </g>
      </svg>
      <span className="sr-only">{label}</span>
    </div>
  );
}

/** Lazy, viewport-gated WebGL mount with a static SVG fallback. */
export function LazyScene({
  name,
  className,
  fallbackLabel,
}: {
  name: keyof typeof scenes;
  className?: string;
  fallbackLabel: string;
}) {
  const { reduced, hydrated } = useReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ once: true, threshold: 0.05 });
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const Scene = scenes[name]!;

  return (
    <div ref={ref} className={cn("relative", className)}>
      {hydrated && inView ? (
        <Suspense fallback={<StaticFallback label={fallbackLabel} />}>
          <Scene reduced={reduced} mobile={mobile} />
        </Suspense>
      ) : (
        <StaticFallback label={fallbackLabel} />
      )}
    </div>
  );
}
