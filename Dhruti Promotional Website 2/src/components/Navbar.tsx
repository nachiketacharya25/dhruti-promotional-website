import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { AppearancePopover } from "@/components/AppearancePopover";
import { CtaButton } from "@/components/CtaButton";
import { Container, Mark } from "@/components/primitives";
import { NAV_SECTIONS, SECTION_IDS } from "@/data/content";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollPast } from "@/hooks/useScrollPast";
import { cn } from "@/lib/utils";

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ block: "start" });
}

export function Navbar() {
  const scrolled = useScrollPast(40);
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  // Focus trap + Esc for the mobile menu
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a,button")?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const items = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!items.length) return;
      const first = items[0]!;
      const last = items[items.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter,box-shadow] duration-300",
        scrolled
          ? "border-b border-hairline bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className={cn("flex items-center justify-between", scrolled ? "h-16" : "h-20")}>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0 });
          }}
          className="flex items-center gap-2.5 rounded-sm text-foreground"
        >
          <Mark className="h-6 w-6 text-primary" />
          <span className="text-[1.0625rem] font-semibold tracking-[-0.03em]">Dhruti</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={active === s.id ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(s.id);
              }}
              className="relative rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current]:text-foreground"
            >
              {s.label}
              {active === s.id ? (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-x-3 -bottom-0.5 h-px bg-primary"
                />
              ) : null}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <AppearancePopover />
          <CtaButton
            magnetic
            className="hidden lg:inline-flex"
            onClick={() => scrollToId("contact")}
          >
            Build Your Strategy
          </CtaButton>
          <button
            ref={triggerRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-hairline text-foreground transition-colors hover:border-primary lg:hidden"
          >
            {open ? <Menu className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 0.61, 0.36, 1] }}
            className="fixed inset-x-0 top-0 h-dvh overflow-y-auto border-b border-hairline bg-background px-5 pt-6 pb-10 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2.5">
                <Mark className="h-6 w-6 text-primary" />
                <span className="text-[1.0625rem] font-semibold tracking-[-0.03em]">Dhruti</span>
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-hairline"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="mt-10 flex flex-col">
              {NAV_SECTIONS.map((s, i) => (
                <li key={s.id} className="hairline-b">
                  <a
                    href={`#${s.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      scrollToId(s.id);
                    }}
                    className="flex min-h-14 items-center justify-between py-3 text-2xl font-medium tracking-[-0.02em]"
                  >
                    {s.label}
                    <span className="label-eyebrow tnum">{String(i + 1).padStart(2, "0")}</span>
                  </a>
                </li>
              ))}
            </ul>
            <CtaButton
              className="mt-8 w-full"
              onClick={() => {
                setOpen(false);
                scrollToId("contact");
              }}
            >
              Build Your Strategy
            </CtaButton>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
