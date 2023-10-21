import {
  RadarChart as ReRadar, Radar, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, ResponsiveContainer, Tooltip,
} from "recharts";

const KPI_DATA = [
  { subject: "Revenue", A: 120, B: 110, fullMark: 150 },
  { subject: "Users", A: 98, B: 130, fullMark: 150 },
  { subject: "Sessions", A: 86, B: 130, fullMark: 150 },
  { subject: "Conversion", A: 99, B: 100, fullMark: 150 },
  { subject: "Retention", A: 85, B: 90, fullMark: 150 },
  { subject: "NPS", A: 65, B: 85, fullMark: 150 },
];

export default function KpiRadarChart() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">KPI vs Target</h3>
      <ResponsiveContainer width="100%" height={260}>
        <ReRadar data={KPI_DATA} cx="50%" cy="50%" outerRadius={90}>
          <PolarGrid stroke="#f0f0f0" />
          <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "#6b7280" }} />
          <PolarRadiusAxis angle={90} domain={[0, 150]} tick={false} axisLine={false} />
          <Radar name="Actual" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
          <Radar name="Target" dataKey="B" stroke="#34d399" fill="#34d399" fillOpacity={0.2} />
          <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb" }} />
        </ReRadar>
      </ResponsiveContainer>
    </div>
  );
}
