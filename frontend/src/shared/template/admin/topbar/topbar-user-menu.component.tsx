"use client";

import { useRef } from "react";
import { cn } from "@/shared/utils/cn";
import { TopbarDropdown } from "./topbar-dropdown.component";
import type { TopbarUserConfig } from "./topbar.types";

type TopbarUserMenuProps = {
  user: TopbarUserConfig;
  isOpen: boolean;
  onToggle: () => void;
};

export function TopbarUserMenu({ user, isOpen, onToggle }: TopbarUserMenuProps) {
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="User menu"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={onToggle}
        className={cn(
          "ms-1 flex h-adminTopbarButton w-adminTopbarButton items-center justify-center rounded-full bg-adminTopbar-userBg text-xs font-semibold text-adminTopbar-userText transition-colors duration-adminTopbar ease-adminTopbar",
          "hover:bg-adminTopbar-userBgHover",
        )}
      >
        {user.initials}
      </button>
      <TopbarDropdown ref={dropdownRef} config={user.dropdown} isOpen={isOpen} />
    </div>
  );
}
