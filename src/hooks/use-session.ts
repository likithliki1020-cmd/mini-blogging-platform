"use client";

import { authClient } from "@/server/better-auth/client";

export function useSession() {
  const { data: session, isPending, error } = authClient.useSession();
  return { session, isLoading: isPending, error };
}