import { solutions } from '@/config/content';
import { VoidSection } from './VoidSection';
import styles from './Engagement.module.css';

/**
 * How the engagement works.
 *
 * This block carries the regulatory positioning — Dhruti is a contracted
 * software developer, not an algorithm vendor — and must not be softened or
 * shortened. It gets a screen of its own so that it is read, not scrolled past.
 */
export function Engagement() {
  return (
    <VoidSection id="engagement" eyebrow={solutions.eyebrow} title={solutions.model.title}>
      <dl className={styles.points}>
        {solutions.model.points.map((point) => (
          <div key={point.label} className={styles.point}>
            <dt className="t-sub">{point.label}</dt>
            <dd className="t-prose">{point.body}</dd>
          </div>
        ))}
      </dl>
    </VoidSection>
  );
}
