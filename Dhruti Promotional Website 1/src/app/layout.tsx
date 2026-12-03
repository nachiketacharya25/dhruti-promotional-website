import type { Metadata, Viewport } from 'next';
import { fontVariables } from '@/design-system/fonts';
import { site } from '@/config/site';
import { SmoothScroll } from '@/lib/SmoothScroll';
import { ThemedNav } from '@/components/variants/ThemedNav';
import { Footer } from '@/components/layout/Footer';
import { SkipLink } from '@/components/layout/SkipLink';
import { AppearancePanel } from '@/components/appearance/AppearancePanel';
import { ThemeTransition } from '@/components/shell/ThemeTransition';
import { PRE_PAINT_SCRIPT, DEFAULT_HTML_ATTRS } from '@/design-system/persistence';
import './globals.css';
import './fonts.css';
import './themes.css';
import './palettes.generated.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  category: 'technology',
};

export const viewport: Viewport = {
  themeColor: '#060708',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

/**
 * Structured data restricted to verifiable facts: who we are, what we do, how
 * to reach us. No ratings, reviews, client counts or performance claims.
 */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  description: site.description,
  url: site.url,
  email: site.email,
  areaServed: site.location,
  serviceType: 'Algorithmic trading software development',
  knowsAbout: [
    'Algorithmic trading systems',
    'Python software development',
    'Broker API integration',
    'VPS deployment and maintenance',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={fontVariables}
      {...DEFAULT_HTML_ATTRS}
      // The inline script below rewrites these four attributes from
      // localStorage before React hydrates, so a returning visitor's markup
      // legitimately differs from the server's. Scoped to this element only —
      // it does not suppress anything in the tree beneath it.
      suppressHydrationWarning
    >
      <head>
        {/* Blocking, before first paint: applies the stored selection so a
            returning visitor never sees the default palette flash first.
            Colours for every combination are already in the generated
            stylesheet, keyed on the attributes this sets. */}
        <script dangerouslySetInnerHTML={{ __html: PRE_PAINT_SCRIPT }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          // Serialised from a local literal — no user input reaches this.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll />
        <SkipLink />
        <ThemedNav />
        {children}
        <Footer />
        <AppearancePanel />
        <ThemeTransition />
      </body>
    </html>
  );
}
