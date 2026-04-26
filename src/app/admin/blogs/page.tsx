import type { Metadata } from "next";
import { Suspense } from "react";

import { api, HydrateClient }  from "@/trpc/server";
import { AdminBlogTable }      from "@/components/admin/admin-blog-table";
import { PageHeader }          from "@/components/shared/page-header";
import { Skeleton }            from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Manage Blogs — Admin" };

export default async function AdminBlogsPage() {
  void api.admin.listAllBlogs.prefetch({ page: 1, limit: 20 });

  return (
    <HydrateClient>
      <PageHeader
        label="Content"
        title="All Posts"
        subtitle="Review, archive, or remove any post on the platform."
      />
      <div className="mt-8">
        <Suspense fallback={<Skeleton className="h-96 w-full rounded-none" />}>
          <AdminBlogTable />
        </Suspense>
      </div>
    </HydrateClient>
  );
}