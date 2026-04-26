"use client";

import { useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";

import { Textarea } from "@/components/ui/textarea";
import { Button }   from "@/components/ui/button";
import { api }      from "@/trpc/react";
import { commentCreateSchema, type CommentCreateInput } from "@/lib/validators";

interface CommentFormProps {
  blogId    : string;
  parentId? : string;
  onSuccess?: () => void;
  autoFocus?: boolean;
}

export function CommentForm({ blogId, parentId, onSuccess, autoFocus }: CommentFormProps) {
  const utils = api.useUtils();

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<CommentCreateInput>({
    resolver: zodResolver(commentCreateSchema),
    defaultValues: { content: "", blogId, parentId },
  });

  const mutation = api.comment.create.useMutation({
    onSuccess: async () => {
      await utils.comment.invalidate();
      reset();
      onSuccess?.();
    },
    onError: (err) => toast.error(err.message),
  });

  return (
    <form
      onSubmit={handleSubmit((data) => mutation.mutate(data))}
      className="space-y-2"
    >
      <Textarea
        className="rounded-none resize-none text-sm"
        rows={parentId ? 2 : 3}
        placeholder={parentId ? "Write a reply…" : "Join the discussion…"}
        autoFocus={autoFocus}
        {...register("content")}
      />
      {errors.content && (
        <p className="text-xs text-destructive">{errors.content.message}</p>
      )}
      <div className="flex justify-end">
        <Button
          type="submit"
          size="sm"
          className="rounded-none gap-2 text-xs font-semibold tracking-wide"
          disabled={isSubmitting || mutation.isPending}
        >
          {mutation.isPending
            ? <Loader2 className="h-3.5 w-3.5 animate-spin" />
            : <Send className="h-3.5 w-3.5" />
          }
          {parentId ? "Reply" : "Post Comment"}
        </Button>
      </div>
    </form>
  );
}