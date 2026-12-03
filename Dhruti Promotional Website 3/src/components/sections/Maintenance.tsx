import { services } from '@/config/content';
import { VoidSection } from './VoidSection';
import styles from './Maintenance.module.css';

/**
 * The lifecycle as a closed loop. The object turns continuously — the unbroken
 * ring is the message: maintenance is an ongoing engagement, not a support tier
 * bolted onto a finished project.
 */
export function Maintenance() {
  return (
    <VoidSection
      id="services"
      eyebrow={services.eyebrow}
      title={services.title}
      lede={services.lede}
      stages={services.cycle}
      listLabel="The maintenance lifecycle"
    >
      <div className={styles.included}>
        <h3 className="t-label">Included in annual maintenance</h3>
        <ul className={styles.items}>
          {services.included.map((item) => (
            <li key={item} className="t-prose">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </VoidSection>
  );
}
