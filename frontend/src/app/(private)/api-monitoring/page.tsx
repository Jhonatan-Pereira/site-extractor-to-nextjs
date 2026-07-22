import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function ApiMonitoringPage() {
  return <PlaceholderPage title="API Monitoring" description="Traffic, contracts and saturation indicators for public endpoints." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "API Monitoring" }]} metrics={[{ label: "RPS peak", value: "4.8k" }, { label: "P95 latency", value: "231ms" }, { label: "5xx", value: "0.12%" }]} />;
}
