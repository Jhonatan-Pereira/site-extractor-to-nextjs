"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Check, ChevronRight } from "lucide-react";
import { forwardRef, type ComponentPropsWithoutRef } from "react";

import { cn } from "@/shared/utils/cn";

function ActionMenuRoot(props: ComponentPropsWithoutRef<typeof DropdownMenu.Root>) {
  return <DropdownMenu.Root {...props} />;
}

const ActionMenuTrigger = DropdownMenu.Trigger;
const ActionMenuPortal = DropdownMenu.Portal;

const ActionMenuContent = forwardRef<
  React.ElementRef<typeof DropdownMenu.Content>,
  ComponentPropsWithoutRef<typeof DropdownMenu.Content>
>(({ className, sideOffset = 8, ...props }, ref) => (
  <DropdownMenu.Portal>
    <DropdownMenu.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "z-uiPopover min-w-48 rounded-xl border border-ui-border bg-ui-card p-1 text-ui-card-foreground shadow-uiDropdown data-[state=open]:animate-uiDropdownIn",
        className,
      )}
      {...props}
    />
  </DropdownMenu.Portal>
));

ActionMenuContent.displayName = "ActionMenuContent";

const ActionMenuItem = forwardRef<
  React.ElementRef<typeof DropdownMenu.Item>,
  ComponentPropsWithoutRef<typeof DropdownMenu.Item>
>(({ className, ...props }, ref) => (
  <DropdownMenu.Item
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center gap-2 rounded-lg px-3 py-2 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-ui-accent data-[highlighted]:text-ui-accent-foreground",
      className,
    )}
    {...props}
  />
));

ActionMenuItem.displayName = "ActionMenuItem";

const ActionMenuCheckboxItem = forwardRef<
  React.ElementRef<typeof DropdownMenu.CheckboxItem>,
  ComponentPropsWithoutRef<typeof DropdownMenu.CheckboxItem>
>(({ className, children, ...props }, ref) => (
  <DropdownMenu.CheckboxItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center gap-2 rounded-lg py-2 pl-8 pr-3 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-ui-accent data-[highlighted]:text-ui-accent-foreground",
      className,
    )}
    {...props}
  >
    <span className="absolute left-3 flex size-4 items-center justify-center">
      <DropdownMenu.ItemIndicator>
        <Check className="size-4" />
      </DropdownMenu.ItemIndicator>
    </span>
    {children}
  </DropdownMenu.CheckboxItem>
));

ActionMenuCheckboxItem.displayName = "ActionMenuCheckboxItem";

const ActionMenuLabel = forwardRef<
  React.ElementRef<typeof DropdownMenu.Label>,
  ComponentPropsWithoutRef<typeof DropdownMenu.Label>
>(({ className, ...props }, ref) => (
  <DropdownMenu.Label
    ref={ref}
    className={cn("px-3 py-1.5 text-uiXs font-semibold uppercase tracking-widest text-ui-muted-foreground", className)}
    {...props}
  />
));

ActionMenuLabel.displayName = "ActionMenuLabel";

const ActionMenuSeparator = forwardRef<
  React.ElementRef<typeof DropdownMenu.Separator>,
  ComponentPropsWithoutRef<typeof DropdownMenu.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenu.Separator ref={ref} className={cn("my-1 h-px bg-ui-border", className)} {...props} />
));

ActionMenuSeparator.displayName = "ActionMenuSeparator";

const ActionMenuSubTrigger = forwardRef<
  React.ElementRef<typeof DropdownMenu.SubTrigger>,
  ComponentPropsWithoutRef<typeof DropdownMenu.SubTrigger>
>(({ className, children, ...props }, ref) => (
  <DropdownMenu.SubTrigger
    ref={ref}
    className={cn(
      "flex cursor-default select-none items-center rounded-lg px-3 py-2 text-sm outline-none data-[state=open]:bg-ui-accent",
      className,
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto size-4" />
  </DropdownMenu.SubTrigger>
));

ActionMenuSubTrigger.displayName = "ActionMenuSubTrigger";

const ActionMenuSubContent = forwardRef<
  React.ElementRef<typeof DropdownMenu.SubContent>,
  ComponentPropsWithoutRef<typeof DropdownMenu.SubContent>
>(({ className, ...props }, ref) => (
  <DropdownMenu.SubContent
    ref={ref}
    className={cn(
      "z-uiPopover min-w-44 rounded-xl border border-ui-border bg-ui-card p-1 text-ui-card-foreground shadow-uiDropdown data-[state=open]:animate-uiDropdownIn",
      className,
    )}
    {...props}
  />
));

ActionMenuSubContent.displayName = "ActionMenuSubContent";

export const ActionMenu = Object.assign(ActionMenuRoot, {
  Trigger: ActionMenuTrigger,
  Portal: ActionMenuPortal,
  Content: ActionMenuContent,
  Item: ActionMenuItem,
  CheckboxItem: ActionMenuCheckboxItem,
  Label: ActionMenuLabel,
  Separator: ActionMenuSeparator,
  Group: DropdownMenu.Group,
  Sub: DropdownMenu.Sub,
  SubTrigger: ActionMenuSubTrigger,
  SubContent: ActionMenuSubContent,
});
