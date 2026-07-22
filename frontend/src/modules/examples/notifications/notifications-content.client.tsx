"use client";

/**
 * Notifications
 *
 * Replica: sites/signal-devops.dashboardpack.com/dashboard/notifications/index.html
 * Fidelidade: ALTA
 * Adaptações: filtro local no client para demonstracao dos estados.
 */
import { CheckCheck, Rocket, Settings2, TriangleAlert, Users } from "lucide-react";
import { useMemo, useState } from "react";

import {
  Badge,
  Button,
  Card,
  NotificationItem,
  PageHeader,
} from "@/shared/components/ui";

import { type NotificationFilter, notifications } from "./mock-data";

function toneIcon(tone: "primary" | "warning" | "secondary") {
  if (tone === "primary") return <Rocket className="size-4" />;
  if (tone === "warning") return <TriangleAlert className="size-4" />;
  return tone === "secondary" ? <Users className="size-4" /> : <Settings2 className="size-4" />;
}

export function NotificationsContent() {
  const [filter, setFilter] = useState<NotificationFilter>("all");

  const filtered = useMemo(() => {
    if (filter === "unread") return notifications.filter((item) => item.unread);
    if (filter === "read") return notifications.filter((item) => !item.unread);
    return notifications;
  }, [filter]);

  const unreadCount = notifications.filter((item) => item.unread).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        description="Stay up to date with your latest alerts and messages."
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Alerts" }]}
        action={
          <Button variant="outline" size="sm" leftIcon={<CheckCheck className="size-4" />}>
            Mark all as read
          </Button>
        }
      />

      <Card>
        <Card.Header className="flex flex-row items-center justify-between gap-4 pb-4">
          <div className="flex items-center gap-2">
            <Card.Title>All Notifications</Card.Title>
            <Badge variant="primary">{unreadCount} unread</Badge>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-ui-muted p-0.5">
            {(["all", "unread", "read"] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-all ${
                  filter === value
                    ? "bg-ui-card text-ui-foreground shadow-uiSm"
                    : "text-ui-muted-foreground hover:text-ui-foreground"
                }`}
              >
                {value}
              </button>
            ))}
          </div>
        </Card.Header>
        <Card.Content className="space-y-0 pt-0">
          {filtered.map((item) => (
            <NotificationItem
              key={item.id}
              unread={item.unread}
              title={item.title}
              description={item.description}
              time={item.time}
              icon={toneIcon(item.tone)}
              className={item.unread ? "bg-ui-primary/[0.03]" : undefined}
            />
          ))}
        </Card.Content>
      </Card>
    </div>
  );
}
