import { site, legalLinks } from '@/config/site';
import { footer } from '@/config/content';
import { Wordmark } from './Wordmark';
import styles from './Footer.module.css';

/** Section anchors in `footer.columns` are page-relative; the footer also renders on the legal pages. */
const toRoot = (href: string) => (href.startsWith('#') ? `/${href}` : href);

/**
 * The system has no footer chrome, so this is a quiet closing line rather than
 * a site map: the descriptor, two short link lists, the regulatory disclaimer
 * (required, so present and legible) and the Ember credit line.
 */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`shell ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Wordmark className={`t-heading ${styles.wordmark}`} />
            <p className={`t-prose muted ${styles.descriptor}`}>{footer.descriptor}</p>
          </div>

          <nav className={styles.nav} aria-label="Footer">
            {footer.columns.map((column) => (
              <div className={styles.column} key={column.title}>
                <h2 className="t-label muted">{column.title}</h2>
                <ul className={styles.list}>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a className={styles.link} href={toRoot(link.href)}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className={styles.column}>
              <h2 className="t-label muted">Contact</h2>
              <ul className={styles.list}>
                <li>
                  {/* Ember: the one link on the page that is also a credit. */}
                  <a className={`${styles.link} ${styles.ember}`} href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </li>
                <li className="t-label muted">{site.location}</li>
              </ul>
            </div>
          </nav>
        </div>

        <div className={styles.disclaimerWrap}>
          <h2 className="t-label muted">Important information</h2>
          <p className={`t-legal ${styles.disclaimer}`}>{footer.disclaimer}</p>
        </div>

        <div className={styles.bottom}>
          <p className="t-micro">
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
          <p className={`t-micro ${styles.ember}`}>Designed and engineered by {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
