"use client";

import type { ReactNode } from "react";
import { Footer } from "./footer.component";
import { Menu } from "./menu.component";
import { MenuToggle } from "./menu-toggle.component";
import { TopBar } from "./top-bar.component";
import { useMenuState } from "./use-menu-state.hook";

export function AdminShell({ children }: { children: ReactNode }) {
  const { mode, isMobile, closeOnMobile } = useMenuState();

  const asideWidth =
    mode === "expanded" || mode === "mobile-open"
      ? "var(--shell-aside-w-expanded)"
      : mode === "mini"
        ? "var(--shell-aside-w-mini)"
        : "0px";

  const showOverlay = isMobile && mode === "mobile-open";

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
          top: "1rem",
          left: "1rem",
          bottom: "1rem",
          width: asideWidth,
          background: "var(--shell-aside-bg)",
          color: "var(--shell-aside-text)",
          border: "1px solid var(--shell-border)",
          borderRadius: "0.75rem",
          boxShadow: "0 1px 3px rgba(15, 23, 42, 0.08)",
          overflow: "hidden",
          transition: "width 200ms ease, transform 200ms ease",
          transform: isMobile && mode === "mobile-closed" ? "translateX(calc(-100% - 1rem))" : "translateX(0)",
          zIndex: 30,
        }}
      >
        <Menu />
      </aside>

      {showOverlay && (
        <button
          aria-label="Fechar menu"
          onClick={closeOnMobile}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.35)",
            border: 0,
            padding: 0,
            zIndex: 25,
          }}
        />
      )}

      <div
        style={{
          marginLeft: isMobile ? 0 : "calc(var(--shell-aside-w-expanded) + 2rem)",
          transition: "margin-left 200ms ease",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          padding: "1rem",
        }}
      >
        <header
          style={{
            position: "sticky",
            top: 0,
            background: "var(--shell-topbar-bg)",
            color: "var(--shell-topbar-text)",
            display: "flex",
            alignItems: "center",
            zIndex: 20,
          }}
        >
          {isMobile ? <MenuToggle /> : null}
          <TopBar />
        </header>

        <main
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
              maxWidth: "var(--shell-main-max-w)",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            {children}
          </div>
        </main>

        <footer
          style={{
            height: "var(--shell-footer-h)",
            background: "var(--shell-footer-bg)",
            borderTop: "1px solid transparent",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Footer />
        </footer>
      </div>
    </div>
  );
}
