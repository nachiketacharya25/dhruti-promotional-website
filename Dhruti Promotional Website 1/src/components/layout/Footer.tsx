import { site, legalLinks } from '@/config/site';
import { footer } from '@/config/content';
import { Wordmark } from './Wordmark';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`shell ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Wordmark />
            <p className={styles.descriptor}>{footer.descriptor}</p>
          </div>

          <nav className={styles.nav} aria-label="Footer">
            {footer.columns.map((column) => (
              <div className={styles.column} key={column.title}>
                <h2 className={styles.columnTitle}>{column.title}</h2>
                <ul className={styles.list}>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a className={styles.link} href={link.href}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className={styles.column}>
              <h2 className={styles.columnTitle}>Contact</h2>
              <ul className={styles.list}>
                <li>
                  <a className={styles.link} href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </li>
                <li>
                  <span className={styles.muted}>{site.location}</span>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className={styles.disclaimerWrap}>
          <h2 className={styles.columnTitle}>Important information</h2>
          <p className={styles.disclaimer}>{footer.disclaimer}</p>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ul className={styles.legal}>
            {legalLinks.map((link) => (
              <li key={link.href}>
                <a className={styles.link} href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
