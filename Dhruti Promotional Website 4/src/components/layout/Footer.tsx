import { site, legalLinks } from '@/config/site';
import { footer } from '@/config/content';
import { Wordmark } from './Wordmark';
import styles from './Footer.module.css';

/** Section anchors in `footer.columns` are page-relative; the footer also renders on the legal pages. */
const toRoot = (href: string) => (href.startsWith('#') ? `/${href}` : href);

/**
 * A two-column text block under the paper's nameplate: what Dhruti is and the
 * regulatory disclaimer (required, so present and legible) on the left, the
 * link lists on the right, and a colophon line beneath.
 */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`shell ${styles.inner}`}>
        {/* The one blackletter moment on the site. */}
        <Wordmark className={styles.nameplate} mark={false} />

        <div className={styles.columns}>
          <div className={styles.about}>
            <p className="t-body">{footer.descriptor}</p>

            <div className={styles.disclaimerWrap}>
              <h2 className="t-label">Important information</h2>
              <p className={`t-legal ${styles.disclaimer}`}>{footer.disclaimer}</p>
            </div>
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
                  <a className={styles.link} href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </li>
                <li className="muted">{site.location}</li>
              </ul>
            </div>
          </nav>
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
          <p className="t-micro muted">Designed and engineered by {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
