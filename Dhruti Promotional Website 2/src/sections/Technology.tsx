import { useState } from "react";

import { Container, SectionHeading } from "@/components/primitives";

type Node = {
  id: string;
  label: string;
  x: number;
  y: number;
  caption: string;
};

const NODES: Node[] = [
  { id: "data", label: "DATA", x: 90, y: 60, caption: "Market data ingestion, normalisation and time-series persistence." },
  { id: "broker", label: "BROKER", x: 90, y: 200, caption: "Zerodha / Kite Connect integration behind an isolated adapter." },
  { id: "engine", label: "ENGINE", x: 320, y: 130, caption: "Python strategy engine with state persistence and error recovery." },
  { id: "exec", label: "EXECUTION", x: 545, y: 130, caption: "Automated order placement with retries and reconciliation." },
  { id: "monitor", label: "MONITORING", x: 760, y: 60, caption: "Heartbeats, structured logs and alerting on failures." },
  { id: "infra", label: "INFRASTRUCTURE", x: 760, y: 200, caption: "VPS provisioning, supervision, scheduling and backups." },
];

const EDGES: [string, string][] = [
  ["data", "engine"],
  ["broker", "engine"],
  ["engine", "exec"],
  ["exec", "monitor"],
  ["monitor", "infra"],
];

const byId = (id: string) => NODES.find((n) => n.id === id)!;

export function Technology() {
  const [active, setActive] = useState<string | null>(null);
  const isOn = (id: string) =>
    active === id || EDGES.some(([a, b]) => (a === active && b === id) || (b === active && a === id));

  return (
    <section id="technology" className="hairline-t scroll-mt-20 py-24 lg:py-32">
      <Container>
        <SectionHeading
          index="05"
          eyebrow="Technology"
          title="One system, drawn as it actually runs."
          lead="Python at the core, Zerodha / Kite Connect at the edge, supervised infrastructure underneath."
        />

        <div className="mt-14 border border-hairline bg-surface p-4 sm:p-8">
          <svg
            viewBox="0 0 900 270"
            className="w-full"
            role="img"
            aria-label="System diagram: data and broker both feed the engine; the engine feeds execution, which feeds monitoring, which connects to infrastructure."
          >
            {EDGES.map(([a, b]) => {
              const A = byId(a);
              const B = byId(b);
              const on = active === a || active === b;
              const path = `M${A.x + 74} ${A.y} C${(A.x + B.x) / 2 + 40} ${A.y}, ${(A.x + B.x) / 2 - 40} ${B.y}, ${B.x - 74} ${B.y}`;
              return (
                <g key={`${a}-${b}`}>
                  <path
                    d={path}
                    fill="none"
                    stroke="var(--color-primary)"
                    strokeWidth={on ? 1.6 : 1}
                    opacity={active === null ? 0.4 : on ? 0.95 : 0.12}
                  />
                  <circle r="3" fill="var(--color-primary)" opacity={active === null ? 0.9 : on ? 1 : 0.1}>
                    <animateMotion dur="3.2s" repeatCount="indefinite" path={path} />
                  </circle>
                </g>
              );
            })}

            {NODES.map((n) => {
              const on = isOn(n.id);
              return (
                <g
                  key={n.id}
                  tabIndex={0}
                  role="button"
                  aria-label={`${n.label}: ${n.caption}`}
                  onMouseEnter={() => setActive(n.id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(n.id)}
                  onBlur={() => setActive(null)}
                  className="cursor-default focus:outline-none"
                >
                  <rect
                    x={n.x - 74}
                    y={n.y - 21}
                    width="148"
                    height="42"
                    rx="2"
                    fill={active === n.id ? "var(--color-primary)" : "var(--color-background)"}
                    stroke="var(--color-primary)"
                    strokeWidth={on ? 1.5 : 1}
                    opacity={active === null || on ? 1 : 0.35}
                  />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    letterSpacing="0.14em"
                    fill={active === n.id ? "var(--color-primary-foreground)" : "var(--color-foreground)"}
                    opacity={active === null || on ? 1 : 0.4}
                  >
                    {n.label}
                  </text>
                </g>
              );
            })}
          </svg>

          <p className="hairline-t mt-6 pt-5 text-sm text-muted-foreground">
            {active ? byId(active).caption : "Hover or focus a node to highlight its connections."}
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-x-8 sm:grid-cols-4">
          {[
            "Python",
            "Zerodha / Kite Connect",
            "Data processing",
            "Automated execution",
            "State persistence",
            "Error handling & recovery",
            "Monitoring & alerts",
            "VPS infrastructure",
          ].map((t) => (
            <li key={t} className="hairline-b py-3 text-sm text-muted-foreground">
              {t}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
