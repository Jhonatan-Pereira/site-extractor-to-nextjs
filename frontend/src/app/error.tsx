"use client";

/**
 * Error boundary
 *
 * Replica: sem equivalente dedicado no template
 * Fidelidade: DEFAULT
 * Adaptações: pagina de falha da aplicacao usando ErrorState.
 */
import { Button, ErrorState } from "@/shared/components/ui";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <ErrorState
        title="Algo saiu do esperado"
        description="A demonstracao encontrou um erro inesperado. Tente recarregar esta rota."
        action={<Button onClick={() => reset()}>Tentar novamente</Button>}
      />
    </div>
  );
}
