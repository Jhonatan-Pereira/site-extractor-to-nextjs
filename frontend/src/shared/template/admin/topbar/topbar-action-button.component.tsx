"use client";

import { forwardRef, type ReactNode } from "react";
import { cn } from "@/shared/utils/cn";

type TopbarActionButtonProps = {
  icon: ReactNode;
  label: string;
  badge?: string | number;
  isOpen?: boolean;
  hasDropdown?: boolean;
  onClick?: () => void;
  className?: string;
  children?: ReactNode;
};

export const TopbarActionButton = forwardRef<HTMLButtonElement, TopbarActionButtonProps>(
  function TopbarActionButton(
    { icon, label, badge, isOpen, hasDropdown, onClick, className, children },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type="button"
        aria-label={label}
        aria-haspopup={hasDropdown ? "menu" : undefined}
        aria-expanded={hasDropdown ? Boolean(isOpen) : undefined}
        onClick={onClick}
        className={cn(
          "relative inline-flex h-adminTopbarButton w-adminTopbarButton items-center justify-center rounded-lg",
          "text-adminTopbar-iconDefault transition-colors duration-adminTopbar ease-adminTopbar",
          "hover:bg-adminTopbar-buttonHoverBg hover:text-adminTopbar-iconHover",
          isOpen && "bg-adminTopbar-buttonActiveBg text-adminTopbar-iconHover",
          className,
        )}
      >
        {icon}
        {children}
        {badge !== undefined ? (
          <span className="absolute end-1.5 top-1.5 inline-flex min-h-[8px] min-w-[8px] items-center justify-center rounded-full bg-adminTopbar-badgeBg px-1 text-[10px] font-semibold leading-none text-adminTopbar-badgeText">
            {badge}
          </span>
        ) : null}
      </button>
    );
  },
);
