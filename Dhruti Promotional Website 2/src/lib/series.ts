/** Deterministic pseudo-random generator so illustrative charts never shift. */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Point = { x: number; y: number };

/** Synthetic, seeded, non-market "price-like" line used for illustration only. */
export function syntheticSeries(count = 120, seed = 20260925): Point[] {
  const rnd = mulberry32(seed);
  const pts: Point[] = [];
  let value = 100;
  let drift = 0;
  for (let i = 0; i < count; i++) {
    // Symmetric drift regimes plus mean reversion: the line wanders but never
    // trends, so it can't be read as an equity curve or a performance claim.
    if (i % 24 === 0) drift = (rnd() - 0.5) * 0.5;
    const vol = i > count * 0.55 && i < count * 0.78 ? 2.1 : 0.9;
    value += drift - (value - 100) * 0.06 + (rnd() - 0.5) * vol;
    pts.push({ x: i, y: value });
  }
  return pts;
}

export function buildPath(points: Point[], width: number, height: number, pad = 0) {
  if (!points.length) return { d: "", scaleX: (x: number) => x, scaleY: (y: number) => y };
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const scaleX = (x: number) => pad + ((x - minX) / (maxX - minX || 1)) * (width - pad * 2);
  const scaleY = (y: number) =>
    height - pad - ((y - minY) / (maxY - minY || 1)) * (height - pad * 2);
  const d = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${scaleX(p.x).toFixed(2)},${scaleY(p.y).toFixed(2)}`)
    .join(" ");
  return { d, scaleX, scaleY };
}
