import { LineChart, Line, ResponsiveContainer, Tooltip } from "recharts";

interface Props {
  data: number[];
  color?: string;
  width?: number;
  height?: number;
}

export default function Sparkline({
  data,
  color = "#3b82f6",
  width = 80,
  height = 32,
}: Props) {
  const chartData = data.map((v, i) => ({ i, v }));
  return (
    <ResponsiveContainer width={width} height={height}>
      <LineChart data={chartData}>
        <Line type="monotone" dataKey="v" stroke={color} strokeWidth={1.5} dot={false} />
        <Tooltip
          content={() => null}
          cursor={{ stroke: color, strokeWidth: 1, strokeDasharray: "3 3" }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
