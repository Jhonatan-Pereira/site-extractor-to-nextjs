"use client";

import { Search } from "lucide-react";
import type { ReactNode } from "react";

import { Input } from "@/shared/components/ui/input.component";
import { Modal } from "@/shared/components/ui/modal.component";

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  searchValue?: string;
  onSearchValueChange?: (value: string) => void;
  children?: ReactNode;
}

export function CommandPalette({
  open,
  onOpenChange,
  title = "Command Palette",
  description = "Search for pages, actions, and quick links.",
  searchValue,
  onSearchValueChange,
  children,
}: CommandPaletteProps) {
  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <Modal.Content className="max-w-2xl p-0">
        <Modal.Header className="sr-only">
          <Modal.Title>{title}</Modal.Title>
          <Modal.Description>{description}</Modal.Description>
        </Modal.Header>
        <div className="border-b border-ui-border p-4">
          <Input
            value={searchValue}
            onChange={(event) => onSearchValueChange?.(event.target.value)}
            placeholder="Search anything..."
            leftIcon={<Search className="size-4" />}
          />
        </div>
        <div className="max-h-[420px] overflow-y-auto p-2">{children}</div>
      </Modal.Content>
    </Modal>
  );
}
