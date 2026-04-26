"use client";

import { useState } from "react";
import { toast }    from "sonner";
import { CornerDownRight, Trash2, Flag } from "lucide-react";

import { Avatar }        from "@/components/shared/avatar";
import { Button }        from "@/components/ui/button";
import { CommentForm }   from "./comment-form";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { api }           from "@/trpc/react";
import { useSession }    from "@/hooks/use-session";
import { formatRelativeDate } from "@/lib/utils";

interface CommentItemProps {
  blogId  : string;
  comment : {
    id        : string;
    content   : string;
    createdAt : Date | string;
    isDeleted : boolean;
    author    : { id: string; name: string; username: string | null; image: string | null };
    replies?  : CommentItemProps["comment"][];
  };
  isReply? : boolean;
}

export function CommentItem({ comment, blogId, isReply = false }: CommentItemProps) {
  const { session }   = useSession();
  const utils         = api.useUtils();
  const [replying, setReplying] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const isOwn   = session?.user?.id === comment.author.id;

  const deleteMutation = api.comment.delete.useMutation({
    onSuccess: async () => {
      await utils.comment.invalidate();
      toast.success("Comment deleted");
    },
    onError: (err) => toast.error(err.message),
  });

  const moderateMutation = api.comment.moderate.useMutation({
    onSuccess: async () => {
      await utils.comment.invalidate();
      toast.success("Comment removed");
    },
    onError: (err) => toast.error(err.message),
  });

  return (
    <div className={isReply ? "ml-8 border-l-2 border-border pl-4" : ""}>
      <div className="flex gap-3">
        <Avatar name={comment.author.name} src={comment.author.image ?? undefined} size="sm" />
        <div className="flex-1 space-y-1">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold">{comment.author.name}</span>
            <span className="text-xs text-muted-foreground">
              {formatRelativeDate(comment.createdAt)}
            </span>
          </div>

          <p className={`text-sm leading-relaxed ${comment.isDeleted ? "italic text-muted-foreground" : ""}`}>
            {comment.content}
          </p>

          {!comment.isDeleted && (
            <div className="flex items-center gap-2 pt-1">
              {session && !isReply && (
                <button
                  onClick={() => setReplying(!replying)}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <CornerDownRight className="h-3 w-3" /> Reply
                </button>
              )}
              {isOwn && (
                <button
                  onClick={() => setConfirmDelete(true)}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Trash2 className="h-3 w-3" /> Delete
                </button>
              )}
              {session && !isOwn && (
                <button
                  onClick={() => moderateMutation.mutate({ id: comment.id })}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Flag className="h-3 w-3" /> Remove
                </button>
              )}
            </div>
          )}

          {replying && (
            <div className="mt-3">
              <CommentForm
                blogId={blogId}
                parentId={comment.id}
                onSuccess={() => setReplying(false)}
                autoFocus
              />
            </div>
          )}
        </div>
      </div>

      {/* Nested replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="mt-4 space-y-4">
          {comment.replies.map((reply) => (
            <CommentItem key={reply.id} comment={reply} blogId={blogId} isReply />
          ))}
        </div>
      )}

      <ConfirmDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title="Delete this comment?"
        description="This action cannot be undone."
        confirmLabel="Delete"
        variant="destructive"
        onConfirm={() => deleteMutation.mutate({ id: comment.id })}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
}