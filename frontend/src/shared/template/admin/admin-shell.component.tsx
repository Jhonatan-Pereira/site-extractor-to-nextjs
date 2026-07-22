"use client";

import type { ReactNode } from "react";
import { AdminPageHeader } from "./admin-page-header.component";
import { Footer } from "./footer.component";
import { Menu } from "./menu.component";
import { MenuToggle } from "./menu-toggle.component";
import { TopBar } from "./top-bar.component";
import { useMenuState } from "./use-menu-state.hook";

export function AdminShell({ children }: { children: ReactNode }) {
  const { mode, isMobile } = useMenuState();
  const isMenuOpen = !isMobile || mode === "mobile-open";

  return (
    <div
      className="min-h-screen bg-[var(--shell-bg)] text-[var(--shell-text)]"
      style={{
        fontFamily: "var(--shell-font-family)",
        fontSize: "var(--shell-font-size-base)",
      }}
    >
      <aside
        className="fixed inset-y-4 left-4 z-30 w-72 overflow-hidden rounded-xl border border-[var(--shell-border)] bg-[var(--shell-aside-bg)] text-[var(--shell-aside-text)] shadow-sm transition-transform duration-300"
        style={{
          height: "calc(100vh - 32px)",
          transform: isMenuOpen ? "translateX(0)" : "translateX(-20rem)",
        }}
      >
        <Menu />
      </aside>

      <div
        className="flex min-h-screen flex-col p-4 transition-[margin-left] duration-300"
        style={{ marginLeft: isMobile ? "0px" : "20rem" }}
      >
        <header className="sticky top-0 z-20 flex items-center bg-[var(--shell-topbar-bg)] text-[var(--shell-topbar-text)]">
          {isMobile ? <MenuToggle /> : null}
          <TopBar>
            <AdminPageHeader />
          </TopBar>
        </header>

        <main
          className="flex-1 px-[var(--shell-main-px)] py-[var(--shell-main-py)]"
        >
          <div className="mx-auto max-w-[var(--shell-main-max-w)]">{children}</div>
        </main>

        <footer className="flex h-[var(--shell-footer-h)] items-center bg-[var(--shell-footer-bg)]">
          <Footer />
        </footer>
      </div>
    </div>
  );
}
