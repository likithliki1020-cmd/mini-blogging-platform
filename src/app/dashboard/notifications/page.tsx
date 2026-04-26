import type { Metadata } from "next";
import { Suspense } from "react";

import { api, HydrateClient }  from "@/trpc/server";
import { NotificationList }    from "@/components/interaction/notification-list";
import { PageHeader }          from "@/components/shared/page-header";
import { Skeleton }            from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Notifications" };

export default async function NotificationsPage() {
  void api.interaction.getNotifications.prefetch({ unreadOnly: false });

  return (
    <HydrateClient>
      <PageHeader
        label="Inbox"
        title="Notifications"
        subtitle="Comments, replies, and likes on your posts."
      />
      <div className="mt-8">
        <Suspense fallback={<Skeleton className="h-64 w-full rounded-none" />}>
          <NotificationList />
        </Suspense>
      </div>
    </HydrateClient>
  );
}