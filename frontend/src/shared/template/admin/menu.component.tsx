"use client";

import type { ReactNode } from "react";
import { Logo } from "./logo.component";
import { useMenuState } from "./use-menu-state.hook";

export function Menu({ children }: { children?: ReactNode }) {
  const { mode, isMobile } = useMenuState();
  const isMini = !isMobile && mode === "mini";

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div
        style={{
          display: "flex",
          alignItems: "var(--shell-aside-header-align)",
          justifyContent: isMini ? "center" : "center",
          gap: "var(--shell-aside-header-gap)",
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
      <nav style={{ flex: 1, overflowY: "auto" }}>{children}</nav>
    </div>
  );
}
