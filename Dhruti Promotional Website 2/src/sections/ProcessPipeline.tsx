import { useEffect, useRef, useState } from "react";

import { Container, SectionHeading } from "@/components/primitives";
import { pipeline } from "@/data/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export function ProcessPipeline() {
  const { reduced, hydrated } = useReducedMotion();
  const [desktop, setDesktop] = useState(false);
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const pinned = hydrated && desktop && !reduced;

  // GSAP ScrollTrigger is used only for this pinned, scroll-drawn pipeline.
  useEffect(() => {
    if (!pinned || !sectionRef.current) return;
    let cleanup = () => {};
    let cancelled = false;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const st = ScrollTrigger.create({
          trigger: sectionRef.current!,
          start: "top top",
          end: "+=1800",
          pin: trackRef.current!,
          scrub: 0.6,
          onUpdate: (self) => {
            const p = self.progress;
            if (lineRef.current)
              lineRef.current.style.transform = `scaleX(${p})`;
            setActive(
              Math.min(pipeline.length - 1, Math.floor(p * pipeline.length)),
            );
          },
        });
        cleanup = () => st.kill();
      }, sectionRef);

      cleanup = () => {
        ctx.revert();
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [pinned]);

  const heading = (
    <SectionHeading
      index="03"
      eyebrow="Custom strategy development"
      title="Your strategy. Our engineering."
      lead="A fixed sequence from requirement to a maintained, running system."
    />
  );

  return (
    <section id="process" ref={sectionRef} className="hairline-t scroll-mt-20">
      {pinned ? (
        // Heading and track pin together so the section reads as one frame while scrubbing.
        // The outer div stays React-owned; GSAP inserts its pin-spacer inside it, so React
        // can still unmount this branch (e.g. on resize) without a removeChild mismatch.
        <div>
          <div
            ref={trackRef}
            className="flex min-h-screen flex-col justify-center py-24"
          >
            <Container>{heading}</Container>
            <Container className="mt-16 lg:mt-20">
              <div className="relative pt-10">
                <span className="absolute inset-x-0 top-[3.25rem] h-px bg-hairline" />
                <span
                  ref={lineRef}
                  className="absolute inset-x-0 top-[3.25rem] h-px origin-left scale-x-0 bg-primary"
                />
                <ol className="grid grid-cols-6 gap-4">
                  {pipeline.map((p, i) => {
                    const on = i <= active;
                    return (
                      <li key={p.step} className="relative pt-14">
                        <span
                          className={cn(
                            "absolute top-[0.75rem] left-0 block h-2.5 w-2.5 rounded-full transition-colors duration-300",
                            on ? "bg-primary" : "bg-hairline",
                          )}
                          style={{ top: "2.6rem" }}
                        />
                        <span className="label-eyebrow tnum">{p.step}</span>
                        <h3
                          className={cn(
                            "mt-2 text-lg leading-tight font-medium tracking-[-0.015em] transition-colors",
                            on ? "text-foreground" : "text-muted-foreground",
                          )}
                        >
                          {p.title}
                        </h3>
                        <p
                          className={cn(
                            "mt-2 text-sm text-muted-foreground transition-opacity duration-300",
                            i === active ? "opacity-100" : "opacity-45",
                          )}
                        >
                          {p.line}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </Container>
          </div>
        </div>
      ) : (
        <Container className="py-24 lg:py-32">
          {heading}
          <ol className="mt-14 border-l border-hairline pl-6">
            {pipeline.map((p) => (
              <li key={p.step} className="relative pb-9 last:pb-0">
                <span className="absolute top-1.5 -left-[1.6rem] h-2.5 w-2.5 rounded-full bg-primary" />
                <span className="label-eyebrow tnum">{p.step}</span>
                <h3 className="mt-2 text-xl font-medium tracking-[-0.015em]">
                  {p.title}
                </h3>
                <p className="mt-1.5 max-w-md text-sm text-muted-foreground">
                  {p.line}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      )}
    </section>
  );
}
