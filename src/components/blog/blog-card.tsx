import Link from "next/link";
import Image from "next/image";
import { Eye, Heart, MessageSquare } from "lucide-react";

import { Badge }       from "@/components/ui/badge";
import { Avatar }      from "@/components/shared/avatar";
import { cn, formatRelativeDate, readingTime, truncate } from "@/lib/utils";

interface BlogCardProps {
  blog: {
    id          : string;
    title       : string;
    slug        : string;
    excerpt     : string | null;
    coverImage  : string | null;
    content?    : string | null;   // optional — profile page may not include it
    views       : number;
    publishedAt : Date | string | null;
    author      : { id: string; name: string; username: string | null; image: string | null };
    category?   : { name: string; slug: string } | null;
    tags?       : { tag: { id: string; name: string; slug: string } }[];
    likes?      : { id: string }[];
  };
  featured?: boolean;
}

export function BlogCard({ blog, featured = false }: BlogCardProps) {
  return (
    <article
      className={cn(
        "group flex flex-col border border-border bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-md",
        featured && "md:flex-row",
      )}
    >
      {/* Cover Image */}
      {blog.coverImage && (
        <Link
          href={`/${blog.slug}`}
          className={cn(
            "relative block shrink-0 overflow-hidden bg-muted",
            featured ? "h-56 md:h-auto md:w-72" : "h-44",
          )}
        >
          <Image
            src={blog.coverImage}
            alt={blog.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes={featured ? "(max-width: 768px) 100vw, 288px" : "(max-width: 640px) 100vw, 50vw"}
          />
        </Link>
      )}

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        {/* Category */}
        {blog.category && (
          <Link href={`/explore?category=${blog.category.slug}`}>
            <span className="section-label text-primary hover:text-primary/80 transition-colors">
              {blog.category.name}
            </span>
          </Link>
        )}

        {/* Title */}
        <Link href={`/${blog.slug}`}>
          <h2
            className={cn(
              "font-bold leading-snug text-foreground transition-colors group-hover:text-primary",
              featured ? "text-2xl" : "text-lg",
            )}
            style={{ fontFamily: "var(--font-display)" }}
          >
            {blog.title}
          </h2>
        </Link>

        {/* Excerpt */}
        {blog.excerpt && (
          <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
            {truncate(blog.excerpt, 140)}
          </p>
        )}

        {/* Tags */}
        {blog.tags && blog.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {blog.tags.slice(0, 3).map(({ tag }) => (
              <Link key={tag.id} href={`/explore?tag=${tag.slug}`}>
                <Badge variant="secondary" className="rounded-full text-xs">
                  {tag.name}
                </Badge>
              </Link>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between pt-2">
          <Link
            href={`/profile/${blog.author.username ?? blog.author.id}`}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <Avatar name={blog.author.name} src={blog.author.image ?? undefined} size="xs" />
            <div>
              <p className="text-xs font-medium text-foreground">{blog.author.name}</p>
              {blog.publishedAt && (
                <p className="text-xs text-muted-foreground">
                  {formatRelativeDate(blog.publishedAt)}
                </p>
              )}
            </div>
          </Link>

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" /> {blog.views}
            </span>
            {blog.likes !== undefined && (
              <span className="flex items-center gap-1">
                <Heart className="h-3.5 w-3.5" /> {blog.likes.length}
              </span>
            )}
            {/* Only show reading time if content is available */}
            {blog.content != null && (
              <span className="hidden sm:block text-muted-foreground/60">
                {readingTime(blog.content)}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}