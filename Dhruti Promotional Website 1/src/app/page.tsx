import { FieldBackground } from '@/components/hero/FieldBackground';
import { ProgressRail } from '@/components/scene/ProgressRail';
import { ThemedPage } from '@/components/variants/ThemedPage';
import { ThemeChrome } from '@/components/shell/ThemeChrome';
import type { SectionSlot } from '@/components/shell/PageShell';
import { WhatWeBuild } from '@/components/sections/WhatWeBuild';
import { FeatureLibrary } from '@/components/sections/FeatureLibrary';
import { CustomDevelopment } from '@/components/sections/CustomDevelopment';
import { ExampleBuild } from '@/components/sections/ExampleBuild';
import { Technology } from '@/components/sections/Technology';
import { Infrastructure } from '@/components/sections/Infrastructure';
import { Maintenance } from '@/components/sections/Maintenance';
import { FinalCta } from '@/components/sections/FinalCta';

/**
 * Content is declared once, here, and is identical under every theme. The
 * active theme decides the hero composition and the scroll model that arranges
 * these sections — so the art direction can change completely while the
 * business message cannot drift with it.
 *
 * `dwell` buys a section extra screens of scroll before the next covers it, and
 * applies only to the stacked model.
 */
const SECTIONS: readonly SectionSlot[] = [
  // Ordered for rhythm rather than convenience: the page builds through what
  // we make and how it is built, peaks on the visual-data section, then falls
  // quiet into the CTA.
  //
  // `lead` is the weight of each section's opening under the flow models.
  // Technology, Infrastructure and Maintenance elaborate on the sections above
  // them, so they take a compact masthead and sit closer to what they follow;
  // the rest open a new part of the argument and get the full measure.
  //
  // `dwell` applies only to the stacked model, which the house theme no longer
  // uses — it is kept for Cyber Quant.
  { id: 'platform', dwell: 2, node: <WhatWeBuild /> },
  { id: 'features', dwell: 2, node: <FeatureLibrary /> },
  { id: 'solutions', dwell: 2, node: <CustomDevelopment /> },
  { id: 'technology', dwell: 1, lead: 'minor', node: <Technology /> },
  { id: 'infrastructure', dwell: 1, lead: 'minor', node: <Infrastructure /> },
  { id: 'example', dwell: 1, node: <ExampleBuild /> },
  { id: 'services', lead: 'minor', node: <Maintenance /> },
  { id: 'contact', node: <FinalCta /> },
];

export default function Home() {
  return (
    <>
      <FieldBackground />
      <ProgressRail />
      <ThemeChrome />

      <main id="main">
        <ThemedPage sections={SECTIONS} />
      </main>
    </>
  );
}
