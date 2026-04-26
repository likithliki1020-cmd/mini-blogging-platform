"use client";

import { Heart } from "lucide-react";
import { toast } from "sonner";

import { Button }      from "@/components/ui/button";
import { api }         from "@/trpc/react";
import { useSession }  from "@/hooks/use-session";
import { cn }          from "@/lib/utils";
import { useRouter }   from "next/navigation";

export function LikeButton({ blogId }: { blogId: string }) {
  const { session }  = useSession();
  const router       = useRouter();
  const utils        = api.useUtils();

  const { data } = api.interaction.getLikeCount.useQuery({ blogId });

  const toggle = api.interaction.toggleLike.useMutation({
    onMutate: async () => {
      await utils.interaction.getLikeCount.cancel({ blogId });
      const prev = utils.interaction.getLikeCount.getData({ blogId });
      utils.interaction.getLikeCount.setData({ blogId }, (old) =>
        old
          ? { count: old.likedByMe ? old.count - 1 : old.count + 1, likedByMe: !old.likedByMe }
          : old,
      );
      return { prev };
    },
    onError: (_err, _vars, ctx) => {
      utils.interaction.getLikeCount.setData({ blogId }, ctx?.prev);
      toast.error("Failed to update like");
    },
    onSettled: () => utils.interaction.getLikeCount.invalidate({ blogId }),
  });

  function handleClick() {
    if (!session) { router.push("/login"); return; }
    toggle.mutate({ blogId });
  }

  return (
    <Button
      variant="outline"
      size="sm"
      className={cn(
        "rounded-none gap-1.5 text-xs transition-colors",
        data?.likedByMe && "border-primary/60 text-primary bg-primary/5",
      )}
      onClick={handleClick}
    >
      <Heart
        className={cn("h-3.5 w-3.5 transition-all", data?.likedByMe && "fill-primary text-primary")}
      />
      {data?.count ?? 0}
    </Button>
  );
}