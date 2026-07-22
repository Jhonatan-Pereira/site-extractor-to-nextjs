"use client";

import type { ReactNode } from "react";
import { MenuConfigProvider } from "@/shared/template/admin/menu-config.context";
import { menuConfig } from "./menu.config";

export function ExamplesMenuProvider({ children }: { children: ReactNode }) {
  return <MenuConfigProvider items={menuConfig}>{children}</MenuConfigProvider>;
}
