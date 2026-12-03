import type { Metadata, Viewport } from 'next';
import { inter } from '@/lib/fonts';
import { site } from '@/config/site';
import { SmoothScroll } from '@/lib/SmoothScroll';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { SkipLink } from '@/components/layout/SkipLink';
import './globals.css';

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
  // Walnut Shadow — the browser chrome should match the canvas.
  themeColor: '#100904',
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
    <html lang="en" className={inter.variable}>
      <body>
        <script
          type="application/ld+json"
          // Serialised from a local literal — no user input reaches this.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll />
        <SkipLink />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
