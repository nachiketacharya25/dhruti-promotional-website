import { createFileRoute } from "@tanstack/react-router";

import { Navbar } from "@/components/Navbar";
import { FeatureLibrary } from "@/sections/FeatureLibrary";
import { FinalCta } from "@/sections/FinalCta";
import { Footer } from "@/sections/Footer";
import { Hero } from "@/sections/Hero";
import { IronFly } from "@/sections/IronFly";
import { Maintenance } from "@/sections/Maintenance";
import { ProcessPipeline } from "@/sections/ProcessPipeline";
import { SystemVisuals } from "@/sections/SystemVisuals";
import { Technology } from "@/sections/Technology";
import { WhatWeBuild } from "@/sections/WhatWeBuild";

// Title, description, canonical, OG and JSON-LD are inherited from __root.tsx.
export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-sm bg-primary px-4 py-2 text-sm text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <WhatWeBuild />
        <FeatureLibrary />
        <ProcessPipeline />
        <IronFly />
        <Technology />
        <Maintenance />
        <SystemVisuals />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
