/**
 * User detail
 *
 * Replica: sem equivalente direto no template - composicao coerente com cards e tabs do Signal
 * Fidelidade: MEDIA
 * Adaptações: detalhe dinamico derivado da lista de membros.
 */
import { notFound } from "next/navigation";
import { ShieldCheck, TimerReset, UserCog } from "lucide-react";

import {
  Avatar,
  Badge,
  Card,
  PageHeader,
  Progress,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared/components/ui";

import { findUserById } from "../mock-data";

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function UserDetailContent({ id }: { id: string }) {
  const user = findUserById(id);

  if (!user) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={user.name}
        description={user.bio}
        breadcrumbs={[
          { label: "Inicio", href: "/dashboard" },
          { label: "Team", href: "/users" },
          { label: user.name },
        ]}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-6">
          <Card>
            <Card.Content className="p-6 text-center">
              <Avatar size="lg" fallback={initials(user.name)} className="mx-auto" />
              <h2 className="mt-4 text-lg font-semibold">{user.name}</h2>
              <p className="text-sm text-ui-muted-foreground">{user.email}</p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                <Badge>{user.role}</Badge>
                <Badge variant={user.status === "Ativo" ? "success" : "secondary"}>{user.status}</Badge>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-ui-border pt-4">
                <div>
                  <div className="text-sm font-semibold">17</div>
                  <div className="text-uiXs uppercase tracking-widest text-ui-muted-foreground">deploys</div>
                </div>
                <div>
                  <div className="text-sm font-semibold">9</div>
                  <div className="text-uiXs uppercase tracking-widest text-ui-muted-foreground">alerts</div>
                </div>
                <div>
                  <div className="text-sm font-semibold">99%</div>
                  <div className="text-uiXs uppercase tracking-widest text-ui-muted-foreground">sla</div>
                </div>
              </div>
            </Card.Content>
          </Card>

          <Card>
            <Card.Header>
              <Card.Title>Operational score</Card.Title>
            </Card.Header>
            <Card.Content className="space-y-4">
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span>Incident response</span>
                  <span className="font-semibold">92%</span>
                </div>
                <Progress value={92} />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span>Runbook coverage</span>
                  <span className="font-semibold">76%</span>
                </div>
                <Progress value={76} />
              </div>
            </Card.Content>
          </Card>
        </aside>

        <main>
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="space-y-6">
              <Card>
                <Card.Header>
                  <Card.Title>Profile summary</Card.Title>
                  <Card.Description>Snapshot of permissions and team assignment.</Card.Description>
                </Card.Header>
                <Card.Content className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-ui-border p-4">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <UserCog className="size-4 text-ui-muted-foreground" />
                      Department
                    </div>
                    <p className="mt-2 text-sm text-ui-muted-foreground">{user.department}</p>
                  </div>
                  <div className="rounded-xl border border-ui-border p-4">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <TimerReset className="size-4 text-ui-muted-foreground" />
                      Last active
                    </div>
                    <p className="mt-2 text-sm text-ui-muted-foreground">
                      {new Intl.DateTimeFormat("pt-BR", { dateStyle: "medium", timeStyle: "short" }).format(
                        new Date(user.lastActive),
                      )}
                    </p>
                  </div>
                </Card.Content>
              </Card>
            </TabsContent>
            <TabsContent value="activity" className="space-y-4">
              {[
                "Updated deployment approvals for production cluster.",
                "Acknowledged API latency alert for auth-service.",
                "Published runbook changes for incident escalation.",
              ].map((activity) => (
                <Card key={activity}>
                  <Card.Content className="p-4 text-sm text-ui-muted-foreground">{activity}</Card.Content>
                </Card>
              ))}
            </TabsContent>
            <TabsContent value="security">
              <Card>
                <Card.Header>
                  <Card.Title>Security posture</Card.Title>
                  <Card.Description>Presentation-only view of access safeguards.</Card.Description>
                </Card.Header>
                <Card.Content className="space-y-4">
                  <div className="flex items-center gap-3 rounded-xl border border-ui-border p-4">
                    <ShieldCheck className="size-5 text-ui-success" />
                    <div>
                      <p className="text-sm font-medium">MFA enabled</p>
                      <p className="text-sm text-ui-muted-foreground">Last verified on 21/07/2026.</p>
                    </div>
                  </div>
                </Card.Content>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
