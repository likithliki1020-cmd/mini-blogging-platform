"use client";

import { useRouter } from "next/navigation";
import { toast }     from "sonner";
import { MoreHorizontal, Pencil, Trash2, Eye } from "lucide-react";
import { useState }  from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button }        from "@/components/ui/button";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { api }           from "@/trpc/react";

interface BlogActionsProps {
  blog: { id: string; slug: string; status: string };
}

export function BlogActions({ blog }: BlogActionsProps) {
  const router          = useRouter();
  const utils           = api.useUtils();
  const [open, setOpen] = useState(false);

  const deleteMutation = api.blog.delete.useMutation({
    onSuccess: async () => {
      await utils.blog.invalidate();
      toast.success("Post deleted");
      router.push("/dashboard");
    },
    onError: (err) => toast.error(err.message),
  });

  const publishMutation = api.blog.publish.useMutation({
    onSuccess: async () => {
      await utils.blog.invalidate();
      toast.success("Post published");
    },
    onError: (err) => toast.error(err.message),
  });

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" className="h-8 w-8 rounded-none">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="rounded-none w-44">
          <DropdownMenuItem
            className="gap-2 cursor-pointer"
            onClick={() => router.push(`/edit/${blog.id}`)} // was /blog/edit/
          >
            <Pencil className="h-4 w-4" /> Edit Post
          </DropdownMenuItem>
          {blog.status !== "published" && (
            <DropdownMenuItem
              className="gap-2 cursor-pointer"
              onClick={() => publishMutation.mutate({ id: blog.id })}
            >
              <Eye className="h-4 w-4" /> Publish
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="gap-2 cursor-pointer text-destructive focus:text-destructive"
            onClick={() => setOpen(true)}
          >
            <Trash2 className="h-4 w-4" /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Delete this post?"
        description="This action cannot be undone. The post and all its comments will be permanently deleted."
        confirmLabel="Delete Post"
        variant="destructive"
        onConfirm={() => deleteMutation.mutate({ id: blog.id })}
        isLoading={deleteMutation.isPending}
      />
    </>
  );
}