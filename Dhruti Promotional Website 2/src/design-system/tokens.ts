/**
 * Canonical brand tokens. Components should use Tailwind semantic classes;
 * this module exists for canvas/WebGL code that cannot read CSS classes.
 */
export const brand = {
  olive: "#556B2F",
  oliveDeep: "#3F4E22",
  sand: "#F0EDE5",
  white: "#FFFFFF",
  ink: "#111111",
  warmGrey: "#6E6A61",
} as const;

/** Colour reference for SVG charts — resolved from CSS variables at paint time. */
export const chartVar = {
  line: "var(--color-primary)",
  grid: "var(--chart-grid)",
  fg: "var(--color-foreground)",
  muted: "var(--color-muted-foreground)",
  surface: "var(--color-surface)",
  hairline: "var(--color-hairline)",
} as const;
