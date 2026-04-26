"use client";

import { useState, useCallback } from "react";
import { api } from "@/trpc/react";

interface UseInfiniteBlogsOptions {
  categorySlug? : string;
  tagSlug?      : string;
  search?       : string;
  limit?        : number;
}

export function useInfiniteBlogs({
  categorySlug,
  tagSlug,
  search,
  limit = 12,
}: UseInfiniteBlogsOptions = {}) {
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching } = api.blog.getFeed.useQuery({
    page,
    limit,
    categorySlug,
    tagSlug,
    search,
  });

  const loadMore = useCallback(() => {
    if (data && page * limit < data.total) {
      setPage((p) => p + 1);
    }
  }, [data, page, limit]);

  const hasMore = !!data && page * limit < data.total;

  return {
    blogs     : data?.blogs ?? [],
    total     : data?.total ?? 0,
    isLoading,
    isFetching,
    hasMore,
    loadMore,
    page,
  };
}