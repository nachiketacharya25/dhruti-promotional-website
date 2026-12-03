import { technology } from '@/config/content';
import { VoidSection } from './VoidSection';

/** A core and seven satellites: the object shows the stack, the rows name it. */
export function Technology() {
  return (
    <VoidSection
      id="technology"
      eyebrow={technology.eyebrow}
      title={technology.title}
      lede={technology.lede}
      stages={technology.satellites}
      listLabel="Technologies we build on"
    />
  );
}
