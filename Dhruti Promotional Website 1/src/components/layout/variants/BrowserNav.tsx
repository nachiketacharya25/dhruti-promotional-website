'use client';

import { useState } from 'react';
import { navItems, site } from '@/config/site';
import { MobileMenu } from '../MobileMenu';
import styles from './BrowserNav.module.css';

/**
 * RETRO NAV — a window title bar.
 *
 * The reference frames the whole page as an application window, so the nav is
 * chrome rather than a bar floating over content: title bar, tab-like links,
 * and window controls at the right.
 *
 * The controls are decorative and inert. They are not buttons and carry no
 * accessible name, because a control that looks like "close" but does nothing
 * is worse than no control at all.
 */
export function BrowserNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className={styles.bar}>
        <div className={styles.inner}>
          <a className={styles.brand} href="#hero">
            {site.name}
          </a>

          <nav className={styles.links} aria-label="Primary">
            {navItems.map((item) => (
              <a key={item.href} className={styles.link} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <span className={styles.controls} aria-hidden="true">
            <i /><i /><i />
          </span>

          <button
            type="button"
            className={styles.toggle}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <span className="sr-only">Open menu</span>
            <span aria-hidden="true">≡</span>
          </button>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
