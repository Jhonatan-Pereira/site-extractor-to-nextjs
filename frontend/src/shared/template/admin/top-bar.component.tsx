import type { ReactNode } from "react";
import { MenuToggle } from "./menu-toggle.component";

export function TopBar({ children }: { children?: ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        flex: 1,
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--shell-topbar-gap)",
        paddingTop: "var(--shell-topbar-py)",
        paddingBottom: "var(--shell-topbar-py)",
        paddingLeft: "var(--shell-topbar-px)",
        paddingRight: "var(--shell-topbar-px)",
      }}
    >
      <span
        className="admin-shell-mobile-toggle"
        style={{ marginRight: "var(--shell-topbar-toggle-mr)" }}
      >
        <MenuToggle />
      </span>
      <div style={{ flex: 1 }}>{children}</div>
    </div>
  );
}
