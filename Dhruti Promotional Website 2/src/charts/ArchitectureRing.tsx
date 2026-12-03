import { useState } from "react";

const SEGMENTS = [
  { label: "Strategy", note: "Specified rules, kept private to each client." },
  {
    label: "Execution",
    note: "Order placement with tracked, recoverable state.",
  },
  {
    label: "Risk Controls",
    note: "Engineering guardrails around what the system may do.",
  },
  { label: "Monitoring", note: "Heartbeats, logs and alerts on every run." },
  {
    label: "Infrastructure",
    note: "VPS, supervision, scheduling and backups.",
  },
];

const CX = 170;
const CY = 170;

function arc(r: number, a0: number, a1: number) {
  const p = (a: number) =>
    [CX + r * Math.cos(a), CY + r * Math.sin(a)] as const;
  const [x0, y0] = p(a0);
  const [x1, y1] = p(a1);
  return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`;
}

/** Conceptual engineering focus areas. Not a portfolio allocation; no percentages. */
export function ArchitectureRing() {
  const [active, setActive] = useState<number | null>(null);
  const step = (Math.PI * 2) / SEGMENTS.length;

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <svg
        viewBox="0 0 340 340"
        className="w-full max-w-[300px] shrink-0"
        role="img"
        aria-label="Illustrative segmented ring naming five engineering focus areas: strategy, execution, risk controls, monitoring and infrastructure. Not a portfolio allocation and no percentages are shown."
      >
        <circle cx={CX} cy={CY} r="86" fill="none" stroke="var(--chart-grid)" />
        {SEGMENTS.map((s, i) => {
          const a0 = -Math.PI / 2 + i * step + 0.045;
          const a1 = -Math.PI / 2 + (i + 1) * step - 0.045;
          const on = active === i;
          return (
            <g
              key={s.label}
              tabIndex={0}
              role="button"
              aria-label={`${s.label}: ${s.note}`}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="cursor-default focus:outline-none"
            >
              <path
                d={arc(on ? 128 : 118, a0, a1)}
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth={on ? 22 : 14}
                strokeLinecap="butt"
                opacity={active === null ? 0.5 : on ? 0.95 : 0.2}
                className="transition-all duration-300"
              />
            </g>
          );
        })}
        <text
          x={CX}
          y={CY - 4}
          textAnchor="middle"
          fontSize="13"
          fontWeight="600"
          fill="var(--color-foreground)"
        >
          {active === null ? "System" : SEGMENTS[active]!.label}
        </text>
        <text
          x={CX}
          y={CY + 16}
          textAnchor="middle"
          fontSize="10"
          fill="var(--color-muted-foreground)"
        >
          Engineering focus
        </text>
      </svg>

      <ul className="grid w-full grid-cols-1 gap-x-8 sm:grid-cols-2">
        {SEGMENTS.map((s, i) => (
          <li
            key={s.label}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            className="hairline-b py-3"
          >
            <p className="text-sm font-medium">{s.label}</p>
            <p className="mt-0.5 text-sm text-muted-foreground">{s.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
