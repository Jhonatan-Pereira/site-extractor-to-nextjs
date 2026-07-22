import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function IncidentsPage() {
  return <PlaceholderPage title="Incidents" description="Triage queue and response coordination for active issues." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Incidents" }]} metrics={[{ label: "Open", value: "2" }, { label: "Critical", value: "1" }, { label: "MTTR", value: "18 min" }]} />;
}
