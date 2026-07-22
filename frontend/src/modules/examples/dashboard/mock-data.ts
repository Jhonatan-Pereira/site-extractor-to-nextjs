/**
 * Dashboard mock data
 *
 * Replica: sites/signal-devops.dashboardpack.com/dashboard/index.html
 * Fidelidade: ALTA
 * Adaptações: dados de graficos serializados em mocks deterministicos.
 */
export type DashboardStat = {
  label: string;
  value: string;
  delta: string;
  direction: "up" | "down";
  meta: string;
};

export type MonthlyTrafficPoint = {
  month: string;
  requests: number;
  errors: number;
};

export type ServiceMixPoint = {
  name: string;
  value: number;
};

export type DeploymentEvent = {
  id: string;
  service: string;
  version: string;
  commit: string;
  author: string;
  when: string;
  status: "Success" | "Rolling" | "Failed";
};

export type MetricBar = {
  label: string;
  value: string;
  progress: number;
  tone: "success" | "warning" | "destructive";
};

export type IncidentItem = {
  id: string;
  title: string;
  severity: "Critical" | "Warning" | "Info";
  when: string;
};

export const dashboardStats: DashboardStat[] = [
  { label: "Requests / min", value: "284,392", delta: "+24.7%", direction: "up", meta: "vs. ultima hora" },
  { label: "Active Sessions", value: "42,847", delta: "+12.3%", direction: "up", meta: "usuarios online" },
  { label: "Error Rate", value: "0.32%", delta: "-5.2%", direction: "down", meta: "queda consistente" },
  { label: "Avg. Response", value: "142ms", delta: "+8.1%", direction: "up", meta: "SLA global" },
];

export const monthlyTraffic: MonthlyTrafficPoint[] = [
  { month: "Jan", requests: 182000, errors: 610 },
  { month: "Fev", requests: 194000, errors: 580 },
  { month: "Mar", requests: 205000, errors: 640 },
  { month: "Abr", requests: 221000, errors: 602 },
  { month: "Mai", requests: 233000, errors: 575 },
  { month: "Jun", requests: 247000, errors: 566 },
  { month: "Jul", requests: 255000, errors: 594 },
  { month: "Ago", requests: 263000, errors: 612 },
  { month: "Set", requests: 271000, errors: 553 },
  { month: "Out", requests: 279000, errors: 541 },
  { month: "Nov", requests: 281000, errors: 529 },
  { month: "Dez", requests: 284392, errors: 497 },
];

export const serviceMix: ServiceMixPoint[] = [
  { name: "Compute", value: 36 },
  { name: "Network", value: 24 },
  { name: "Storage", value: 18 },
  { name: "Observability", value: 12 },
  { name: "Security", value: 10 },
];

export const deploymentEvents: DeploymentEvent[] = [
  { id: "dep-01", service: "api-gateway", version: "v2.14.0", commit: "a3f8c21", author: "Alex Chen", when: "2 min ago", status: "Success" },
  { id: "dep-02", service: "auth-service", version: "v1.8.3", commit: "b7d4e09", author: "Jordan Park", when: "8 min ago", status: "Rolling" },
  { id: "dep-03", service: "payment-processor", version: "v3.2.1", commit: "c1e5f42", author: "Sam Rivera", when: "15 min ago", status: "Success" },
  { id: "dep-04", service: "notification-svc", version: "v1.4.0", commit: "d9a0b73", author: "Morgan Liu", when: "32 min ago", status: "Failed" },
  { id: "dep-05", service: "user-service", version: "v2.9.7", commit: "e4c6d18", author: "Taylor Kim", when: "1 hr ago", status: "Success" },
];

export const healthMetrics: MetricBar[] = [
  { label: "Uptime", value: "99.8%", progress: 99.8, tone: "success" },
  { label: "Avg Latency", value: "142ms", progress: 28.4, tone: "warning" },
  { label: "Server Load", value: "84%", progress: 84, tone: "warning" },
  { label: "Deploy Rate", value: "94%", progress: 94, tone: "success" },
];

export const incidents: IncidentItem[] = [
  { id: "inc-01", title: "DB Connection Pool Exhausted", severity: "Critical", when: "12 min ago" },
  { id: "inc-02", title: "SSL Certificate Expiring", severity: "Warning", when: "28 min ago" },
  { id: "inc-03", title: "High Memory Usage", severity: "Warning", when: "1 hr ago" },
  { id: "inc-04", title: "Scheduled Maintenance", severity: "Info", when: "2 hr ago" },
  { id: "inc-05", title: "API Rate Limit Approaching", severity: "Info", when: "3 hr ago" },
];
