import type { Metadata } from "next";
import { notFound }  from "next/navigation";
import { Suspense }  from "react";

import { api, HydrateClient }  from "@/trpc/server";
import { ProfileHeader }       from "@/components/profile/profile-header";
import { ProfileBlogList }     from "@/components/profile/profile-blog-list";
import { Skeleton }            from "@/components/ui/skeleton";
import { Navbar }              from "@/components/layout/navbar";
import { Footer }              from "@/components/layout/footer";

interface ProfilePageProps {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({ params }: ProfilePageProps): Promise<Metadata> {
  const { username } = await params;
  try {
    const profile = await api.user.getPublicProfile({ username });
    return {
      title       : profile.name,
      description : profile.bio ?? `Read posts by ${profile.name} on InkWell.`,
    };
  } catch {
    return { title: "Profile Not Found" };
  }
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { username } = await params;

  try {
    void api.user.getPublicProfile.prefetch({ username });
  } catch {
    notFound();
  }

  return (
    <HydrateClient>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6">
          <Suspense
            fallback={
              <div className="space-y-4">
                <Skeleton className="h-24 w-24 rounded-full" />
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-72" />
              </div>
            }
          >
            <ProfileHeader username={username} />
          </Suspense>

          <hr className="my-10 border-border" />

          <Suspense
            fallback={
              <div className="grid gap-6 sm:grid-cols-2">
                {[0, 1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-48 rounded-none" />
                ))}
              </div>
            }
          >
            <ProfileBlogList username={username} />
          </Suspense>
        </main>
        <Footer />
      </div>
    </HydrateClient>
  );
}