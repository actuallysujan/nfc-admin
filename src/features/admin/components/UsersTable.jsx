"use client";

import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  KeyRound,
  MoreHorizontal,
  Power,
  Search,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export function UsersTable({
  users = [],
  currentUserId,
  isSuperAdmin,
  isBusy,
  onToggleStatus,
  onToggleRole,
  onResetPassword,
  onDeleteUser,
}) {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((item) => {
      const matchesRole = roleFilter === "ALL" || item.role === roleFilter;
      if (!matchesRole) return false;
      if (!q) return true;
      return `${item.name} ${item.lastName} ${item.email} ${item.role} ${item.currentPosition}`
        .toLowerCase()
        .includes(q);
    });
  }, [users, search, roleFilter]);

  return (
    <Card className="border-slate-200 bg-white shadow-sm">
      <CardHeader>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <CardTitle className="text-[#07131F]">All Accounts ({filteredUsers.length})</CardTitle>
            <p className="mt-1 text-sm text-slate-500">
              Live directory of registered users, admins, and NFC portfolio holders
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <select
              aria-label="Filter by role"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="h-9 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-[#07131F]"
            >
              <option value="ALL">All Roles</option>
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
              <option value="SUPER_ADMIN">SUPER_ADMIN</option>
            </select>

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#07131F]/50" />
              <Input
                placeholder="Search name, email, role..."
                className="border-slate-200 bg-slate-50/40 pl-9 focus-visible:border-[#07131F] focus-visible:ring-[#07131F]/20"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-slate-500">
                <th className="px-4 py-3 font-medium">User</th>
                <th className="px-4 py-3 font-medium">Position</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Joined</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((item) => {
                const isSelf = item.userId === currentUserId;
                const isTargetSuperAdmin = item.role === "SUPER_ADMIN";
                const displayName =
                  [item.name, item.lastName].filter(Boolean).join(" ") || "Unnamed";

                return (
                  <tr
                    key={item.userId}
                    className="border-b border-slate-100 last:border-0 hover:bg-[#07131F]/[0.03]"
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#07131F]/10 text-xs font-semibold text-[#07131F]">
                          {item.profileImage ? (
                            <img
                              src={item.profileImage}
                              alt={displayName}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            getInitials(displayName) || "U"
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-slate-900">
                            {displayName}
                            {isSelf && (
                              <span className="ml-1.5 text-xs font-normal text-slate-400">
                                (You)
                              </span>
                            )}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {item.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 text-slate-600">
                      {item.currentPosition || (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>

                    <td className="px-4 py-3.5">
                      <Badge
                        variant={
                          isTargetSuperAdmin ? "default" : "secondary"
                        }
                      >
                        {item.role.replace("_", " ")}
                      </Badge>
                    </td>

                    <td className="px-4 py-3.5">
                      <Badge
                        variant={item.isActive ? "default" : "secondary"}
                        className={
                          item.isActive
                            ? "bg-emerald-600 text-white hover:bg-emerald-600"
                            : "bg-slate-200 text-slate-600"
                        }
                      >
                        {item.status}
                      </Badge>
                    </td>

                    <td className="px-4 py-3.5 text-xs text-slate-500">
                      {item.joinDate}
                    </td>

                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center justify-end gap-1">
                        <a
                          href={`/u/${item.userId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Open public portfolio"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>

                        {!isSelf && !isTargetSuperAdmin && (
                          <DropdownMenu>
                            <DropdownMenuTrigger
                              render={
                                <Button
                                  variant="ghost"
                                  size="icon-sm"
                                  disabled={isBusy}
                                  aria-label="User actions"
                                />
                              }
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </DropdownMenuTrigger>

                            <DropdownMenuContent align="end" className="w-44">
                              <DropdownMenuItem
                                onClick={() =>
                                  onToggleStatus({
                                    userId: item.userId,
                                    isActive: item.isActive,
                                  })
                                }
                              >
                                <Power className="mr-2 h-4 w-4" />
                                {item.isActive ? "Deactivate" : "Activate"}
                              </DropdownMenuItem>

                              {isSuperAdmin && (
                                <>
                                  <DropdownMenuItem
                                    onClick={() =>
                                      onToggleRole({
                                        userId: item.userId,
                                        currentRole: item.role,
                                      })
                                    }
                                  >
                                    {item.role === "ADMIN" ? (
                                      <>
                                        <ArrowDown className="mr-2 h-4 w-4" />
                                        Demote to User
                                      </>
                                    ) : (
                                      <>
                                        <ArrowUp className="mr-2 h-4 w-4" />
                                        Promote to Admin
                                      </>
                                    )}
                                  </DropdownMenuItem>

                                  <DropdownMenuItem
                                    onClick={() => onResetPassword?.(item)}
                                  >
                                    <KeyRound className="mr-2 h-4 w-4" />
                                    Reset Password
                                  </DropdownMenuItem>
                                </>
                              )}

                              <DropdownMenuSeparator />

                              <DropdownMenuItem
                                className="text-red-600 focus:text-red-600"
                                onClick={() => {
                                  if (
                                    window.confirm(
                                      `Delete ${displayName}? This cannot be undone.`
                                    )
                                  ) {
                                    onDeleteUser(item.userId);
                                  }
                                }}
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete Account
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-slate-500">
                    No matching accounts found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
