import { hero } from '@/config/content';
import { Button } from '@/components/ui/Button';
import styles from './Hero.module.css';

/**
 * The hero no longer owns the WebGL field — FieldBackground does, so the field
 * persists across every scene. This is the content layer that sits over it.
 */
export function Hero() {
  return (
    <>
      <div className={`shell ${styles.inner}`}>
        <p className="t-eyebrow">{hero.eyebrow}</p>

        <h1 className={`t-display ${styles.headline}`}>{hero.headline}</h1>

        <p className={`t-sub ${styles.lede}`}>{hero.lede}</p>

        <div className={styles.actions}>
          <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
          <Button href={hero.secondaryCta.href} variant="secondary">
            {hero.secondaryCta.label}
          </Button>
        </div>
      </div>

      {/* Annotates the three zones of the field so the abstraction stays
          legible without turning the hero into a trading dashboard. */}
      <div className={`shell ${styles.axis}`} aria-hidden="true">
        {hero.axis.map((label, i) => (
          <span key={label} className={styles.axisItem} data-zone={i}>
            <span className={styles.axisTick} />
            {label}
          </span>
        ))}
      </div>

    </>
  );
}
