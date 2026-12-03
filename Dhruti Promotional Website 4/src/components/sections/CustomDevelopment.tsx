import { solutions } from '@/config/content';
import { VoidSection } from './VoidSection';

/** Requirement → deployment, as a journey the object walks through. */
export function CustomDevelopment() {
  return (
    <VoidSection
      id="solutions"
      eyebrow={solutions.eyebrow}
      title={solutions.title}
      lede={solutions.lede}
      stages={solutions.stages}
      listLabel="From requirement to deployment"
    />
  );
}
