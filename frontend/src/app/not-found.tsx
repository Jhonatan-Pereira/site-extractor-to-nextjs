/**
 * Not found
 *
 * Replica: sem equivalente dedicado no template
 * Fidelidade: DEFAULT
 * Adaptações: usa EmptyState com CTA de retorno.
 */
import Link from "next/link";

import { EmptyState } from "@/shared/components/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <EmptyState
        title="Pagina nao encontrada"
        description="A rota solicitada nao faz parte desta demonstracao do template Signal."
        action={
          <Link
            href="/dashboard"
            className="inline-flex h-9 items-center justify-center rounded-uiMd bg-ui-primary px-4 py-2 text-sm font-medium text-ui-primary-foreground transition-all hover:bg-ui-primary/90"
          >
            Voltar ao dashboard
          </Link>
        }
      />
    </div>
  );
}
