import { example } from '@/config/content';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MarketStructure } from '@/components/graphs/MarketStructure';
import { PayoffOutline } from '@/components/graphs/PayoffOutline';
import styles from './ExampleBuild.module.css';

/**
 * CONFIDENTIALITY-CRITICAL.
 *
 * This section demonstrates engineering scope and nothing else. Two figures
 * read left to right as "data in, structure out": a synthetic series with no
 * scale, and a bare multi-leg outline with no axes, values or labels. Neither
 * shows how a strategy is constructed or operated, and no visible numeral
 * appears anywhere in this section.
 *
 * Do not add: strike or premium values, entry or exit conditions, breakeven
 * marks, adjustment rules, sequencing, axis annotation, tooltips, or any
 * figure that could be read as performance.
 */
export function ExampleBuild() {
  return (
    <>
      <div className="shell">
        <SectionHeader
          index={example.index}
          eyebrow={example.eyebrow}
          title={example.title}
          lede={example.lede}
        />

        <div className={styles.layout}>
          <figure className={styles.figure}>
            <figcaption className={styles.panelHead}>
              <span className="t-eyebrow">{example.structure.label}</span>
              <span className={styles.step} aria-hidden="true">
                Input
              </span>
            </figcaption>
            <MarketStructure />
            <p className={styles.caption}>{example.structure.caption}</p>
          </figure>

          <figure className={styles.figure}>
            <figcaption className={styles.panelHead}>
              <span className="t-eyebrow">{example.legLabel}</span>
              <span className={styles.step} aria-hidden="true">
                Structure
              </span>
            </figcaption>
            <PayoffOutline />
            <p className={styles.caption}>{example.caption}</p>
          </figure>

          <div className={styles.copy}>
            <p className={styles.body}>{example.structure.body}</p>
            <p className={styles.body}>{example.body}</p>
            <p className={styles.disclaimer}>{example.disclaimer}</p>
          </div>
        </div>
      </div>
    </>
  );
}
