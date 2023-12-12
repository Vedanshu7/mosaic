import { useState, useMemo } from "react";

type Order = "asc" | "desc";

export function useSortable<T>(data: T[], defaultKey?: keyof T) {
  const [sortKey, setSortKey] = useState<keyof T | null>(defaultKey ?? null);
  const [order, setOrder] = useState<Order>("asc");

  const sorted = useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      const av = a[sortKey]; const bv = b[sortKey];
      if (av === bv) return 0;
      const cmp = av < bv ? -1 : 1;
      return order === "asc" ? cmp : -cmp;
    });
  }, [data, sortKey, order]);

  const toggle = (key: keyof T) => {
    if (sortKey === key) {
      setOrder((o) => (o === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key); setOrder("asc");
    }
  };

  const indicator = (key: keyof T) => {
    if (sortKey !== key) return null;
    return order === "asc" ? "↑" : "↓";
  };

  return { sorted, toggle, indicator, sortKey, order };
}
