import { site } from '@/config/site';

/**
 * The mark is a measurement reticle — corner ticks around a live centre point.
 * It reads as an instrument rather than a logo, which is the whole art direction
 * in one 16px glyph.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={className}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M1 5V1h4M11 1h4v4M15 11v4h-4M5 15H1v-4"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <rect x="6.5" y="6.5" width="3" height="3" fill="var(--signal)" />
      </svg>
      <span>{site.name}</span>
      <span className="sr-only"> — {site.tagline}</span>
    </span>
  );
}
