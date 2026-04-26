import { desc, eq, sql } from "drizzle-orm";
import { z } from "zod";

import { blog, comment, like, user } from "@/server/db/schema";
import { paginationSchema } from "@/lib/validators";
import { adminProcedure, createTRPCRouter } from "../trpc";

export const adminRouter = createTRPCRouter({

  // ── Users ──────────────────────────────────────────────────────────────────

  listUsers: adminProcedure
    .input(paginationSchema.extend({ search: z.string().optional() }))
    .query(async ({ ctx, input }) => {
      const { page, limit } = input;
      const users = await ctx.db.query.user.findMany({
        columns : { id: true, name: true, email: true, username: true, role: true, isActive: true, createdAt: true },
        orderBy : [desc(user.createdAt)],
        limit,
        offset  : (page - 1) * limit,
      });
      return users;
    }),

  toggleUserStatus: adminProcedure
    .input(z.object({ userId: z.string(), isActive: z.boolean() }))
    .mutation(async ({ ctx, input }) => {
      const [updated] = await ctx.db
        .update(user)
        .set({ isActive: input.isActive, updatedAt: new Date() })
        .where(eq(user.id, input.userId))
        .returning({ id: user.id, isActive: user.isActive });
      return updated;
    }),

  setUserRole: adminProcedure
    .input(z.object({ userId: z.string(), role: z.enum(["user", "admin"]) }))
    .mutation(async ({ ctx, input }) => {
      const [updated] = await ctx.db
        .update(user)
        .set({ role: input.role, updatedAt: new Date() })
        .where(eq(user.id, input.userId))
        .returning({ id: user.id, role: user.role });
      return updated;
    }),

  // ── Blogs ─────────────────────────────────────────────────────────────────

  listAllBlogs: adminProcedure
    .input(paginationSchema.extend({ status: z.enum(["draft", "published", "archived"]).optional() }))
    .query(async ({ ctx, input }) => {
      const { page, limit, status } = input;
      return ctx.db.query.blog.findMany({
        where   : status ? eq(blog.status, status) : undefined,
        orderBy : [desc(blog.createdAt)],
        limit,
        offset  : (page - 1) * limit,
        with    : { author: { columns: { id: true, name: true, email: true } } },
      });
    }),

  removeBlog: adminProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(blog).where(eq(blog.id, input.id));
      return { success: true };
    }),

  archiveBlog: adminProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const [updated] = await ctx.db
        .update(blog)
        .set({ status: "archived", updatedAt: new Date() })
        .where(eq(blog.id, input.id))
        .returning();
      return updated;
    }),

  // ── Reports ────────────────────────────────────────────────────────────────

  getActivityReport: adminProcedure.query(async ({ ctx }) => {
    const [
      [{ totalUsers }],
      [{ totalBlogs }],
      [{ totalPublished }],
      [{ totalComments }],
      [{ totalLikes }],
      recentBlogs,
    ] = await Promise.all([
      ctx.db.select({ totalUsers    : sql<number>`count(*)::int` }).from(user),
      ctx.db.select({ totalBlogs    : sql<number>`count(*)::int` }).from(blog),
      ctx.db.select({ totalPublished: sql<number>`count(*)::int` }).from(blog).where(eq(blog.status, "published")),
      ctx.db.select({ totalComments : sql<number>`count(*)::int` }).from(comment),
      ctx.db.select({ totalLikes    : sql<number>`count(*)::int` }).from(like),
      ctx.db.query.blog.findMany({
        orderBy : [desc(blog.createdAt)],
        limit   : 10,
        with    : { author: { columns: { id: true, name: true } } },
        columns : { id: true, title: true, status: true, views: true, createdAt: true },
      }),
    ]);

    return {
      stats: { totalUsers, totalBlogs, totalPublished, totalComments, totalLikes },
      recentBlogs,
    };
  }),
});