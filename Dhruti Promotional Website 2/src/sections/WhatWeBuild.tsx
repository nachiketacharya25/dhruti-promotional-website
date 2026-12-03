import { Container, Eyebrow, Reveal } from "@/components/primitives";
import { buildList } from "@/data/content";

export function WhatWeBuild() {
  return (
    <section className="hairline-t py-24 lg:py-32">
      <Container className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Eyebrow index="01">What we build</Eyebrow>
          <Reveal>
            <p className="mt-6 text-3xl leading-[1.12] font-semibold tracking-[-0.025em] text-balance sm:text-[2.5rem]">
              Software that runs your strategy, not advice about which one to trade.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-muted-foreground">
              Dhruti is an engineering company. You bring the strategy; we build, deploy and
              maintain the system that executes it.
            </p>
          </Reveal>
        </div>

        <ol className="lg:col-span-7 lg:pt-3">
          {buildList.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 0.04} className="hairline-b py-5 first:border-t first:border-hairline">
              <div className="flex gap-6">
                <span className="label-eyebrow tnum pt-1.5">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-lg font-medium tracking-[-0.015em]">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
