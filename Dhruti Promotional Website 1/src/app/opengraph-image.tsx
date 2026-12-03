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
 * near-black, hairlines, one accent.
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
          background: '#060708',
          padding: '72px 80px',
          fontFamily: 'Helvetica, Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', width: 28, height: 28, border: '2px solid #e8eaed' }}>
            <div style={{ width: 10, height: 10, background: '#3d7bff', margin: 'auto' }} />
          </div>
          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 6,
              color: '#e8eaed',
            }}
          >
            {site.name.toUpperCase()}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div
            style={{
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1.02,
              color: '#e8eaed',
              maxWidth: 940,
            }}
          >
            {hero.headline}
          </div>
          <div style={{ display: 'flex', height: 1, background: '#2a2f36' }} />
          <div style={{ fontSize: 28, color: '#9aa3ad', maxWidth: 880, lineHeight: 1.4 }}>
            Python trading systems built to your specification — broker integration,
            deployment and maintenance.
          </div>
        </div>

        <div style={{ display: 'flex', gap: 40, fontSize: 20, color: '#737c87', letterSpacing: 3 }}>
          <div style={{ display: 'flex' }}>MARKET DATA</div>
          <div style={{ display: 'flex', color: '#3d7bff' }}>ALGORITHM</div>
          <div style={{ display: 'flex', color: '#17c3a2' }}>EXECUTION</div>
        </div>
      </div>
    ),
    size,
  );
}
