import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function SecurityPage() {
  return <PlaceholderPage title="Security" description="Vulnerability posture, secrets hygiene and access review overview." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Security" }]} metrics={[{ label: "Open findings", value: "14" }, { label: "High severity", value: "2" }, { label: "Coverage", value: "88%" }]} />;
}
