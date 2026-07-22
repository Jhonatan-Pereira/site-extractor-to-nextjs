/**
 * User detail page
 *
 * Replica: sem equivalente direto no template
 * Fidelidade: MEDIA
 * Adaptações: entry-point fino para rota dinamica.
 */
import { UserDetailContent } from "@/modules/examples/users/detail/user-detail";

export default async function UserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <UserDetailContent id={id} />;
}
