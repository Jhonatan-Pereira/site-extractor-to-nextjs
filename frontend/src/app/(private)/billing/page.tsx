import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function BillingPage() {
  return <PlaceholderPage title="Cloud Billing" description="Consolidated invoices, subscriptions and payment methods." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Cloud Billing" }]} metrics={[{ label: "Open balance", value: "R$ 18.240" }, { label: "Next invoice", value: "31/07/2026" }, { label: "Payment method", value: "Corporate card" }]} />;
}
