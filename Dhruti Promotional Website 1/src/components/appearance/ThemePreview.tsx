import type { Palette, Theme } from '@/design-system/types';
import { resolve } from '@/design-system/resolve';
import styles from './ThemePreview.module.css';

/**
 * A miniature of what a theme actually looks like.
 *
 * Not a colour chip: it redraws its own ground, geometry and type weight from
 * the theme's real definition, so a visitor can pick a direction by eye rather
 * than guess what "Neo-Brutalist" means.
 *
 * The colours are computed here with resolve() and applied inline, NOT
 * inherited. The generated stylesheet keys every token block on
 * `:root[data-theme=…]`, which matches the document element only — a nested
 * `data-theme` inherits nothing, so every preview rendered in the active
 * theme's colours and all eleven looked identical.
 *
 * Each preview is shown under the currently selected palette, which is also
 * what makes the two axes legible as independent.
 */
export function ThemePreview({ theme, palette }: { theme: Theme; palette: Palette }) {
  const t = resolve(theme, palette);

  const vars = {
    '--p-bg': t['--ds-bg'],
    '--p-surface': t['--ds-surface'],
    '--p-text': t['--ds-text'],
    '--p-accent': t['--ds-accent'],
    '--p-accent-3': t['--ds-accent-3'],
    '--p-border': t['--ds-border'],
    '--p-border-strong': t['--ds-border-strong'],
  } as React.CSSProperties;

  return (
    <span
      className={styles.preview}
      style={vars}
      data-surface={theme.surface}
      data-scroll={theme.scroll}
      aria-hidden="true"
    >
      <span className={styles.chrome}>
        {theme.nav === 'browser' ? (
          <><i className={styles.dot} /><i className={styles.dot} /><i className={styles.dot} /></>
        ) : theme.nav === 'floating' ? (
          <i className={styles.pill} />
        ) : (
          <i className={styles.bar} />
        )}
      </span>
      <span className={styles.body}>
        <span className={styles.head} data-weight={theme.density} />
        <span className={styles.line} />
        <span className={styles.line} data-short="" />
        <span className={styles.object} />
      </span>
    </span>
  );
}
