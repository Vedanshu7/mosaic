import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import clsx from "clsx";
import type { Metric } from "@/types";

interface Props { metric: Metric; }

export default function MetricCard({ metric }: Props) {
  const { label, value, change, changeType, unit } = metric;

  const TrendIcon = changeType === "increase" ? TrendingUp
    : changeType === "decrease" ? TrendingDown : Minus;

  const trendColor = changeType === "increase" ? "text-green-600"
    : changeType === "decrease" ? "text-red-500" : "text-gray-500";

  const formatted = unit === "$"
    ? `$${value.toLocaleString()}`
    : unit === "%"
    ? `${value}%`
    : value.toLocaleString();

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-sm transition-shadow">
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p className="mt-2 text-3xl font-bold text-gray-900">{formatted}</p>
      <div className={clsx("mt-3 flex items-center gap-1 text-sm font-medium", trendColor)}>
        <TrendIcon size={14} />
        <span>{Math.abs(change)}% vs last month</span>
      </div>
    </div>
  );
}
