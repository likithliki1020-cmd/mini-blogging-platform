"use client";

import { api }               from "@/trpc/react";
import { NotificationItem }  from "./notification-item";
import { Button }            from "@/components/ui/button";
import { Skeleton }          from "@/components/ui/skeleton";

export function NotificationList() {
  const utils = api.useUtils();
  const { data: notifications = [], isLoading } = api.interaction.getNotifications.useQuery({ unreadOnly: false });

  const markAll = api.interaction.markAllRead.useMutation({
    onSuccess: () => utils.interaction.getNotifications.invalidate(),
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[0,1,2,3].map(i => <Skeleton key={i} className="h-16 w-full rounded-none" />)}
      </div>
    );
  }

  return (
    <div>
      {unreadCount > 0 && (
        <div className="mb-4 flex justify-end">
          <Button
            variant="outline"
            size="sm"
            className="rounded-none text-xs"
            onClick={() => markAll.mutate()}
            disabled={markAll.isPending}
          >
            Mark all as read ({unreadCount})
          </Button>
        </div>
      )}
      {notifications.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted-foreground">
          You're all caught up — no notifications yet.
        </p>
      ) : (
        <div className="border border-border divide-y divide-border">
          {notifications.map((n) => (
            <NotificationItem key={n.id} notification={n} />
          ))}
        </div>
      )}
    </div>
  );
}