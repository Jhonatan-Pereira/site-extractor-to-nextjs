/**
 * Home redirect
 *
 * Replica: sem equivalente no template
 * Fidelidade: DEFAULT
 * Adaptações: raiz da aplicacao redireciona para o dashboard privado.
 */
import { redirect } from "next/navigation";

export default function HomePage() {
  redirect("/dashboard");
}
