"use client";

import type { ComponentType, SVGProps } from "react";
import {
  BellIcon,
  CreditCardIcon,
  HomeIcon,
  RectangleStackIcon,
  ServerStackIcon,
  UserCircleIcon,
} from "@heroicons/react/24/solid";

export type AdminMenuIcon = ComponentType<SVGProps<SVGSVGElement>>;

export type AdminMenuItem = {
  label: string;
  href: string;
  icon: AdminMenuIcon;
};

export type AdminMenuSection = {
  title?: string;
  items: AdminMenuItem[];
};

export const adminMenuSections: AdminMenuSection[] = [
  {
    items: [
      { label: "dashboard", href: "/dashboard/home", icon: HomeIcon },
      { label: "profile", href: "/dashboard/profile", icon: UserCircleIcon },
      { label: "tables", href: "/dashboard/tables", icon: RectangleStackIcon },
      { label: "notifications", href: "/dashboard/notifications", icon: BellIcon },
    ],
  },
  {
    title: "auth pages",
    items: [
      { label: "sign in", href: "/auth/sign-in", icon: ServerStackIcon },
      { label: "sign up", href: "/auth/sign-up", icon: CreditCardIcon },
    ],
  },
];
