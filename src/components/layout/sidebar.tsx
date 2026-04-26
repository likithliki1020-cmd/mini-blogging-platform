"use client";

import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

import { api }        from "@/trpc/react";
import { Badge }      from "@/components/ui/badge";
import { Skeleton }   from "@/components/ui/skeleton";
import { cn }         from "@/lib/utils";

export function Sidebar() {
  const router       = useRouter();
  const pathname     = usePathname();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") ?? "";
  const activeTag      = searchParams.get("tag") ?? "";

  const { data: categories, isLoading: cLoading } = api.blog.getCategories.useQuery();
  const { data: tags,       isLoading: tLoading  } = api.blog.getTags.useQuery();

  function setFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (params.get(key) === value) {
      params.delete(key);
    } else {
      params.set(key, value);
      if (key === "category") params.delete("tag");
      if (key === "tag")      params.delete("category");
    }
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <aside className="space-y-8">
      {/* Categories */}
      <div>
        <p className="section-label mb-3">Categories</p>
        {cLoading ? (
          <div className="space-y-2">
            {[0,1,2,3].map(i => <Skeleton key={i} className="h-7 w-full rounded-none" />)}
          </div>
        ) : (
          <ul className="space-y-0.5">
            {categories?.map((cat) => (
              <li key={cat.id}>
                <button
                  onClick={() => setFilter("category", cat.slug)}
                  className={cn(
                    "w-full border-l-2 py-1.5 pl-3 text-left text-sm transition-colors",
                    activeCategory === cat.slug
                      ? "border-primary text-foreground font-medium"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:border-border",
                  )}
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Tags */}
      <div>
        <p className="section-label mb-3">Tags</p>
        {tLoading ? (
          <div className="flex flex-wrap gap-2">
            {[0,1,2,3,4,5].map(i => <Skeleton key={i} className="h-6 w-16 rounded-full" />)}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {tags?.map((tag) => (
              <button key={tag.id} onClick={() => setFilter("tag", tag.slug)}>
                <Badge
                  variant={activeTag === tag.slug ? "default" : "secondary"}
                  className="cursor-pointer rounded-full text-xs transition-colors"
                >
                  {tag.name}
                </Badge>
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}