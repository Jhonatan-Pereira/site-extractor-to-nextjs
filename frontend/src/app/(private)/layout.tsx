import type { ReactNode } from "react";
import { MenuStateProvider } from "@/shared/template/admin/menu-state.context";
import { AdminShell } from "@/shared/template/admin/admin-shell.component";

export default function PrivateLayout({ children }: { children: ReactNode }) {
  return (
    <MenuStateProvider>
      <AdminShell>{children}</AdminShell>
    </MenuStateProvider>
  );
}
