"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";

import { IconButton } from "@/shared/components/ui/icon-button.component";
import { cn } from "@/shared/utils/cn";

function ModalRoot(props: ComponentPropsWithoutRef<typeof Dialog.Root>) {
  return <Dialog.Root {...props} />;
}

const ModalTrigger = Dialog.Trigger;
const ModalClose = Dialog.Close;

function ModalPortal({ children }: { children: ReactNode }) {
  return <Dialog.Portal>{children}</Dialog.Portal>;
}

const ModalOverlay = forwardRef<
  React.ElementRef<typeof Dialog.Overlay>,
  ComponentPropsWithoutRef<typeof Dialog.Overlay>
>(({ className, ...props }, ref) => (
  <Dialog.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-uiOverlay bg-ui-overlay data-[state=open]:animate-uiOverlayShow",
      className,
    )}
    {...props}
  />
));

ModalOverlay.displayName = "ModalOverlay";

const ModalContent = forwardRef<
  React.ElementRef<typeof Dialog.Content>,
  ComponentPropsWithoutRef<typeof Dialog.Content>
>(({ className, children, ...props }, ref) => (
  <ModalPortal>
    <ModalOverlay />
    <Dialog.Content
      ref={ref}
      className={cn(
        "fixed left-1/2 top-1/2 z-uiOverlay w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-xl border border-ui-border bg-ui-card text-ui-card-foreground shadow-uiOverlay data-[state=open]:animate-uiContentShow",
        className,
      )}
      {...props}
    >
      {children}
      <Dialog.Close asChild>
        <IconButton
          aria-label="Close dialog"
          variant="ghost"
          size="sm"
          className="absolute right-4 top-4 h-8 w-8 rounded-lg text-ui-muted-foreground"
        >
          <X className="size-4" />
        </IconButton>
      </Dialog.Close>
    </Dialog.Content>
  </ModalPortal>
));

ModalContent.displayName = "ModalContent";

const ModalHeader = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2 p-6 pb-0 text-center sm:text-left", className)}
      {...props}
    />
  ),
);

ModalHeader.displayName = "ModalHeader";

const ModalBody = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6", className)} {...props} />
  ),
);

ModalBody.displayName = "ModalBody";

const ModalFooter = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex flex-col-reverse gap-2 p-6 pt-0 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  ),
);

ModalFooter.displayName = "ModalFooter";

const ModalTitle = forwardRef<
  React.ElementRef<typeof Dialog.Title>,
  ComponentPropsWithoutRef<typeof Dialog.Title>
>(({ className, ...props }, ref) => (
  <Dialog.Title
    ref={ref}
    data-slot="dialog-title"
    className={cn("text-lg leading-none font-semibold", className)}
    {...props}
  />
));

ModalTitle.displayName = "ModalTitle";

const ModalDescription = forwardRef<
  React.ElementRef<typeof Dialog.Description>,
  ComponentPropsWithoutRef<typeof Dialog.Description>
>(({ className, ...props }, ref) => (
  <Dialog.Description
    ref={ref}
    data-slot="dialog-description"
    className={cn("text-sm text-ui-muted-foreground", className)}
    {...props}
  />
));

ModalDescription.displayName = "ModalDescription";

export const Modal = Object.assign(ModalRoot, {
  Trigger: ModalTrigger,
  Close: ModalClose,
  Portal: ModalPortal,
  Overlay: ModalOverlay,
  Content: ModalContent,
  Header: ModalHeader,
  Body: ModalBody,
  Footer: ModalFooter,
  Title: ModalTitle,
  Description: ModalDescription,
});
