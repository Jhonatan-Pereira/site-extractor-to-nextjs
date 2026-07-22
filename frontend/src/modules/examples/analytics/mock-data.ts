/**
 * Analytics mock data
 *
 * Replica: sites/signal-devops.dashboardpack.com/dashboard/analytics/index.html
 * Fidelidade: ALTA
 * Adaptações: copy e escala mantidas em ingles como no template.
 */
export type AnalyticsStat = {
  label: string;
  value: string;
  delta: string;
  direction: "up" | "down";
};

export type AnalyticsPoint = {
  month: string;
  views: number;
  unique: number;
};

export type PageRow = {
  id: string;
  page: string;
  views: string;
  unique: string;
  bounce: string;
};

export type CountryRow = {
  name: string;
  visitors: string;
  percent: number;
};

export const analyticsStats: AnalyticsStat[] = [
  { label: "Page Views", value: "284,392", delta: "+24.7%", direction: "up" },
  { label: "Unique Visitors", value: "42,847", delta: "+12.3%", direction: "up" },
  { label: "Bounce Rate", value: "32.4%", delta: "-5.2%", direction: "down" },
  { label: "Avg. Session", value: "4m 32s", delta: "+8.1%", direction: "up" },
];

export const analyticsSeries: AnalyticsPoint[] = [
  { month: "Jan", views: 182000, unique: 29000 },
  { month: "Feb", views: 191000, unique: 30400 },
  { month: "Mar", views: 204000, unique: 31500 },
  { month: "Apr", views: 217000, unique: 32700 },
  { month: "May", views: 231000, unique: 35100 },
  { month: "Jun", views: 243000, unique: 37200 },
  { month: "Jul", views: 251000, unique: 38900 },
  { month: "Aug", views: 263000, unique: 40100 },
  { month: "Sep", views: 270000, unique: 41400 },
  { month: "Oct", views: 276000, unique: 42100 },
  { month: "Nov", views: 281000, unique: 42800 },
  { month: "Dec", views: 284392, unique: 42847 },
];

export const costByCategory = [
  { name: "Compute", value: 35 },
  { name: "Storage", value: 22 },
  { name: "Network", value: 18 },
  { name: "Monitoring", value: 15 },
  { name: "Security", value: 10 },
];

export const topPages: PageRow[] = [
  { id: "p1", page: "/api/v2/servers", views: "12,847", unique: "8,392", bounce: "28%" },
  { id: "p2", page: "/api/v2/deployments", views: "9,234", unique: "6,128", bounce: "31%" },
  { id: "p3", page: "/dashboard/metrics", views: "8,456", unique: "5,843", bounce: "24%" },
  { id: "p4", page: "/docs/getting-started", views: "7,123", unique: "4,891", bounce: "18%" },
  { id: "p5", page: "/api/v2/incidents", views: "5,892", unique: "3,746", bounce: "35%" },
];

export const topCountries: CountryRow[] = [
  { name: "United States", visitors: "12,847", percent: 30 },
  { name: "United Kingdom", visitors: "6,423", percent: 15 },
  { name: "Germany", visitors: "5,134", percent: 12 },
  { name: "Canada", visitors: "3,847", percent: 9 },
  { name: "France", visitors: "2,983", percent: 7 },
  { name: "Australia", visitors: "2,561", percent: 6 },
];
