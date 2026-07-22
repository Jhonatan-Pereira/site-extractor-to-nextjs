"use client";

import type { ReactNode } from "react";
import { Menu } from "./menu.component";
import { TopBar } from "./top-bar.component";
import { useMenuState } from "./use-menu-state.hook";

export function AdminShell({ children }: { children: ReactNode }) {
  const { closeOnMobile, isMobile, mode } = useMenuState();

  const asideWidth =
    mode === "mobile-open" || mode === "expanded"
      ? "var(--shell-aside-w-expanded)"
      : mode === "mini"
        ? "var(--shell-aside-w-mini)"
        : "0px";

  const shouldShowOverlay = isMobile && mode === "mobile-open";
  const shouldShiftContent = !isMobile;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--shell-bg)",
        color: "var(--shell-text)",
        fontFamily: "var(--shell-font-family)",
        fontSize: "var(--shell-font-size-base)",
      }}
    >
      <aside
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: isMobile ? 50 : 40,
          display: "flex",
          height: "100vh",
          width: asideWidth,
          flexDirection: "column",
          overflow: "hidden",
          background: "var(--shell-aside-bg)",
          color: "var(--shell-aside-text)",
          transition: "width 300ms ease-in-out, transform 300ms ease-in-out",
          transform:
            isMobile && mode === "mobile-closed" ? "translateX(-100%)" : "translateX(0)",
        }}
      >
        <Menu />
      </aside>

      {shouldShowOverlay ? (
        <button
          aria-label="Fechar menu"
          onClick={closeOnMobile}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 40,
            border: 0,
            background: "rgba(0, 0, 0, 0.5)",
            padding: 0,
          }}
        />
      ) : null}

      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          flexDirection: "column",
          marginLeft: shouldShiftContent ? asideWidth : 0,
          transition: "margin-left 300ms ease-in-out",
        }}
      >
        <div
          style={{
            position: "sticky",
            top: 0,
            zIndex: 30,
            backdropFilter: "blur(24px)",
          }}
        >
          <header
            style={{
              display: "flex",
              height: "var(--shell-topbar-h)",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid var(--shell-border)",
              background: "var(--shell-topbar-bg)",
              color: "var(--shell-topbar-text)",
            }}
          >
            <TopBar />
          </header>
        </div>

        <main
          id="main-content"
          style={{
            flex: 1,
            paddingTop: "var(--shell-main-py)",
            paddingBottom: "var(--shell-main-py)",
            paddingLeft: "var(--shell-main-px)",
            paddingRight: "var(--shell-main-px)",
          }}
        >
          <div
            style={{
              marginLeft: "auto",
              marginRight: "auto",
              maxWidth: "var(--shell-main-max-w)",
            }}
          >
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
