import { motion } from "framer-motion";

import { LazyScene } from "@/3d/LazyScene";
import { CtaButton } from "@/components/CtaButton";
import { Container } from "@/components/primitives";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const STAGES = ["Market Data", "Algorithm", "Execution", "Monitoring"];

export function Hero() {
  const { reduced } = useReducedMotion();

  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:pt-44 lg:pb-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[680px] sm:h-[760px]">
        <LazyScene
          name="hero"
          className="h-full w-full"
          fallbackLabel="Static wireframe market surface"
        />
        {/* Keeps the copy column legible over the mesh without hiding the surface. */}
        <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-background via-background/75 to-transparent sm:w-[75%]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
      </div>

      <Container>
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          {...(reduced ? {} : { animate: { opacity: 1, y: 0 } })}
          transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="label-eyebrow tnum">00 / Engineering partner</p>
          <h1 className="mt-6 text-[2.5rem] leading-[1.03] font-semibold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.25rem]">
            Custom Algorithmic Trading Infrastructure
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Turn your trading strategy into engineered, deployable software.
          </p>
          <div className="mt-10">
            <CtaButton
              magnetic
              className="h-12 px-6 text-[0.9375rem]"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ block: "start" })}
            >
              Build Your Strategy
            </CtaButton>
          </div>
        </motion.div>

        <ul className="mt-24 grid grid-cols-2 gap-px border border-hairline bg-hairline sm:mt-32 sm:grid-cols-4 lg:mt-40">
          {STAGES.map((s, i) => (
            <li key={s} className="bg-background/70 px-4 py-5 backdrop-blur-[2px]">
              <span className="label-eyebrow tnum">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-2 text-sm font-medium tracking-[-0.01em]">{s}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
