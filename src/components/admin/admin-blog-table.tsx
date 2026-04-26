"use client";

import Link from "next/link";
import { toast } from "sonner";
import { Archive, Trash2, ExternalLink } from "lucide-react";
import { useState } from "react";

import { Badge }         from "@/components/ui/badge";
import { Button }        from "@/components/ui/button";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { api }           from "@/trpc/react";
import { BLOG_STATUSES } from "@/lib/constants";
import { formatRelativeDate } from "@/lib/utils";

export function AdminBlogTable() {
  const utils    = api.useUtils();
  const [removeId, setRemoveId] = useState<string | null>(null);

  const { data: blogs = [] } = api.admin.listAllBlogs.useQuery({ page: 1, limit: 50 });

  const archiveMutation = api.admin.archiveBlog.useMutation({
    onSuccess: async () => { await utils.admin.invalidate(); toast.success("Post archived"); },
    onError: (e) => toast.error(e.message),
  });

  const removeMutation = api.admin.removeBlog.useMutation({
    onSuccess: async () => { await utils.admin.invalidate(); toast.success("Post removed"); setRemoveId(null); },
    onError: (e) => toast.error(e.message),
  });

  return (
    <>
      <div className="border border-border">
        <div className="hidden grid-cols-[1fr_auto_auto_auto_auto] gap-4 border-b border-border bg-muted/50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:grid">
          <span>Title / Author</span><span>Status</span><span>Views</span><span>Date</span><span>Actions</span>
        </div>
        <div className="divide-y divide-border">
          {blogs.map((blog) => {
            const status = BLOG_STATUSES[blog.status as keyof typeof BLOG_STATUSES];
            return (
              <div key={blog.id} className="grid gap-3 px-4 py-3 sm:grid-cols-[1fr_auto_auto_auto_auto] sm:items-center">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium" style={{ fontFamily: "var(--font-display)" }}>{blog.title}</p>
                  <p className="text-xs text-muted-foreground">{blog.author.name} · {blog.author.email}</p>
                </div>
                <Badge variant="secondary" className={`hidden w-fit rounded-none text-xs sm:flex ${status.color}`}>{status.label}</Badge>
                <span className="hidden text-sm text-muted-foreground sm:block">{blog.views.toLocaleString()}</span>
                <span className="hidden text-xs text-muted-foreground sm:block whitespace-nowrap">{formatRelativeDate(blog.createdAt)}</span>
                <div className="flex items-center gap-1">
                  <Button asChild variant="ghost" size="icon" className="h-7 w-7 rounded-none" title="View">
                    <Link href={`/${blog.slug}`} target="_blank"><ExternalLink className="h-3.5 w-3.5" /></Link>
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 rounded-none" title="Archive" onClick={() => archiveMutation.mutate({ id: blog.id })}>
                    <Archive className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 rounded-none text-muted-foreground hover:text-destructive" title="Remove" onClick={() => setRemoveId(blog.id)}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <ConfirmDialog
        open={!!removeId}
        onOpenChange={(o) => !o && setRemoveId(null)}
        title="Remove this post?"
        description="This permanently deletes the post and all associated comments."
        confirmLabel="Remove Post"
        variant="destructive"
        onConfirm={() => removeId && removeMutation.mutate({ id: removeId })}
        isLoading={removeMutation.isPending}
      />
    </>
  );
}