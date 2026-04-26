"use client";

import { Check, ChevronsUpDown } from "lucide-react";
import { useState } from "react";

import { Button }  from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { api }     from "@/trpc/react";
import { cn }      from "@/lib/utils";

interface CategorySelectProps {
  value    : string | undefined;
  onChange : (id: string | undefined) => void;
}

export function CategorySelect({ value, onChange }: CategorySelectProps) {
  const [open, setOpen] = useState(false);
  const { data: categories = [] } = api.blog.getCategories.useQuery();
  const selected = categories.find((c) => c.id === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          className="w-full justify-between rounded-none font-normal"
        >
          {selected?.name ?? "Select category…"}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full rounded-none p-0">
        <Command>
          <CommandInput placeholder="Search categories…" />
          <CommandList>
            <CommandEmpty>No categories found.</CommandEmpty>
            <CommandGroup>
              <CommandItem
                onSelect={() => { onChange(undefined); setOpen(false); }}
                className="gap-2"
              >
                <Check className={cn("h-4 w-4", !value ? "opacity-100" : "opacity-0")} />
                None
              </CommandItem>
              {categories.map((cat) => (
                <CommandItem
                  key={cat.id}
                  value={cat.name}
                  onSelect={() => { onChange(cat.id); setOpen(false); }}
                  className="gap-2"
                >
                  <Check className={cn("h-4 w-4", value === cat.id ? "opacity-100" : "opacity-0")} />
                  {cat.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}