import type { ReactNode } from "react";

export function TopBar({ children }: { children?: ReactNode }) {
  return (
    <div
      className="flex flex-1 items-center gap-[var(--shell-topbar-gap)] px-[var(--shell-topbar-px)] py-[var(--shell-topbar-py)]"
      style={{ borderBottom: "var(--shell-topbar-inner-border)" }}
    >
      <div className="flex-1">{children}</div>
    </div>
  );
}
