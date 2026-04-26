import type { Metadata } from "next";
import { Suspense } from "react";

import { api, HydrateClient } from "@/trpc/server";
import { BlogGrid }   from "@/components/blog/blog-grid";
import { FilterBar }  from "@/components/shared/filter-bar";
import { PageHeader } from "@/components/shared/page-header";
import { BlogCardSkeleton } from "@/components/blog/blog-card-skeleton";

export const metadata: Metadata = { title: "Explore" };

interface ExplorePageProps {
  searchParams: Promise<{
    q?            : string;
    category?     : string;
    tag?          : string;
    page?         : string;
  }>;
}

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const params = await searchParams;
  const page   = Number(params.page ?? 1);

  void api.blog.getFeed.prefetch({
    page,
    limit        : 12,
    search       : params.q,
    categorySlug : params.category,
    tagSlug      : params.tag,
  });

  void api.blog.getCategories.prefetch();
  void api.blog.getTags.prefetch();

  return (
    <HydrateClient>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <PageHeader
          label="Explore"
          title="Stories worth reading"
          subtitle="Browse writing across categories, ideas, and perspectives."
        />

        <div className="mt-10">
          <Suspense fallback={<div className="h-10 w-full animate-pulse rounded bg-muted" />}>
            <FilterBar />
          </Suspense>
        </div>

        <div className="mt-8">
          <Suspense
            fallback={
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <BlogCardSkeleton key={i} />
                ))}
              </div>
            }
          >
            <BlogGrid
              search       = {params.q}
              categorySlug = {params.category}
              tagSlug      = {params.tag}
              page         = {page}
            />
          </Suspense>
        </div>
      </div>
    </HydrateClient>
  );
}