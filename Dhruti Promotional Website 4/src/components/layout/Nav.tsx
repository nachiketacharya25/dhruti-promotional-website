'use client';

import { useState } from 'react';
import { site } from '@/config/site';
import { Wordmark } from './Wordmark';
import { MobileMenu } from './MobileMenu';
import styles from './Nav.module.css';

/**
 * The editorial header bar: dateline left, nameplate centred, menu right, on
 * an ink hairline. Opaque parchment, so nothing reads through it.
 *
 * There are no inline links. The overlay menu is the navigation at every
 * width, as it is on the front page of a paper.
 */
export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className={styles.nav}>
        <div className={`shell ${styles.inner}`}>
          <p className={styles.dateline}>{site.location}</p>

          <a className={styles.brand} href="/#hero" aria-label={`${site.name} — home`}>
            <Wordmark />
          </a>

          <button
            type="button"
            className={styles.toggle}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen(true)}
          >
            <span className="sr-only">Menu</span>
            <svg width="26" height="16" viewBox="0 0 26 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
              <path d="M0 1H26M0 8H26M0 15H26" />
            </svg>
          </button>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
