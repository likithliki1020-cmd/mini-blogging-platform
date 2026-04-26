import type { Metadata } from "next";
import { Suspense } from "react";

import { api, HydrateClient } from "@/trpc/server";
import { BlogTable }  from "@/components/dashboard/blog-table";
import { StatsCard }  from "@/components/dashboard/stats-card";
import { PageHeader } from "@/components/shared/page-header";
import { Skeleton }   from "@/components/ui/skeleton";
import { getSession } from "@/server/better-auth/server";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const session = await getSession();

  // Prefetch both in parallel
  void api.blog.getMyStats.prefetch();
  void api.blog.getMyBlogs.prefetch({ page: 1, limit: 20 });

  return (
    <HydrateClient>
      <PageHeader
        label="Dashboard"
        title={`Welcome, ${session?.user.name?.split(" ")[0] ?? "Writer"}`}
        subtitle="Manage your posts, drafts, and account."
      />

      <Suspense
        fallback={
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-28 rounded-none" />
            ))}
          </div>
        }
      >
        <DashboardStats />
      </Suspense>

      <div className="mt-10">
        <Suspense fallback={<Skeleton className="h-64 w-full rounded-none" />}>
          <BlogTable />
        </Suspense>
      </div>
    </HydrateClient>
  );
}

async function DashboardStats() {
  // Single DB query with SQL aggregation — always accurate regardless of post count
  const stats = await api.blog.getMyStats();

  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-3">
      <StatsCard label="Published Posts" value={stats.published}  icon="BookOpen" />
      <StatsCard label="Drafts"          value={stats.drafts}     icon="FileText"  />
      <StatsCard label="Total Views"     value={stats.totalViews} icon="Eye"       />
    </div>
  );
}