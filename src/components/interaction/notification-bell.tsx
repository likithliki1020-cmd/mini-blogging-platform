"use client";

import { Bell } from "lucide-react";
import { useRouter } from "next/navigation";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button }           from "@/components/ui/button";
import { ScrollArea }       from "@/components/ui/scroll-area";
import { NotificationItem } from "./notification-item";
import { api }              from "@/trpc/react";

export function NotificationBell() {
  const router = useRouter();
  const utils  = api.useUtils();

  const { data: notifications = [] } = api.interaction.getNotifications.useQuery(
    { unreadOnly: false },
    { refetchInterval: 30_000 },
  );

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAll = api.interaction.markAllRead.useMutation({
    onSuccess: () => utils.interaction.getNotifications.invalidate(),
  });

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative h-9 w-9 rounded-none"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4 text-muted-foreground" />
          {unreadCount > 0 && (
            <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent align="end" className="w-80 rounded-none p-0">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <p className="text-sm font-semibold" style={{ fontFamily: "var(--font-display)" }}>
            Notifications
          </p>
          {unreadCount > 0 && (
            <button
              onClick={() => markAll.mutate()}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Mark all read
            </button>
          )}
        </div>

        <ScrollArea className="h-80">
          {notifications.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No notifications yet
            </p>
          ) : (
            <div className="divide-y divide-border">
              {notifications.map((n) => (
                <NotificationItem key={n.id} notification={n} />
              ))}
            </div>
          )}
        </ScrollArea>

        <div className="border-t border-border p-2">
          <Button
            variant="ghost"
            size="sm"
            className="w-full rounded-none text-xs"
            onClick={() => router.push("/dashboard/notifications")}
          >
            View all notifications
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}