/**
 * Notifications mock data
 *
 * Replica: sites/signal-devops.dashboardpack.com/dashboard/notifications/index.html
 * Fidelidade: ALTA
 * Adaptações: eventos do template adaptados para o composite NotificationItem.
 */
export type NotificationFilter = "all" | "unread" | "read";

export type AppNotification = {
  id: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  tone: "primary" | "warning" | "secondary";
};

export const notifications: AppNotification[] = [
  { id: "n1", title: "New order received", description: "Emma Wilson placed order ORD-7891 for $299.00", time: "2 min ago", unread: true, tone: "primary" },
  { id: "n2", title: "Payment processed", description: "Payment of $1,499.00 from Sofia Garcia confirmed", time: "15 min ago", unread: true, tone: "warning" },
  { id: "n3", title: "New customer signup", description: "James Chen created an account", time: "1 hour ago", unread: true, tone: "secondary" },
  { id: "n4", title: "Order shipped", description: "ORD-7889 has been shipped to Sofia Garcia", time: "2 hours ago", unread: false, tone: "primary" },
  { id: "n5", title: "System update", description: "Dashboard v2.1 has been deployed successfully", time: "3 hours ago", unread: false, tone: "secondary" },
  { id: "n6", title: "Payment failed", description: "Payment attempt for ORD-7888 from Alex Thompson failed", time: "4 hours ago", unread: true, tone: "warning" },
  { id: "n7", title: "New review", description: "Maria Santos left a 5-star review: \"Excellent product!\"", time: "5 hours ago", unread: false, tone: "secondary" },
  { id: "n8", title: "Subscription renewed", description: "Team Plan for James Chen renewed for another month", time: "6 hours ago", unread: false, tone: "warning" },
];
