import { and, desc, eq, ilike, inArray, or, sql } from "drizzle-orm";
import { z } from "zod";

import { blog, blogTag, category, tag } from "@/server/db/schema";
import {
  blogCreateSchema,
  blogUpdateSchema,
  paginationSchema,
} from "@/lib/validators";
import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "../trpc";
import type { DB } from "@/server/db";

export const blogRouter = createTRPCRouter({

  // --- Public ---

  getFeed: publicProcedure
    .input(
      paginationSchema.extend({
        categorySlug : z.string().optional(),
        tagSlug      : z.string().optional(),
        search       : z.string().optional(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const { page, limit, categorySlug, tagSlug, search } = input;
      const offset = (page - 1) * limit;

      const categoryId = categorySlug
        ? (await ctx.db.query.category.findFirst({
            where: eq(category.slug, categorySlug),
          }))?.id
        : undefined;

      const tagId = tagSlug
        ? (await ctx.db.query.tag.findFirst({ where: eq(tag.slug, tagSlug) }))?.id
        : undefined;

      let tagBlogIds: string[] | undefined;
      if (tagId) {
        const rows = await ctx.db
          .select({ blogId: blogTag.blogId })
          .from(blogTag)
          .where(eq(blogTag.tagId, tagId));
        tagBlogIds = rows.map((r) => r.blogId);
        if (tagBlogIds.length === 0) return { blogs: [], total: 0 };
      }

      const conditions = [
        eq(blog.status, "published"),
        categoryId ? eq(blog.categoryId, categoryId) : undefined,
        tagBlogIds  ? inArray(blog.id, tagBlogIds)   : undefined,
        search
          ? or(
              ilike(blog.title,   `%${search}%`),
              ilike(blog.excerpt, `%${search}%`),
            )
          : undefined,
      ].filter((c): c is NonNullable<typeof c> => c !== undefined);

      const [blogs, countResult] = await Promise.all([
        ctx.db.query.blog.findMany({
          where   : and(...conditions),
          orderBy : [desc(blog.publishedAt)],
          limit,
          offset,
          with: {
            author   : { columns: { id: true, name: true, username: true, image: true } },
            category : { columns: { id: true, name: true, slug: true } },
            tags     : { with: { tag: true } },
            likes    : { columns: { id: true } },
          },
        }),
        ctx.db
          .select({ count: sql<number>`count(*)::int` })
          .from(blog)
          .where(and(...conditions)),
      ]);

      return { blogs, total: countResult[0]?.count ?? 0 };
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      const post = await ctx.db.query.blog.findFirst({
        where: and(
          eq(blog.slug, input.slug),
          eq(blog.status, "published"),
        ),
        with: {
          author   : { columns: { id: true, name: true, username: true, image: true, bio: true } },
          category : true,
          tags     : { with: { tag: true } },
          likes    : { columns: { userId: true } },
        },
      });

      if (!post) throw new Error("Blog not found");

      // Fire and forget — don't block response
      void ctx.db
        .update(blog)
        .set({ views: sql`${blog.views} + 1` })
        .where(eq(blog.id, post.id));

      return post;
    }),

  // --- Protected ---

  getMyBlogs: protectedProcedure
    .input(
      paginationSchema.extend({
        status: z.enum(["draft", "published", "archived"]).optional(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const { page, limit, status } = input;

      const conditions = [
        eq(blog.authorId, ctx.session.user.id),
        status ? eq(blog.status, status) : undefined,
      ].filter((c): c is NonNullable<typeof c> => c !== undefined);

      return ctx.db.query.blog.findMany({
        where   : and(...conditions),
        orderBy : [desc(blog.updatedAt)],
        limit,
        offset  : (page - 1) * limit,
        with: {
          category : true,
          tags     : { with: { tag: true } },
          likes    : { columns: { id: true } },
        },
      });
    }),

  // --- Stats ---

  getMyStats: protectedProcedure.query(async ({ ctx }) => {
    const [publishedResult, draftResult, archivedResult] = await Promise.all([
      ctx.db
        .select({
          count : sql<number>`count(*)::int`,
          views : sql<number>`coalesce(sum(${blog.views}), 0)::int`,
        })
        .from(blog)
        .where(and(
          eq(blog.authorId, ctx.session.user.id),
          eq(blog.status, "published"),
        )),
      ctx.db
        .select({ count: sql<number>`count(*)::int` })
        .from(blog)
        .where(and(
          eq(blog.authorId, ctx.session.user.id),
          eq(blog.status, "draft"),
        )),
      ctx.db
        .select({ count: sql<number>`count(*)::int` })
        .from(blog)
        .where(and(
          eq(blog.authorId, ctx.session.user.id),
          eq(blog.status, "archived"),
        )),
    ]);

    return {
      published  : publishedResult[0]?.count ?? 0,
      drafts     : draftResult[0]?.count     ?? 0,
      archived   : archivedResult[0]?.count  ?? 0,
      totalViews : publishedResult[0]?.views  ?? 0,
    };
  }),

  create: protectedProcedure
    .input(blogCreateSchema)
    .mutation(async ({ ctx, input }) => {
      const { tags: tagNames, ...rest } = input;
      const slug = await generateUniqueSlug(ctx.db, rest.title);

      const [newBlog] = await ctx.db
        .insert(blog)
        .values({
          ...rest,
          slug,
          authorId    : ctx.session.user.id,
          publishedAt : rest.status === "published" ? new Date() : undefined,
        })
        .returning();

      if (!newBlog) throw new Error("Failed to create blog");

      if (tagNames?.length) {
        await upsertBlogTags(ctx.db, newBlog.id, tagNames);
      }

      return newBlog;
    }),

  update: protectedProcedure
    .input(blogUpdateSchema)
    .mutation(async ({ ctx, input }) => {
      const { id, tags: tagNames, ...rest } = input;

      if (!id) throw new Error("Blog ID required");

      const existing = await ctx.db.query.blog.findFirst({
        where: eq(blog.id, id),
      });
      if (!existing) throw new Error("Blog not found");
      if (existing.authorId !== ctx.session.user.id)
        throw new Error("Unauthorized");

      const wasPublished =
        existing.status !== "published" && rest.status === "published";

      const [updated] = await ctx.db
        .update(blog)
        .set({
          ...rest,
          updatedAt   : new Date(),
          publishedAt : wasPublished ? new Date() : existing.publishedAt,
        })
        .where(eq(blog.id, id))
        .returning();

      if (tagNames !== undefined) {
        await ctx.db.delete(blogTag).where(eq(blogTag.blogId, id));
        if (tagNames.length) await upsertBlogTags(ctx.db, id, tagNames);
      }

      return updated;
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const existing = await ctx.db.query.blog.findFirst({
        where: eq(blog.id, input.id),
      });
      if (!existing) throw new Error("Blog not found");
      if (existing.authorId !== ctx.session.user.id)
        throw new Error("Unauthorized");

      await ctx.db.delete(blog).where(eq(blog.id, input.id));
      return { success: true };
    }),

  publish: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const existing = await ctx.db.query.blog.findFirst({
        where: eq(blog.id, input.id),
      });
      if (!existing) throw new Error("Blog not found");
      if (existing.authorId !== ctx.session.user.id)
        throw new Error("Unauthorized");

      const [updated] = await ctx.db
        .update(blog)
        .set({
          status      : "published",
          publishedAt : new Date(),
          updatedAt   : new Date(),
        })
        .where(eq(blog.id, input.id))
        .returning();

      return updated;
    }),

  saveDraft: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const existing = await ctx.db.query.blog.findFirst({
        where: eq(blog.id, input.id),
      });
      if (!existing) throw new Error("Blog not found");
      if (existing.authorId !== ctx.session.user.id)
        throw new Error("Unauthorized");

      const [updated] = await ctx.db
        .update(blog)
        .set({ status: "draft", updatedAt: new Date() })
        .where(eq(blog.id, input.id))
        .returning();

      return updated;
    }),

  // --- Categories & Tags ---

  getCategories: publicProcedure.query(({ ctx }) =>
    ctx.db.query.category.findMany({
      orderBy: (c, { asc }) => [asc(c.name)],
    }),
  ),

  getTags: publicProcedure.query(({ ctx }) =>
    ctx.db.query.tag.findMany({
      orderBy: (t, { asc }) => [asc(t.name)],
    }),
  ),

  createCategory: protectedProcedure
    .input(z.object({ name: z.string().min(1).max(80) }))
    .mutation(async ({ ctx, input }) => {
      const slug = slugify(input.name);
      const [cat] = await ctx.db
        .insert(category)
        .values({ name: input.name, slug })
        .onConflictDoNothing()
        .returning();
      return cat;
    }),
});

// --- Helpers ---

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function generateUniqueSlug(db: DB, title: string): Promise<string> {
  const base = slugify(title);
  let slug   = base;
  let i      = 1;

  while (true) {
    const existing = await db.query.blog.findFirst({
      where   : eq(blog.slug, slug),
      columns : { id: true },
    });
    if (!existing) return slug;
    slug = `${base}-${i++}`;
  }
}

async function upsertBlogTags(
  db       : DB,
  blogId   : string,
  tagNames : string[],
): Promise<void> {
  for (const name of tagNames) {
    const slug = slugify(name);

    let tagRow = await db.query.tag.findFirst({
      where   : eq(tag.slug, slug),
      columns : { id: true },
    });

    if (!tagRow) {
      const [inserted] = await db
        .insert(tag)
        .values({ name, slug })
        .returning({ id: tag.id });
      tagRow = inserted;
    }

    if (!tagRow) continue;

    await db
      .insert(blogTag)
      .values({ blogId, tagId: tagRow.id })
      .onConflictDoNothing();
  }
}