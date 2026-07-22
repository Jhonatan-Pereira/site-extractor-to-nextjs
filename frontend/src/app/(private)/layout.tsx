import type { ReactNode } from "react";
import { ExamplesMenuProvider } from "@/modules/examples/admin-menu/menu-provider";
import { MenuStateProvider } from "@/shared/template/admin/menu-state.context";
import { AdminShell } from "@/shared/template/admin/admin-shell.component";

export default function PrivateLayout({ children }: { children: ReactNode }) {
  return (
    <ExamplesMenuProvider>
      <MenuStateProvider>
        <AdminShell>{children}</AdminShell>
      </MenuStateProvider>
    </ExamplesMenuProvider>
  );
}
