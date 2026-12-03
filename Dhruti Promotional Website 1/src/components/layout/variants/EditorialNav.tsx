'use client';

import { useState } from 'react';
import { navItems, site } from '@/config/site';
import { MobileMenu } from '../MobileMenu';
import styles from './EditorialNav.module.css';

/**
 * BRUTALIST NAV — navigation as a graphic object.
 *
 * Set large, uppercase and hard-ruled rather than as a row of small links. It
 * scrolls away with the page instead of sticking: a persistent bar would be a
 * conventional SaaS chrome element, and this direction treats every element as
 * part of the composition.
 */
export function EditorialNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className={styles.bar}>
        <div className={styles.inner}>
          <a className={styles.brand} href="#hero">
            {site.name}
          </a>

          <nav className={styles.links} aria-label="Primary">
            {navItems.map((item, i) => (
              <a key={item.href} className={styles.link} href={item.href}>
                <span className={styles.num} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className={styles.toggle}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <span className="sr-only">Open menu</span>
            <span aria-hidden="true">MENU</span>
          </button>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
