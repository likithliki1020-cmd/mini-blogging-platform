import { type VariantProps } from "class-variance-authority";
import { Badge as UiBadge, badgeVariants } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

export function Badge({ dot, className, children, ...props }: BadgeProps) {
  return (
    <UiBadge className={cn(className)} {...props}>
      {dot && (
        <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current inline-block" />
      )}
      {children}
    </UiBadge>
  );
}