import { platform } from '@/config/content';
import { VoidSection } from './VoidSection';

export function WhatWeBuild() {
  return (
    <VoidSection
      id="platform"
      eyebrow={platform.eyebrow}
      title={platform.title}
      lede={platform.lede}
      stages={platform.stages}
      listLabel="Parts of a delivered system"
    />
  );
}
