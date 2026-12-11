"use client";

import { useQuery } from "@tanstack/react-query";
import { publicApi } from "@/api/public.api";

/**
 * React Query hook to fetch a public (unauthenticated) portfolio profile.
 * @param {string} userId
 */
export function usePublicProfile(userId) {
  return useQuery({
    queryKey: ["public-profile", userId],
    queryFn: () => publicApi.getPublicProfile(userId),
    enabled: Boolean(userId),
    staleTime: 0,
    refetchOnMount: "always",
    retry: 1,
  });
}
