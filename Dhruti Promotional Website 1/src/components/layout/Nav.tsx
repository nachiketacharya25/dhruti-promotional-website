'use client';

import { useEffect, useState } from 'react';
import { navItems, site } from '@/config/site';
import { useSectionIndex } from '@/lib/useSectionIndex';
import { Wordmark } from './Wordmark';
import { MobileMenu } from './MobileMenu';
import styles from './Nav.module.css';

/**
 * Sticky nav that transforms on scroll: transparent over the hero, then a
 * hairline-bordered bar carrying a live section index (`§03 / FEATURE LIBRARY`)
 * borrowed from the engineering-document language of the page.
 */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { index, label, id } = useSectionIndex();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={styles.nav} data-scrolled={scrolled || undefined}>
        <div className={`shell ${styles.inner}`}>
          <a className={styles.brand} href="#hero" aria-label={`${site.name} — home`}>
            <Wordmark className={styles.wordmark} />
          </a>

          {/* Live position readout. Hidden until the visitor leaves the hero. */}
          <p className={styles.index} aria-hidden="true" data-visible={scrolled || undefined}>
            <span className={styles.indexNum}>§{String(index).padStart(2, '0')}</span>
            <span className={styles.indexLabel}>{label}</span>
          </p>

          <nav className={styles.links} aria-label="Primary">
            {navItems.map((item) => {
              // Exact match only. Three sections have no nav entry, and
              // carrying the mark forward onto the nearest earlier link would
              // leave "Technology" lit while the visitor is reading §06.
              const current = item.href === `#${id}`;
              return (
                <a
                  key={item.href}
                  className={styles.link}
                  href={item.href}
                  data-current={current || undefined}
                  aria-current={current ? 'true' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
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
            <span className={styles.toggleBars} aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
