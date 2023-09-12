import { useQuery } from "@tanstack/react-query";
import { generateChartData } from "@/lib/mock-data";
import type { ChartDataPoint } from "@/types";

async function fetchChartData(days: number): Promise<ChartDataPoint[]> {
  await new Promise((r) => setTimeout(r, 200));
  return generateChartData(days);
}

export function useChartData(days = 30) {
  return useQuery({
    queryKey: ["chart-data", days],
    queryFn: () => fetchChartData(days),
    staleTime: 5 * 60 * 1000,
  });
}
