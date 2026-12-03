import { hero } from '@/config/content';
import { Words } from '@/components/ui/Words';
import { Button } from '@/components/ui/Button';
import styles from './Hero.module.css';

/**
 * The opening screen: the lattice surface fills it (drawn by the fixed canvas),
 * the wordmark-scale headline sits upper-left, and a quiet attribution card
 * sits lower-left — the layout of the system's photographic hero, with a
 * generated image in place of a photograph.
 *
 * Nothing here may read as a trading terminal or dashboard.
 */
export function Hero() {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={`shell ${styles.inner}`}>
        <div className={styles.head}>
          <p className="t-label">{hero.eyebrow}</p>
          <h1 id="hero-title" className={`t-display ${styles.headline}`}>
            <Words text={hero.headline} />
          </h1>
        </div>

        <div className={styles.foot}>
          <div className={styles.card}>
            <p className="t-sub">{hero.axis.join(' → ')}</p>
            <hr className="rule" />
            <p className="t-prose">{hero.lede}</p>
          </div>

          <div className={styles.actions}>
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
