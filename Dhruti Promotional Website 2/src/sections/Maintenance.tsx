import { Container, Reveal, SectionHeading } from "@/components/primitives";
import { lifecycle, maintenanceInclusions } from "@/data/content";

export function Maintenance() {
  return (
    <section id="services" className="hairline-t scroll-mt-20 py-24 lg:py-32">
      <Container>
        <SectionHeading
          index="06"
          eyebrow="VPS & annual maintenance"
          title="We don't just build it. We maintain it."
          lead="A deployed trading system is a living service. The engagement continues after launch."
        />

        <div className="mt-16 border border-hairline bg-surface px-4 py-10 sm:px-10">
          <svg
            viewBox="0 0 960 180"
            className="w-full"
            role="img"
            aria-label="Lifecycle loop: build, deploy, monitor, maintain, upgrade, returning to build."
          >
            <path
              d="M80 70 H880"
              stroke="var(--color-hairline)"
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M880 70 C930 70 930 150 880 150 H80 C30 150 30 70 80 70"
              stroke="var(--color-primary)"
              strokeWidth="1"
              strokeDasharray="4 5"
              fill="none"
              opacity="0.6"
            />
            {lifecycle.map((l, i) => {
              const x = 80 + i * (800 / (lifecycle.length - 1));
              return (
                <g key={l}>
                  <circle cx={x} cy="70" r="7" fill="var(--color-primary)" />
                  <circle cx={x} cy="70" r="16" fill="none" stroke="var(--color-hairline)" />
                  <text
                    x={x}
                    y="40"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    letterSpacing="0.14em"
                    fill="var(--color-foreground)"
                  >
                    {l}
                  </text>
                </g>
              );
            })}
            <text x="480" y="172" textAnchor="middle" fontSize="11" fill="var(--color-muted-foreground)">
              Continuous loop — the system returns to build with every change request.
            </text>
          </svg>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-16 sm:grid-cols-2">
          {maintenanceInclusions.map((item, i) => (
            <Reveal key={item} delay={i * 0.03} className="hairline-b flex items-baseline gap-5 py-4">
              <span className="label-eyebrow tnum">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-base tracking-[-0.01em]">{item}</span>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
