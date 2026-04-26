"use client";

import { api }          from "@/trpc/react";
import { CommentForm }  from "./comment-form";
import { CommentItem }  from "./comment-item";
import { CommentSkeleton } from "./comment-skeleton";
import { useSession }   from "@/hooks/use-session";
import { MessageSquare } from "lucide-react";

export function CommentThread({ slug }: { slug: string }) {
  const { session }    = useSession();
  const { data: blog } = api.blog.getBySlug.useQuery({ slug });
  const { data: comments, isLoading } = api.comment.getByBlog.useQuery(
    { blogId: blog?.id ?? "" },
    { enabled: !!blog?.id },
  );

  if (!blog) return null;

  return (
    <section>
      <div className="mb-6 flex items-center gap-2">
        <MessageSquare className="h-5 w-5 text-muted-foreground" />
        <h2
          className="text-xl font-bold"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Discussion{comments?.length ? ` (${comments.length})` : ""}
        </h2>
      </div>

      {session && (
        <div className="mb-8">
          <CommentForm blogId={blog.id} />
        </div>
      )}

      {isLoading ? (
        <div className="space-y-4">
          {[0, 1, 2].map((i) => <CommentSkeleton key={i} />)}
        </div>
      ) : comments?.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No comments yet.{!session && " Sign in to start the discussion."}
        </p>
      ) : (
        <div className="space-y-6">
          {comments?.map((comment) => (
            <CommentItem key={comment.id} comment={comment as any} blogId={blog.id} />
          ))}
        </div>
      )}
    </section>
  );
}