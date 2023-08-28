import MetricCard from "@/components/MetricCard";
import RevenueChart from "@/components/RevenueChart";
import SessionsChart from "@/components/SessionsChart";
import ActivityFeed from "@/components/ActivityFeed";
import { MOCK_METRICS, MOCK_ACTIVITY, generateChartData } from "@/lib/mock-data";
import { useMemo } from "react";

export default function Dashboard() {
  const chartData = useMemo(() => generateChartData(30), []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Welcome back, Vedanshu</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {MOCK_METRICS.map((m) => (
          <MetricCard key={m.id} metric={m} />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <RevenueChart data={chartData} />
        </div>
        <SessionsChart data={chartData} />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <ConversionTable data={chartData.slice(-7)} />
        </div>
        <ActivityFeed activities={MOCK_ACTIVITY} />
      </div>
    </div>
  );
}

function ConversionTable({ data }: { data: { date: string; conversions: number; sessions: number }[] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Last 7 Days Conversions</h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-gray-500 uppercase tracking-wider border-b border-gray-100">
            <th className="pb-2">Date</th>
            <th className="pb-2">Sessions</th>
            <th className="pb-2">Conversions</th>
            <th className="pb-2">Rate</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {data.map((row) => (
            <tr key={row.date} className="hover:bg-gray-50">
              <td className="py-2.5 font-medium text-gray-700">{row.date}</td>
              <td className="py-2.5 text-gray-600">{row.sessions.toLocaleString()}</td>
              <td className="py-2.5 text-gray-600">{row.conversions}</td>
              <td className="py-2.5 text-primary-600 font-medium">
                {((row.conversions / row.sessions) * 100).toFixed(1)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
