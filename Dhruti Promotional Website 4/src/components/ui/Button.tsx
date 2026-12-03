import Link from 'next/link';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'ghost';

type Props = {
  href?: string;
  variant?: Variant;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * The system's whole action vocabulary, in three forms:
 *
 *   primary    filled ink — the one solid action per section
 *   secondary  outlined — ink hairline, no fill
 *   ghost      underlined text link — borderless
 *
 * Ember orange is never used here: it is a stamp, not interaction.
 */
export function Button({ href, variant = 'primary', children, ...rest }: Props) {
  const className = `${styles.btn} ${styles[variant]}`;

  if (href) {
    // next/link is for route navigation. Same-page anchors and external links
    // are plain <a>: routing a hash through Link makes Next prefetch the
    // current route for no benefit, and fights the smooth-scroll handler.
    const isRoute = href.startsWith('/') && !href.startsWith('/#');
    if (!isRoute) {
      const external = href.startsWith('http');
      return (
        <a className={className} href={href} {...(external && { rel: 'noopener noreferrer' })}>
          {children}
        </a>
      );
    }
    return (
      <Link className={className} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button className={className} {...rest}>
      {children}
    </button>
  );
}
