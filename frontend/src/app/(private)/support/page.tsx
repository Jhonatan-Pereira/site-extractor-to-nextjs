import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function SupportPage() {
  return <PlaceholderPage title="Support" description="Customer escalations, SLAs and ownership handoff." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Support" }]} metrics={[{ label: "Open tickets", value: "23" }, { label: "SLA at risk", value: "2" }, { label: "Avg response", value: "11 min" }]} />;
}
