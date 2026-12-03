import { hero } from '@/config/content';
import { Words } from '@/components/ui/Words';
import { Button } from '@/components/ui/Button';
import { Stamp } from '@/components/ui/Stamp';
import styles from './Hero.module.css';

/**
 * The front page: the headline set as a broadsheet banner line across the top,
 * the lattice surface printed behind it (drawn by the fixed canvas), and below
 * it a card that opens on a drop cap, the stamp, and the two actions.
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
            <p className="t-label">{hero.axis.join(' → ')}</p>
            <hr className="rule" />
            <p className={`t-prose ${styles.lede}`}>{hero.lede}</p>
          </div>

          <div className={styles.aside}>
            <Stamp />
            <div className={styles.actions}>
              <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
              <Button href={hero.secondaryCta.href} variant="secondary">
                {hero.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
