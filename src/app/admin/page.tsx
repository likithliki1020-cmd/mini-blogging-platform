import type { Metadata } from "next";
import { Suspense } from "react";

import { api, HydrateClient } from "@/trpc/server";
import { AdminStatCards }  from "@/components/admin/admin-stat-cards";
import { ActivityChart }   from "@/components/admin/activity-chart";
import { PageHeader }      from "@/components/shared/page-header";
import { Skeleton }        from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminOverviewPage() {
  void api.admin.getActivityReport.prefetch();

  return (
    <HydrateClient>
      <PageHeader
        label="Admin"
        title="Overview"
        subtitle="Platform activity, content metrics, and user data."
      />

      <Suspense
        fallback={
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[0,1,2,3,4].map((i) => <Skeleton key={i} className="h-28 rounded-none" />)}
          </div>
        }
      >
        <AdminStatCards />
      </Suspense>

      <div className="mt-10">
        <Suspense fallback={<Skeleton className="h-64 w-full rounded-none" />}>
          <ActivityChart />
        </Suspense>
      </div>
    </HydrateClient>
  );
}