/**
 * Contrast audit for the fixed ORYZO palette (DESIGN.md).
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

const CREAM = '#ffedd7';
const WALNUT = '#100904';
const BARK = '#382416';
const EMBER = '#dc5000';

type Check = { name: string; fg: [number, number, number]; bg: [number, number, number]; min: number };

const checks: Check[] = [
  { name: 'cream on walnut (all text)', fg: hex(CREAM), bg: hex(WALNUT), min: 7 },
  { name: 'cream on bark (filled pill)', fg: hex(CREAM), bg: hex(BARK), min: 7 },
  { name: 'walnut on cream (hover fill, skip link)', fg: hex(WALNUT), bg: hex(CREAM), min: 7 },
  { name: 'cream 62% on walnut (muted text)', fg: over(CREAM, 0.62, WALNUT), bg: hex(WALNUT), min: 4.5 },
  { name: 'ember on walnut (credit lines, e-mail)', fg: hex(EMBER), bg: hex(WALNUT), min: 4.5 },
  { name: 'cream on walnut 72% card over walnut', fg: hex(CREAM), bg: over(WALNUT, 0.72, WALNUT), min: 7 },
];

let failed = false;
for (const c of checks) {
  const r = ratio(c.fg, c.bg);
  const ok = r >= c.min;
  if (!ok) failed = true;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${r.toFixed(2).padStart(6)}:1  (min ${c.min})  ${c.name}`);
}

if (failed) process.exit(1);
