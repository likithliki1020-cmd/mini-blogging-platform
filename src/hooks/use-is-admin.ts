"use client";

import { useSession } from "./use-session";

export function useIsAdmin(): boolean {
  const { session } = useSession();
  return (session?.user as { role?: string } | undefined)?.role === "admin";
}