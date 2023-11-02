import { useLocation, Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

const LABELS: Record<string, string> = {
  analytics: "Analytics",
  users: "Users",
  settings: "Settings",
};

export default function Breadcrumb() {
  const { pathname } = useLocation();
  const segments = pathname.split("/").filter(Boolean);

  return (
    <nav className="flex items-center gap-1 text-sm text-gray-500">
      <Link to="/" className="flex items-center gap-1 hover:text-gray-700 transition-colors">
        <Home size={13} />
      </Link>
      {segments.map((seg, i) => (
        <span key={seg} className="flex items-center gap-1">
          <ChevronRight size={12} className="text-gray-300" />
          {i === segments.length - 1 ? (
            <span className="text-gray-800 font-medium">{LABELS[seg] ?? seg}</span>
          ) : (
            <Link
              to={"/" + segments.slice(0, i + 1).join("/")}
              className="hover:text-gray-700 transition-colors"
            >
              {LABELS[seg] ?? seg}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
