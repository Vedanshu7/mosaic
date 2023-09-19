import { Inbox } from "lucide-react";

interface Props {
  title?: string;
  description?: string;
  action?: { label: string; onClick: () => void };
}

export default function EmptyState({
  title = "No data",
  description = "Nothing to show here yet.",
  action,
}: Props) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center">
      <Inbox size={40} className="text-gray-300 mb-3" />
      <p className="text-sm font-semibold text-gray-600">{title}</p>
      <p className="text-xs text-gray-400 mt-1 max-w-xs">{description}</p>
      {action && (
        <button
          onClick={action.onClick}
          className="mt-4 px-4 py-1.5 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
