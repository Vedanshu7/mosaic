import { useState, useMemo } from "react";
import { generateChartData } from "@/lib/mock-data";
import RevenueChart from "@/components/RevenueChart";
import ScatterPlot from "@/components/ScatterPlot";
import KpiRadarChart from "@/components/RadarChart";
import {
  AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

const RANGES = [7, 14, 30, 90] as const;
type Range = (typeof RANGES)[number];
const PIE_COLORS = ["#3b82f6", "#818cf8", "#34d399", "#f59e0b"];
const TRAFFIC_SOURCES = [
  { name: "Organic", value: 42 },
  { name: "Direct", value: 28 },
  { name: "Referral", value: 18 },
  { name: "Social", value: 12 },
];

export default function Analytics() {
  const [range, setRange] = useState<Range>(30);
  const data = useMemo(() => generateChartData(range), [range]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <div className="flex rounded-lg border border-gray-200 overflow-hidden">
          {RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-4 py-1.5 text-sm font-medium transition-colors ${
                range === r ? "bg-primary-600 text-white" : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              {r}d
            </button>
          ))}
        </div>
      </div>

      <RevenueChart data={data} title="Revenue trend" />

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Sessions</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={data} margin={{ top: 4, right: 12, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="sessGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#9ca3af" }} tickLine={false} axisLine={false} interval={Math.floor(data.length / 5)} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb" }} />
              <Area type="monotone" dataKey="sessions" stroke="#818cf8" fill="url(#sessGrad)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Traffic Sources</h3>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie data={TRAFFIC_SOURCES} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {TRAFFIC_SOURCES.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v) => `${v}%`} contentStyle={{ borderRadius: "8px" }} />
              </PieChart>
            </ResponsiveContainer>
            <ul className="space-y-2">
              {TRAFFIC_SOURCES.map((s, i) => (
                <li key={s.name} className="flex items-center gap-2 text-sm">
                  <span className="w-3 h-3 rounded-full" style={{ background: PIE_COLORS[i] }} />
                  <span className="text-gray-600">{s.name}</span>
                  <span className="font-semibold text-gray-800 ml-auto">{s.value}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <ScatterPlot />
        <KpiRadarChart />
      </div>
    </div>
  );
}
