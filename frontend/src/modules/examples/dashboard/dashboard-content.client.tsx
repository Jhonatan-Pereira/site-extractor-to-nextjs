"use client";

/**
 * Dashboard
 *
 * Replica: sites/signal-devops.dashboardpack.com/dashboard/index.html
 * Fidelidade: ALTA
 * Adaptações:
 *   - grid de availability compacto substitui o heatmap original.
 *   - linha temporal e distribuicao usam os charts compartilhados da app.
 */
import {
  Activity,
  AlertTriangle,
  Boxes,
  CheckCircle2,
  Clock3,
  GitBranch,
  ServerCog,
  TerminalSquare,
  XCircle,
} from "lucide-react";

import {
  AreaChart,
  ChartContainer,
  DonutChart,
} from "@/shared/components/charts";
import {
  Badge,
  Card,
  PageHeader,
  Progress,
  StatCard,
} from "@/shared/components/ui";

import {
  dashboardStats,
  deploymentEvents,
  healthMetrics,
  incidents,
  monthlyTraffic,
  serviceMix,
} from "./mock-data";

const statIcons = [ServerCog, Activity, AlertTriangle, Clock3];

function badgeVariant(status: "Success" | "Rolling" | "Failed") {
  if (status === "Success") return "success";
  if (status === "Rolling") return "warning";
  return "destructive";
}

function incidentVariant(severity: "Critical" | "Warning" | "Info") {
  if (severity === "Critical") return "destructive";
  if (severity === "Warning") return "warning";
  return "secondary";
}

function StatusIcon({ status }: { status: "Success" | "Rolling" | "Failed" }) {
  if (status === "Success") return <CheckCircle2 className="size-4 text-ui-success" />;
  if (status === "Rolling") return <Clock3 className="size-4 text-ui-warning" />;
  return <XCircle className="size-4 text-ui-destructive" />;
}

export function DashboardContent() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Monitoramento em tempo real da sua operacao, inspirado no dashboard principal do template Signal."
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Dashboard" }]}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat, index) => {
          const Icon = statIcons[index];
          return (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              icon={<Icon className="size-4" />}
              meta={stat.meta}
              delta={{ value: stat.delta, direction: stat.direction }}
            />
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <ChartContainer
          className="xl:col-span-8"
          title="Page Views Over Time"
          description="Monthly visitor traffic trends"
        >
          <AreaChart
            data={monthlyTraffic}
            xKey="month"
            series={[
              { key: "requests", label: "Requests" },
              { key: "errors", label: "Errors" },
            ]}
            variant="simple"
            height={300}
          />
        </ChartContainer>
        <ChartContainer
          className="xl:col-span-4"
          title="Cost by Category"
          description="Distribution across infrastructure services"
        >
          <DonutChart
            data={serviceMix}
            centerLabel="services"
            centerValue="100%"
            height={300}
            showLegend
          />
        </ChartContainer>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Card className="xl:col-span-6">
          <Card.Header className="pb-2">
            <div className="flex items-center justify-between gap-4">
              <div>
                <Card.Title>Deployment Pipeline</Card.Title>
                <Card.Description>Latest deployments across services</Card.Description>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-ui-muted-foreground">
                <GitBranch className="size-3.5" />
                <span>5 recent</span>
              </div>
            </div>
          </Card.Header>
          <Card.Content className="pt-0">
            <div className="relative ml-3 border-l-2 border-ui-border">
              {deploymentEvents.map((event, index) => (
                <div
                  key={event.id}
                  className={index === deploymentEvents.length - 1 ? "relative pl-6" : "relative pl-6 pb-6"}
                >
                  <div className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-ui-background bg-ui-success" />
                  <div className="rounded-lg border border-ui-border/50 bg-ui-muted/20 p-3 transition-colors hover:bg-ui-muted/40">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <StatusIcon status={event.status} />
                        <span className="font-mono text-sm font-bold">{event.service}</span>
                      </div>
                      <Badge variant={badgeVariant(event.status)} size="compact">
                        {event.status}
                      </Badge>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ui-muted-foreground">
                      <Badge size="compact">{event.version}</Badge>
                      <span className="font-mono text-[11px]">{event.commit}</span>
                      <span>{event.author}</span>
                      <span className="ml-auto">{event.when}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card.Content>
        </Card>

        <Card className="xl:col-span-3">
          <Card.Header className="pb-2">
            <Card.Title>Key Metrics</Card.Title>
            <Card.Description>Performance indicators</Card.Description>
          </Card.Header>
          <Card.Content className="space-y-5 pt-0">
            {healthMetrics.map((metric) => (
              <div key={metric.label} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{metric.label}</span>
                  <span className="font-mono text-sm font-bold">{metric.value}</span>
                </div>
                <Progress value={metric.progress} />
              </div>
            ))}
          </Card.Content>
        </Card>

        <Card className="xl:col-span-3">
          <Card.Header className="pb-2">
            <Card.Title>Active Incidents</Card.Title>
            <Card.Description>Issues requiring attention</Card.Description>
          </Card.Header>
          <Card.Content className="space-y-0 pt-0">
            {incidents.map((incident, index) => (
              <div
                key={incident.id}
                className={`flex gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-ui-muted/30 ${
                  index < incidents.length - 1 ? "border-b border-ui-border/50" : ""
                }`}
              >
                <div className="mt-1 shrink-0">
                  <div className="h-2.5 w-2.5 rounded-full bg-ui-destructive" />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="font-mono text-sm font-medium leading-snug">{incident.title}</p>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={incidentVariant(incident.severity)} size="compact">
                      {incident.severity}
                    </Badge>
                    <span className="text-[11px] text-ui-muted-foreground">{incident.when}</span>
                  </div>
                </div>
              </div>
            ))}
          </Card.Content>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Card className="xl:col-span-8">
          <Card.Header>
            <Card.Title>Cluster Availability Grid</Card.Title>
            <Card.Description>Heatmap simplificado do parque atual.</Card.Description>
          </Card.Header>
          <Card.Content>
            <div className="grid grid-cols-6 gap-2 sm:grid-cols-8 lg:grid-cols-12">
              {Array.from({ length: 36 }, (_, index) => {
                const tone =
                  index % 17 === 0 ? "bg-ui-destructive" : index % 9 === 0 ? "bg-ui-warning" : "bg-ui-success";
                return <div key={index} className={`h-6 rounded-sm ${tone}`} />;
              })}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-ui-muted-foreground">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-ui-success" />
                <span>28 Healthy</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-ui-warning" />
                <span>7 Degraded</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-ui-destructive" />
                <span>1 Down</span>
              </div>
            </div>
          </Card.Content>
        </Card>
        <Card className="xl:col-span-4">
          <Card.Header>
            <Card.Title>Operational Notes</Card.Title>
            <Card.Description>Resumo manual dos principais sinais.</Card.Description>
          </Card.Header>
          <Card.Content className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-ui-accent p-2 text-ui-muted-foreground">
                <Boxes className="size-4" />
              </div>
              <div>
                <p className="text-sm font-medium">Inventory synced</p>
                <p className="text-sm text-ui-muted-foreground">
                  312 containers e 48 nodes reconciliados com sucesso no ultimo ciclo.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-ui-accent p-2 text-ui-muted-foreground">
                <TerminalSquare className="size-4" />
              </div>
              <div>
                <p className="text-sm font-medium">Rollback ready</p>
                <p className="text-sm text-ui-muted-foreground">
                  Runbooks e artefatos do ultimo deploy estao prontos para reversao imediata.
                </p>
              </div>
            </div>
          </Card.Content>
        </Card>
      </div>
    </div>
  );
}
