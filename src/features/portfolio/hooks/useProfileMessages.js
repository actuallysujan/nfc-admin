"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { profileApi } from "@/api/profile.api";
import { extractApiErrorMessage } from "@/api/client";
import { useAuth } from "@/store/auth.context";

export const MESSAGES_QUERY_KEY = ["auth", "profile", "messages"];

export function useProfileMessages() {
  const { isAuthenticated } = useAuth();
  const queryClient = useQueryClient();

  const messagesQuery = useQuery({
    queryKey: MESSAGES_QUERY_KEY,
    queryFn: profileApi.getOwnMessages,
    enabled: isAuthenticated,
    staleTime: 30 * 1000,
  });

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: MESSAGES_QUERY_KEY });

  const markReadMutation = useMutation({
    mutationFn: profileApi.markMessageRead,
    onSuccess: () => invalidate(),
    onError: (err) =>
      toast.error(extractApiErrorMessage(err, "Failed to mark message read")),
  });

  const deleteMutation = useMutation({
    mutationFn: profileApi.deleteOwnMessage,
    onSuccess: () => {
      invalidate();
      toast.success("Message deleted");
    },
    onError: (err) =>
      toast.error(extractApiErrorMessage(err, "Failed to delete message")),
  });

  return {
    messages: messagesQuery.data || [],
    isLoading: messagesQuery.isLoading,
    refetch: messagesQuery.refetch,
    markAsRead: markReadMutation.mutateAsync,
    deleteMessage: deleteMutation.mutateAsync,
  };
}
