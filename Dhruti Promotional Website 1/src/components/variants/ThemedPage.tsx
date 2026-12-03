'use client';

import { THEME_BY_ID } from '@/design-system/themes';
import { useAppearance } from '@/components/appearance/useAppearance';
import { PageShell, type SectionSlot } from '@/components/shell/PageShell';
import { HERO_VARIANTS } from './registry';

/**
 * Selects the whole presentation for the active theme.
 *
 * The content in `sections` is identical across every theme — only its
 * structure and its hero composition change. That split is deliberate: the
 * business message must not drift as the art direction does.
 */
export function ThemedPage({ sections }: { sections: readonly SectionSlot[] }) {
  const { appearance } = useAppearance();
  const theme = THEME_BY_ID[appearance.theme];
  const Hero = HERO_VARIANTS[theme.hero];

  return <PageShell model={theme.scroll} hero={<Hero />} sections={sections} />;
}
