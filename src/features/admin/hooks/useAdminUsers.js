"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { adminApi } from "@/api/admin.api";
import { profileApi } from "@/api/profile.api";
import { extractApiErrorMessage } from "@/api/client";
import { useAuth } from "@/store/auth.context";

export const ADMIN_QUERY_KEYS = {
  users: ["admin", "users"],
};

export function useAdminUsers() {
  const { isAuthenticated, isSuperAdmin, isAdmin } = useAuth();
  const queryClient = useQueryClient();

  const usersQuery = useQuery({
    queryKey: ADMIN_QUERY_KEYS.users,
    queryFn: adminApi.getAllUsers,
    enabled: isAuthenticated && (isSuperAdmin || isAdmin),
    staleTime: 30 * 1000,
  });

  const invalidateUsers = () =>
    queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEYS.users });

  const registerMutation = useMutation({
    mutationFn: adminApi.registerUser,
    onSuccess: (res) => {
      invalidateUsers();
      toast.success(res.message || "User registered successfully");
    },
    onError: (err) => {
      toast.error(extractApiErrorMessage(err, "Failed to register user"));
    },
  });

  const toggleStatusMutation = useMutation({
    mutationFn: ({ userId, isActive }) =>
      isActive ? adminApi.deactivateUser(userId) : adminApi.activateUser(userId),
    onSuccess: (res) => {
      invalidateUsers();
      toast.success(res.message || "User status updated");
    },
    onError: (err) => {
      toast.error(extractApiErrorMessage(err, "Failed to update status"));
    },
  });

  const toggleRoleMutation = useMutation({
    mutationFn: ({ userId, currentRole }) =>
      currentRole === "ADMIN"
        ? adminApi.demoteToUser(userId)
        : adminApi.promoteToAdmin(userId),
    onSuccess: (res) => {
      invalidateUsers();
      toast.success(res.message || "User role updated");
    },
    onError: (err) => {
      toast.error(extractApiErrorMessage(err, "Failed to update role"));
    },
  });

  const deleteMutation = useMutation({
    mutationFn: adminApi.deleteUser,
    onSuccess: (res) => {
      invalidateUsers();
      toast.success(res.message || "User deleted");
    },
    onError: (err) => {
      toast.error(extractApiErrorMessage(err, "Failed to delete user"));
    },
  });

  const resetPasswordMutation = useMutation({
    mutationFn: adminApi.resetUserPassword,
    onSuccess: (res) => {
      toast.success(res.message || "User password reset successfully");
    },
    onError: (err) => {
      toast.error(extractApiErrorMessage(err, "Failed to reset user password"));
    },
  });

  const changeOwnPasswordMutation = useMutation({
    mutationFn: profileApi.changeOwnPassword,
    onSuccess: (res) => {
      toast.success(res.message || "Password changed successfully");
    },
    onError: (err) => {
      toast.error(extractApiErrorMessage(err, "Failed to change password"));
    },
  });

  const users = usersQuery.data?.users || [];

  return {
    users,
    totalCount: usersQuery.data?.count ?? users.length,
    isLoading: usersQuery.isLoading,
    isFetching: usersQuery.isFetching,
    error: usersQuery.error,
    refetch: usersQuery.refetch,

    registerUser: registerMutation.mutateAsync,
    isRegistering: registerMutation.isPending,

    toggleUserStatus: toggleStatusMutation.mutateAsync,
    isTogglingStatus: toggleStatusMutation.isPending,

    toggleUserRole: toggleRoleMutation.mutateAsync,
    isTogglingRole: toggleRoleMutation.isPending,

    deleteUser: deleteMutation.mutateAsync,
    isDeletingUser: deleteMutation.isPending,

    resetUserPassword: resetPasswordMutation.mutateAsync,
    isResettingPassword: resetPasswordMutation.isPending,

    changeOwnPassword: changeOwnPasswordMutation.mutateAsync,
    isChangingOwnPassword: changeOwnPasswordMutation.isPending,
  };
}
