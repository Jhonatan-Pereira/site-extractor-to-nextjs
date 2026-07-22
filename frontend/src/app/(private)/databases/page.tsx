import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function DatabasesPage() {
  return <PlaceholderPage title="Databases" description="Capacity, latency and replication checkpoints for stateful services." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Databases" }]} metrics={[{ label: "Clusters", value: "9" }, { label: "Replication lag", value: "142ms" }, { label: "Backups", value: "100%" }]} />;
}
