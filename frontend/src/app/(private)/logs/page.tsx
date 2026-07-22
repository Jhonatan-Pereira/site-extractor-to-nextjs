import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function LogsPage() {
  return <PlaceholderPage title="Logs" description="Search and investigate runtime events, traces and correlated failures." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Logs" }]} metrics={[{ label: "Indexed / day", value: "1.2B" }, { label: "Retention", value: "30 days" }, { label: "Slow queries", value: "8" }]} />;
}
