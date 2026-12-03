import type { CapabilityId } from "@/data/content";

const S = { fill: "none", stroke: "var(--color-primary)", strokeWidth: 1.2 } as const;

/** Small bespoke diagrams — one per capability category. */
export function CapabilityDiagram({ id }: { id: CapabilityId }) {
  const common = {
    viewBox: "0 0 240 140",
    className: "h-full w-full",
    "aria-hidden": true as const,
  };

  switch (id) {
    case "strategy":
      return (
        <svg {...common}>
          <g {...S}>
            <rect x="16" y="24" width="64" height="92" rx="2" />
            <path d="M28 44h40M28 58h40M28 72h28" opacity="0.6" />
            <path d="M84 70h40" strokeDasharray="4 4" />
            <rect x="128" y="34" width="96" height="72" rx="2" />
            <path d="M144 88l16-24 14 18 12-30 14 36" />
          </g>
        </svg>
      );
    case "execution":
      return (
        <svg {...common}>
          <g {...S}>
            {["New", "Sent", "Filled"].map((t, i) => (
              <g key={t}>
                <circle cx={40 + i * 80} cy="56" r="18" />
                <text x={40 + i * 80} y="98" fontSize="10" textAnchor="middle" fill="var(--color-muted-foreground)" stroke="none">
                  {t}
                </text>
                {i < 2 && <path d={`M${58 + i * 80} 56h44`} markerEnd="" />}
              </g>
            ))}
            <path d="M40 74q80 44 160 -18" strokeDasharray="3 5" opacity="0.6" />
          </g>
        </svg>
      );
    case "broker":
      return (
        <svg {...common}>
          <g {...S}>
            <rect x="14" y="46" width="70" height="48" rx="2" />
            <rect x="156" y="46" width="70" height="48" rx="2" />
            <path d="M84 62h72M156 78H84" strokeDasharray="5 4" />
            <circle cx="120" cy="70" r="7" />
          </g>
        </svg>
      );
    case "data":
      return (
        <svg {...common}>
          <g {...S}>
            <ellipse cx="56" cy="40" rx="34" ry="11" />
            <path d="M22 40v46c0 6 15 11 34 11s34-5 34-11V40" />
            <path d="M98 70h32" strokeDasharray="4 4" />
            <path d="M136 96l16-20 14 12 16-34 16 42" />
          </g>
        </svg>
      );
    case "monitoring":
      return (
        <svg {...common}>
          <path d="M12 70h48l12-26 14 52 13-38 12 22h117" {...S} strokeWidth="1.4" />
        </svg>
      );
    case "infrastructure":
      return (
        <svg {...common}>
          <g {...S}>
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <rect x="60" y={24 + i * 34} width="120" height="26" rx="2" />
                <circle cx="76" cy={37 + i * 34} r="3" fill="var(--color-primary)" stroke="none" />
                <path d={`M96 ${37 + i * 34}h62`} opacity="0.5" />
              </g>
            ))}
          </g>
        </svg>
      );
    case "maintenance":
      return (
        <svg {...common}>
          <g {...S}>
            <path d="M120 30a40 40 0 1 1-34 19" />
            <path d="M120 22v16l12-8z" fill="var(--color-primary)" stroke="none" />
            <path d="M104 70h32M104 84h20" opacity="0.6" />
          </g>
        </svg>
      );
    case "dashboards":
      return (
        <svg {...common}>
          <g {...S}>
            <rect x="20" y="24" width="200" height="92" rx="2" />
            <path d="M20 44h200" opacity="0.6" />
            <rect x="34" y="58" width="76" height="44" />
            <path d="M126 96h80M126 80h60M126 64h80" opacity="0.6" />
          </g>
        </svg>
      );
    case "alerts":
      return (
        <svg {...common}>
          <g {...S}>
            <path d="M120 36a22 22 0 0 1 22 22v20l10 12H88l10-12V58a22 22 0 0 1 22-22z" />
            <path d="M110 100a10 10 0 0 0 20 0" />
            <path d="M60 50a44 44 0 0 0 0 40M180 50a44 44 0 0 1 0 40" opacity="0.45" />
          </g>
        </svg>
      );
  }
}
