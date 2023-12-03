import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ZAxis,
} from "recharts";
import { useMemo } from "react";

function generateScatterData(n = 40) {
  return Array.from({ length: n }, () => ({
    sessions: Math.floor(500 + Math.random() * 2000),
    revenue: Math.floor(200 + Math.random() * 8000),
    size: Math.floor(20 + Math.random() * 60),
  }));
}

export default function ScatterPlot() {
  const data = useMemo(() => generateScatterData(), []);
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Sessions vs Revenue</h3>
      <ResponsiveContainer width="100%" height={240}>
        <ScatterChart margin={{ top: 4, right: 12, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="sessions" name="Sessions" tick={{ fontSize: 11, fill: "#9ca3af" }} tickLine={false} axisLine={false} />
          <YAxis dataKey="revenue" name="Revenue" tickFormatter={(v) => `$${v}`} tick={{ fontSize: 11, fill: "#9ca3af" }} tickLine={false} axisLine={false} />
          <ZAxis dataKey="size" range={[20, 60]} />
          <Tooltip
            cursor={{ strokeDasharray: "3 3" }}
            formatter={(v, name) => [name === "revenue" ? `$${v}` : v, name]}
            contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb" }}
          />
          <Scatter data={data} fill="#3b82f6" fillOpacity={0.7} />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
