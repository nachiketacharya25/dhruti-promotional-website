import type { Palette } from '@/design-system/types';
import styles from './AppearancePanel.module.css';

/**
 * Shows a palette's supplied hex values directly — not the resolved tokens.
 * The point is to preview what the palette *is*, so these are the raw seeds
 * exactly as the brief specified them.
 */
export function Swatches({ palette }: { palette: Palette }) {
  return (
    <span className={styles.swatches} aria-hidden="true">
      {palette.seeds.map((hex) => (
        <span key={hex} className={styles.swatch} style={{ background: hex }} />
      ))}
    </span>
  );
}
