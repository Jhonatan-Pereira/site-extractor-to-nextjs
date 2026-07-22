import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function InvoicesPage() {
  return <PlaceholderPage title="Invoices" description="Monthly statements and downloadable billing records." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Invoices" }]} metrics={[{ label: "Paid", value: "11" }, { label: "Overdue", value: "0" }, { label: "Pending", value: "1" }]} />;
}
