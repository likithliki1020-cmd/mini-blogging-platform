import type { Metadata } from "next";
import { redirect, notFound } from "next/navigation";

import { getSession }  from "@/server/better-auth/server";
import { api }         from "@/trpc/server";
import { BlogForm }    from "@/components/blog/blog-form";
import { PageHeader }  from "@/components/shared/page-header";

export const metadata: Metadata = { title: "Edit Post" };

interface EditBlogPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditBlogPage({ params }: EditBlogPageProps) {
  const session = await getSession();
  if (!session) redirect("/login");

  const { id } = await params;

  let blog;
  try {
    const myBlogs = await api.blog.getMyBlogs({ page: 1, limit: 50 });
    blog = myBlogs.find((b) => b.id === id);
    if (!blog) notFound();
    if (blog.authorId !== session.user.id) redirect("/dashboard");
  } catch {
    notFound();
  }

  // DB returns null for optional fields — BlogForm expects undefined
  // null is not assignable to string | undefined so we normalize here
  const initialData = {
    id         : blog.id,
    title      : blog.title,
    content    : blog.content,
    excerpt    : blog.excerpt    ?? undefined,
    coverImage : blog.coverImage ?? undefined,
    categoryId : blog.categoryId ?? undefined,
    status     : (blog.status === "archived" ? "draft" : blog.status) as "draft" | "published",
    tags       : blog.tags.map((t) => t.tag.name),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <PageHeader
        label="Edit"
        title="Edit Post"
        subtitle="Refine your writing."
      />
      <div className="mt-8">
        <BlogForm mode="edit" initialData={initialData} />
      </div>
    </div>
  );
}