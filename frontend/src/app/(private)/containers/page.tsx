import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function ContainersPage() {
  return <PlaceholderPage title="Containers" description="Runtime visibility for container workloads and replicas." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Containers" }]} metrics={[{ label: "Active pods", value: "312" }, { label: "Restart rate", value: "0.4%" }, { label: "Namespaces", value: "18" }]} />;
}
