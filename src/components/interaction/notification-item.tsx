"use client";

import { Heart, MessageSquare, CornerDownRight } from "lucide-react";
import { api }               from "@/trpc/react";
import { formatRelativeDate, cn } from "@/lib/utils";

interface NotifItemProps {
  notification: {
    id          : string;
    type        : "comment" | "reply" | "like";
    referenceId : string;
    isRead      : boolean;
    createdAt   : Date | string;
  };
}

const ICON_MAP = {
  comment : MessageSquare,
  reply   : CornerDownRight,
  like    : Heart,
};

const LABEL_MAP = {
  comment : "Someone commented on your post",
  reply   : "Someone replied to your comment",
  like    : "Someone liked your post",
};

export function NotificationItem({ notification }: NotifItemProps) {
  const utils = api.useUtils();
  const markRead = api.interaction.markRead.useMutation({
    onSuccess: () => utils.interaction.getNotifications.invalidate(),
  });

  const Icon = ICON_MAP[notification.type];

  return (
    <div
      className={cn(
        "flex items-start gap-3 px-4 py-3 cursor-pointer hover:bg-muted/50 transition-colors",
        !notification.isRead && "bg-primary/5",
      )}
      onClick={() => !notification.isRead && markRead.mutate({ id: notification.id })}
    >
      <div className={cn(
        "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
        notification.type === "like"    ? "bg-red-100 text-red-500 dark:bg-red-900/30"    :
        notification.type === "reply"   ? "bg-blue-100 text-blue-500 dark:bg-blue-900/30" :
                                          "bg-amber-100 text-amber-600 dark:bg-amber-900/30",
      )}>
        <Icon className="h-3.5 w-3.5" />
      </div>
      <div className="flex-1 space-y-0.5">
        <p className="text-sm leading-snug">{LABEL_MAP[notification.type]}</p>
        <p className="text-xs text-muted-foreground">{formatRelativeDate(notification.createdAt)}</p>
      </div>
      {!notification.isRead && (
        <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
      )}
    </div>
  );
}