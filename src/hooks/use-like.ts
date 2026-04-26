"use client";

import { api } from "@/trpc/react";

export function useLike(blogId: string) {
  const utils  = api.useUtils();
  const { data } = api.interaction.getLikeCount.useQuery({ blogId });

  const toggle = api.interaction.toggleLike.useMutation({
    onMutate: async () => {
      await utils.interaction.getLikeCount.cancel({ blogId });
      const prev = utils.interaction.getLikeCount.getData({ blogId });
      utils.interaction.getLikeCount.setData({ blogId }, (old) =>
        old ? { count: old.likedByMe ? old.count - 1 : old.count + 1, likedByMe: !old.likedByMe } : old,
      );
      return { prev };
    },
    onError: (_e, _v, ctx) => {
      utils.interaction.getLikeCount.setData({ blogId }, ctx?.prev);
    },
    onSettled: () => utils.interaction.getLikeCount.invalidate({ blogId }),
  });

  return {
    count    : data?.count    ?? 0,
    likedByMe: data?.likedByMe ?? false,
    toggle   : () => toggle.mutate({ blogId }),
    isPending: toggle.isPending,
  };
}