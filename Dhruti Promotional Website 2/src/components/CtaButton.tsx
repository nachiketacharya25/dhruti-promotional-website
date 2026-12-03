import { useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "inverted";

const base =
  "group relative inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-5 text-sm font-medium tracking-[-0.01em] transition-[background-color,color,border-color,box-shadow,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-55";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-deep active:translate-y-px shadow-[0_1px_0_0_color-mix(in_oklab,var(--color-primary)_40%,transparent)]",
  ghost:
    "border border-hairline bg-transparent text-foreground hover:border-primary hover:bg-secondary active:translate-y-px",
  inverted:
    "bg-surface text-surface-foreground hover:bg-background active:translate-y-px",
};

export function CtaButton({
  children,
  variant = "primary",
  className,
  magnetic = false,
  arrow = true,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: Variant;
  magnetic?: boolean;
  arrow?: boolean;
}) {
  const { reduced } = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const magnet = magnetic && !reduced;

  return (
    <button
      ref={ref}
      className={cn(base, variants[variant], className)}
      style={magnet ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` } : undefined}
      onMouseMove={
        magnet
          ? (e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setOffset({
                x: ((e.clientX - (r.left + r.width / 2)) / r.width) * 10,
                y: ((e.clientY - (r.top + r.height / 2)) / r.height) * 6,
              });
            }
          : undefined
      }
      onMouseLeave={magnet ? () => setOffset({ x: 0, y: 0 }) : undefined}
      {...props}
    >
      <span>{children}</span>
      {arrow ? (
        <span
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        >
          →
        </span>
      ) : null}
    </button>
  );
}
