import type { ReactNode } from "react";

export function TopBar({ children }: { children?: ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--shell-topbar-gap)",
        flex: 1,
        paddingTop: "var(--shell-topbar-py)",
        paddingBottom: "var(--shell-topbar-py)",
        paddingLeft: "var(--shell-topbar-px)",
        paddingRight: "var(--shell-topbar-px)",
        borderBottom: "var(--shell-topbar-inner-border)",
      }}
    >
      <div style={{ flex: 1 }}>{children}</div>
    </div>
  );
}
