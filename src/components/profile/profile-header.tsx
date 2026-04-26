"use client";

import Link from "next/link";
import { CalendarDays, FileText, Eye } from "lucide-react";

import { api }        from "@/trpc/react";
import { Avatar }     from "@/components/shared/avatar";
import { Badge }      from "@/components/ui/badge";
import { Button }     from "@/components/ui/button";
import { useSession } from "@/hooks/use-session";
import { formatDate } from "@/lib/utils";

export function ProfileHeader({ username }: { username: string }) {
  const { session }     = useSession();
  const { data: profile } = api.user.getPublicProfile.useQuery({ username });

  if (!profile) return null;

  const totalViews = profile.blogs.reduce((s, b) => s + b.views, 0);
  const isOwnProfile = session?.user?.id === profile.id;

  return (
    <div className="animate-fade-up">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        <Avatar name={profile.name} src={profile.image ?? undefined} size="xl" />
        <div className="flex-1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1
                className="text-3xl font-bold"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {profile.name}
              </h1>
              <p className="text-sm text-muted-foreground">@{username}</p>
            </div>
            {isOwnProfile && (
              <Button asChild variant="outline" size="sm" className="rounded-none shrink-0">
                <Link href="/dashboard/settings">Edit Profile</Link>
              </Button>
            )}
          </div>

          {profile.bio && (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground max-w-lg">
              {profile.bio}
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-5 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" />
              Joined {formatDate(profile.createdAt, { month: "long", year: "numeric" })}
            </span>
            <span className="flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5" />
              {profile.blogs.length} {profile.blogs.length === 1 ? "post" : "posts"}
            </span>
            <span className="flex items-center gap-1.5">
              <Eye className="h-3.5 w-3.5" />
              {totalViews.toLocaleString()} total views
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}