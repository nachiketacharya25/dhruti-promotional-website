import { example } from '@/config/content';
import { VoidSection } from './VoidSection';
import styles from './ExampleBuild.module.css';

/**
 * CONFIDENTIALITY-CRITICAL — see the header of config/content.ts.
 *
 * Its only job is to say "we can engineer sophisticated systems". No numerals
 * (QA greps the built HTML), no mechanism, no conditions, no parameters, and
 * nothing that reads as a chart or a result: the object is a bare four-legged
 * frame, not a payoff profile.
 */
export function ExampleBuild() {
  return (
    <VoidSection
      id="example"
      eyebrow={example.eyebrow}
      title={example.title}
      lede={example.lede}
      body={example.body}
    >
      <div className={styles.notes}>
        <p className="t-legal muted">{example.caption}</p>
        <p className="t-legal muted">{example.disclaimer}</p>
      </div>
    </VoidSection>
  );
}
