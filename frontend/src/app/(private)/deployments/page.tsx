import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function DeploymentsPage() {
  return <PlaceholderPage title="Deployments" description="Release history, approvals and rollback confidence." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Deployments" }]} metrics={[{ label: "Queued", value: "3" }, { label: "Success rate", value: "94%" }, { label: "Rollback ready", value: "5 envs" }]} />;
}
