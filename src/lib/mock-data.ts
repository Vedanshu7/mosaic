import { ChartDataPoint, Metric, User, Activity } from "@/types";
import { subDays, format } from "date-fns";

export function generateChartData(days = 30): ChartDataPoint[] {
  return Array.from({ length: days }, (_, i) => {
    const date = subDays(new Date(), days - 1 - i);
    return {
      date: format(date, "MMM dd"),
      revenue: Math.floor(3000 + Math.random() * 5000 + i * 80),
      sessions: Math.floor(1200 + Math.random() * 800 + i * 20),
      conversions: Math.floor(80 + Math.random() * 60 + i * 2),
    };
  });
}

export const MOCK_METRICS: Metric[] = [
  { id: "revenue", label: "Total Revenue", value: 142580, change: 12.5, changeType: "increase", unit: "$" },
  { id: "users", label: "Active Users", value: 8432, change: 3.2, changeType: "increase" },
  { id: "sessions", label: "Sessions", value: 24891, change: -1.8, changeType: "decrease" },
  { id: "conversion", label: "Conversion Rate", value: 3.24, change: 0.4, changeType: "increase", unit: "%" },
];

export const MOCK_USERS: User[] = [
  { id: "1", name: "Alice Chen", email: "alice@example.com", role: "admin", status: "active", joinedAt: "2023-01-15", lastActive: "2023-08-08" },
  { id: "2", name: "Bob Patel", email: "bob@example.com", role: "editor", status: "active", joinedAt: "2023-02-20", lastActive: "2023-08-07" },
  { id: "3", name: "Carol Smith", email: "carol@example.com", role: "viewer", status: "inactive", joinedAt: "2023-03-10", lastActive: "2023-07-30" },
  { id: "4", name: "David Kim", email: "david@example.com", role: "editor", status: "active", joinedAt: "2023-04-05", lastActive: "2023-08-08" },
  { id: "5", name: "Eva Torres", email: "eva@example.com", role: "viewer", status: "active", joinedAt: "2023-05-18", lastActive: "2023-08-06" },
];

export const MOCK_ACTIVITY: Activity[] = [
  { id: "a1", type: "signup", user: "Charlie Brown", timestamp: "2023-08-08T09:12:00Z" },
  { id: "a2", type: "purchase", user: "Alice Chen", timestamp: "2023-08-08T08:45:00Z", meta: { amount: 299 } },
  { id: "a3", type: "export", user: "David Kim", timestamp: "2023-08-07T17:30:00Z" },
  { id: "a4", type: "login", user: "Eva Torres", timestamp: "2023-08-07T14:20:00Z" },
  { id: "a5", type: "signup", user: "Frank Moore", timestamp: "2023-08-07T11:00:00Z" },
];
