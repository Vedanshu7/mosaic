import { useQuery } from "@tanstack/react-query";
import { MOCK_USERS } from "@/lib/mock-data";
import type { User } from "@/types";

async function fetchUsers(): Promise<User[]> {
  await new Promise((r) => setTimeout(r, 250));
  return MOCK_USERS;
}

export function useUsers() {
  return useQuery({ queryKey: ["users"], queryFn: fetchUsers });
}
