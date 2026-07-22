import {
  Bell,
  CheckCheck,
  CreditCard,
  LogOut,
  Moon,
  Package,
  Palette,
  Settings,
  Shield,
  UserRound,
  Users,
} from "lucide-react";
import type { TopbarConfig } from "./topbar.types";

export const SIGNAL_TOPBAR_CONFIG: TopbarConfig = {
  zones: {
    left: ["mobile-toggle", "search"],
    center: [],
    right: [
      "new-deploy",
      "divider",
      "theme-toggle",
      "customize-theme",
      "notifications",
      "user-menu",
    ],
  },
  showMobileToggle: true,
  search: {
    placeholder: "Search anything...",
    shortcut: "⌘K",
    hiddenBelow: "sm",
  },
  actions: [
    {
      id: "new-deploy",
      icon: Package,
      label: "New Deploy",
      tone: "primary",
    },
    {
      id: "theme-toggle",
      icon: Moon,
      label: "Toggle theme",
    },
    {
      id: "customize-theme",
      icon: Palette,
      label: "Customize theme",
    },
    {
      id: "notifications",
      icon: Bell,
      label: "Notifications",
      dropdown: {
        id: "notifications",
        widthKey: "adminTopbarDropdownNotifications",
        header: {
          title: "Notifications",
          badge: 5,
          actionLabel: "Mark all read",
        },
        items: [
          {
            id: "notif-1",
            icon: Package,
            iconTone: "order",
            label: "Deployment pipeline stalled",
            description: "auth-service is waiting for manual approval.",
            meta: "2 min ago",
            href: "/notifications",
            unread: true,
          },
          {
            id: "notif-2",
            icon: CreditCard,
            iconTone: "payment",
            label: "Cloud cost threshold reached",
            description: "AWS production spend crossed 82% of budget.",
            meta: "14 min ago",
            href: "/notifications",
            unread: true,
          },
          {
            id: "notif-3",
            icon: Users,
            iconTone: "customer",
            label: "New teammate joined on-call rotation",
            description: "Priya Sharma accepted the incident response invite.",
            meta: "46 min ago",
            href: "/notifications",
            unread: true,
          },
          {
            id: "notif-4",
            icon: Shield,
            iconTone: "system",
            label: "Security scan completed",
            description: "No critical vulnerabilities found in the latest release.",
            meta: "1 hr ago",
            href: "/notifications",
          },
          {
            id: "notif-5",
            icon: Package,
            iconTone: "order",
            label: "Rollback prepared for api-gateway",
            description: "Fallback package is ready if the rollout needs to revert.",
            meta: "3 hr ago",
            href: "/notifications",
          },
        ],
        footer: {
          label: "View all notifications",
          href: "/notifications",
        },
      },
    },
  ],
  user: {
    initials: "AS",
    name: "Aigars S.",
    role: "aigars@example.com",
    items: [
      {
        id: "settings",
        icon: Settings,
        label: "Settings",
        href: "/settings",
      },
      {
        id: "user-notifications",
        icon: Bell,
        label: "Notifications",
        href: "/notifications",
        badge: 5,
      },
      {
        id: "divider",
        divider: true,
        label: "",
      },
      {
        id: "logout",
        icon: LogOut,
        label: "Log out",
        variant: "danger",
        href: "#",
      },
    ],
    dropdown: {
      id: "user-menu",
      widthKey: "adminTopbarDropdownUser",
      header: {
        title: "Aigars S.",
      },
      items: [
        {
          id: "settings",
          icon: Settings,
          label: "Settings",
          href: "/settings",
        },
        {
          id: "notifications",
          icon: Bell,
          label: "Notifications",
          href: "/notifications",
          badge: 5,
        },
        {
          id: "divider",
          divider: true,
          label: "",
        },
        {
          id: "logout",
          icon: LogOut,
          label: "Log out",
          href: "#",
          variant: "danger",
        },
      ],
    },
  },
};

export const SIGNAL_TOPBAR_MARK_ALL_ICON = CheckCheck;
export const SIGNAL_TOPBAR_USER_MENU_ICON = UserRound;
