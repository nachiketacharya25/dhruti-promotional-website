import styles from './MorphStages.module.css';

/**
 * One object in five states: a requirement becomes a specification, becomes
 * code, becomes an integrated system, becomes a deployed one. The stages share
 * a viewBox and cross-fade in place, so it reads as a single thing being
 * transformed rather than five separate illustrations.
 *
 * Purely decorative — every stage has a text equivalent alongside it.
 */

const SCATTER = [
  [38, 52], [92, 31], [147, 64], [196, 44], [56, 104], [118, 88], [178, 112],
  [33, 156], [86, 145], [152, 171], [201, 150], [64, 198], [130, 206], [188, 193],
] as const;

const GRAPH_NODES = [
  [50, 70], [50, 140], [120, 60], [120, 120], [120, 190], [190, 90], [190, 160],
] as const;

const GRAPH_EDGES = [
  [0, 2], [0, 3], [1, 3], [1, 4], [2, 5], [3, 5], [3, 6], [4, 6],
] as const;

/** [y, x, width] — an indented block structure, deliberately unreadable. */
const CODE_ROWS = [
  [40, 40, 120], [62, 56, 88], [84, 56, 132], [106, 72, 76],
  [128, 72, 104], [150, 56, 96], [172, 40, 140], [194, 56, 68],
] as const;

const COMPACT_ROWS = [
  [56, 34, 70], [72, 46, 50], [88, 46, 62], [104, 58, 40],
  [120, 58, 54], [136, 46, 48], [152, 34, 74],
] as const;

export function MorphStages({ active }: { active: number }) {
  return (
    <svg
      className={styles.svg}
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      data-active={active}
    >
      {/* 0 — Requirement: unstructured, nothing connected yet. */}
      <g className={styles.stage} data-stage="0">
        {SCATTER.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" fill="var(--text-lo)" />
        ))}
      </g>

      {/* 1 — Strategy Logic: the same points, now an explicit directed graph. */}
      <g className={styles.stage} data-stage="1">
        {GRAPH_EDGES.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={GRAPH_NODES[a][0]}
            y1={GRAPH_NODES[a][1]}
            x2={GRAPH_NODES[b][0]}
            y2={GRAPH_NODES[b][1]}
            stroke="var(--line-strong)"
            strokeWidth="1"
          />
        ))}
        {GRAPH_NODES.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x - 3.5} y={y - 3.5} width="7" height="7" fill="var(--signal)" />
        ))}
      </g>

      {/* 2 — Python System: the graph becomes structured, indented code. */}
      <g className={styles.stage} data-stage="2">
        {CODE_ROWS.map(([y, x, w]) => (
          <rect key={y} x={x} y={y} width={w} height="6" fill="var(--signal)" opacity="0.75" />
        ))}
      </g>

      {/* 3 — Broker Integration: the system seats into an external interface. */}
      <g className={styles.stage} data-stage="3">
        {COMPACT_ROWS.map(([y, x, w]) => (
          <rect key={y} x={x} y={y} width={w} height="5" fill="var(--signal)" opacity="0.7" />
        ))}
        <line x1="112" y1="104" x2="150" y2="104" stroke="var(--line-strong)" strokeWidth="1" />
        <line x1="112" y1="120" x2="150" y2="120" stroke="var(--line-strong)" strokeWidth="1" />
        <line x1="112" y1="136" x2="150" y2="136" stroke="var(--line-strong)" strokeWidth="1" />
        <circle cx="184" cy="120" r="34" stroke="var(--exec)" strokeWidth="1" />
        <circle cx="184" cy="120" r="7" fill="var(--exec)" />
      </g>

      {/* 4 — Deployment: sealed inside a frame, running. */}
      <g className={styles.stage} data-stage="4">
        <path
          d="M24 56V24h32M184 24h32v32M216 184v32h-32M56 216H24v-32"
          stroke="var(--line-strong)"
          strokeWidth="1"
        />
        {COMPACT_ROWS.slice(0, 5).map(([y, x, w]) => (
          <rect key={y} x={x + 28} y={y + 8} width={w} height="5" fill="var(--text-mid)" opacity="0.5" />
        ))}
        <circle cx="170" cy="128" r="22" stroke="var(--exec)" strokeWidth="1" />
        <circle className={styles.pulse} cx="170" cy="128" r="6" fill="var(--exec)" />
        <line x1="24" y1="120" x2="14" y2="120" stroke="var(--exec)" strokeWidth="1" />
        <line x1="216" y1="120" x2="226" y2="120" stroke="var(--exec)" strokeWidth="1" />
      </g>
    </svg>
  );
}
