"use client";

import { Link2, Check } from "lucide-react";
import { useState }     from "react";
import { toast }        from "sonner";

import { Button }    from "@/components/ui/button";
import { absoluteUrl } from "@/lib/utils";

interface ShareButtonProps {
  slug  : string;
  title : string;
}

export function ShareButton({ slug, title }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(absoluteUrl(`/${slug}`));
    setCopied(true);
    toast.success("Link copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Button variant="outline" size="sm" className="rounded-none gap-1.5 text-xs" onClick={copy}>
      {copied
        ? <Check className="h-3.5 w-3.5 text-emerald-500" />
        : <Link2 className="h-3.5 w-3.5" />
      }
      {copied ? "Copied" : "Share"}
    </Button>
  );
}