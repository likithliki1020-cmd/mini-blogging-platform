import type { Metadata } from "next";
import { Suspense } from "react";

import { api, HydrateClient }  from "@/trpc/server";
import { AdminUserTable }      from "@/components/admin/admin-user-table";
import { PageHeader }          from "@/components/shared/page-header";
import { Skeleton }            from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Manage Users — Admin" };

export default async function AdminUsersPage() {
  void api.admin.listUsers.prefetch({ page: 1, limit: 20 });

  return (
    <HydrateClient>
      <PageHeader
        label="Users"
        title="All Accounts"
        subtitle="Activate, deactivate, or change roles for any user."
      />
      <div className="mt-8">
        <Suspense fallback={<Skeleton className="h-96 w-full rounded-none" />}>
          <AdminUserTable />
        </Suspense>
      </div>
    </HydrateClient>
  );
}