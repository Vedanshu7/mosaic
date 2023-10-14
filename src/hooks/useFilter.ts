import { useState, useMemo } from "react";

interface Options<T> {
  data: T[];
  searchKeys: (keyof T)[];
  initialPage?: number;
  pageSize?: number;
}

export function useFilter<T>({ data, searchKeys, initialPage = 1, pageSize = 10 }: Options<T>) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(initialPage);

  const filtered = useMemo(() => {
    if (!search.trim()) return data;
    const q = search.toLowerCase();
    return data.filter((item) =>
      searchKeys.some((k) => String(item[k]).toLowerCase().includes(q))
    );
  }, [data, search, searchKeys]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  return {
    search,
    setSearch: (v: string) => { setSearch(v); setPage(1); },
    page: safePage,
    setPage,
    totalPages,
    filtered,
    paginated,
  };
}
