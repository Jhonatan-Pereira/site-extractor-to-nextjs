/**
 * Auth page
 *
 * Replica: sem equivalente direto no template
 * Fidelidade: DEFAULT
 * Adaptações: rota unica com modos via search params.
 */
import { AuthForm } from "@/modules/examples/auth/auth-form.client";

export default async function AuthPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}) {
  const params = await searchParams;
  const mode =
    params.mode === "register" || params.mode === "forgot" ? params.mode : "login";

  return <AuthForm mode={mode} />;
}
