"use client";

import { Plus, Palette } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { renderLucideIcon } from "./icon-map";
import { SIGNAL_TOPBAR_CONFIG } from "./topbar.config";
import { TopbarActionButton } from "./topbar-action-button.component";
import { TopbarDivider } from "./topbar-divider.component";
import { TopbarDropdown } from "./topbar-dropdown.component";
import { TopbarThemeToggle } from "./topbar-theme-toggle.component";

type TopbarActionsProps = {
  openDropdownId: string | null;
  onToggleDropdown: (dropdownId: string) => void;
};

export function TopbarActions({ openDropdownId, onToggleDropdown }: TopbarActionsProps) {
  const notificationsAction = SIGNAL_TOPBAR_CONFIG.actions.find((action) => action.id === "notifications");

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        className="hidden h-adminTopbarButton items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground transition-all duration-adminTopbar ease-adminTopbar hover:bg-primary/90 sm:inline-flex"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        New Deploy
      </button>
      <TopbarDivider />
      <TopbarThemeToggle />
      <TopbarActionButton
        icon={<Palette className="h-4 w-4" aria-hidden="true" />}
        label="Customize theme"
      />
      {notificationsAction?.dropdown ? (
        <div className="relative">
          <TopbarActionButton
            icon={renderLucideIcon(notificationsAction.icon, "h-4 w-4")}
            label={notificationsAction.label}
            isOpen={openDropdownId === notificationsAction.dropdown.id}
            hasDropdown
            onClick={() => onToggleDropdown(notificationsAction.dropdown!.id)}
          >
            <span
              className={cn(
                "absolute end-1.5 top-1.5 h-2 w-2 rounded-full bg-adminTopbar-badgeBg",
                openDropdownId === notificationsAction.dropdown.id && "bg-adminTopbar-badgeBg",
              )}
            />
          </TopbarActionButton>
          <TopbarDropdown
            config={notificationsAction.dropdown}
            isOpen={openDropdownId === notificationsAction.dropdown.id}
            onHeaderAction={() => {
              // TODO: integrar com acao real de marcar notificacoes como lidas
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
