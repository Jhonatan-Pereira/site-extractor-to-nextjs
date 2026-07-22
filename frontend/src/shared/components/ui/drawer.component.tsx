"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { IconButton } from "@/shared/components/ui/icon-button.component";
import { cn } from "@/shared/utils/cn";

const drawerVariants = cva(
  "fixed top-0 z-uiOverlay h-screen w-full max-w-md border-ui-border bg-ui-card shadow-uiOverlay data-[state=open]:animate-uiContentShow",
  {
    variants: {
      side: {
        right:
          "right-0 border-l data-[state=open]:animate-uiDrawerRightIn",
        left:
          "left-0 border-r data-[state=open]:animate-uiDrawerLeftIn",
      },
    },
    defaultVariants: {
      side: "right",
    },
  },
);

export interface DrawerContentProps
  extends ComponentPropsWithoutRef<typeof Dialog.Content>,
    VariantProps<typeof drawerVariants> {}

function DrawerRoot(props: ComponentPropsWithoutRef<typeof Dialog.Root>) {
  return <Dialog.Root {...props} />;
}

const DrawerTrigger = Dialog.Trigger;
const DrawerClose = Dialog.Close;

const DrawerContent = forwardRef<
  React.ElementRef<typeof Dialog.Content>,
  DrawerContentProps
>(({ className, children, side, ...props }, ref) => (
  <Dialog.Portal>
    <Dialog.Overlay className="fixed inset-0 z-uiOverlay bg-ui-overlay data-[state=open]:animate-uiOverlayShow" />
    <Dialog.Content
      ref={ref}
      className={cn(drawerVariants({ side }), className)}
      {...props}
    >
      {children}
      <Dialog.Close asChild>
        <IconButton
          aria-label="Close drawer"
          variant="ghost"
          size="sm"
          className="absolute right-4 top-4 h-8 w-8 rounded-lg text-ui-muted-foreground"
        >
          <X className="size-4" />
        </IconButton>
      </Dialog.Close>
    </Dialog.Content>
  </Dialog.Portal>
));

DrawerContent.displayName = "DrawerContent";

const DrawerHeader = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("border-b border-ui-border p-5", className)} {...props} />
  ),
);

DrawerHeader.displayName = "DrawerHeader";

const DrawerBody = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-5", className)} {...props} />
  ),
);

DrawerBody.displayName = "DrawerBody";

const DrawerFooter = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("mt-auto border-t border-ui-border p-5", className)}
      {...props}
    />
  ),
);

DrawerFooter.displayName = "DrawerFooter";

export const Drawer = Object.assign(DrawerRoot, {
  Trigger: DrawerTrigger,
  Close: DrawerClose,
  Content: DrawerContent,
  Header: DrawerHeader,
  Body: DrawerBody,
  Footer: DrawerFooter,
});
