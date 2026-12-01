"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Eye, LayoutDashboard, LogOut, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RoleGuard } from "@/features/auth/components/RoleGuard";
import { ROLES } from "@/store/auth.constants";
import { useAuth } from "@/store/auth.context";
import { cn } from "cn";

const ADMIN_ALLOWED_ROLES = [ROLES.SUPER_ADMIN, ROLES.ADMIN];

function AdminShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, role, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="flex w-64 shrink-0 flex-col justify-between border-r border-slate-200 bg-white p-4 shadow-xs">
        <div className="space-y-6">
          <div className="flex items-center gap-2.5 px-2 pt-1">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#07131F] text-white shadow-sm">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold tracking-tight text-[#07131F]">
                NFC Admin
              </h2>
              {role && (
                <Badge className="mt-0.5 h-4 bg-[#07131F]/10 px-1.5 text-[10px] font-semibold text-[#07131F] hover:bg-[#07131F]/10">
                  {role.replace("_", " ")}
                </Badge>
              )}
            </div>
          </div>

          <nav className="space-y-1">
            <Link
              href="/admin/dashboard"
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                pathname === "/admin/dashboard"
                  ? "bg-[#07131F] text-white shadow-xs"
                  : "text-slate-600 hover:bg-[#07131F]/5 hover:text-[#07131F]"
              )}
            >
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </Link>

            <Link
              href="/profile"
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                pathname === "/profile"
                  ? "bg-[#07131F] text-white shadow-xs"
                  : "text-slate-600 hover:bg-[#07131F]/5 hover:text-[#07131F]"
              )}
            >
              <Eye className="h-4 w-4" />
              View Profile
            </Link>
          </nav>
        </div>

        <div className="space-y-3 border-t border-slate-200 pt-4">
          {user && (
            <div className="rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-2">
              <p className="truncate text-sm font-semibold text-[#07131F]">
                {user.name || "Admin"}
              </p>
              <p className="truncate text-xs text-slate-500">{user.email}</p>
            </div>
          )}

          <Button
            variant="ghost"
            onClick={handleLogout}
            className="w-full justify-start gap-2 text-slate-600 hover:text-destructive"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      <main className="flex-1 overflow-x-hidden">{children}</main>
    </div>
  );
}

export default function AdminLayout({ children }) {
  return (
    <RoleGuard allowedRoles={ADMIN_ALLOWED_ROLES}>
      <AdminShell>{children}</AdminShell>
    </RoleGuard>
  );
}
