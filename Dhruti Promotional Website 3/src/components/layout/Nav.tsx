'use client';

import { useEffect, useState } from 'react';
import { navItems, site } from '@/config/site';
import { useSectionIndex } from '@/lib/useSectionIndex';
import { Wordmark } from './Wordmark';
import { MobileMenu } from './MobileMenu';
import styles from './Nav.module.css';

/**
 * Fixed top navigation: wordmark left, four items right, and a dashed underline
 * marking the group the visitor is currently reading. Transparent over the
 * hero; once the page scrolls it takes the canvas colour so text passing
 * beneath it stays legible — flat, no blur, no border.
 */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { group } = useSectionIndex();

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
          <a className={styles.brand} href="/#hero" aria-label={`${site.name} — home`}>
            <Wordmark />
          </a>

          <nav className={styles.links} aria-label="Primary">
            {navItems.map((item) => {
              const current = item.group === group;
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

          <button
            type="button"
            className={styles.toggle}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
