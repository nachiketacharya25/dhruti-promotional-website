import { finalCta } from '@/config/content';
import { site } from '@/config/site';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ContactForm } from '@/components/ui/ContactForm';
import styles from './FinalCta.module.css';

export function FinalCta() {
  return (
    <>
      <div className="grid-lines" aria-hidden="true" />
      <div className="shell">
        <SectionHeader
          index={finalCta.index}
          eyebrow={finalCta.eyebrow}
          title={finalCta.title}
          lede={finalCta.lede}
        />

        <div className={styles.layout}>
          <div className={styles.aside}>
            <p className={styles.note}>{finalCta.note}</p>

            <dl className={styles.direct}>
              <dt className="t-eyebrow">Email</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
              <dt className="t-eyebrow">Phone</dt>
              <dd>
                <a href={`tel:${site.phone.replace(/\s+/g, '')}`}>{site.phone}</a>
              </dd>
            </dl>
          </div>

          <div className={styles.formWrap}>
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
}
