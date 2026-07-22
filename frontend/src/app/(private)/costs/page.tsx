import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function CostsPage() {
  return <PlaceholderPage title="Cloud Costs" description="FinOps drilldown for spend, anomalies and forecast." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Cloud Costs" }]} metrics={[{ label: "MTD spend", value: "R$ 182.400" }, { label: "Forecast", value: "R$ 231.000" }, { label: "Savings plan", value: "17%" }]} />;
}
