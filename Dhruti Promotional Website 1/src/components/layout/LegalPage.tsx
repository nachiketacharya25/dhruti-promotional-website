import Link from 'next/link';
import type { LegalDoc } from '@/config/legal';
import styles from './LegalPage.module.css';

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <main id="main" className={styles.page}>
      <div className="shell">
        <Link className={styles.back} href="/">
          <span aria-hidden="true">&larr;</span> Back to {`home`}
        </Link>

        <header className={styles.head}>
          <h1 className={styles.title}>{doc.title}</h1>
          <p className={styles.intro}>{doc.intro}</p>
        </header>

        <div className={styles.body}>
          {doc.sections.map((section) => (
            <section key={section.heading} className={styles.section}>
              <h2 className={styles.heading}>{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className={styles.para}>
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
