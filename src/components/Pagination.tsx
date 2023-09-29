import { ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";

interface Props {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, onPageChange }: Props) {
  const pages = Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
    if (totalPages <= 5) return i + 1;
    if (page <= 3) return i + 1;
    if (page >= totalPages - 2) return totalPages - 4 + i;
    return page - 2 + i;
  });

  return (
    <div className="flex items-center gap-1">
      <PageBtn
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        icon={<ChevronLeft size={14} />}
      />
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={clsx(
            "w-8 h-8 rounded-lg text-sm font-medium transition-colors",
            p === page
              ? "bg-primary-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
          )}
        >
          {p}
        </button>
      ))}
      <PageBtn
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        icon={<ChevronRight size={14} />}
      />
    </div>
  );
}

function PageBtn({ onClick, disabled, icon }: {
  onClick: () => void; disabled: boolean; icon: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
    >
      {icon}
    </button>
  );
}
