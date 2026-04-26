"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Search, X } from "lucide-react";
import { useState, useEffect } from "react";

import { Input }       from "@/components/ui/input";
import { useDebounce } from "@/hooks/use-debounce";

interface SearchBarProps {
  placeholder? : string;
  className?   : string;
}

export function SearchBar({ placeholder = "Search…", className }: SearchBarProps) {
  const router       = useRouter();
  const pathname     = usePathname();
  const searchParams = useSearchParams();

  const [value, setValue] = useState(searchParams.get("q") ?? "");
  const debounced         = useDebounce(value, 350);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    debounced ? params.set("q", debounced) : params.delete("q");
    params.delete("page");
    // cast to any to bypass typed routes — pathname is always a valid route
    router.replace(`${pathname}?${params.toString()}` as never);
  }, [debounced]);

  return (
    <div className={`relative ${className ?? ""}`}>
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
      <Input
        className="rounded-none pl-9 pr-8"
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      {value && (
        <button
          onClick={() => setValue("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Clear search"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}