"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Search, X } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";
import { useEffect, useState } from "react";

import { Input }  from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge }  from "@/components/ui/badge";
import { api }    from "@/trpc/react";

export function FilterBar() {
  const router       = useRouter();
  const pathname     = usePathname();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("q") ?? "");
  const debouncedSearch     = useDebounce(search, 350);

  const { data: categories = [] } = api.blog.getCategories.useQuery();
  const { data: tags = [] }       = api.blog.getTags.useQuery();

  const activeCategory = searchParams.get("category") ?? "";
  const activeTag      = searchParams.get("tag") ?? "";

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    debouncedSearch ? params.set("q", debouncedSearch) : params.delete("q");
    params.delete("page");
    router.replace(`${pathname}?${params.toString()}`);
  }, [debouncedSearch]);

  function setParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.get(key) === value ? params.delete(key) : params.set(key, value);
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  }

  function clearAll() {
    setSearch("");
    router.push(pathname);
  }

  const hasFilters = !!(search || activeCategory || activeTag);

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          className="rounded-none pl-9"
          placeholder="Search posts…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Category pills */}
      {categories.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <span className="section-label self-center">Category:</span>
          {categories.map((c) => (
            <button key={c.id} onClick={() => setParam("category", c.slug)}>
              <Badge
                variant={activeCategory === c.slug ? "default" : "outline"}
                className="cursor-pointer rounded-full text-xs transition-colors"
              >
                {c.name}
              </Badge>
            </button>
          ))}
        </div>
      )}

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <span className="section-label self-center">Tag:</span>
          {tags.slice(0, 12).map((t) => (
            <button key={t.id} onClick={() => setParam("tag", t.slug)}>
              <Badge
                variant={activeTag === t.slug ? "default" : "secondary"}
                className="cursor-pointer rounded-full text-xs transition-colors"
              >
                {t.name}
              </Badge>
            </button>
          ))}
        </div>
      )}

      {hasFilters && (
        <Button variant="ghost" size="sm" className="rounded-none text-xs gap-1.5" onClick={clearAll}>
          <X className="h-3 w-3" /> Clear all filters
        </Button>
      )}
    </div>
  );
}