interface FunnelStep {
  label: string;
  value: number;
  color: string;
}

const STEPS: FunnelStep[] = [
  { label: "Visitors", value: 10000, color: "#3b82f6" },
  { label: "Signups", value: 4200, color: "#818cf8" },
  { label: "Activated", value: 2800, color: "#34d399" },
  { label: "Paid", value: 840, color: "#f59e0b" },
  { label: "Retained", value: 520, color: "#ec4899" },
];

export default function FunnelChart() {
  const max = STEPS[0].value;
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Conversion Funnel</h3>
      <div className="space-y-2">
        {STEPS.map((step, i) => {
          const width = (step.value / max) * 100;
          const prev = i > 0 ? STEPS[i-1].value : step.value;
          const dropoff = i > 0 ? ((prev - step.value) / prev * 100).toFixed(0) : null;
          return (
            <div key={step.label}>
              <div className="flex items-center justify-between mb-1 text-xs">
                <span className="text-gray-600 font-medium">{step.label}</span>
                <span className="text-gray-800 font-semibold">
                  {step.value.toLocaleString()}
                  {dropoff && <span className="ml-2 text-red-400">-{dropoff}%</span>}
                </span>
              </div>
              <div className="h-8 bg-gray-100 rounded-md overflow-hidden">
                <div
                  className="h-full rounded-md transition-all duration-500"
                  style={{ width: `${width}%`, background: step.color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
