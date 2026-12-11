"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Eye,
  KeyRound,
  Loader2,
  LogOut,
  RefreshCw,
  UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/store/auth.context";
import { useAdminUsers } from "@/features/admin/hooks/useAdminUsers";
import { DashboardStats } from "@/features/admin/components/DashboardStats";
import { UserGrowthChart } from "@/features/admin/components/UserGrowthChart";
import { UsersTable } from "@/features/admin/components/UsersTable";
import { RegisterUserDialog } from "@/features/admin/components/RegisterUserDialog";
import { ChangePasswordDialog } from "@/features/admin/components/ChangePasswordDialog";
import { extractApiErrorMessage } from "@/api/client";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isSuperAdmin, logout } = useAuth();
  const [registerOpen, setRegisterOpen] = useState(false);
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
  const [passwordTargetUser, setPasswordTargetUser] = useState(null);

  const {
    users,
    isLoading,
    isFetching,
    error,
    refetch,
    registerUser,
    isRegistering,
    toggleUserStatus,
    isTogglingStatus,
    toggleUserRole,
    isTogglingRole,
    deleteUser,
    isDeletingUser,
    resetUserPassword,
    isResettingPassword,
    changeOwnPassword,
    isChangingOwnPassword,
  } = useAdminUsers();

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  const isMutating =
    isTogglingStatus ||
    isTogglingRole ||
    isDeletingUser ||
    isResettingPassword ||
    isChangingOwnPassword;

  const openOwnPasswordDialog = () => {
    setPasswordTargetUser(null);
    setPasswordDialogOpen(true);
  };

  const openResetPasswordDialog = (target) => {
    setPasswordTargetUser(target);
    setPasswordDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* PAGE HEADER */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#07131F]">
              Dashboard Overview
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Welcome back, {user?.name || "Admin"}! Manage your live NFC accounts and portfolios.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              disabled={isFetching}
              className="border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
            >
              <RefreshCw
                className={`mr-2 h-4 w-4 text-[#07131F] ${isFetching ? "animate-spin" : ""}`}
              />
              Refresh
            </Button>

            {isSuperAdmin && (
              <>
                <Button
                  size="sm"
                  onClick={() => setRegisterOpen(true)}
                  className="bg-[#07131F] font-semibold text-white shadow-xs hover:bg-[#0d2136]"
                >
                  <UserPlus className="mr-2 h-4 w-4" />
                  Add User
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={openOwnPasswordDialog}
                  className="border-slate-200 bg-white text-slate-700 hover:bg-slate-100 hover:text-[#07131F]"
                >
                  <KeyRound className="mr-2 h-4 w-4 text-[#07131F]" />
                  Change Password
                </Button>
              </>
            )}

            <Link
              href="/profile"
              className="inline-flex h-8 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 shadow-xs transition-colors hover:bg-slate-100 hover:text-[#07131F]"
            >
              <Eye className="h-4 w-4 text-[#07131F]" />
              View Profile
            </Link>

            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
            >
              <LogOut className="mr-2 h-4 w-4 text-[#07131F]" />
              Logout
            </Button>
          </div>
        </div>

        {/* LOADING STATE */}
        {isLoading ? (
          <div className="flex min-h-[360px] flex-col items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white">
            <Loader2 className="h-7 w-7 animate-spin text-[#07131F]" />
            <p className="text-sm font-medium text-slate-500">
              Loading live platform data...
            </p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-red-200 bg-red-50/70 p-8 text-center">
            <AlertCircle className="h-8 w-8 text-red-600" />
            <div>
              <p className="font-semibold text-red-900">
                Unable to load dashboard data
              </p>
              <p className="mt-1 text-sm text-red-700">
                {extractApiErrorMessage(error, "Failed to fetch users from server.")}
              </p>
            </div>
            <Button variant="outline" onClick={() => refetch()}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
          </div>
        ) : (
          <>
            {/* REAL STATS CARDS */}
            <DashboardStats users={users} />

            {/* REAL GROWTH CHART + QUICK ACTIONS */}
            <div className="grid gap-5 lg:grid-cols-3">
              <UserGrowthChart users={users} />

              <Card className="border-slate-200 bg-white shadow-sm">
                <CardHeader>
                  <CardTitle className="text-[#07131F]">Quick Actions</CardTitle>
                  <p className="text-sm text-slate-500">
                    Manage your NFC platform
                  </p>
                </CardHeader>

                <CardContent className="space-y-3">
                  {isSuperAdmin && (
                    <Button
                      className="w-full justify-start bg-[#07131F] font-semibold text-white shadow-xs hover:bg-[#0d2136]"
                      onClick={() => setRegisterOpen(true)}
                    >
                      <UserPlus className="mr-2 h-4 w-4" />
                      Register New User
                    </Button>
                  )}

                  <Button
                    variant="outline"
                    className="w-full justify-start border-slate-200 text-slate-700 hover:bg-[#07131F]/5 hover:text-[#07131F]"
                    onClick={() => router.push("/profile")}
                  >
                    <Eye className="mr-2 h-4 w-4 text-[#07131F]" />
                    View My Portfolio
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full justify-start border-slate-200 text-slate-700 hover:bg-[#07131F]/5 hover:text-[#07131F]"
                    onClick={() => router.push("/profile/edit")}
                  >
                    Edit My Profile
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full justify-start border-slate-200 text-slate-700 hover:bg-[#07131F]/5 hover:text-[#07131F]"
                    onClick={() => refetch()}
                    disabled={isFetching}
                  >
                    <RefreshCw
                      className={`mr-2 h-4 w-4 text-[#07131F] ${isFetching ? "animate-spin" : ""}`}
                    />
                    Sync Live Users
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* REAL USERS TABLE */}
            <UsersTable
              users={users}
              currentUserId={user?.userId}
              isSuperAdmin={isSuperAdmin}
              isBusy={isMutating}
              onToggleStatus={toggleUserStatus}
              onToggleRole={toggleUserRole}
              onResetPassword={openResetPasswordDialog}
              onDeleteUser={deleteUser}
            />
          </>
        )}
      </div>

      {isSuperAdmin && (
        <>
          <RegisterUserDialog
            open={registerOpen}
            onOpenChange={setRegisterOpen}
            onSubmit={registerUser}
            isSubmitting={isRegistering}
          />

          <ChangePasswordDialog
            open={passwordDialogOpen}
            onOpenChange={setPasswordDialogOpen}
            targetUser={passwordTargetUser}
            onResetUserPassword={resetUserPassword}
            onChangeOwnPassword={changeOwnPassword}
            isSubmitting={isResettingPassword || isChangingOwnPassword}
          />
        </>
      )}
    </div>
  );
}
