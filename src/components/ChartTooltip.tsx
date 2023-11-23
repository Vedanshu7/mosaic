import { TooltipProps } from "recharts";
import { ValueType, NameType } from "recharts/types/component/DefaultTooltipContent";

interface Props extends TooltipProps<ValueType, NameType> {
  formatter?: (value: number, name: string) => string;
}

export default function ChartTooltip({ active, payload, label, formatter }: Props) {
  if (!active || !payload?.length) return null;

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-3 text-sm min-w-[120px]">
      <p className="text-xs text-gray-500 mb-2 font-medium">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: entry.color }}
            />
            <span className="text-gray-600 capitalize">{entry.name}</span>
          </span>
          <span className="font-semibold text-gray-800">
            {formatter
              ? formatter(entry.value as number, entry.name as string)
              : String(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
}
