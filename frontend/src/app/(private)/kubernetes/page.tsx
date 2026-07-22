import { PlaceholderPage } from "@/modules/examples/common/placeholder-page";

export default function KubernetesPage() {
  return <PlaceholderPage title="Kubernetes" description="Control-plane health, workloads and rollout posture for clusters." breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Kubernetes" }]} metrics={[{ label: "Clusters", value: "6" }, { label: "Deployments", value: "128" }, { label: "Unschedulable pods", value: "3" }]} />;
}
