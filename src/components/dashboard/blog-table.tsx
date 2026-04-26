"use client";

import Link      from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Pencil, Trash2, Eye } from "lucide-react";
import { useState } from "react";

import { Badge }         from "@/components/ui/badge";
import { Button }        from "@/components/ui/button";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyState }    from "./empty-state";
import { api }           from "@/trpc/react";
import { BLOG_STATUSES } from "@/lib/constants";
import { formatRelativeDate } from "@/lib/utils";

export function BlogTable() {
  const router = useRouter();
  const utils  = api.useUtils();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data: blogs = [], isLoading } = api.blog.getMyBlogs.useQuery({
    page  : 1,
    limit : 50,
  });

  const deleteMutation = api.blog.delete.useMutation({
    onSuccess: async () => {
      await utils.blog.invalidate();
      toast.success("Post deleted");
      setDeleteId(null);
    },
    onError: (err) => toast.error(err.message),
  });

  if (isLoading) {
    return (
      <div className="space-y-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-14 w-full animate-pulse rounded-none bg-muted" />
        ))}
      </div>
    );
  }

  if (!blogs.length) {
    return (
      <EmptyState
        title="No posts yet"
        description="Start writing your first post."
        ctaLabel="Write a Post"
        ctaHref="/new"
      />
    );
  }

  return (
    <>
      <div className="border border-border">
        {/* Header */}
        <div className="hidden grid-cols-[1fr_100px_80px_100px_100px] gap-4 border-b border-border bg-muted/50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:grid">
          <span>Title</span>
          <span>Status</span>
          <span>Views</span>
          <span>Updated</span>
          <span>Actions</span>
        </div>

        {/* Rows */}
        <div className="divide-y divide-border">
          {blogs.map((blog) => {
            const status = BLOG_STATUSES[blog.status as keyof typeof BLOG_STATUSES];
            return (
              <div
                key={blog.id}
                className="grid gap-3 px-4 py-3 sm:grid-cols-[1fr_100px_80px_100px_100px] sm:items-center"
              >
                {/* Title */}
                <div className="min-w-0">
                  <p
                    className="truncate text-sm font-medium"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {blog.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground sm:hidden">
                    {status?.label} · {blog.views} views
                  </p>
                </div>

                {/* Status */}
                <Badge
                  variant="secondary"
                  className={`hidden w-fit rounded-none text-xs sm:flex ${status?.color ?? ""}`}
                >
                  {status?.label}
                </Badge>

                {/* Views */}
                <span className="hidden text-sm text-muted-foreground sm:block">
                  {blog.views.toLocaleString()}
                </span>

                {/* Updated */}
                <span className="hidden text-xs text-muted-foreground sm:block whitespace-nowrap">
                  {formatRelativeDate(blog.updatedAt)}
                </span>

                {/* Actions */}
                <div className="flex items-center gap-1">
                  {/* View — only works if published */}
                  {blog.status === "published" ? (
                    <Button
                      asChild
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 rounded-none"
                      title="View post"
                    >
                      <Link href={`/${blog.slug}`}>
                        <Eye className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  ) : (
                    // Drafts can't be viewed — button disabled
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 rounded-none opacity-30 cursor-not-allowed"
                      title="Publish to view"
                      disabled
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </Button>
                  )}

                  {/* Edit */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 rounded-none"
                    title="Edit post"
                    onClick={() => router.push(`/edit/${blog.id}`)}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>

                  {/* Delete */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 rounded-none text-muted-foreground hover:text-destructive transition-colors"
                    title="Delete post"
                    onClick={() => setDeleteId(blog.id)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={(o) => !o && setDeleteId(null)}
        title="Delete this post?"
        description="This will permanently delete the post and all its comments."
        confirmLabel="Delete Post"
        variant="destructive"
        onConfirm={() => deleteId && deleteMutation.mutate({ id: deleteId })}
        isLoading={deleteMutation.isPending}
      />
    </>
  );
}