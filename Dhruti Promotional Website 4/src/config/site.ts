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

/** Which nav item a section belongs to. Every section falls under exactly one. */
export type NavGroup = 'intro' | 'features' | 'services' | 'contact';

/**
 * Four items, no more. Hrefs are root-relative (`/#…`) so the same nav works on
 * the legal pages, where a bare `#features` would lead nowhere.
 */
export const navItems: readonly (NavItem & { group: NavGroup })[] = [
  { label: 'Intro', href: '/#hero', group: 'intro' },
  { label: 'Features', href: '/#features', group: 'features' },
  { label: 'Services', href: '/#solutions', group: 'services' },
  { label: 'Contact', href: '/#contact', group: 'contact' },
] as const;

/**
 * Every scrollable section, in page order. Drives the active-section tracking
 * (`useSectionIndex`), the vertical rail label, and which shape the 3D object
 * takes. Labels carry no numerals: the `example` section must contain none.
 */
export const sectionIndex: readonly { id: string; label: string; group: NavGroup }[] = [
  { id: 'hero', label: 'Introduction', group: 'intro' },
  { id: 'platform', label: 'What We Build', group: 'intro' },
  { id: 'features', label: 'Feature Library', group: 'features' },
  { id: 'solutions', label: 'Custom Development', group: 'services' },
  { id: 'engagement', label: 'The Engagement', group: 'services' },
  { id: 'technology', label: 'Technology', group: 'services' },
  { id: 'infrastructure', label: 'Execution', group: 'services' },
  { id: 'example', label: 'Systems In Motion', group: 'services' },
  { id: 'services', label: 'Maintenance', group: 'services' },
  { id: 'contact', label: 'Contact', group: 'contact' },
] as const;

export const legalLinks: readonly NavItem[] = [
  { label: 'Privacy', href: '/privacy/' },
  { label: 'Terms', href: '/terms/' },
  { label: 'Disclaimer', href: '/disclaimer/' },
] as const;
