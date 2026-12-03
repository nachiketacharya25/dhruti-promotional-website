import Link from 'next/link';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'ghost';

type Props = {
  href?: string;
  variant?: Variant;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * Sharp-cornered, hairline-bordered. Deliberately not a pill: the whole design
 * language is built on rules and right angles.
 *
 * Three states, not two: hover sweeps the fill, `:active` presses the button a
 * pixel down, and focus-visible is handled globally. The press is what makes a
 * click feel like it landed on something.
 */
export function Button({ href, variant = 'primary', children, ...rest }: Props) {
  const className = `${styles.btn} ${styles[variant]}`;

  const inner = (
    <>
      <span className={styles.label}>{children}</span>
      {/* Primary actions carry a direction mark. It is the one element that
          distinguishes "go somewhere" from "toggle something", and it moves on
          hover so the affordance is a response rather than an ornament. */}
      {variant === 'primary' && (
        <span className={styles.mark} aria-hidden="true">
          <svg viewBox="0 0 12 8" width="12" height="8" fill="none">
            <path
              d="M0 4h10M7 1l3 3-3 3"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="square"
            />
          </svg>
        </span>
      )}
      <span className={styles.sweep} aria-hidden="true" />
    </>
  );

  if (href) {
    // next/link is for route navigation. Same-page anchors and external links
    // are plain <a>: routing a hash through Link makes Next prefetch the
    // current route for no benefit, and fights the smooth-scroll handler.
    const isRoute = href.startsWith('/');
    if (!isRoute) {
      const external = href.startsWith('http');
      return (
        <a
          className={className}
          href={href}
          {...(external && { rel: 'noopener noreferrer' })}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link className={className} href={href}>
        {inner}
      </Link>
    );
  }

  return (
    <button className={className} {...rest}>
      {inner}
    </button>
  );
}
