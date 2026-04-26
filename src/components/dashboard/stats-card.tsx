import { BookOpen, Eye, FileText, Heart, Users, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_MAP = {
  BookOpen, Eye, FileText, Heart, Users, MessageSquare,
} as const;

interface StatsCardProps {
  label : string;
  value : number;
  icon  : keyof typeof ICON_MAP;
  delta?: number;
}

export function StatsCard({ label, value, icon, delta }: StatsCardProps) {
  const Icon = ICON_MAP[icon];
  return (
    <div className="border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="section-label">{label}</p>
          <p
            className="mt-2 text-3xl font-bold text-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {value.toLocaleString()}
          </p>
          {delta !== undefined && (
            <p className={cn("mt-1 text-xs", delta >= 0 ? "text-emerald-500" : "text-destructive")}>
              {delta >= 0 ? "+" : ""}{delta} this month
            </p>
          )}
        </div>
        <div className="flex h-9 w-9 items-center justify-center border border-primary/30 text-primary">
          <Icon className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
}