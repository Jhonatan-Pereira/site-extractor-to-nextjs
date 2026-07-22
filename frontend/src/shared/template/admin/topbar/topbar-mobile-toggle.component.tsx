"use client";

import { Menu } from "lucide-react";

type TopbarMobileToggleProps = {
  onClick?: () => void;
};

export function TopbarMobileToggle({ onClick }: TopbarMobileToggleProps) {
  return (
    <button
      type="button"
      aria-label="Open menu"
      onClick={onClick}
      className="flex h-adminTopbarButton w-adminTopbarButton items-center justify-center rounded-lg text-adminTopbar-iconDefault transition-colors duration-adminTopbar ease-adminTopbar hover:bg-adminTopbar-buttonHoverBg hover:text-adminTopbar-iconHover lg:hidden"
    >
      <Menu className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
