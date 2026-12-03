import { site } from '@/config/site';
import styles from './Stamp.module.css';

const RAYS = 16;

/**
 * The stamp seal: a perforated postage stamp with an ember sunburst, a
 * signature rule and two rows of tiny capitals. A signature mark, not an
 * interface element — and the one standing note of colour on the page.
 *
 * Decorative: both rows repeat facts already in the header and footer.
 */
export function Stamp() {
  return (
    <div className={styles.stamp} aria-hidden="true">
      <div className={styles.face}>
        <svg className={styles.sun} viewBox="-50 -50 100 100" focusable="false">
          <circle r="13" />
          {Array.from({ length: RAYS }, (_, i) => (
            <path key={i} d="M-3.2 -19 L0 -47 L3.2 -19 Z" transform={`rotate(${(360 / RAYS) * i})`} />
          ))}
        </svg>
        <span className={styles.signature} />
        <dl className={styles.rows}>
          <div>
            <dt>Name</dt>
            <dd>{site.name}</dd>
          </div>
          <div>
            <dt>Based</dt>
            <dd>{site.location}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
