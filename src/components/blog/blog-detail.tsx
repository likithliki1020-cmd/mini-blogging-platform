"use client";

import Image from "next/image";
import Link  from "next/link";

import { api }         from "@/trpc/react";
import { Avatar }      from "@/components/shared/avatar";
import { Badge }       from "@/components/ui/badge";
import { BlogStats }   from "./blog-stats";
import { BlogActions } from "./blog-actions";
import { LikeButton }  from "@/components/interaction/like-button";
import { ShareButton } from "@/components/interaction/share-button";
import { useSession }  from "@/hooks/use-session";
import { formatDate, readingTime } from "@/lib/utils";

export function BlogDetail({ slug }: { slug: string }) {
  const { session }    = useSession();
  const { data: blog } = api.blog.getBySlug.useQuery({ slug });

  if (!blog) return null;

  const isAuthor = session?.user?.id === blog.author.id;

  return (
    <div className="animate-fade-up">
      {/* Category */}
      {blog.category && (
        <Link href={`/explore?category=${blog.category.slug}`}>
          <span className="section-label text-primary hover:text-primary/80 transition-colors">
            {blog.category.name}
          </span>
        </Link>
      )}

      {/* Title */}
      <h1
        className="mt-3 text-4xl font-black leading-tight tracking-tight md:text-5xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {blog.title}
      </h1>

      {/* Excerpt */}
      {blog.excerpt && (
        <p className="mt-4 text-xl leading-relaxed text-muted-foreground"
          style={{ fontFamily: "var(--font-body)", fontStyle: "italic" }}>
          {blog.excerpt}
        </p>
      )}

      {/* Author row */}
      <div className="mt-6 flex items-center justify-between border-y border-border py-4">
        <Link
          href={`/profile/${blog.author.username ?? blog.author.id}`}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <Avatar name={blog.author.name} src={blog.author.image ?? undefined} size="md" />
          <div>
            <p className="text-sm font-semibold">{blog.author.name}</p>
            <p className="text-xs text-muted-foreground">
              {formatDate(blog.publishedAt)} · {readingTime(blog.content)}
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <LikeButton blogId={blog.id} />
          <ShareButton slug={blog.slug} title={blog.title} />
          {isAuthor && <BlogActions blog={blog} />}
        </div>
      </div>

      {/* Cover Image */}
      {blog.coverImage && (
        <div className="relative mt-8 h-72 w-full overflow-hidden md:h-96">
          <Image
            src={blog.coverImage}
            alt={blog.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Stats strip */}
      <BlogStats views={blog.views} likes={blog.likes.length} />

      {/* Content */}
      <div
        className="prose-inkwell mt-10"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />

      {/* Tags */}
      {blog.tags.length > 0 && (
        <div className="mt-10 flex flex-wrap gap-2">
          {blog.tags.map(({ tag }) => (
            <Link key={tag.id} href={`/explore?tag=${tag.slug}`}>
              <Badge variant="secondary" className="rounded-full">
                {tag.name}
              </Badge>
            </Link>
          ))}
        </div>
      )}

      {/* Author bio card */}
      {blog.author.bio && (
        <div className="mt-12 border border-border p-6">
          <p className="section-label mb-3">About the Author</p>
          <div className="flex gap-4">
            <Avatar name={blog.author.name} src={blog.author.image ?? undefined} size="lg" />
            <div>
              <p className="font-semibold" style={{ fontFamily: "var(--font-display)" }}>
                {blog.author.name}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{blog.author.bio}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}