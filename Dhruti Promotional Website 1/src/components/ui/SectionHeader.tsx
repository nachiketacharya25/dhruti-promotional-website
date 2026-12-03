import styles from './SectionHeader.module.css';

type Props = {
  index: string;
  eyebrow: string;
  title: string;
  lede?: string;
  /** Renders the heading as h2 by default; the hero supplies its own h1. */
  as?: 'h2' | 'h3';
  /**
   * `full` is the chapter opener: marker in the left margin, title and lede
   * stacked. `compact` is for supporting sections — the marker becomes a rule
   * across the top and the title and lede sit side by side under it.
   *
   * The variant exists because eight identical mastheads is what made the page
   * read as a deck. It is hierarchy, not decoration: use `full` where a new
   * part of the argument begins and `compact` where a section elaborates on
   * the one before it.
   */
  variant?: 'full' | 'compact';
};

/**
 * The recurring section masthead. The repeated structure is what gives the
 * page its "engineering document" rhythm — but only while it varies with the
 * weight of what it introduces.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  lede,
  as: Tag = 'h2',
  variant = 'full',
}: Props) {
  return (
    <header className={styles.header} data-variant={variant}>
      <div className={styles.marker}>
        <span className={styles.index} aria-hidden="true">
          §{index}
        </span>
        <span className="t-eyebrow">{eyebrow}</span>
        <span className={styles.markerRule} aria-hidden="true" />
      </div>
      <div className={styles.body}>
        <Tag className={`t-section ${styles.title}`}>{title}</Tag>
        {lede ? <p className={`t-sub ${styles.lede}`}>{lede}</p> : null}
      </div>
    </header>
  );
}
