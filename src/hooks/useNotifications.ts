import { useState, useCallback } from "react";

export interface Notification {
  id: string;
  type: "info" | "success" | "warning" | "error";
  message: string;
  dismissedAt?: number;
}

let _id = 0;

export function useNotifications() {
  const [items, setItems] = useState<Notification[]>([]);

  const push = useCallback((
    message: string,
    type: Notification["type"] = "info"
  ) => {
    const id = String(++_id);
    setItems((prev) => [...prev, { id, type, message }]);
    setTimeout(() => dismiss(id), 4000);
  }, []);

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return { notifications: items, push, dismiss };
}
