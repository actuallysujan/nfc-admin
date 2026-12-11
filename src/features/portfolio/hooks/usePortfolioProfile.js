"use client";

import { useQuery } from "@tanstack/react-query";
import { profileApi } from "@/api/profile.api";
import { AUTH_QUERY_KEYS } from "@/store/auth.constants";
import { useAuth } from "@/store/auth.context";

export function usePortfolioProfile() {
  const { user, isAuthenticated } = useAuth();

  const query = useQuery({
    queryKey: AUTH_QUERY_KEYS.profile,
    queryFn: profileApi.getOwnProfile,
    enabled: isAuthenticated,
    initialData: user || undefined,
    initialDataUpdatedAt: 0,
    staleTime: 0,
    refetchOnMount: "always",
  });

  const profile = query.data || user || null;

  return {
    profile,
    isLoading: query.isLoading && !profile,
    isFetching: query.isFetching,
    error: query.error,
    refetch: query.refetch,
  };
}
