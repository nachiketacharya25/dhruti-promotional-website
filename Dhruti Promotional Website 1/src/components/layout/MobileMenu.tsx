'use client';

import { useEffect, useRef } from 'react';
import { navItems, legalLinks } from '@/config/site';
import styles from './MobileMenu.module.css';

type Props = { open: boolean; onClose: () => void };

const FOCUSABLE = 'a[href], button:not([disabled])';

/**
 * Full-screen overlay menu. Traps focus, closes on Escape, restores focus to
 * the trigger, and locks body scroll while open.
 */
export function MobileMenu({ open, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    restoreRef.current = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panel) return;

      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
      restoreRef.current?.focus();
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      className={styles.overlay}
      data-open={open || undefined}
      aria-hidden={!open}
      // React 19 supports `inert` as a real boolean attribute, so the closed
      // menu is removed from the tab order and the a11y tree without a cast.
      inert={!open}
    >
      <div className={styles.head}>
        <span className="t-eyebrow">Menu</span>
        <button type="button" className={styles.close} onClick={onClose}>
          <span className="sr-only">Close menu</span>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="1.25" />
          </svg>
        </button>
      </div>

      <nav className={styles.links} aria-label="Mobile">
        {navItems.map((item, i) => (
          <a
            key={item.href}
            className={styles.link}
            href={item.href}
            onClick={onClose}
            style={{ '--i': i } as React.CSSProperties}
          >
            <span className={styles.linkIndex} aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            {item.label}
          </a>
        ))}
      </nav>

      <div className={styles.foot}>
        <a className={styles.footCta} href="#contact" onClick={onClose}>
          Build Your Strategy
        </a>
        <ul className={styles.legal}>
          {legalLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={onClose}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
