import { motion } from "framer-motion";
import { useMemo, useRef, useState } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { buildPath, syntheticSeries } from "@/lib/series";

const W = 900;
const H = 340;
const PAD = 28;

/** Illustrative only: seeded synthetic series, never real market data. */
export function MarketStructure() {
  const { reduced } = useReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const [hover, setHover] = useState<{ x: number; y: number; i: number } | null>(null);

  const points = useMemo(() => syntheticSeries(120), []);
  const { d, scaleX, scaleY } = useMemo(() => buildPath(points, W, H, PAD), [points]);

  const markers = [
    { i: 34, label: "Regime shift" },
    { i: 82, label: "Volatility expansion" },
  ];

  const onMove = (clientX: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const rel = ((clientX - rect.left) / rect.width) * W;
    const i = Math.max(
      0,
      Math.min(points.length - 1, Math.round(((rel - PAD) / (W - PAD * 2)) * (points.length - 1))),
    );
    const p = points[i]!;
    setHover({ x: scaleX(p.x), y: scaleY(p.y), i });
  };

  return (
    <figure className="w-full">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="w-full touch-pan-y"
        role="img"
        aria-label="Illustrative synthetic price-like line with shaded volatility zones and two neutral conceptual markers: regime shift and volatility expansion. No real market data and no performance claim."
        onMouseMove={(e) => onMove(e.clientX)}
        onMouseLeave={() => setHover(null)}
        onTouchMove={(e) => onMove(e.touches[0]!.clientX)}
        onTouchEnd={() => setHover(null)}
      >
        {/* grid */}
        <g stroke="var(--chart-grid)" strokeWidth="1">
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={i} x1={PAD} x2={W - PAD} y1={PAD + i * ((H - PAD * 2) / 4)} y2={PAD + i * ((H - PAD * 2) / 4)} />
          ))}
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={`v${i}`} y1={PAD} y2={H - PAD} x1={PAD + i * ((W - PAD * 2) / 6)} x2={PAD + i * ((W - PAD * 2) / 6)} opacity="0.6" />
          ))}
        </g>

        {/* volatility zones */}
        {[
          [0.55, 0.78],
          [0.14, 0.24],
        ].map(([a, b], i) => (
          <rect
            key={i}
            x={scaleX((a as number) * (points.length - 1))}
            width={scaleX((b as number) * (points.length - 1)) - scaleX((a as number) * (points.length - 1))}
            y={PAD}
            height={H - PAD * 2}
            fill="var(--color-primary)"
            opacity={0.06}
          />
        ))}

        <motion.path
          d={d}
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="1.75"
          strokeLinecap="round"
          initial={reduced ? false : { pathLength: 0 }}
          {...(reduced ? {} : { whileInView: { pathLength: 1 } })}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />

        {markers.map((m) => {
          const p = points[m.i]!;
          return (
            <g key={m.label}>
              <line
                x1={scaleX(p.x)}
                x2={scaleX(p.x)}
                y1={PAD}
                y2={H - PAD}
                stroke="var(--color-primary)"
                strokeDasharray="3 4"
                opacity="0.4"
              />
              <text
                x={scaleX(p.x) + 8}
                y={PAD + 14}
                className="tnum"
                fontSize="11"
                fill="var(--color-muted-foreground)"
              >
                {m.label}
              </text>
            </g>
          );
        })}

        {/* axis */}
        <line x1={PAD} x2={W - PAD} y1={H - PAD} y2={H - PAD} stroke="var(--color-hairline)" />
        {["T−120", "T−80", "T−40", "T"].map((t, i) => (
          <text
            key={t}
            x={PAD + i * ((W - PAD * 2) / 3)}
            y={H - 8}
            fontSize="10"
            className="tnum"
            fill="var(--color-muted-foreground)"
            textAnchor={i === 3 ? "end" : "start"}
          >
            {t}
          </text>
        ))}

        {hover ? (
          <g>
            <line x1={hover.x} x2={hover.x} y1={PAD} y2={H - PAD} stroke="var(--color-primary)" opacity="0.5" />
            <circle cx={hover.x} cy={hover.y} r="4" fill="var(--color-primary)" />
            <g transform={`translate(${Math.min(hover.x + 10, W - 150)}, ${Math.max(hover.y - 34, PAD)})`}>
              <rect width="140" height="30" rx="2" fill="var(--color-surface)" stroke="var(--color-hairline)" />
              <text x="10" y="19" fontSize="11" className="tnum" fill="var(--color-foreground)">
                t {hover.i} · synthetic {points[hover.i]!.y.toFixed(2)}
              </text>
            </g>
          </g>
        ) : null}
      </svg>
    </figure>
  );
}
