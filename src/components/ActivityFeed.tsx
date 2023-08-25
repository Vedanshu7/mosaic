import { ShoppingCart, UserPlus, LogIn, Download } from "lucide-react";
import { formatDistanceToNow, parseISO } from "date-fns";
import type { Activity } from "@/types";

const ICONS = {
  signup: { icon: UserPlus, color: "bg-green-100 text-green-600" },
  purchase: { icon: ShoppingCart, color: "bg-blue-100 text-blue-600" },
  login: { icon: LogIn, color: "bg-gray-100 text-gray-600" },
  export: { icon: Download, color: "bg-purple-100 text-purple-600" },
};

const LABELS = {
  signup: "signed up",
  purchase: "made a purchase",
  login: "logged in",
  export: "exported data",
};

interface Props { activities: Activity[]; }

export default function ActivityFeed({ activities }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Recent Activity</h3>
      <ul className="space-y-4">
        {activities.map((a) => {
          const { icon: Icon, color } = ICONS[a.type];
          return (
            <li key={a.id} className="flex items-start gap-3">
              <div className={`p-2 rounded-lg ${color} shrink-0`}>
                <Icon size={14} />
              </div>
              <div className="min-w-0">
                <p className="text-sm text-gray-800">
                  <span className="font-medium">{a.user}</span>{" "}
                  {LABELS[a.type]}
                  {a.meta?.amount ? ` · $${a.meta.amount}` : ""}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {formatDistanceToNow(parseISO(a.timestamp), { addSuffix: true })}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
