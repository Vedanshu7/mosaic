export interface Metric {
  id: string;
  label: string;
  value: number;
  change: number;
  changeType: "increase" | "decrease" | "neutral";
  unit?: string;
}

export interface ChartDataPoint {
  date: string;
  revenue: number;
  sessions: number;
  conversions: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
  status: "active" | "inactive";
  joinedAt: string;
  lastActive: string;
  avatar?: string;
}

export interface Activity {
  id: string;
  type: "signup" | "purchase" | "login" | "export";
  user: string;
  timestamp: string;
  meta?: Record<string, unknown>;
}

export interface ApiResponse<T> {
  data: T;
  total?: number;
  page?: number;
  pageSize?: number;
}
