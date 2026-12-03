/**
 * Walks every theme x palette combination and asserts the resolved tokens are
 * actually legible. Run with: npx tsx scripts/check-contrast.ts
 */
import { THEMES } from '../src/design-system/themes';
import { PALETTES } from '../src/design-system/palettes';
import { resolve } from '../src/design-system/resolve';
import { contrast } from '../src/design-system/color';

type Row = { combo: string; check: string; ratio: number; need: number };

const failures: Row[] = [];
let worstText = Infinity;
let worstUi = Infinity;
let checked = 0;

for (const theme of THEMES) {
  for (const palette of PALETTES) {
    const t = resolve(theme, palette);
    const bg = t['--ds-bg'];
    const combo = `${theme.label} x ${palette.label}`;

    const assertions: [string, string, string, number][] = [
      ['text on bg', t['--ds-text'], bg, 4.5],
      ['muted on bg', t['--ds-text-muted'], bg, 4.5],
      ['subtle on bg', t['--ds-text-subtle'], bg, 4.5],
      ['accent on bg', t['--ds-accent'], bg, 4.5],
      ['accent-2 on bg', t['--ds-accent-2'], bg, 4.5],
      ['accent-3 on bg', t['--ds-accent-3'], bg, 4.5],
      ['text on surface', t['--ds-text'], t['--ds-surface'], 4.5],
      ['muted on surface', t['--ds-text-muted'], t['--ds-surface'], 4.5],
      ['text on surface-2', t['--ds-text'], t['--ds-surface-2'], 4.5],
      ['on-accent over accent', t['--ds-text-on-accent'], t['--ds-accent'], 4.5],
    ];

    for (const [check, fg, on, need] of assertions) {
      const ratio = contrast(fg, on);
      checked += 1;
      if (check.startsWith('accent') || check.includes('on-accent')) {
        worstUi = Math.min(worstUi, ratio);
      } else {
        worstText = Math.min(worstText, ratio);
      }
      if (ratio < need) failures.push({ combo, check, ratio, need });
    }
  }
}

console.log(`combinations: ${THEMES.length} themes x ${PALETTES.length} palettes = ${THEMES.length * PALETTES.length}`);
console.log(`assertions:   ${checked}`);
console.log(`worst text contrast:   ${worstText.toFixed(2)}:1`);
console.log(`worst accent contrast: ${worstUi.toFixed(2)}:1`);

if (failures.length) {
  console.log(`\n${failures.length} FAILURE(S):`);
  for (const f of failures.slice(0, 40)) {
    console.log(`  ${f.ratio.toFixed(2)}:1 (need ${f.need})  ${f.check.padEnd(22)} ${f.combo}`);
  }
  process.exit(1);
}
// Separation is a usability property, not a WCAG one: an accent that matches
// body text passes contrast against the background yet reads as body text.
const muddy: string[] = [];
for (const theme of THEMES) {
  for (const palette of PALETTES) {
    const t = resolve(theme, palette);
    const sep = contrast(t['--ds-accent'], t['--ds-text']);
    if (sep < 1.35) muddy.push(`  ${sep.toFixed(2)}  ${theme.label} x ${palette.label}`);
  }
}
if (muddy.length) {
  console.log(`\n${muddy.length} combination(s) where accent is indistinguishable from text:`);
  muddy.slice(0, 20).forEach((m) => console.log(m));
  process.exit(1);
}
console.log('accent/text separation: all combinations distinguishable');

console.log('\nALL COMBINATIONS PASS WCAG AA (4.5:1)');
