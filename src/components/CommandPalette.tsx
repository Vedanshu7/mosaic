import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search, LayoutDashboard, BarChart3, Users, Settings } from "lucide-react";
import clsx from "clsx";

const COMMANDS = [
  { id: "dashboard", label: "Go to Dashboard", to: "/", icon: LayoutDashboard },
  { id: "analytics", label: "Go to Analytics", to: "/analytics", icon: BarChart3 },
  { id: "users", label: "Go to Users", to: "/users", icon: Users },
  { id: "settings", label: "Go to Settings", to: "/settings", icon: Settings },
];

interface Props { open: boolean; onClose: () => void; }

export default function CommandPalette({ open, onClose }: Props) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = COMMANDS.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (open) { setQuery(""); setSelected(0); inputRef.current?.focus(); }
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") setSelected((s) => Math.min(s + 1, filtered.length - 1));
      if (e.key === "ArrowUp") setSelected((s) => Math.max(s - 1, 0));
      if (e.key === "Enter" && filtered[selected]) {
        navigate(filtered[selected].to); onClose();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, filtered, selected, navigate, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24">
      <div className="absolute inset-0 bg-black/20" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-2xl border border-gray-200 w-full max-w-md overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
          <Search size={16} className="text-gray-400 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelected(0); }}
            placeholder="Search commands..."
            className="flex-1 text-sm outline-none text-gray-700"
          />
        </div>
        <ul className="py-2 max-h-64 overflow-y-auto">
          {filtered.map((cmd, i) => {
            const Icon = cmd.icon;
            return (
              <li key={cmd.id}>
                <button
                  onClick={() => { navigate(cmd.to); onClose(); }}
                  className={clsx(
                    "w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left transition-colors",
                    i === selected ? "bg-primary-50 text-primary-700" : "text-gray-700 hover:bg-gray-50"
                  )}
                >
                  <Icon size={15} className="shrink-0 opacity-60" />
                  {cmd.label}
                </button>
              </li>
            );
          })}
          {!filtered.length && (
            <li className="px-4 py-3 text-sm text-gray-400 text-center">No results</li>
          )}
        </ul>
      </div>
    </div>
  );
}
