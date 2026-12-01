"use client";

import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function buildMonthlyRegistrations(users = []) {
  const countsByMonth = new Map();

  users.forEach((user) => {
    const rawDate = user.joinDate;
    if (!rawDate || rawDate === "N/A") return;

    const monthKey = rawDate.slice(0, 7); // YYYY-MM
    if (!/^\d{4}-\d{2}$/.test(monthKey)) return;

    countsByMonth.set(monthKey, (countsByMonth.get(monthKey) || 0) + 1);
  });

  const sortedKeys = Array.from(countsByMonth.keys()).sort();

  return sortedKeys.map((key) => {
    const [year, month] = key.split("-");
    const date = new Date(Number(year), Number(month) - 1, 1);
    const label = date.toLocaleDateString("en-US", {
      month: "short",
      year: "2-digit",
    });
    return {
      month: label,
      users: countsByMonth.get(key) || 0,
    };
  });
}

export function UserGrowthChart({ users = [] }) {
  const chartData = useMemo(() => buildMonthlyRegistrations(users), [users]);

  return (
    <Card className="border-slate-200 bg-white shadow-sm lg:col-span-2">
      <CardHeader>
        <CardTitle className="text-[#07131F]">User Registrations</CardTitle>
        <p className="text-sm text-slate-500">
          Monthly account signups from live database records
        </p>
      </CardHeader>

      <CardContent>
        {chartData.length === 0 ? (
          <div className="flex h-[280px] items-center justify-center rounded-lg border border-dashed border-slate-200 text-sm text-slate-500">
            No registration dates available yet.
          </div>
        ) : (
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="userGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#07131F" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#07131F" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="users"
                  name="Users"
                  stroke="#07131F"
                  strokeWidth={2.5}
                  fill="url(#userGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
