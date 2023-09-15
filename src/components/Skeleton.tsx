import clsx from "clsx";

interface Props {
  className?: string;
  variant?: "text" | "block" | "circle";
}

export default function Skeleton({ className, variant = "block" }: Props) {
  return (
    <div
      className={clsx(
        "animate-pulse bg-gray-200",
        variant === "circle" && "rounded-full",
        variant === "text" && "rounded h-4",
        variant === "block" && "rounded-lg",
        className
      )}
    />
  );
}

export function MetricCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <Skeleton variant="text" className="w-28 mb-3" />
      <Skeleton className="h-9 w-36 mb-3" />
      <Skeleton variant="text" className="w-24" />
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <Skeleton variant="text" className="w-40 mb-4" />
      <Skeleton className="h-56 w-full" />
    </div>
  );
}
