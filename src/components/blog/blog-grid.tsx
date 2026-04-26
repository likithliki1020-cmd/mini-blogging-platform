"use client";

import { api }            from "@/trpc/react";
import { BlogCard }       from "./blog-card";
import { BlogCardSkeleton } from "./blog-card-skeleton";
import { EmptyState }     from "@/components/dashboard/empty-state";

interface BlogGridProps {
  search?       : string;
  categorySlug? : string;
  tagSlug?      : string;
  page?         : number;
}

export function BlogGrid({ search, categorySlug, tagSlug, page = 1 }: BlogGridProps) {
  const { data, isLoading } = api.blog.getFeed.useQuery({
    page,
    limit        : 12,
    search,
    categorySlug,
    tagSlug,
  });

  if (isLoading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => <BlogCardSkeleton key={i} />)}
      </div>
    );
  }

  if (!data?.blogs.length) {
    return (
      <EmptyState
        title="No posts found"
        description={search ? `No results for "${search}". Try a different search.` : "No posts yet. Check back soon."}
        ctaLabel="Clear filters"
        ctaHref="/explore"
      />
    );
  }

  const [first, ...rest] = data.blogs;

  return (
    <div className="space-y-6">
      {/* Featured first post */}
      {first && <BlogCard blog={first as any} featured />}

      {/* Grid for rest */}
      {rest.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((blog) => (
            <BlogCard key={blog.id} blog={blog as any} />
          ))}
        </div>
      )}

      {/* Pagination hint */}
      {data.total > 12 && (
        <p className="text-center text-xs text-muted-foreground pt-4">
          Showing {Math.min(12, data.blogs.length)} of {data.total} posts
        </p>
      )}
    </div>
  );
}