/**
 * Status Page
 *
 * Replica: sites/signal-devops.dashboardpack.com/dashboard/status/index.html
 * Fidelidade: MEDIA
 * Adaptações: resumo concentrado em cards e barras de progresso.
 */
import { Globe2 } from "lucide-react";

import { Card, PageHeader, Progress } from "@/shared/components/ui";

export function StatusContent() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Status Page"
        description="Public-facing availability summary for the monitored platform."
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Status Page" }]}
      />

      <Card>
        <Card.Header>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-ui-accent p-2 text-ui-muted-foreground">
              <Globe2 className="size-4" />
            </div>
            <div>
              <Card.Title>All systems operational</Card.Title>
              <Card.Description>Updated 22/07/2026 00:00 BRT</Card.Description>
            </div>
          </div>
        </Card.Header>
        <Card.Content className="space-y-4">
          {[
            { name: "API Gateway", value: 99.99 },
            { name: "Deployments", value: 99.94 },
            { name: "Auth Platform", value: 99.91 },
            { name: "Observability", value: 99.82 },
          ].map((service) => (
            <div key={service.name} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>{service.name}</span>
                <span className="font-semibold">{service.value}%</span>
              </div>
              <Progress value={service.value} />
            </div>
          ))}
        </Card.Content>
      </Card>
    </div>
  );
}
