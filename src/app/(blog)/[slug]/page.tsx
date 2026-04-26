import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { api, HydrateClient } from "@/trpc/server";
import { BlogDetail }      from "@/components/blog/blog-detail";
import { CommentThread }   from "@/components/comment/comment-thread";
import { ReadingProgress } from "@/components/blog/reading-progress";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await api.blog.getBySlug({ slug });
    return {
      title       : post.title,
      description : post.excerpt ?? undefined,
      openGraph   : {
        title       : post.title,
        description : post.excerpt ?? undefined,
        images      : post.coverImage ? [post.coverImage] : [],
      },
    };
  } catch {
    return { title: "Post Not Found" };
  }
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;

  try {
    void api.blog.getBySlug.prefetch({ slug });
  } catch {
    notFound();
  }

  return (
    <HydrateClient>
      <ReadingProgress />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <Suspense
          fallback={
            <div className="space-y-4">
              <div className="h-12 w-3/4 animate-pulse rounded bg-muted" />
              <div className="h-4  w-1/3 animate-pulse rounded bg-muted" />
              <div className="mt-8 h-64 w-full animate-pulse rounded bg-muted" />
            </div>
          }
        >
          <BlogDetail slug={slug} />
        </Suspense>

        <hr className="my-14 border-border" />

        <Suspense fallback={<div className="h-40 animate-pulse rounded bg-muted" />}>
          <CommentThread slug={slug} />
        </Suspense>
      </article>
    </HydrateClient>
  );
}