import type { Appearance } from './types';

/**
 * Curated combinations. Each is a shortcut, not a mode — applying one sets the
 * same three values the individual controls set, so a visitor can start from a
 * preset and then change any single axis.
 */
export type Preset = { id: string; label: string; note: string; value: Appearance };

export const PRESETS: readonly Preset[] = [
  {
    id: 'quant-dark',
    label: 'Quant Dark',
    note: 'Technical, data-forward',
    value: { font: 'inter', theme: 'cyber-quant', palette: 'emerald-ivory' },
  },
  {
    id: 'editorial',
    label: 'Editorial',
    note: 'Press, serif display',
    value: { font: 'manrope', theme: 'newspaper', palette: 'teal-sand' },
  },
  {
    id: 'institutional',
    label: 'Institutional',
    note: 'Enterprise restraint',
    value: { font: 'ibm-plex-sans', theme: 'future-institutional', palette: 'muted-blue' },
  },
  {
    id: 'retro-compute',
    label: 'Retro Compute',
    note: 'Phosphor terminal',
    value: { font: 'geist', theme: 'terminal', palette: 'olive' },
  },
  {
    id: 'luxury',
    label: 'Luxury',
    note: 'Warm, quiet, serif',
    value: { font: 'times', theme: 'soft-luxury', palette: 'wine-milk' },
  },
] as const;
