import type { LucideIcon } from "lucide-react";

export type TopbarZone = "left" | "center" | "right";

export type TopbarDropdownItem = {
  id: string;
  icon?: LucideIcon;
  label: string;
  description?: string;
  meta?: string;
  href?: string;
  badge?: string | number;
  variant?: "default" | "danger";
  divider?: boolean;
  unread?: boolean;
  iconTone?: "order" | "payment" | "customer" | "system";
};

export type TopbarDropdownConfig = {
  id: string;
  widthKey?: "adminTopbarDropdownNotifications" | "adminTopbarDropdownUser";
  header?: {
    title: string;
    badge?: string | number;
    actionLabel?: string;
  };
  items: TopbarDropdownItem[];
  footer?: {
    label: string;
    href?: string;
  };
};

export type TopbarAction = {
  id: string;
  icon: LucideIcon;
  label: string;
  badge?: string | number;
  dropdown?: TopbarDropdownConfig;
  tone?: "default" | "primary";
};

export type TopbarSearchConfig = {
  placeholder: string;
  shortcut?: string;
  hiddenBelow?: "sm";
};

export type TopbarUserConfig = {
  initials: string;
  name: string;
  role?: string;
  items: TopbarDropdownItem[];
  dropdown: TopbarDropdownConfig;
};

export type TopbarConfig = {
  zones: {
    left: Array<"mobile-toggle" | "search">;
    center: Array<never>;
    right: Array<"new-deploy" | "divider" | "theme-toggle" | "customize-theme" | "notifications" | "user-menu">;
  };
  search: TopbarSearchConfig;
  actions: TopbarAction[];
  user: TopbarUserConfig;
  showMobileToggle: boolean;
};
