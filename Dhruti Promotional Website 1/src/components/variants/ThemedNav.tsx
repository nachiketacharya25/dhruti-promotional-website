'use client';

import { THEME_BY_ID } from '@/design-system/themes';
import { useAppearance } from '@/components/appearance/useAppearance';
import { NAV_VARIANTS } from './registry';

/** Picks the navigation treatment the active theme asks for. */
export function ThemedNav() {
  const { appearance } = useAppearance();
  const theme = THEME_BY_ID[appearance.theme];
  const Nav = NAV_VARIANTS[theme.nav];
  return <Nav />;
}
