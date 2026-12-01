"use client";

import { CreditCard, ShieldCheck, UserCheck, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function DashboardStats({ users = [] }) {
  const totalUsers = users.length;
  const activeUsers = users.filter((u) => u.isActive).length;
  const inactiveUsers = totalUsers - activeUsers;
  const adminCount = users.filter(
    (u) => u.role === "SUPER_ADMIN" || u.role === "ADMIN"
  ).length;
  const cardHolders = users.filter((u) => u.role === "USER").length;
  const activePercent =
    totalUsers > 0 ? Math.round((activeUsers / totalUsers) * 100) : 0;

  const cards = [
    {
      title: "Total Accounts",
      value: totalUsers,
      subtitle: `${cardHolders} standard user${cardHolders === 1 ? "" : "s"}`,
      icon: Users,
      accent: "bg-[#07131F]/10 text-[#07131F]",
    },
    {
      title: "Active Accounts",
      value: activeUsers,
      subtitle: `${activePercent}% active (${inactiveUsers} inactive)`,
      icon: UserCheck,
      accent: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "NFC Portfolios",
      value: users.filter((u) => u.isActive && u.role === "USER").length,
      subtitle: "Active public NFC profiles",
      icon: CreditCard,
      accent: "bg-[#07131F]/10 text-[#07131F]",
    },
    {
      title: "Admin Team",
      value: adminCount,
      subtitle: "Super Admins & Admins",
      icon: ShieldCheck,
      accent: "bg-slate-100 text-[#07131F]",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.title} className="border-slate-200 bg-white shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>
                <div className={`rounded-xl p-2.5 ${stat.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>

              <h2 className="mt-4 text-3xl font-bold text-[#07131F]">
                {stat.value}
              </h2>

              <p className="mt-2 text-xs text-slate-500">{stat.subtitle}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
