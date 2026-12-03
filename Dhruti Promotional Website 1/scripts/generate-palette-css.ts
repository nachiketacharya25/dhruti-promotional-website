/**
 * Emits every theme x palette token set as static CSS.
 *
 * resolve() runs here, at build time, rather than in the browser. That buys
 * three things a runtime resolver cannot:
 *   - no flash of the wrong palette, because the colours are in the stylesheet
 *     before first paint rather than applied after hydration;
 *   - no colour maths shipped to the client;
 *   - the site still themes correctly with JavaScript disabled.
 *
 * Run with: npm run tokens
 */
import { writeFileSync } from 'node:fs';
import { THEMES } from '../src/design-system/themes';
import { PALETTES } from '../src/design-system/palettes';
import { resolve } from '../src/design-system/resolve';

const lines: string[] = [
  '/* GENERATED FILE — do not edit.',
  ' * Source: src/design-system/{themes,palettes,resolve}.ts',
  ' * Regenerate with: npm run tokens',
  ' *',
  ' * One block per theme x palette combination. resolve() has already enforced',
  ' * WCAG AA on every text and accent pair in here.',
  ' */',
  '',
];

for (const theme of THEMES) {
  for (const palette of PALETTES) {
    const tokens = resolve(theme, palette);
    const selector =
      theme.id === 'editorial-dark' && palette.id === 'teal-sand'
        ? // The default pair also answers bare :root, so a document with no
          // attributes set still renders the shipped identity.
          `:root,\n:root[data-theme='${theme.id}'][data-palette='${palette.id}']`
        : `:root[data-theme='${theme.id}'][data-palette='${palette.id}']`;

    lines.push(`${selector} {`);
    for (const [k, v] of Object.entries(tokens)) lines.push(`  ${k}: ${v};`);
    lines.push('}', '');
  }
}

const out = 'src/app/palettes.generated.css';
writeFileSync(out, lines.join('\n'));
console.log(`${out}: ${THEMES.length * PALETTES.length} combinations, ${lines.length} lines`);
