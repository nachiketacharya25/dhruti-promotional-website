import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12", className)}>
      {children}
    </div>
  );
}

export function Eyebrow({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="label-eyebrow tnum flex items-center gap-2">
      <span>{index}</span>
      <span aria-hidden="true" className="h-px w-6 bg-hairline" />
      <span>{children}</span>
    </p>
  );
}

export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("h-6 w-6", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      <path d="M4 3.5h7.2A8.5 8.5 0 0 1 11.2 20.5H4z" />
      <path d="M4 12h9.5" />
      <circle cx="17.6" cy="12" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Fade/rise reveal that collapses to an instant render under reduced motion. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const { reduced } = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      className={className}
      initial={reduced ? false : { opacity: 0, y: 16 }}
      {...(reduced ? {} : { whileInView: { opacity: 1, y: 0 } })}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
  className,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <Eyebrow index={index}>{eyebrow}</Eyebrow>
      <h2 className="mt-5 text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-balance sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {lead ? (
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">{lead}</p>
      ) : null}
    </div>
  );
}
