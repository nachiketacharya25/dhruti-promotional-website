import { ImageResponse } from 'next/og';
import { site } from '@/config/site';
import { hero } from '@/config/content';

// Required under `output: 'export'` — tells Next to emit this as a static
// file at build time rather than treating it as a dynamic route.
export const dynamic = 'force-static';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${site.name} — ${site.tagline}`;

/**
 * Rendered once at build time and emitted as a static PNG, so it works under
 * `output: 'export'` with no server runtime. Uses the page's own art direction:
 * walnut ground, cream type, dashed hairline.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#100904',
          padding: '72px 80px',
          fontFamily: 'Helvetica, Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 26, fontWeight: 500, color: '#ffedd7' }}>
          <svg width="36" height="36" viewBox="0 0 32 32" fill="none" stroke="#ffedd7" strokeWidth="1.5">
            <path d="M5 4H15a12 12 0 0 1 0 24H5Z" />
            <path d="M5 10H14.5a6 6 0 0 1 0 12H5" />
            <rect x="12" y="13.25" width="5.5" height="5.5" fill="#ffedd7" stroke="none" />
          </svg>
          {site.name.toUpperCase()}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div
            style={{
              display: 'flex',
              fontSize: 84,
              fontWeight: 500,
              lineHeight: 0.92,
              color: '#ffedd7',
              maxWidth: 940,
              textTransform: 'uppercase',
            }}
          >
            {hero.headline}
          </div>
          <div style={{ display: 'flex', borderTop: '1px dashed #40372e' }} />
          <div style={{ display: 'flex', fontSize: 28, color: '#ffedd7', maxWidth: 880, lineHeight: 1.35 }}>
            Python trading systems built to your specification — broker integration,
            deployment and maintenance.
          </div>
        </div>

        <div style={{ display: 'flex', gap: 40, fontSize: 20, color: '#ffedd7', letterSpacing: 3 }}>
          <div style={{ display: 'flex' }}>MARKET DATA</div>
          <div style={{ display: 'flex' }}>ALGORITHM</div>
          <div style={{ display: 'flex' }}>EXECUTION</div>
        </div>
      </div>
    ),
    size,
  );
}
