'use client';

import type { ReactNode } from 'react';
import { useScrollStages } from '@/lib/useScrollStages';
import { Spine } from '@/components/ui/Spine';
import { Decode } from '@/components/ui/Decode';
import { Words } from '@/components/ui/Words';
import styles from './VoidSection.module.css';

export type Stage = { readonly id: string; readonly label: string; readonly body: string };

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  lede?: string;
  /** Sits directly under the lede. For copy that must never be separated from it. */
  note?: string;
  /**
   * Stages of the section. On desktop the section pins and scroll position
   * chooses the stage; elsewhere it advances on its own until touched.
   */
  stages?: readonly Stage[];
  /** Accessible name for the stage list. */
  listLabel?: string;
  /** Right column body for sections without stages. */
  body?: string;
  /** Extra right-column content, rendered after the body. */
  children?: ReactNode;
  /** Per-row adornment, e.g. a cycling state word. */
  rowTag?: (stage: Stage, index: number) => ReactNode;
};

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * The system's signature layout: heading left, object in the middle, body right.
 *
 * The middle column is deliberately empty — the fixed canvas draws the object
 * there — so this component owns everything but the 3D. Below the desktop
 * breakpoint the columns collapse into one and the object becomes a dimmed
 * backdrop.
 *
 * With stages it is a piece of scroll-driven storytelling: the section pins,
 * the spine fills as you scroll, the object morphs to the current stage and
 * the right-hand copy decodes and rises in. Nothing has to be hovered.
 */
export function VoidSection({
  id,
  eyebrow,
  title,
  lede,
  note,
  stages,
  listLabel,
  body,
  children,
  rowTag,
}: Props) {
  const count = stages?.length ?? 0;
  const { ref, active, pinned, touched, select, style } = useScrollStages(id, count);

  const titleId = `${id}-title`;
  const detailId = `${id}-detail`;

  return (
    <section
      id={id}
      ref={ref}
      className={pinned ? styles.pin : styles.section}
      style={style}
      aria-labelledby={titleId}
    >
      <div className={styles.viewport}>
        <div className={`shell ${styles.grid}`}>
          <div className={`${styles.left} reveal`}>
            <p className="t-label">{eyebrow}</p>
            <h2 id={titleId} className="t-heading">
              {title}
            </h2>
            {lede && <p className={`t-prose ${styles.lede}`}>{lede}</p>}
            {note && <p className={`t-prose ${styles.note}`}>{note}</p>}

            {stages && (
              <Spine
                label={listLabel ?? 'Stages'}
                controls={detailId}
                active={active}
                onSelect={select}
                hint={pinned && active === 0 && !touched}
                items={stages.map((stage, i) => ({
                  id: stage.id,
                  label: stage.label,
                  tag: rowTag?.(stage, i),
                }))}
              />
            )}
          </div>

          {/* The object is drawn here by the fixed canvas. */}
          <div className={styles.slot} aria-hidden="true" />

          <div className={`${styles.right} reveal`}>
            {stages && (
              // Every stage stays in the HTML (hidden, not unmounted) so crawlers
              // and find-in-page see all of it. Announced only once the visitor
              // has driven it; scrolling would otherwise talk over them.
              <div id={detailId} aria-live={touched ? 'polite' : 'off'}>
                {stages.map((stage, i) => (
                  <div key={stage.id} className={styles.detail} hidden={i !== active}>
                    <p className="t-micro muted" aria-hidden="true">
                      Stage {pad(i + 1)} / {pad(count)}
                    </p>
                    <h3 className="t-heading-sm">
                      <Decode text={stage.label} run={i === active} />
                    </h3>
                    <p className="t-body">
                      <Words text={stage.body} mode="enter" />
                    </p>
                  </div>
                ))}
              </div>
            )}
            {body && <p className="t-body">{body}</p>}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
