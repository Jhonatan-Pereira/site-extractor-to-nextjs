"use client";

import { forwardRef } from "react";
import { CheckCheck } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { renderLucideIcon } from "./icon-map";
import type { TopbarDropdownConfig, TopbarDropdownItem } from "./topbar.types";

type TopbarDropdownProps = {
  config: TopbarDropdownConfig;
  isOpen: boolean;
  onHeaderAction?: () => void;
  itemClassName?: string;
};

function toneClassName(tone: TopbarDropdownItem["iconTone"]) {
  switch (tone) {
    case "order":
      return "bg-chart-1/10 text-chart-1";
    case "payment":
      return "bg-chart-2/10 text-chart-2";
    case "customer":
      return "bg-chart-3/10 text-chart-3";
    case "system":
      return "bg-chart-4/10 text-chart-4";
    default:
      return "bg-adminTopbar-buttonHoverBg text-adminTopbar-iconDefault";
  }
}

function widthClassName(widthKey?: TopbarDropdownConfig["widthKey"]) {
  switch (widthKey) {
    case "adminTopbarDropdownNotifications":
      return "w-adminTopbarDropdownNotifications";
    case "adminTopbarDropdownUser":
      return "w-adminTopbarDropdownUser";
    default:
      return "w-72";
  }
}

export const TopbarDropdown = forwardRef<HTMLDivElement, TopbarDropdownProps>(
  function TopbarDropdown({ config, isOpen, onHeaderAction, itemClassName }, ref) {
    return (
      <div
        ref={ref}
        role="menu"
        className={cn(
          "absolute end-0 top-[calc(100%+8px)] origin-top-right overflow-hidden rounded-xl border border-adminTopbar-dropdownBorder bg-adminTopbar-dropdownBg shadow-adminTopbarDropdown",
          "z-adminTopbarDropdown transition-all duration-adminTopbar ease-adminTopbar",
          widthClassName(config.widthKey),
          isOpen
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-1 scale-95 opacity-0",
        )}
      >
        {config.header ? (
          <div className="flex items-center justify-between border-b border-adminTopbar-dropdownBorder px-4 py-3">
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold text-foreground">{config.header.title}</p>
              {config.header.badge !== undefined ? (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary/15 px-1.5 text-[10px] font-semibold text-primary">
                  {config.header.badge}
                </span>
              ) : null}
            </div>
            {config.header.actionLabel ? (
              <button
                type="button"
                onClick={onHeaderAction}
                className="flex items-center gap-1 text-xs text-adminTopbar-iconDefault transition-colors hover:text-adminTopbar-iconHover"
              >
                <CheckCheck className="h-3 w-3" aria-hidden="true" />
                {config.header.actionLabel}
              </button>
            ) : null}
          </div>
        ) : null}

        <div className="max-h-80 overflow-y-auto">
          {config.items.map((item) =>
            item.divider ? (
              <div key={item.id} className="border-t border-adminTopbar-dropdownBorder" />
            ) : (
              <a
                key={item.id}
                role="menuitem"
                href={item.href ?? "#"}
                className={cn(
                  "flex w-full items-start gap-3 px-4 py-3 text-start transition-colors hover:bg-adminTopbar-dropdownItemHover",
                  item.unread && "bg-primary/5",
                  item.variant === "danger" && "text-destructive",
                  itemClassName,
                )}
              >
                {item.icon ? (
                  <div
                    className={cn(
                      "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                      toneClassName(item.iconTone),
                    )}
                  >
                    {renderLucideIcon(item.icon, "h-3.5 w-3.5")}
                  </div>
                ) : null}
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "truncate text-sm",
                      item.unread ? "font-semibold text-foreground" : "font-medium text-muted-foreground",
                    )}
                  >
                    {item.label}
                  </p>
                  {item.description ? (
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">{item.description}</p>
                  ) : null}
                  {item.meta ? (
                    <p className="mt-1 text-[10px] text-muted-foreground/60">{item.meta}</p>
                  ) : null}
                </div>
                {item.badge ? (
                  <span className="ms-auto flex h-4 min-w-4 items-center justify-center rounded-full bg-primary/15 px-1 text-[10px] font-semibold text-primary">
                    {item.badge}
                  </span>
                ) : null}
                {item.unread ? <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" /> : null}
              </a>
            ),
          )}
        </div>

        {config.footer ? (
          <div className="border-t border-adminTopbar-dropdownBorder">
            <a
              href={config.footer.href ?? "#"}
              className="flex items-center justify-center py-2.5 text-xs font-medium text-primary transition-colors hover:text-primary/80"
            >
              {config.footer.label}
            </a>
          </div>
        ) : null}
      </div>
    );
  },
);
