import { Skeleton } from "@/components/ui/skeleton";

export function BlogCardSkeleton() {
  return (
    <div className="flex flex-col border border-border bg-card">
      <Skeleton className="h-44 w-full rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-3 w-20 rounded-none" />
        <Skeleton className="h-6 w-full rounded-none" />
        <Skeleton className="h-4 w-4/5 rounded-none" />
        <div className="flex gap-2">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-12 rounded-full" />
        </div>
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <Skeleton className="h-6 w-6 rounded-full" />
            <Skeleton className="h-3 w-20 rounded-none" />
          </div>
          <Skeleton className="h-3 w-16 rounded-none" />
        </div>
      </div>
    </div>
  );
}