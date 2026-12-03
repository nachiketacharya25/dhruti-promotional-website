import { useState } from "react";

const NODES = [
  { id: "data", label: "Market Data", note: "Inputs are collected and normalised on a fixed cadence." },
  { id: "analysis", label: "Analysis", note: "Derived values are computed from the normalised inputs." },
  { id: "engine", label: "Strategy Engine", note: "Your specified rules decide what the system should do." },
  { id: "exec", label: "Execution", note: "Decisions become broker orders with tracked state." },
  { id: "monitor", label: "Monitoring", note: "The run is observed and reported continuously." },
] as const;

const W = 960;
const H = 190;
const gap = (W - 120) / (NODES.length - 1);

/** Illustrative pipeline diagram. Hovering a stage pauses its pulse. */
export function AlgorithmPipeline() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <figure className="w-full">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label="Illustrative pipeline: market data flows to analysis, then the strategy engine, then execution, then monitoring."
      >
        {NODES.slice(0, -1).map((n, i) => {
          const x1 = 60 + i * gap;
          const x2 = 60 + (i + 1) * gap;
          const on = active === i || active === i + 1;
          return (
            <g key={n.id}>
              <line
                x1={x1 + 46}
                x2={x2 - 46}
                y1={70}
                y2={70}
                stroke="var(--color-primary)"
                strokeWidth={on ? 1.6 : 1}
                opacity={on ? 0.9 : 0.35}
              />
              <circle r="3.5" fill="var(--color-primary)" opacity={active === null ? 1 : 0.25}>
                <animateMotion
                  dur="2.6s"
                  begin={`${i * 0.45}s`}
                  repeatCount="indefinite"
                  path={`M${x1 + 46},70 L${x2 - 46},70`}
                />
              </circle>
            </g>
          );
        })}

        {NODES.map((n, i) => {
          const x = 60 + i * gap;
          const on = active === i;
          return (
            <g
              key={n.id}
              tabIndex={0}
              role="button"
              aria-label={`${n.label}: ${n.note}`}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="cursor-default focus:outline-none"
            >
              <circle
                cx={x}
                cy={70}
                r={on ? 26 : 22}
                fill="var(--color-surface)"
                stroke="var(--color-primary)"
                strokeWidth={on ? 1.8 : 1}
              />
              <circle cx={x} cy={70} r="5" fill="var(--color-primary)" opacity={on ? 1 : 0.55} />
              <text
                x={x}
                y={118}
                textAnchor="middle"
                fontSize="12"
                fontWeight={on ? 600 : 500}
                fill="var(--color-foreground)"
              >
                {n.label}
              </text>
            </g>
          );
        })}

        <text
          x={W / 2}
          y={166}
          textAnchor="middle"
          fontSize="12"
          fill="var(--color-muted-foreground)"
        >
          {active === null ? "Hover or focus a stage for detail." : NODES[active]!.note}
        </text>
      </svg>
    </figure>
  );
}
