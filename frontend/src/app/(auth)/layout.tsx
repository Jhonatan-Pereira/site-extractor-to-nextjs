/**
 * Auth layout entry-point
 *
 * Replica: sem equivalente direto no template
 * Fidelidade: DEFAULT
 * Adaptações: layout compartilhado para login e recuperacao.
 */
import type { ReactNode } from "react";

import { AuthLayout } from "@/modules/examples/auth/auth-layout";

export default function AuthRouteLayout({ children }: { children: ReactNode }) {
  return <AuthLayout>{children}</AuthLayout>;
}
