/**
 * Single source of truth for brand, contact and deployment details.
 *
 * PLACEHOLDERS — replace before launch. The canonical URL, Open Graph tags,
 * sitemap and JSON-LD all read from here, so a stale value here leaks into
 * every piece of metadata on the site.
 */
export const site = {
  name: 'Dhruti',
  /** Used in <title> and the OG image. */
  tagline: 'Algorithmic Trading Development',
  description:
    'Dhruti is an algorithmic trading development team. You bring the strategy — we engineer it into a production-grade Python system, integrate your broker, deploy it and maintain it.',

  // ---- REPLACE THESE ----
  url: 'https://dhruti.example.com',
  email: 'hello@dhruti.example.com',
  phone: '+91 00000 00000',
  location: 'India',
  // -----------------------

  /** Web3Forms access key. Empty -> contact form degrades to a mailto: link. */
  formKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '',
} as const;

export type NavItem = { label: string; href: string };

/** Kept to five items deliberately — an overcrowded navbar reads as a template. */
export const navItems: readonly NavItem[] = [
  { label: 'Features', href: '#features' },
  { label: 'Custom Work', href: '#solutions' },
  { label: 'Technology', href: '#technology' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
] as const;

/** Drives the margin index in the nav (`§05 / TECHNOLOGY`) via useSectionIndex. */
export const sectionIndex: readonly { id: string; label: string }[] = [
  { id: 'hero', label: 'Introduction' },
  { id: 'platform', label: 'What We Build' },
  { id: 'features', label: 'Feature Library' },
  { id: 'solutions', label: 'Custom Development' },
  { id: 'technology', label: 'Technology' },
  { id: 'infrastructure', label: 'Execution' },
  { id: 'example', label: 'Systems In Motion' },
  { id: 'services', label: 'Maintenance' },
  { id: 'contact', label: 'Contact' },
] as const;

export const legalLinks: readonly NavItem[] = [
  { label: 'Privacy', href: '/privacy/' },
  { label: 'Terms', href: '/terms/' },
  { label: 'Disclaimer', href: '/disclaimer/' },
] as const;
