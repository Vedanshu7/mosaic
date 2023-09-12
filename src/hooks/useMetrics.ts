import { useQuery } from "@tanstack/react-query";
import { MOCK_METRICS } from "@/lib/mock-data";
import type { Metric } from "@/types";

async function fetchMetrics(): Promise<Metric[]> {
  await new Promise((r) => setTimeout(r, 300));
  return MOCK_METRICS;
}

export function useMetrics() {
  return useQuery({ queryKey: ["metrics"], queryFn: fetchMetrics });
}
