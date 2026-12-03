'use client';

import { useCallback, useRef, useState } from 'react';
import { executionGraph } from '@/config/content';
import { useScrollDraw } from '@/lib/useScrollDraw';
import styles from './ExecutionGraph.module.css';

/**
 * GRAPH 02 — the execution architecture of a delivered system.
 *
 * Geometry is authored here rather than laid out by a graph library: the
 * routing is hand-chosen so no edge crosses another or passes under a node
 * box. A force or hierarchical layout would re-derive a worse version of that
 * at runtime and cost a dependency for it.
 *
 * The planarity is load-bearing and easy to break. The support nodes sit in
 * the same left-to-right order as the path nodes they hang from, which is what
 * keeps every drop clear of every other. An edge from a path node to a support
 * node on the far side of another drop cannot be routed without a crossing —
 * that is why the router reports to reconciliation rather than reaching back
 * across the risk layer to the state store.
 *
 * Coordinates are in a 920×244 viewBox — kept tight because this section is
 * a viewport-locked scene and the readout below has to fit under it. The top
 * row is the order path, the lower row the support plane that observes it.
 */

const NODE = { w: 140, h: 46 };
const SUPPORT = { w: 150, h: 46 };
const ROW_TOP = 36;
const ROW_BOTTOM = 188;

/** Centre x per node; the row decides y and box width. */
const POS: Record<string, { cx: number; row: 'top' | 'bottom' }> = {
  feed: { cx: 100, row: 'top' },
  engine: { cx: 280, row: 'top' },
  risk: { cx: 460, row: 'top' },
  router: { cx: 640, row: 'top' },
  broker: { cx: 820, row: 'top' },
  state: { cx: 280, row: 'bottom' },
  monitor: { cx: 520, row: 'bottom' },
  recon: { cx: 820, row: 'bottom' },
};

function box(id: string) {
  const { cx, row } = POS[id];
  const w = row === 'top' ? NODE.w : SUPPORT.w;
  const y = row === 'top' ? ROW_TOP : ROW_BOTTOM;
  return { x: cx - w / 2, y, w, h: NODE.h, cx, cy: y + NODE.h / 2 };
}

/**
 * Orthogonal routes, keyed `from→to`. Each was chosen to avoid both the node
 * boxes and the other routes — see the module comment.
 */
const ROUTES: Record<string, string> = {
  'feed→engine': 'M170 59 H204',
  'engine→risk': 'M350 59 H384',
  'risk→router': 'M530 59 H564',
  'router→broker': 'M710 59 H744',
  'engine→state': 'M280 82 V182',
  'risk→monitor': 'M460 82 V150 H520 V182',
  'router→recon': 'M640 82 V140 H790 V182',
  'broker→recon': 'M820 82 V182',
  'state→monitor': 'M355 211 H439',
  'recon→monitor': 'M745 211 H601',
};

export function ExecutionGraph() {
  const [active, setActive] = useState('engine');
  const { ref, progress } = useScrollDraw<HTMLDivElement>(1600);
  const nodeRefs = useRef<(SVGGElement | null)[]>([]);
  const nodes = executionGraph.nodes;

  const incident = useCallback(
    (from: string, to: string) => from === active || to === active,
    [active],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    const i = nodes.findIndex((n) => n.id === active);
    const last = nodes.length - 1;
    let next: number | null = null;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = i === last ? 0 : i + 1;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = i === 0 ? last : i - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;

    if (next === null) return;
    e.preventDefault();
    setActive(nodes[next].id);
    nodeRefs.current[next]?.focus();
  };

  const detail = nodes.find((n) => n.id === active) ?? nodes[0];

  return (
    <div className={styles.wrap} ref={ref}>
      <div className={styles.canvas}>
        <svg
          className={styles.svg}
          viewBox="0 0 920 244"
          fill="none"
          role="group"
          aria-label={executionGraph.label}
          onKeyDown={onKeyDown}
        >
          <defs>
            {/* Two heads: one inert, one lit, so a highlighted edge is lit end
                to end rather than trailing a grey arrow. */}
            {(['rest', 'live'] as const).map((tone) => (
              <marker
                key={tone}
                id={`ex-arrow-${tone}`}
                viewBox="0 0 8 8"
                refX="7"
                refY="4"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M0 0.5 L7.5 4 L0 7.5 Z" className={styles[tone]} />
              </marker>
            ))}
          </defs>

          <g className={styles.edges}>
            {executionGraph.edges.map(([from, to]) => {
              const lit = incident(from, to);
              return (
                <path
                  key={`${from}-${to}`}
                  d={ROUTES[`${from}→${to}`]}
                  className={styles.edge}
                  data-lit={lit || undefined}
                  markerEnd={`url(#ex-arrow-${lit ? 'live' : 'rest'})`}
                  // pathLength normalises every route to 1 so one progress
                  // value draws long and short edges at the same rate.
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - progress}
                />
              );
            })}
          </g>

          {nodes.map((n, i) => {
            const b = box(n.id);
            const on = n.id === active;
            return (
              <g
                key={n.id}
                ref={(el) => {
                  nodeRefs.current[i] = el;
                }}
                className={styles.node}
                data-kind={n.kind}
                data-active={on || undefined}
                role="button"
                aria-pressed={on}
                aria-label={n.label}
                tabIndex={on ? 0 : -1}
                // Nodes resolve slightly after the edges reach them.
                style={{ opacity: Math.max(0, Math.min(1, progress * 2.2 - i * 0.12)) }}
                onMouseEnter={() => setActive(n.id)}
                onFocus={() => setActive(n.id)}
                onClick={() => setActive(n.id)}
              >
                <rect x={b.x} y={b.y} width={b.w} height={b.h} />
                <text x={b.cx} y={b.y + 29} textAnchor="middle">
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Only rendered as a visible line where the diagram actually pans; see
          the media query in the stylesheet. */}
      <p className={styles.hint}>{executionGraph.hint}</p>

      <div className={styles.readout}>
        <div className={styles.readoutHead}>
          <h3 className={styles.readoutTitle}>{detail.label}</h3>
          <span className={styles.kind}>
            {detail.kind === 'path' ? 'Order path' : 'Support plane'}
          </span>
        </div>
        <p className={styles.readoutBody} aria-live="polite">
          {detail.body}
        </p>
        <p className={styles.caption}>{executionGraph.caption}</p>
      </div>
    </div>
  );
}
