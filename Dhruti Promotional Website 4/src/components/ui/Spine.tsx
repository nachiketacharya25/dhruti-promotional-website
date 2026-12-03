'use client';

import { useRef, type ReactNode } from 'react';
import styles from './Spine.module.css';

export type SpineItem = { id: string; label: string; tag?: ReactNode };

type Props = {
  items: readonly SpineItem[];
  active: number;
  onSelect: (index: number) => void;
  label: string;
  controls?: string;
  /** Show the scroll prompt (pinned sections, before the visitor has moved). */
  hint?: boolean;
};

/**
 * A vertical timeline: a hairline spine, a heavier rule that fills as the section
 * progresses, and a node per stage. It reports where you are; it is not a
 * hover menu. Rows are still real buttons — Enter jumps the scroll to that
 * stage — so keyboard and screen-reader users have a way to drive it.
 */
export function Spine({ items, active, onSelect, label, controls, hint }: Props) {
  const rows = useRef<(HTMLButtonElement | null)[]>([]);
  const count = items.length;

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowUp: active - 1,
      Home: 0,
      End: count - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    rows.current[(keys[e.key] + count) % count]?.focus();
  };

  return (
    <div className={styles.wrap}>
      <ul className={styles.spine} aria-label={label} onKeyDown={onKeyDown}>
        {items.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              ref={(el) => {
                rows.current[i] = el;
              }}
              className={styles.row}
              aria-pressed={i === active}
              aria-controls={controls}
              data-passed={i < active || undefined}
              onClick={() => onSelect(i)}
            >
              <span className={styles.label}>{item.label}</span>
              {item.tag}
            </button>
          </li>
        ))}
      </ul>
      {hint && (
        <p className={`t-micro ${styles.hint}`} aria-hidden="true">
          Scroll to continue
        </p>
      )}
    </div>
  );
}
