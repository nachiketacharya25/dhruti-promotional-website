'use client';

import dynamic from 'next/dynamic';
import type { HeroVariant, NavVariant } from '@/design-system/types';

/**
 * Theme-specific compositions, loaded on demand.
 *
 * Each variant is a different DOM, not a restyle, so shipping all of them up
 * front would put nine unused heroes in the initial bundle. next/dynamic keeps
 * a variant out of the first load until a theme actually selects it; the theme
 * transition covers the fetch.
 *
 * Variants not yet built map to the closest finished composition rather than
 * to a placeholder, so every theme stays coherent and selectable.
 */
const HeroDefault = dynamic(() => import('@/components/hero/Hero').then((m) => m.Hero));
const HeroRetro = dynamic(() => import('@/components/hero/variants/RetroHero').then((m) => m.RetroHero));
const HeroAtmospheric = dynamic(() => import('@/components/hero/variants/AtmosphericHero').then((m) => m.AtmosphericHero));
const HeroPoster = dynamic(() => import('@/components/hero/variants/PosterHero').then((m) => m.PosterHero));

export const HERO_VARIANTS: Record<HeroVariant, React.ComponentType> = {
  default: HeroDefault,
  retro: HeroRetro,
  atmospheric: HeroAtmospheric,
  poster: HeroPoster,
  // Specified, not yet built — fall back to the house composition.
  grid: HeroDefault,
  masthead: HeroDefault,
  boot: HeroDefault,
};

const NavDefault = dynamic(() => import('@/components/layout/Nav').then((m) => m.Nav));
const NavBrowser = dynamic(() => import('@/components/layout/variants/BrowserNav').then((m) => m.BrowserNav));
const NavFloating = dynamic(() => import('@/components/layout/variants/FloatingNav').then((m) => m.FloatingNav));
const NavEditorial = dynamic(() => import('@/components/layout/variants/EditorialNav').then((m) => m.EditorialNav));

export const NAV_VARIANTS: Record<NavVariant, React.ComponentType> = {
  default: NavDefault,
  browser: NavBrowser,
  floating: NavFloating,
  editorial: NavEditorial,
  grid: NavDefault,
  masthead: NavDefault,
  command: NavDefault,
};
