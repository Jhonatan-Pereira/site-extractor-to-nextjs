import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function CalendarPage() {
  return <PlaceholderPage title="On-Call Schedule" description="Escalas, manutencoes e janelas operacionais compartilhadas." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "On-Call Schedule" }]} metrics={[{ label: "Shifts this week", value: "14" }, { label: "Pending swaps", value: "1" }, { label: "Maintenances", value: "3" }]} />;
}
