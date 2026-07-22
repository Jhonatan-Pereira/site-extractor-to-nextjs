/**
 * Placeholder page
 *
 * Replica: sem equivalente direto no template - fallback coerente para rotas do menu
 * Fidelidade: DEFAULT
 * Adaptações: usa EmptyState e cards de contexto enquanto a rota nao tem composicao propria.
 */
import type { ReactNode } from "react";

import { Card, EmptyState, PageHeader } from "@/shared/components/ui";

type PlaceholderMetric = {
  label: string;
  value: string;
};

export interface PlaceholderPageProps {
  title: string;
  description: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  emptyTitle?: string;
  emptyDescription?: string;
  metrics?: PlaceholderMetric[];
  aside?: ReactNode;
}

export function PlaceholderPage({
  title,
  description,
  breadcrumbs,
  emptyTitle = "Em construcao",
  emptyDescription = "Esta area do dashboard foi preparada para receber o fluxo real do seu produto.",
  metrics = [],
  aside,
}: PlaceholderPageProps) {
  return (
    <div className="space-y-6">
      <PageHeader title={title} description={description} breadcrumbs={breadcrumbs} />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card>
          <Card.Header>
            <Card.Title>{title}</Card.Title>
            <Card.Description>{description}</Card.Description>
          </Card.Header>
          <Card.Content>
            <EmptyState title={emptyTitle} description={emptyDescription} />
          </Card.Content>
        </Card>
        <div className="space-y-6">
          {metrics.length ? (
            <Card>
              <Card.Header>
                <Card.Title>Snapshot</Card.Title>
                <Card.Description>Indicadores de apoio desta rota.</Card.Description>
              </Card.Header>
              <Card.Content className="space-y-4">
                {metrics.map((metric) => (
                  <div key={metric.label} className="flex items-center justify-between gap-3">
                    <span className="text-sm text-ui-muted-foreground">{metric.label}</span>
                    <span className="text-sm font-semibold">{metric.value}</span>
                  </div>
                ))}
              </Card.Content>
            </Card>
          ) : null}
          {aside}
        </div>
      </div>
    </div>
  );
}
