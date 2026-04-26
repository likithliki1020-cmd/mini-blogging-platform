
import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { getSession } from "@/server/better-auth/server";
import { BlogForm }   from "@/components/blog/blog-form";
import { PageHeader } from "@/components/shared/page-header";

export const metadata: Metadata = { title: "New Post" };

export default async function NewBlogPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <PageHeader
        label="Write"
        title="New Post"
        subtitle="Write something worth reading."
      />
      <div className="mt-8">
        <BlogForm mode="create" />
      </div>
    </div>
  );
}