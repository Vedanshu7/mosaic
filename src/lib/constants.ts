export const APP_NAME = "Mosaic";
export const APP_VERSION = "1.0.0";

export const CHART_COLORS = {
  primary: "#3b82f6",
  secondary: "#818cf8",
  success: "#34d399",
  warning: "#f59e0b",
  danger: "#ef4444",
} as const;

export const PAGE_SIZES = [5, 10, 25, 50] as const;

export const DATE_FORMAT = {
  display: "MMM d, yyyy",
  short: "MMM d",
  iso: "yyyy-MM-dd",
} as const;
