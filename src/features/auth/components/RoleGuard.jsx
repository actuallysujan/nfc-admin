"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ShieldCheck } from "lucide-react";
import { useAuth } from "@/store/auth.context";
import { getHomeRouteForRole } from "@/store/auth.constants";

export function RoleGuard({ allowedRoles = [], children }) {
  const router = useRouter();
  const { isChecking, isAuthenticated, role } = useAuth();

  const normalizedRole = (role || "").trim().toUpperCase();
  const normalizedAllowedRoles = allowedRoles.map((r) => r.trim().toUpperCase());

  const isAuthorized =
    isAuthenticated &&
    (normalizedAllowedRoles.length === 0 ||
      normalizedAllowedRoles.includes(normalizedRole));

  useEffect(() => {
    if (isChecking) return;

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    if (
      normalizedAllowedRoles.length > 0 &&
      !normalizedAllowedRoles.includes(normalizedRole)
    ) {
      router.replace(getHomeRouteForRole(normalizedRole));
    }
  }, [
    isChecking,
    isAuthenticated,
    normalizedRole,
    normalizedAllowedRoles,
    router,
  ]);

  if (isChecking) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-50 text-slate-600">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div className="flex items-center gap-2 text-sm font-medium">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Verifying session...</span>
        </div>
      </div>
    );
  }

  if (!isAuthorized) {
    return null;
  }

  return children;
}
