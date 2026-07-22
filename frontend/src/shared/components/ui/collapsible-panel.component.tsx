"use client";

import { ChevronDown } from "lucide-react";
import {
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import { cn } from "@/shared/utils/cn";

export interface CollapsiblePanelProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  defaultOpen?: boolean;
  triggerProps?: ButtonHTMLAttributes<HTMLButtonElement>;
}

export function CollapsiblePanel({
  className,
  title,
  description,
  children,
  defaultOpen = false,
  triggerProps,
  ...props
}: CollapsiblePanelProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={cn("border-b border-ui-border/50 last:border-0", className)} {...props}>
      <button
        type="button"
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium transition-colors hover:text-ui-primary"
        onClick={() => setOpen((value) => !value)}
        {...triggerProps}
      >
        <span>{title}</span>
        <ChevronDown
          className={cn(
            "size-4 shrink-0 text-ui-muted-foreground transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>
      {description ? (
        <div
          className={cn(
            "grid transition-all duration-200 ease-in-out",
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden">
            <p className="pb-4 pe-6 text-sm leading-6 text-ui-muted-foreground">
              {description}
            </p>
          </div>
        </div>
      ) : null}
      {children ? (
        <div
          className={cn(
            "grid transition-all duration-200 ease-in-out",
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden pb-4">{children}</div>
        </div>
      ) : null}
    </div>
  );
}
