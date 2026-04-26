import { cn, getInitials } from "@/lib/utils";
import Image from "next/image";

const SIZE_MAP = {
  xs : "h-6 w-6 text-[10px]",
  sm : "h-8 w-8 text-xs",
  md : "h-10 w-10 text-sm",
  lg : "h-14 w-14 text-base",
  xl : "h-20 w-20 text-xl",
} as const;

interface AvatarProps {
  name : string;
  src? : string;
  size?: keyof typeof SIZE_MAP;
}

export function Avatar({ name, src, size = "md" }: AvatarProps) {
  const classes = cn(
    "relative shrink-0 overflow-hidden rounded-full bg-muted flex items-center justify-center font-semibold text-muted-foreground border border-border",
    SIZE_MAP[size],
  );

  if (src) {
    return (
      <div className={classes}>
        <Image src={src} alt={name} fill className="object-cover" sizes="80px" />
      </div>
    );
  }

  return (
    <div className={classes}>
      <span>{getInitials(name)}</span>
    </div>
  );
}