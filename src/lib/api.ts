import type { User, Metric, ChartDataPoint, Activity, ApiResponse } from "@/types";
import { MOCK_USERS, MOCK_METRICS, MOCK_ACTIVITY, generateChartData } from "./mock-data";

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const api = {
  metrics: {
    list: async (): Promise<Metric[]> => {
      await delay(300);
      return MOCK_METRICS;
    },
  },
  charts: {
    revenue: async (days = 30): Promise<ChartDataPoint[]> => {
      await delay(200);
      return generateChartData(days);
    },
  },
  users: {
    list: async (params?: { page?: number; pageSize?: number; search?: string }): Promise<ApiResponse<User[]>> => {
      await delay(250);
      const { page = 1, pageSize = 10, search = "" } = params ?? {};
      const filtered = search
        ? MOCK_USERS.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()))
        : MOCK_USERS;
      const data = filtered.slice((page - 1) * pageSize, page * pageSize);
      return { data, total: filtered.length, page, pageSize };
    },
    get: async (id: string): Promise<User | undefined> => {
      await delay(150);
      return MOCK_USERS.find((u) => u.id === id);
    },
  },
  activity: {
    list: async (): Promise<Activity[]> => {
      await delay(200);
      return MOCK_ACTIVITY;
    },
  },
};
