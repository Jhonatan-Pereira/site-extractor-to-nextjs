"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { MenuNode } from "./menu.types";

const MenuConfigContext = createContext<MenuNode[] | null>(null);

export function MenuConfigProvider({
  children,
  items,
}: {
  children: ReactNode;
  items: MenuNode[];
}) {
  return <MenuConfigContext.Provider value={items}>{children}</MenuConfigContext.Provider>;
}

export function useMenuConfig() {
  const context = useContext(MenuConfigContext);

  if (!context) {
    throw new Error("useMenuConfig must be used inside <MenuConfigProvider>");
  }

  return context;
}
