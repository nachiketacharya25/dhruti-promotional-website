'use client';

import { sectionIndex } from '@/config/site';
import { useActiveScene } from '@/lib/sceneStore';
import { THEME_BY_ID } from '@/design-system/themes';
import { useAppearance } from '@/components/appearance/useAppearance';
import styles from './ProgressRail.module.css';

/**
 * Persistent chapter index. Shows where you are in the stack and lets you jump,
 * which is what stops a scene-based site from feeling like a corridor you can
 * only walk end to end.
 */
export function ProgressRail() {
  const active = useActiveScene();
  const { appearance } = useAppearance();

  // The rail reads a stack of discrete pinned scenes. Under the flow models it
  // has nothing to index and, in practice, collided with every one of them —
  // Retro's illustration, Glass's floating panels, Brutalist's poster block.
  if (THEME_BY_ID[appearance.theme].scroll !== 'stacked') return null;

  return (
    <nav className={styles.rail} aria-label="Sections">
      <ol className={styles.list}>
        {sectionIndex.map((section, i) => (
          <li key={section.id}>
            <a
              className={styles.item}
              href={`#${section.id}`}
              data-active={i === active || undefined}
              data-passed={i < active || undefined}
              aria-current={i === active ? 'true' : undefined}
            >
              <span className={styles.label}>{section.label}</span>
              <span className={styles.tick} aria-hidden="true" />
              <span className={styles.num} aria-hidden="true">
                {String(i).padStart(2, '0')}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
