'use client';

import { useState } from 'react';
import { navItems, site } from '@/config/site';
import { MobileMenu } from '../MobileMenu';
import styles from './FloatingNav.module.css';

/**
 * GLASS NAV — floats over the environment.
 *
 * No solid bar and no border across the viewport: the reference keeps the
 * navigation weightless so the background reads as one continuous space. It
 * gains a translucent backing only once content scrolls beneath it, which is
 * when legibility actually needs the help.
 */
export function FloatingNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className={styles.nav}>
        <div className={`shell ${styles.inner}`}>
          <a className={styles.brand} href="#hero">
            <span className={styles.mark} aria-hidden="true" />
            {site.name}
          </a>

          <nav className={styles.links} aria-label="Primary">
            {navItems.map((item) => (
              <a key={item.href} className={styles.link} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a className={styles.cta} href="#contact">
            Build Your Strategy
          </a>

          <button
            type="button"
            className={styles.toggle}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <span className="sr-only">Open menu</span>
            <span className={styles.toggleBars} aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
