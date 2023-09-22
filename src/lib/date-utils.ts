import { startOfDay, endOfDay, subDays, format, differenceInDays } from "date-fns";

export interface DateRange {
  from: Date;
  to: Date;
}

export const PRESETS = {
  "7d": { label: "Last 7 days", days: 7 },
  "14d": { label: "Last 14 days", days: 14 },
  "30d": { label: "Last 30 days", days: 30 },
  "90d": { label: "Last 90 days", days: 90 },
} as const;

export type PresetKey = keyof typeof PRESETS;

export function presetToRange(key: PresetKey): DateRange {
  const today = new Date();
  return {
    from: startOfDay(subDays(today, PRESETS[key].days - 1)),
    to: endOfDay(today),
  };
}

export function formatRange(range: DateRange): string {
  return `${format(range.from, "MMM d")} – ${format(range.to, "MMM d, yyyy")}`;
}

export function rangeDays(range: DateRange): number {
  return differenceInDays(range.to, range.from) + 1;
}
