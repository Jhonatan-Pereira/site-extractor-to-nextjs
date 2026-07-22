"use client";

/**
 * Analytics
 *
 * Replica: sites/signal-devops.dashboardpack.com/dashboard/analytics/index.html
 * Fidelidade: ALTA
 * Adaptações: date picker simplificado em trigger apresentacional.
 */
import { CalendarDays, Clock3, Eye, MousePointer, TrendingDown, TrendingUp, Users } from "lucide-react";
import { useState } from "react";

import { AreaChart, ChartContainer, DonutChart } from "@/shared/components/charts";
import {
  Badge,
  Button,
  Card,
  PageHeader,
  Progress,
  StatCard,
} from "@/shared/components/ui";

import {
  analyticsSeries,
  analyticsStats,
  costByCategory,
  topCountries,
  topPages,
} from "./mock-data";

const ranges = ["7d", "30d", "90d", "1y"] as const;
const icons = [Eye, Users, MousePointer, Clock3];

export function AnalyticsContent() {
  const [activeRange, setActiveRange] = useState<(typeof ranges)[number]>("90d");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Track your business performance and key metrics."
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Analytics" }]}
        action={
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded-lg bg-ui-muted p-0.5">
              {ranges.map((range) => (
                <button
                  key={range}
                  type="button"
                  onClick={() => setActiveRange(range)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                    activeRange === range
                      ? "bg-ui-card text-ui-foreground shadow-uiSm"
                      : "text-ui-muted-foreground hover:text-ui-foreground"
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
            <Button variant="outline" size="sm" leftIcon={<CalendarDays className="size-4" />}>
              Mar 7, 2026 - Jun 5, 2026
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {analyticsStats.map((stat, index) => {
          const Icon = icons[index];
          return (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              icon={<Icon className="size-5" />}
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
            data={analyticsSeries}
            xKey="month"
            series={[
              { key: "views", label: "Views" },
              { key: "unique", label: "Unique" },
            ]}
            height={300}
          />
        </ChartContainer>
        <ChartContainer
          className="xl:col-span-4"
          title="Cost by Category"
          description="Distribution across infrastructure services"
        >
          <DonutChart
            data={costByCategory}
            centerLabel="infra"
            centerValue="100%"
            height={300}
            showLegend
          />
        </ChartContainer>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <Card.Header className="pb-4">
            <Card.Title>Top Pages</Card.Title>
            <Card.Description>Most visited pages this period</Card.Description>
          </Card.Header>
          <Card.Content className="pt-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-ui-border">
                    <th className="pb-3 text-left text-xs font-medium text-ui-muted-foreground">Page</th>
                    <th className="pb-3 text-right text-xs font-medium text-ui-muted-foreground">Views</th>
                    <th className="pb-3 text-right text-xs font-medium text-ui-muted-foreground">Unique</th>
                    <th className="pb-3 text-right text-xs font-medium text-ui-muted-foreground">Bounce</th>
                  </tr>
                </thead>
                <tbody>
                  {topPages.map((row) => (
                    <tr key={row.id} className="border-b border-ui-border/50 last:border-0 hover:bg-ui-muted/30">
                      <td className="py-3 text-sm font-mono">{row.page}</td>
                      <td className="py-3 text-right text-sm font-semibold">{row.views}</td>
                      <td className="py-3 text-right text-sm text-ui-muted-foreground">{row.unique}</td>
                      <td className="py-3 text-right text-sm text-ui-muted-foreground">{row.bounce}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card.Content>
        </Card>

        <Card>
          <Card.Header className="pb-4">
            <Card.Title>Top Countries</Card.Title>
            <Card.Description>Where your visitors come from</Card.Description>
          </Card.Header>
          <Card.Content className="space-y-4 pt-0">
            {topCountries.map((country) => (
              <div key={country.name} className="flex items-center gap-4">
                <span className="w-28 text-sm font-medium">{country.name}</span>
                <div className="flex-1">
                  <Progress value={country.percent} />
                </div>
                <span className="w-16 text-right text-sm text-ui-muted-foreground">{country.visitors}</span>
                <span className="w-8 text-right text-xs text-ui-muted-foreground">{country.percent}%</span>
              </div>
            ))}
          </Card.Content>
        </Card>
      </div>

      <Card>
        <Card.Header>
          <Card.Title>Reading guide</Card.Title>
          <Card.Description>Resumo rapido da tendencia atual.</Card.Description>
        </Card.Header>
        <Card.Content className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-ui-border bg-ui-card p-4">
            <div className="flex items-center gap-2 text-sm font-medium">
              <TrendingUp className="size-4 text-ui-success" />
              Acquisition is growing
            </div>
            <p className="mt-2 text-sm text-ui-muted-foreground">
              Organic sessions and documentation traffic concentram o maior ganho no periodo ativo.
            </p>
          </div>
          <div className="rounded-xl border border-ui-border bg-ui-card p-4">
            <div className="flex items-center gap-2 text-sm font-medium">
              <TrendingDown className="size-4 text-ui-destructive" />
              Bounce remains under control
            </div>
            <p className="mt-2 text-sm text-ui-muted-foreground">
              As paginas tecnicas continuam com baixa rejeicao em comparacao com as rotas de incidentes.
            </p>
          </div>
          <div className="rounded-xl border border-ui-border bg-ui-card p-4">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Badge variant="secondary" size="compact">
                {activeRange}
              </Badge>
              Active comparison window
            </div>
            <p className="mt-2 text-sm text-ui-muted-foreground">
              O seletor de periodo replica a leitura rapida do template original em uma versao apresentacional.
            </p>
          </div>
        </Card.Content>
      </Card>
    </div>
  );
}
