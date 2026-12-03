import { useState } from "react";

import { CtaButton } from "@/components/CtaButton";
import { Container, SectionHeading } from "@/components/primitives";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "brief", string>>;

const field =
  "min-h-11 w-full rounded-sm border border-hairline bg-surface px-3.5 py-2.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60";

export function FinalCta() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const brief = String(form.get("brief") ?? "").trim();

    const next: Errors = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = "Please enter a valid email address.";
    if (brief.length < 20) next.brief = "A little more detail helps — at least 20 characters.";
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      // Handled client-side for now — no backend is connected yet.
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="hairline-t scroll-mt-20 py-24 lg:py-36">
      <Container className="grid grid-cols-1 gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            index="08"
            eyebrow="Contact"
            title="Have a strategy? Let's engineer it."
            lead="Tell us what you trade and what you want automated. We reply with an engineering view, not a pitch."
          />
        </div>

        <div className="lg:col-span-7">
          {status === "success" ? (
            <div
              role="status"
              className="border border-hairline bg-surface p-8"
            >
              <p className="label-eyebrow">Received</p>
              <p className="mt-4 text-xl font-medium tracking-[-0.015em]">
                Thanks — your brief has been captured.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                This form is not connected to a backend yet, so nothing has been sent. Connect a
                backend to start receiving briefs.
              </p>
              <CtaButton variant="ghost" className="mt-6" arrow={false} onClick={() => setStatus("idle")}>
                Send another
              </CtaButton>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="border border-hairline bg-surface p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="label-eyebrow">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={cn(field, "mt-2", errors.name && "border-destructive")}
                    placeholder="Your name"
                    disabled={status === "loading"}
                  />
                  {errors.name ? (
                    <p id="name-error" className="mt-1.5 text-xs text-destructive">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="email" className="label-eyebrow">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={cn(field, "mt-2", errors.email && "border-destructive")}
                    placeholder="you@example.com"
                    disabled={status === "loading"}
                  />
                  {errors.email ? (
                    <p id="email-error" className="mt-1.5 text-xs text-destructive">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="brief" className="label-eyebrow">
                  Brief strategy description
                </label>
                <textarea
                  id="brief"
                  name="brief"
                  rows={5}
                  aria-invalid={Boolean(errors.brief)}
                  aria-describedby={errors.brief ? "brief-error" : undefined}
                  className={cn(field, "mt-2 resize-y", errors.brief && "border-destructive")}
                  placeholder="What the strategy does, what you want automated, and where it runs today."
                  disabled={status === "loading"}
                />
                {errors.brief ? (
                  <p id="brief-error" className="mt-1.5 text-xs text-destructive">
                    {errors.brief}
                  </p>
                ) : null}
              </div>

              <div className="mt-5 sm:max-w-xs">
                <label htmlFor="broker" className="label-eyebrow">
                  Preferred broker
                </label>
                <select
                  id="broker"
                  name="broker"
                  defaultValue="Zerodha"
                  className={cn(field, "mt-2")}
                  disabled={status === "loading"}
                >
                  <option value="Zerodha">Zerodha</option>
                  <option value="Other">Other / not decided</option>
                </select>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <CtaButton type="submit" magnetic disabled={status === "loading"} arrow={status !== "loading"}>
                  {status === "loading" ? "Sending…" : "Build Your Strategy"}
                </CtaButton>
                {status === "error" ? (
                  <p role="alert" className="text-sm text-destructive">
                    Please correct the highlighted fields.
                  </p>
                ) : null}
              </div>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
