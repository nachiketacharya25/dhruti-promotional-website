import type { ReactNode } from "react";

import { LazyScene } from "@/3d/LazyScene";
import { AlgorithmPipeline } from "@/charts/AlgorithmPipeline";
import { ArchitectureRing } from "@/charts/ArchitectureRing";
import { MarketStructure } from "@/charts/MarketStructure";
import { Container, SectionHeading } from "@/components/primitives";

function Panel({
  index,
  title,
  caption,
  description,
  children,
}: {
  index: string;
  title: string;
  caption: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <figure className="flex h-full flex-col border border-hairline bg-surface p-5 sm:p-8">
      <figcaption className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <span className="label-eyebrow tnum">{index} · Illustrative</span>
          <h3 className="mt-2 text-xl font-medium tracking-[-0.02em]">
            {title}
          </h3>
        </div>
        <span className="rounded-sm border border-hairline px-2 py-1 text-[0.6875rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
          Illustrative
        </span>
      </figcaption>
      <div className="flex flex-1 flex-col justify-center">{children}</div>
      <p className="hairline-t mt-6 pt-4 text-sm text-muted-foreground">
        {caption}
      </p>
      <p className="sr-only">{description}</p>
    </figure>
  );
}

export function SystemVisuals() {
  return (
    <section className="hairline-t py-24 lg:py-32">
      <Container>
        <SectionHeading
          index="07"
          eyebrow="System visuals"
          title="Illustrative views of how engineered systems are shaped."
          lead="Synthetic and conceptual. No real market data, no performance claims, no signals."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="lg:col-span-2">
            <Panel
              index="A"
              title="Market structure"
              caption="A seeded synthetic series with shaded volatility zones and neutral conceptual markers. It is not market data and contains no entry or exit signals."
              description="An illustrative line chart generated from a fixed random seed, with two shaded volatility zones and markers labelled regime shift and volatility expansion."
            >
              <MarketStructure />
            </Panel>
          </div>

          <div className="lg:col-span-2">
            <Panel
              index="B"
              title="Algorithm pipeline"
              caption="Stages of a running system, from data intake through to monitoring. Hover a stage for its role."
              description="Five connected stages: market data, analysis, strategy engine, execution and monitoring, with animated pulses travelling between them."
            >
              <AlgorithmPipeline />
            </Panel>
          </div>

          <Panel
            index="C"
            title="System architecture composition"
            caption="Engineering focus areas within a delivered system. This is not a portfolio allocation and shows no percentages."
            description="A segmented ring naming strategy, execution, risk controls, monitoring and infrastructure as engineering focus areas."
          >
            <ArchitectureRing />
          </Panel>

          <div>
            <Panel
              index="D"
              title="Quantitative environment"
              caption="A three-dimensional node network over a wireframe landscape. Drag to orbit. Decorative and conceptual."
              description="An interactive three-dimensional network of connected nodes above a wireframe plane, representing a connected system rather than any dataset."
            >
              <LazyScene
                name="quant"
                className="h-[320px] w-full sm:h-[420px] lg:h-full lg:min-h-[420px]"
                fallbackLabel="Static wireframe node landscape"
              />
            </Panel>
          </div>
        </div>
      </Container>
    </section>
  );
}
