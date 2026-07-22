import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function ServersPage() {
  return <PlaceholderPage title="Servers" description="Inventory, ownership and fleet health for compute nodes." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Servers" }]} metrics={[{ label: "Tracked nodes", value: "48" }, { label: "Healthy", value: "44" }, { label: "Pending updates", value: "4" }]} />;
}
