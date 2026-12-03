import { FieldBackground } from '@/components/stage/FieldBackground';
import { SectionTracker } from '@/components/stage/SectionTracker';
import { RailLabel } from '@/components/layout/RailLabel';
import { Marquee } from '@/components/layout/Marquee';
import { Hero } from '@/components/hero/Hero';
import { WhatWeBuild } from '@/components/sections/WhatWeBuild';
import { FeatureLibrary } from '@/components/sections/FeatureLibrary';
import { CustomDevelopment } from '@/components/sections/CustomDevelopment';
import { Engagement } from '@/components/sections/Engagement';
import { Technology } from '@/components/sections/Technology';
import { Infrastructure } from '@/components/sections/Infrastructure';
import { ExampleBuild } from '@/components/sections/ExampleBuild';
import { Maintenance } from '@/components/sections/Maintenance';
import { FinalCta } from '@/components/sections/FinalCta';

/**
 * Every section owns a full viewport. Their order and ids must match
 * `sectionIndex` in config/site.ts, which drives the nav, the rail label and
 * the shape the 3D object takes.
 */
export default function Home() {
  return (
    <>
      <FieldBackground />
      <RailLabel />
      <SectionTracker />

      <main id="main">
        <Hero />
        <Marquee />
        <WhatWeBuild />
        <FeatureLibrary />
        <CustomDevelopment />
        <Engagement />
        <Technology />
        <Infrastructure />
        <ExampleBuild />
        <Maintenance />
        <FinalCta />
      </main>
    </>
  );
}
