"use client";

import { api }       from "@/trpc/react";
import { StatsCard } from "@/components/dashboard/stats-card";

export function AdminStatCards() {
  const { data } = api.admin.getActivityReport.useQuery();
  if (!data) return null;

  const { stats } = data;
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      <StatsCard label="Total Users"     value={stats.totalUsers}     icon="Users"        />
      <StatsCard label="Total Posts"     value={stats.totalBlogs}     icon="FileText"     />
      <StatsCard label="Published"       value={stats.totalPublished} icon="BookOpen"     />
      <StatsCard label="Comments"        value={stats.totalComments}  icon="MessageSquare"/>
      <StatsCard label="Likes"           value={stats.totalLikes}     icon="Heart"        />
    </div>
  );
}