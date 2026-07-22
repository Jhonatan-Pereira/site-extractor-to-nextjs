"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { MenuToggle } from "./menu-toggle.component";
import { Logo } from "./logo.component";
import { useMenuConfig } from "./menu-config.context";
import { MenuDivider } from "./menu-divider.component";
import { MenuGroup } from "./menu-group.component";
import { MenuItem } from "./menu-item.component";
import { MenuSection } from "./menu-section.component";
import { useMenuState } from "./use-menu-state.hook";

export function Menu() {
  const pathname = usePathname();
  const items = useMenuConfig();
  const { closeOnMobile, isMobile, mode } = useMenuState();
  const isMini = !isMobile && mode === "mini";

  useEffect(() => {
    if (isMobile && mode === "mobile-open") {
      /* behavior #3: route change closes the mobile drawer */
      closeOnMobile();
    }
  }, [closeOnMobile, isMobile, mode, pathname]);

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-adminMenu-bg text-adminMenu-text">
      <div
        className="flex min-h-16 items-center border-b border-adminMenu-divider"
        style={{
          gap: "var(--shell-aside-header-gap)",
          justifyContent: isMini ? "center" : "flex-start",
          paddingTop: "var(--shell-aside-header-pt)",
          paddingBottom: "var(--shell-aside-header-pb)",
          paddingLeft: isMini
            ? "var(--shell-aside-header-px-mini)"
            : "var(--shell-aside-header-px-expanded)",
          paddingRight: isMini
            ? "var(--shell-aside-header-px-mini)"
            : "var(--shell-aside-header-px-expanded)",
        }}
      >
        <Logo />
      </div>

      <nav
        role="navigation"
        aria-label="Main navigation"
        className="admin-menu-scroll flex-1 space-y-3 overflow-y-auto px-3 py-4"
      >
        {items.map((node, index) => {
          if (node.type === "group") {
            return <MenuGroup key={`${node.label}-${index}`} group={node} collapsed={isMini} />;
          }

          if (node.type === "item") {
            return <MenuItem key={node.href} item={node} collapsed={isMini} />;
          }

          if (node.type === "section") {
            return <MenuSection key={`${node.label}-${index}`} label={node.label} collapsed={isMini} />;
          }

          return <MenuDivider key={`divider-${index}`} />;
        })}
      </nav>

      <span
        className="admin-shell-desktop-toggle"
        style={{
          position: "absolute",
          top: "5rem",
          right: "-0.75rem",
        }}
      >
        <MenuToggle />
      </span>
    </div>
  );
}
