/**
 * The vocabulary of the centre-stage object.
 *
 * Every shape is a set of line segments padded to the same fixed count, so any
 * shape can morph into any other by lerping one position buffer: unused
 * segments are collapsed to the origin and simply shrink away. Nothing here
 * reads data. These are architecture metaphors — a stack, a lattice of
 * modules, a ring of satellites — not plots, and must stay that way: anything
 * resembling a chart would become a claim about results.
 */

export const SEGMENTS = 1400;

/** Group id for structure that is never singled out (frames, orbits, links). */
export const ALWAYS = 255;

export type ShapeId =
  | 'scatter'
  | 'graph'
  | 'stack'
  | 'modules'
  | 'constellation'
  | 'pipeline'
  | 'cycle'
  | 'structure'
  | 'cube';

export type Shape = {
  /** SEGMENTS × (ax, ay, az, bx, by, bz). */
  pos: Float32Array;
  /** Per segment: which selectable part it belongs to, or ALWAYS. */
  group: Uint8Array;
};

type Vec = readonly [number, number, number];

class Builder {
  readonly pos = new Float32Array(SEGMENTS * 6);
  readonly group = new Uint8Array(SEGMENTS).fill(ALWAYS);
  private n = 0;

  seg(a: Vec, b: Vec, g = ALWAYS) {
    if (this.n >= SEGMENTS) return;
    this.pos.set(a, this.n * 6);
    this.pos.set(b, this.n * 6 + 3);
    this.group[this.n] = g;
    this.n += 1;
  }

  loop(points: readonly Vec[], g = ALWAYS, closed = true) {
    const last = closed ? points.length : points.length - 1;
    for (let i = 0; i < last; i += 1) this.seg(points[i], points[(i + 1) % points.length], g);
  }

  /** Axis-aligned box by centre and half-extents: 12 edges. */
  box(c: Vec, h: Vec, g = ALWAYS) {
    const [cx, cy, cz] = c;
    const [hx, hy, hz] = h;
    const p = (sx: number, sy: number, sz: number): Vec => [cx + sx * hx, cy + sy * hy, cz + sz * hz];
    const bottom = [p(-1, -1, -1), p(1, -1, -1), p(1, -1, 1), p(-1, -1, 1)];
    const top = [p(-1, 1, -1), p(1, 1, -1), p(1, 1, 1), p(-1, 1, 1)];
    this.loop(bottom, g);
    this.loop(top, g);
    for (let i = 0; i < 4; i += 1) this.seg(bottom[i], top[i], g);
  }

  /** Circle in one of the three axis planes. */
  ring(c: Vec, r: number, plane: 'xy' | 'xz' | 'yz', steps: number, g = ALWAYS, tilt = 0) {
    const pts: Vec[] = [];
    for (let i = 0; i < steps; i += 1) {
      const a = (i / steps) * Math.PI * 2;
      const u = Math.cos(a) * r;
      const v = Math.sin(a) * r;
      let x = 0, y = 0, z = 0;
      if (plane === 'xy') { x = u; y = v; }
      else if (plane === 'xz') { x = u; z = v; }
      else { y = u; z = v; }
      // Optional tilt about the X axis, for the crossed orbit.
      const ty = y * Math.cos(tilt) - z * Math.sin(tilt);
      const tz = y * Math.sin(tilt) + z * Math.cos(tilt);
      pts.push([c[0] + x, c[1] + ty, c[2] + tz]);
    }
    this.loop(pts, g);
  }

  /** Octahedron: 12 edges. */
  octa(c: Vec, r: number, g = ALWAYS) {
    const [cx, cy, cz] = c;
    const v: Vec[] = [
      [cx + r, cy, cz], [cx - r, cy, cz],
      [cx, cy + r, cz], [cx, cy - r, cz],
      [cx, cy, cz + r], [cx, cy, cz - r],
    ];
    const pairs: [number, number][] = [
      [0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 4], [2, 5], [3, 4], [3, 5],
    ];
    for (const [a, b] of pairs) this.seg(v[a], v[b], g);
  }

  done(): Shape {
    return { pos: this.pos, group: this.group };
  }
}

