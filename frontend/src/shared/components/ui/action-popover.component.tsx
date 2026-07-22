"use client";

import * as Popover from "@radix-ui/react-popover";
import { forwardRef, type ComponentPropsWithoutRef } from "react";

import { cn } from "@/shared/utils/cn";

function ActionPopoverRoot(props: ComponentPropsWithoutRef<typeof Popover.Root>) {
  return <Popover.Root {...props} />;
}

const ActionPopoverTrigger = Popover.Trigger;

const ActionPopoverContent = forwardRef<
  React.ElementRef<typeof Popover.Content>,
  ComponentPropsWithoutRef<typeof Popover.Content>
>(({ className, sideOffset = 8, ...props }, ref) => (
  <Popover.Portal>
    <Popover.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "z-uiPopover w-80 rounded-xl border border-ui-border bg-ui-card p-4 text-ui-card-foreground shadow-uiDropdown data-[state=open]:animate-uiDropdownIn",
        className,
      )}
      {...props}
    />
  </Popover.Portal>
));

ActionPopoverContent.displayName = "ActionPopoverContent";

export const ActionPopover = Object.assign(ActionPopoverRoot, {
  Trigger: ActionPopoverTrigger,
  Content: ActionPopoverContent,
});
