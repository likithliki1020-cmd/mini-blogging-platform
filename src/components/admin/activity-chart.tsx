"use client";

import { api } from "@/trpc/react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid,
} from "recharts";
import { formatDate } from "@/lib/utils";

export function ActivityChart() {
  const { data } = api.admin.getActivityReport.useQuery();
  if (!data) return null;

  const chartData = data.recentBlogs.map((b) => ({
    name  : formatDate(b.createdAt, { month: "short", day: "numeric" }),
    views : b.views,
  }));

  return (
    <div className="border border-border bg-card p-6">
      <p className="section-label mb-1">Recent Post Views</p>
      <p
        className="mb-6 text-lg font-bold"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Last 10 Published Posts
      </p>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
          <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
          <Tooltip
            contentStyle={{
              background  : "hsl(var(--card))",
              border      : "1px solid hsl(var(--border))",
              borderRadius: 0,
              fontSize    : 12,
            }}
          />
          <Bar dataKey="views" fill="hsl(var(--primary))" radius={0} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}