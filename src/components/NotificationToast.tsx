import { X, Info, CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import clsx from "clsx";
import type { Notification } from "@/hooks/useNotifications";

const ICONS = {
  info: { icon: Info, cls: "text-blue-500" },
  success: { icon: CheckCircle, cls: "text-green-500" },
  warning: { icon: AlertTriangle, cls: "text-amber-500" },
  error: { icon: XCircle, cls: "text-red-500" },
};

interface Props {
  notifications: Notification[];
  onDismiss: (id: string) => void;
}

export default function NotificationToast({ notifications, onDismiss }: Props) {
  return (
    <div className="fixed bottom-4 right-4 space-y-2 z-50">
      {notifications.map((n) => {
        const { icon: Icon, cls } = ICONS[n.type];
        return (
          <div
            key={n.id}
            className="flex items-start gap-3 bg-white border border-gray-200 rounded-xl shadow-lg p-4 w-80"
          >
            <Icon size={16} className={clsx("mt-0.5 shrink-0", cls)} />
            <p className="flex-1 text-sm text-gray-700">{n.message}</p>
            <button onClick={() => onDismiss(n.id)} className="text-gray-400 hover:text-gray-600">
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
