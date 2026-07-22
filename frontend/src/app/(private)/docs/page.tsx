import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function DocsPage() {
  return <PlaceholderPage title="Documentation" description="Runbooks, onboarding notes and product references." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Documentation" }]} metrics={[{ label: "Published runbooks", value: "42" }, { label: "Needs review", value: "5" }, { label: "Last updated", value: "Hoje" }]} />;
}
