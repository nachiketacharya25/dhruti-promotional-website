import { finalCta } from '@/config/content';
import { site } from '@/config/site';
import { ContactForm } from '@/components/ui/ContactForm';
import layout from './VoidSection.module.css';
import styles from './FinalCta.module.css';

export function FinalCta() {
  return (
    <section id="contact" className={layout.void} aria-labelledby="contact-title">
      <div className={`shell ${layout.grid}`}>
        <div className={`${layout.left} reveal`}>
          <p className="t-label">{finalCta.eyebrow}</p>
          <h2 id="contact-title" className="t-heading">
            {finalCta.title}
          </h2>
          <p className={`t-prose ${layout.lede}`}>{finalCta.lede}</p>
          {/* Carries the positioning. May be small; must never be removed. */}
          <p className={`t-prose ${styles.note}`}>{finalCta.note}</p>

          <dl className={styles.direct}>
            <div>
              <dt className="t-label muted">Email</dt>
              <dd>
                {/* Ember: the credit/studio-link slot of the system. */}
                <a className={styles.ember} href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="t-label muted">Phone</dt>
              <dd>
                <a href={`tel:${site.phone.replace(/\s+/g, '')}`}>{site.phone}</a>
              </dd>
            </div>
          </dl>
        </div>

        <div className={layout.slot} aria-hidden="true" />

        <div className={`${layout.right} reveal`}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
