import { site } from '@/config/site';
import { LogoMark } from './Logo';

/**
 * Mark + name lockup. Size and colour come from the parent: the mark scales
 * with the text (1em × 1.15) so the same lockup serves the nav and the footer.
 */
export function Wordmark({ className, mark = true }: { className?: string; mark?: boolean }) {
  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55em' }}>
      {mark && <LogoMark size={20} className="wordmark-mark" />}
      <span>{site.name}</span>
      <span className="sr-only"> — {site.tagline}</span>
    </span>
  );
}
