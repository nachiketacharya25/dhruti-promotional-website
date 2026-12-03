import { Container, Mark } from "@/components/primitives";
import { NAV_SECTIONS } from "@/data/content";

export function Footer() {
  return (
    <footer className="hairline-t py-14">
      <Container className="grid grid-cols-1 gap-10 sm:grid-cols-12">
        <div className="sm:col-span-5">
          <span className="flex items-center gap-2.5">
            <Mark className="h-6 w-6 text-primary" />
            <span className="text-[1.0625rem] font-semibold tracking-[-0.03em]">Dhruti</span>
          </span>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Custom algorithmic trading infrastructure, engineered to client requirements.
          </p>
        </div>

        <nav aria-label="Footer" className="sm:col-span-4">
          <p className="label-eyebrow">Sections</p>
          <ul className="mt-4 space-y-2">
            {NAV_SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-block py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sm:col-span-3">
          <p className="label-eyebrow">Disclaimer</p>
          <p className="mt-4 text-sm text-muted-foreground">
            Dhruti provides software engineering services, not investment advice. Trading involves
            risk.
          </p>
        </div>
      </Container>
      <Container>
        <p className="hairline-t tnum mt-10 pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Dhruti
        </p>
      </Container>
    </footer>
  );
}
