import { technology } from '@/config/content';
import styles from './Marquee.module.css';

/**
 * A slow ticker of the stack, between the hero and the first section. Words
 * only — no figures, no claims. Decorative: the same names are in the
 * Technology section, so the moving copy is hidden from assistive tech.
 */
export function Marquee() {
  const items = technology.satellites.map((s) => s.label);
  const run = (
    <ul className={styles.run}>
      {items.map((label) => (
        <li key={label} className={styles.item}>
          {label}
          <span className={styles.sep} aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className={styles.band} aria-hidden="true">
      <div className={styles.track}>
        {run}
        {run}
      </div>
    </div>
  );
}
