import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function PipelinesPage() {
  return <PlaceholderPage title="Pipelines" description="CI/CD stages, queue depth and deployment artifacts." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Pipelines" }]} metrics={[{ label: "Running", value: "7" }, { label: "Avg duration", value: "11 min" }, { label: "Failed today", value: "2" }]} />;
}
