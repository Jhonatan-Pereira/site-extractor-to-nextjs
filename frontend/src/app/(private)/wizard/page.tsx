import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function WizardPage() {
  return <PlaceholderPage title="Setup Wizard" description="Guided provisioning flow for new environments and guardrails." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Setup Wizard" }]} metrics={[{ label: "Current step", value: "3/6" }, { label: "Ready templates", value: "8" }, { label: "Provision time", value: "12 min" }]} />;
}
