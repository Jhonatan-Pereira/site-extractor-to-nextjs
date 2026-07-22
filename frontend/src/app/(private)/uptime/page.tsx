import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function UptimePage() {
  return <PlaceholderPage title="Uptime" description="SLO and synthetic monitoring summaries for public services." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Uptime" }]} metrics={[{ label: "Global uptime", value: "99.94%" }, { label: "Checks / min", value: "860" }, { label: "Regions", value: "12" }]} />;
}
