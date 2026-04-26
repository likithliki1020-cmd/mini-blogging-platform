"use client";

import Image from "next/image";
import { ImageOff, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface BlogCoverUploadProps {
  value    : string;
  onChange : (url: string) => void;
}

export function BlogCoverUpload({ value, onChange }: BlogCoverUploadProps) {
  return (
    <div className="space-y-2">
      <Label className="section-label">Cover Image URL</Label>
      <div className="flex gap-2">
        <Input
          className="rounded-none"
          placeholder="https://example.com/cover.jpg"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {value && (
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="shrink-0 rounded-none"
            onClick={() => onChange("")}
            aria-label="Remove cover"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
      {value && (
        <div className="relative h-48 w-full overflow-hidden border border-border">
          <Image
            src={value}
            alt="Cover preview"
            fill
            className="object-cover"
            onError={() => onChange("")}
          />
        </div>
      )}
    </div>
  );
}