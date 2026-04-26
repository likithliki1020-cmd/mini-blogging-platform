"use client";

import { api }        from "@/trpc/react";
import { BlogCard }   from "@/components/blog/blog-card";
import { EmptyState } from "@/components/dashboard/empty-state";

export function ProfileBlogList({ username }: { username: string }) {
  const { data: profile } = api.user.getPublicProfile.useQuery({ username });
  const blogs = profile?.blogs ?? [];

  if (!blogs.length) {
    return (
      <EmptyState
        title="No posts yet"
        description="This author hasn't published anything yet."
      />
    );
  }

  return (
    <div>
      <p className="section-label mb-5">Published Posts</p>
      <div className="grid gap-6 sm:grid-cols-2">
        {blogs.map((blog) => (
          <BlogCard
            key={blog.id}
            blog={{
              id          : blog.id,
              title       : blog.title,
              slug        : blog.slug,
              excerpt     : blog.excerpt,
              coverImage  : blog.coverImage,
              content     : undefined,   // not fetched in profile query — readingTime skipped
              views       : blog.views,
              publishedAt : blog.publishedAt,
              author      : {
                id       : profile!.id,
                name     : profile!.name,
                username : profile!.username ?? null,
                image    : profile!.image ?? null,
              },
              category : undefined,
              tags     : [],
              likes    : undefined,
            }}
          />
        ))}
      </div>
    </div>
  );
}