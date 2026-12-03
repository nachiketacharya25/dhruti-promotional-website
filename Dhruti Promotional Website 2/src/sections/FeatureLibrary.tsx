import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";

import { CapabilityDiagram } from "@/components/CapabilityDiagram";
import { CtaButton } from "@/components/CtaButton";
import { Container, SectionHeading } from "@/components/primitives";
import { capabilities } from "@/data/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export function FeatureLibrary() {
  const [index, setIndex] = useState(0);
  const { reduced } = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = capabilities[index]!;

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = capabilities.length - 1;
    let next = index;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="capabilities" className="hairline-t scroll-mt-20 py-24 lg:py-32">
      <Container>
        <SectionHeading
          index="02"
          eyebrow="Capabilities"
          title="A capability explorer, not a feature list."
          lead="Nine areas of engineering work. Select one to see what it involves."
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* rail: vertical on desktop, chips on mobile */}
          <div
            role="tablist"
            aria-label="Capability categories"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:col-span-4 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {capabilities.map((c, i) => {
              const on = i === index;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`cap-tab-${c.id}`}
                  aria-selected={on}
                  aria-controls={`cap-panel-${c.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "min-h-11 shrink-0 snap-start rounded-sm border px-4 text-sm whitespace-nowrap transition-colors lg:w-full lg:rounded-none lg:border-0 lg:border-b lg:border-hairline lg:px-0 lg:py-4 lg:text-left",
                    on
                      ? "border-primary bg-primary text-primary-foreground lg:bg-transparent lg:text-foreground"
                      : "border-hairline text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className="label-eyebrow tnum lg:opacity-70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={cn("font-medium", on && "lg:text-foreground")}>{c.label}</span>
                    {on ? <span aria-hidden="true" className="ml-auto hidden text-primary lg:inline">→</span> : null}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                role="tabpanel"
                id={`cap-panel-${active.id}`}
                aria-labelledby={`cap-tab-${active.id}`}
                tabIndex={0}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                {...(reduced ? {} : { exit: { opacity: 0, y: -6 } })}
                transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
                className="border border-hairline bg-surface p-6 sm:p-9"
              >
                <div className="grid gap-8 sm:grid-cols-5">
                  <div className="sm:col-span-3">
                    <h3 className="text-2xl font-semibold tracking-[-0.02em]">{active.label}</h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                      {active.description}
                    </p>
                    <ul className="mt-6">
                      {active.bullets.map((b) => (
                        <li key={b} className="hairline-b flex gap-3 py-2.5 text-sm last:border-0">
                          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-primary" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="sm:col-span-2">
                    <div className="h-40 border border-hairline bg-background p-3">
                      <CapabilityDiagram id={active.id} />
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <CtaButton
                    variant="ghost"
                    onClick={() =>
                      document.getElementById("contact")?.scrollIntoView({ block: "start" })
                    }
                  >
                    Discuss this capability
                  </CtaButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
