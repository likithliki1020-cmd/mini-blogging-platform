import Link from "next/link";
import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  title       : string;
  description : string;
  ctaLabel?   : string;
  ctaHref?    : string;
}

export function EmptyState({ title, description, ctaLabel, ctaHref }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center border border-border text-muted-foreground">
        <FileText className="h-6 w-6" />
      </div>
      <div>
        <p className="font-semibold text-foreground" style={{ fontFamily: "var(--font-display)" }}>
          {title}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      {ctaLabel && ctaHref && (
        <Button asChild variant="outline" size="sm" className="rounded-none mt-2">
          <Link href={ctaHref}>{ctaLabel}</Link>
        </Button>
      )}
    </div>
  );
}