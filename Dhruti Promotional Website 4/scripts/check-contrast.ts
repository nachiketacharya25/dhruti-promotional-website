/**
 * Contrast audit for the fixed broadsheet palette (see globals.css).
 *
 * The site has one theme, so the check is a short list of the pairs that
 * actually occur. Run with `npm run check:contrast`; exits non-zero on failure.
 */

const hex = (h: string): [number, number, number] => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const luminance = ([r, g, b]: [number, number, number]) => {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};

/** Composite `fg` at `alpha` over `bg`. */
const over = (fg: string, alpha: number, bg: string): [number, number, number] => {
  const f = hex(fg);
  const b = hex(bg);
  return [0, 1, 2].map((i) => Math.round(f[i] * alpha + b[i] * (1 - alpha))) as [number, number, number];
};

const ratio = (a: [number, number, number], b: [number, number, number]) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const PARCHMENT = '#e2dedb';
const BONE = '#cdc6be';
const INK = '#1d1d1b';
const CHARCOAL = '#69645f';
const EMBER = '#c03f13';

/** Alpha of --color-ink-muted. */
const MUTED = 0.72;

type Check = { name: string; fg: [number, number, number]; bg: [number, number, number]; min: number };

const checks: Check[] = [
  { name: 'ink on parchment (all text)', fg: hex(INK), bg: hex(PARCHMENT), min: 7 },
  { name: 'ink on bone cream (cards)', fg: hex(INK), bg: hex(BONE), min: 7 },
  { name: 'parchment on ink (banner, filled button, picked chip)', fg: hex(PARCHMENT), bg: hex(INK), min: 7 },
  { name: 'muted ink on parchment (secondary text)', fg: over(INK, MUTED, PARCHMENT), bg: hex(PARCHMENT), min: 4.5 },
  { name: 'muted ink on bone cream (card metadata)', fg: over(INK, MUTED, BONE), bg: hex(BONE), min: 4.5 },
  // Rules and nodes only — charcoal never carries body text.
  { name: 'charcoal on parchment (rules, non-text)', fg: hex(CHARCOAL), bg: hex(PARCHMENT), min: 3 },
  // Known compromise: the reference's tag is below AA for small text. The
  // count it shows is also announced, and the picked chips carry the state.
  { name: 'parchment on ember (picked-module tag)', fg: hex(PARCHMENT), bg: hex(EMBER), min: 3 },
];

let failed = false;
for (const c of checks) {
  const r = ratio(c.fg, c.bg);
  const ok = r >= c.min;
  if (!ok) failed = true;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${r.toFixed(2).padStart(6)}:1  (min ${c.min})  ${c.name}`);
}

if (failed) process.exit(1);
