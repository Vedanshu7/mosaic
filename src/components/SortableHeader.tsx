import clsx from "clsx";

interface Props {
  label: string;
  onClick: () => void;
  indicator: string | null;
  className?: string;
}

export default function SortableHeader({ label, onClick, indicator, className }: Props) {
  return (
    <th
      className={clsx(
        "px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer select-none hover:text-gray-700 transition-colors",
        className
      )}
      onClick={onClick}
    >
      <span className="inline-flex items-center gap-1">
        {label}
        {indicator && (
          <span className="text-primary-500 font-bold">{indicator}</span>
        )}
      </span>
    </th>
  );
}
