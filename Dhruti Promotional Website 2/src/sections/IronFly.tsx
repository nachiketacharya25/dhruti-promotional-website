import { Container, Eyebrow, Reveal } from "@/components/primitives";
import { ironFlyFlow } from "@/data/content";

export function IronFly() {
  return (
    <section className="on-deep relative overflow-hidden py-24 lg:py-32">
      {/* Stylised, unlabeled payoff-shape silhouette. Decorative only. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 320"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] w-full opacity-[0.18]"
      >
        <path
          d="M0 260 L340 260 L600 96 L860 260 L1200 260"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M0 260 L340 260 L600 96 L860 260 L1200 260 L1200 320 L0 320 Z" fill="currentColor" opacity="0.12" />
      </svg>

      <Container className="relative">
        <Eyebrow index="04">Engineering example</Eyebrow>
        <Reveal>
          <h2 className="mt-5 max-w-2xl text-3xl leading-[1.08] font-semibold tracking-[-0.025em] text-balance sm:text-4xl lg:text-[2.75rem]">
            Engineering example: NIFTY Weekly Iron Fly
          </h2>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
            One high-level illustration of how a client strategy becomes a supervised system.
          </p>
        </Reveal>

        <ol className="mt-16 grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-6">
          {ironFlyFlow.map((f, i) => (
            <Reveal
              as="li"
              key={f.title}
              delay={i * 0.05}
              className="bg-background p-5 lg:p-6"
            >
              <span className="label-eyebrow tnum">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-base leading-snug font-medium tracking-[-0.015em] text-foreground">
                {f.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.line}</p>
              {i < ironFlyFlow.length - 1 ? (
                <span aria-hidden="true" className="mt-5 block text-sm text-muted-foreground lg:mt-6">
                  →
                </span>
              ) : null}
            </Reveal>
          ))}
        </ol>

        <p className="mt-10 max-w-xl text-sm text-muted-foreground">
          Shown at a conceptual level. Strategy logic and parameters remain confidential to each
          client.
        </p>
      </Container>
    </section>
  );
}
