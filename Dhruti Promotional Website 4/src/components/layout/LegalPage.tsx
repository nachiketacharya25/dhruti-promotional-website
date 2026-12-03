import Link from 'next/link';
import type { LegalDoc } from '@/config/legal';
import styles from './LegalPage.module.css';

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <main id="main" className={styles.page}>
      <div className="shell">
        <Link className={styles.back} href="/">
          <span aria-hidden="true">&larr;</span> Back to home
        </Link>

        <header className={styles.head}>
          <h1 className="t-display">{doc.title}</h1>
          <p className={`t-prose ${styles.intro}`}>{doc.intro}</p>
        </header>

        <div className={styles.body}>
          {doc.sections.map((section) => (
            <section key={section.heading} className={styles.section}>
              <h2 className="t-heading-sm">{section.heading}</h2>
              <div className={styles.paras}>
                {section.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="t-prose">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
