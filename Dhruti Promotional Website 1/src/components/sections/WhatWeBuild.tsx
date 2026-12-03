import { platform } from '@/config/content';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ExecutionGraph } from '@/components/graphs/ExecutionGraph';

/**
 * The section previously carried a five-step pipeline strip. It has been
 * replaced by the execution architecture graph: the strip stated the same
 * sequence in a weaker form, and two diagrams of one pipeline in a single
 * viewport-locked scene is repetition rather than emphasis.
 *
 * `platform.stages` is still the source for the Atmospheric and Poster hero
 * variants, so the copy stays.
 */
export function WhatWeBuild() {
  return (
    <>
      <div className="grid-lines" aria-hidden="true" />
      <div className="shell">
        <SectionHeader
          index={platform.index}
          eyebrow={platform.eyebrow}
          title={platform.title}
          lede={platform.lede}
        />
        <ExecutionGraph />
      </div>
    </>
  );
}
