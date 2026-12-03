import * as Popover from "@radix-ui/react-popover";
import * as Switch from "@radix-ui/react-switch";
import { SlidersHorizontal } from "lucide-react";

import { useReducedMotion } from "@/hooks/useReducedMotion";

export function AppearancePopover() {
  const { reduced, setReducedMotion } = useReducedMotionControl();

  return (
    <Popover.Root>
      <Popover.Trigger
        aria-label="Appearance settings"
        className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-hairline text-foreground transition-colors hover:border-primary hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          sideOffset={10}
          align="end"
          className="z-60 w-64 rounded-sm border border-hairline bg-surface p-4 text-surface-foreground shadow-[0_18px_50px_-24px_rgba(85,107,47,0.45)]"
        >
          <p className="label-eyebrow">Appearance</p>
          <div className="mt-4 flex items-start justify-between gap-4">
            <label htmlFor="reduced-motion" className="text-sm leading-snug font-medium">
              Reduced motion
              <span className="mt-1 block text-xs font-normal text-muted-foreground">
                Follows your system setting by default.
              </span>
            </label>
            <Switch.Root
              id="reduced-motion"
              checked={reduced}
              onCheckedChange={setReducedMotion}
              className="mt-0.5 h-5 w-9 shrink-0 cursor-pointer rounded-full border border-hairline bg-muted transition-colors data-[state=checked]:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Switch.Thumb className="block h-4 w-4 translate-x-0.5 rounded-full bg-surface shadow-sm transition-transform data-[state=checked]:translate-x-4" />
            </Switch.Root>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

function useReducedMotionControl() {
  const { reduced, setReduced } = useReducedMotion();
  return { reduced, setReducedMotion: setReduced };
}