/** Small deterministic PRNG so the scattered shapes are identical every load. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const BUILDERS: Record<ShapeId, () => Shape> = {
  // Requirement: loose, unstructured fragments.
  scatter() {
    const b = new Builder();
    const rand = mulberry32(7);
    for (let i = 0; i < 260; i += 1) {
      const u = rand() * 2 - 1;
      const t = rand() * Math.PI * 2;
      const r = Math.cbrt(rand()) * 1.1;
      const s = Math.sqrt(1 - u * u);
      const c: Vec = [r * s * Math.cos(t), r * u, r * s * Math.sin(t)];
      const d = rand() * Math.PI * 2;
      const e = rand() * Math.PI;
      const len = 0.08 + rand() * 0.16;
      b.seg(c, [
        c[0] + Math.sin(e) * Math.cos(d) * len,
        c[1] + Math.cos(e) * len,
        c[2] + Math.sin(e) * Math.sin(d) * len,
      ]);
    }
    return b.done();
  },

  // Strategy logic: nodes and the relations between them.
  graph() {
    const b = new Builder();
    const nodes: Vec[] = [];
    const N = 10;
    for (let i = 0; i < N; i += 1) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.399963;
      nodes.push([Math.cos(a) * r * 0.95, y * 0.95, Math.sin(a) * r * 0.95]);
    }
    for (const n of nodes) {
      const k = 0.07;
      b.seg([n[0] - k, n[1], n[2]], [n[0] + k, n[1], n[2]]);
      b.seg([n[0], n[1] - k, n[2]], [n[0], n[1] + k, n[2]]);
      b.seg([n[0], n[1], n[2] - k], [n[0], n[1], n[2] + k]);
    }
    const seen = new Set<string>();
    nodes.forEach((n, i) => {
      const order = nodes
        .map((m, j) => ({ j, d: (n[0] - m[0]) ** 2 + (n[1] - m[1]) ** 2 + (n[2] - m[2]) ** 2 }))
        .filter((o) => o.j !== i)
        .sort((p, q) => p.d - q.d)
        .slice(0, 2);
      for (const { j } of order) {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (seen.has(key)) continue;
        seen.add(key);
        b.seg(n, nodes[j]);
      }
    });
    return b.done();
  },

  // Five layers, one per stage.
  stack() {
    const b = new Builder();
    const half = 0.8;
    const gap = 0.52;
    for (let i = 0; i < 5; i += 1) {
      // First stage on top: the list reads downward, so does the stack.
      const y = (2 - i) * gap;
      b.box([0, y, 0], [half, 0.025, half], i);
      for (const t of [-0.5, 0, 0.5]) {
        b.seg([-half * 0.98, y, t * half], [half * 0.98, y, t * half], i);
        b.seg([t * half, y, -half * 0.98], [t * half, y, half * 0.98], i);
      }
      if (i < 4) {
        for (const sx of [-1, 1]) {
          for (const sz of [-1, 1]) {
            b.seg([sx * half, y - 0.025, sz * half], [sx * half, y - gap + 0.025, sz * half]);
          }
        }
      }
    }
    return b.done();
  },

  // Six modules in a lattice, one per group. Each cube can grow as the visitor
  // builds: group ids 10+g, 20+g and 30+g are tiers that unlock at 1, 3 and 5
  // picks in group g (see Artifact), so the object is a picture of the build.
  modules() {
    const b = new Builder();
    const step = 0.82;
    for (let row = 0; row < 2; row += 1) {
      for (let col = 0; col < 3; col += 1) {
        const c: Vec = [(col - 1) * step, (0.5 - row) * step, 0];
        const g = row * 3 + col;
        const [cx, cy] = c;

        // The module itself, always present.
        b.box(c, [0.27, 0.27, 0.27], g);
        b.seg([cx - 0.27, cy - 0.27, 0.27], [cx + 0.27, cy + 0.27, 0.27], g);
        b.seg([cx - 0.27, cy + 0.27, 0.27], [cx + 0.27, cy - 0.27, 0.27], g);

        // Tier 1: a shell inside it, tied to the corners.
        b.box(c, [0.19, 0.19, 0.19], 10 + g);
        for (const sx of [-1, 1]) {
          for (const sy of [-1, 1]) {
            b.seg([cx + sx * 0.19, cy + sy * 0.19, 0.19], [cx + sx * 0.27, cy + sy * 0.27, 0.27], 10 + g);
          }
        }

        // Tier 2: a core and its node.
        b.box(c, [0.11, 0.11, 0.11], 20 + g);
        b.octa(c, 0.08, 20 + g);

        // Tier 3: a halo.
        b.ring(c, 0.4, 'xy', 32, 30 + g);
      }
    }
    return b.done();
  },

  // A core and seven satellites.
  constellation() {
    const b = new Builder();
    b.octa([0, 0, 0], 0.34);
    b.ring([0, 0, 0], 1, 'xz', 72);
    b.ring([0, 0, 0], 1, 'xz', 72, ALWAYS, 0.55);
    for (let i = 0; i < 7; i += 1) {
      const a = (i / 7) * Math.PI * 2;
      const c: Vec = [Math.cos(a), Math.sin(a * 2) * 0.28, Math.sin(a)];
      b.octa(c, 0.13, i);
      b.seg([0, 0, 0], c, i);
    }
    return b.done();
  },

  // Five gates along one axis: signal to monitoring.
  pipeline() {
    const b = new Builder();
    const r = 0.5;
    for (let i = 0; i < 5; i += 1) {
      const x = (i - 2) * 0.5;
      b.ring([x, 0, 0], r, 'yz', 48, i);
      if (i < 4) {
        for (let k = 0; k < 6; k += 1) {
          const a = (k / 6) * Math.PI * 2;
          b.seg([x, Math.cos(a) * r, Math.sin(a) * r], [x + 0.5, Math.cos(a) * r, Math.sin(a) * r]);
        }
      }
    }
    b.seg([-1.15, 0, 0], [1.15, 0, 0]);
    return b.done();
  },

  // A closed loop with five stations.
  cycle() {
    const b = new Builder();
    b.ring([0, 0, 0], 1, 'xz', 96);
    b.ring([0, 0, 0], 1, 'xz', 96, ALWAYS, 1.1);
    b.octa([0, 0, 0], 0.2);
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      const c: Vec = [Math.cos(a), 0, Math.sin(a)];
      b.octa(c, 0.14, i);
      b.seg(c, [Math.cos(a) * 1.22, 0, Math.sin(a) * 1.22], i);
    }
    return b.done();
  },

  // Four legs. Deliberately a frame, not a profile: no payoff silhouette, no
  // levels — it says "multi-part structure" and nothing about how one behaves.
  structure() {
    const b = new Builder();
    const o = 0.55;
    const h = 0.7;
    let g = 0;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        b.box([sx * o, 0, sz * o], [0.05, h, 0.05], g);
        b.octa([sx * o, h + 0.12, sz * o], 0.1, g);
        g += 1;
      }
    }
    for (const y of [-h, h]) {
      b.loop([[-o, y, -o], [o, y, -o], [o, y, o], [-o, y, o]]);
    }
    for (const t of [-0.5, 0, 0.5]) {
      b.seg([-o, -h, t * o], [o, -h, t * o]);
      b.seg([t * o, -h, -o], [t * o, -h, o]);
    }
    b.seg([-o, -h, -o], [o, h, -o]);
    b.seg([o, -h, o], [-o, h, o]);
    b.seg([-o, -h, o], [-o, h, -o]);
    b.seg([o, -h, -o], [o, h, o]);
    return b.done();
  },

  // The assembled system.
  cube() {
    const b = new Builder();
    b.box([0, 0, 0], [0.72, 0.72, 0.72]);
    b.box([0, 0, 0], [0.36, 0.36, 0.36]);
    b.octa([0, 0, 0], 0.22);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          b.seg([sx * 0.36, sy * 0.36, sz * 0.36], [sx * 0.72, sy * 0.72, sz * 0.72]);
        }
      }
    }
    const e = 0.72;
    for (const t of [-e / 3, e / 3]) {
      for (const s of [-1, 1]) {
        b.seg([-e, t, s * e], [e, t, s * e]);
        b.seg([t, -e, s * e], [t, e, s * e]);
        b.seg([s * e, -e, t], [s * e, e, t]);
        b.seg([s * e, t, -e], [s * e, t, e]);
        b.seg([-e, s * e, t], [e, s * e, t]);
        b.seg([t, s * e, -e], [t, s * e, e]);
      }
    }
    return b.done();
  },
};

const cache = new Map<ShapeId, Shape>();

export function getShape(id: ShapeId): Shape {
  let shape = cache.get(id);
  if (!shape) {
    shape = BUILDERS[id]();
    cache.set(id, shape);
  }
  return shape;
}
