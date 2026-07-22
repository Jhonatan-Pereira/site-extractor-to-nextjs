/**
 * Auth layout
 *
 * Replica: sem equivalente direto no template - layout split coerente com a linguagem visual Signal
 * Fidelidade: DEFAULT
 * Adaptações: ilustração vetorial substituida por paines informativos.
 */
import type { ReactNode } from "react";
import { Activity, GitBranch, ShieldCheck } from "lucide-react";

import { Card } from "@/shared/components/ui";

import { authMarketing } from "./mock-data";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-ui-background">
      <div className="grid min-h-screen lg:grid-cols-2">
        <aside className="hidden border-r border-ui-border bg-ui-card/60 lg:flex lg:flex-col lg:justify-between lg:p-12">
          <div>
            <p className="text-sm font-semibold tracking-[0.22em] text-ui-muted-foreground uppercase">
              {authMarketing.eyebrow}
            </p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight">{authMarketing.title}</h1>
            <p className="mt-4 max-w-lg text-base text-ui-muted-foreground">
              {authMarketing.description}
            </p>
          </div>
          <div className="grid gap-4">
            {[
              { icon: Activity, title: "Live operations", description: "Follow traffic, incidents and uptime from one place." },
              { icon: GitBranch, title: "Deployment context", description: "Keep recent releases and rollbacks within reach." },
              { icon: ShieldCheck, title: "Secure collaboration", description: "Shared access controls for engineering and support." },
            ].map((item) => (
              <Card key={item.title}>
                <Card.Content className="flex items-start gap-3 p-5">
                  <div className="rounded-lg bg-ui-accent p-2 text-ui-muted-foreground">
                    <item.icon className="size-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="mt-1 text-sm text-ui-muted-foreground">{item.description}</p>
                  </div>
                </Card.Content>
              </Card>
            ))}
          </div>
        </aside>
        <main className="flex items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-md">{children}</div>
        </main>
      </div>
    </div>
  );
}
