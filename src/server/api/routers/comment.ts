import { and, desc, eq, isNull } from "drizzle-orm";
import { z } from "zod";

import { blog, comment, notification } from "@/server/db/schema";
import { commentCreateSchema } from "@/lib/validators";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "../trpc";

export const commentRouter = createTRPCRouter({

  getByBlog: publicProcedure
    .input(z.object({ blogId: z.string() }))
    .query(async ({ ctx, input }) => {
      // Fetch top-level comments with nested replies (2 levels)
      const topLevel = await ctx.db.query.comment.findMany({
        where   : and(eq(comment.blogId, input.blogId), isNull(comment.parentId), eq(comment.isDeleted, false)),
        orderBy : [desc(comment.createdAt)],
        with    : {
          author  : { columns: { id: true, name: true, username: true, image: true } },
          replies : {
            where : eq(comment.isDeleted, false),
            with  : { author: { columns: { id: true, name: true, username: true, image: true } } },
            orderBy: [desc(comment.createdAt)],
          },
        },
      });
      return topLevel;
    }),

  create: protectedProcedure
    .input(commentCreateSchema)
    .mutation(async ({ ctx, input }) => {
      const { blogId, parentId, content } = input;

      // Validate blog exists
      const post = await ctx.db.query.blog.findFirst({ where: eq(blog.id, blogId) });
      if (!post) throw new Error("Blog not found");

      // If reply, validate parent exists and belongs to same blog
      if (parentId) {
        const parent = await ctx.db.query.comment.findFirst({ where: eq(comment.id, parentId) });
        if (!parent || parent.blogId !== blogId) throw new Error("Invalid parent comment");
      }

      const [newComment] = await ctx.db
        .insert(comment)
        .values({ content, blogId, authorId: ctx.session.user.id, parentId })
        .returning();

      // Notify blog author (unless commenting on own post)
      if (post.authorId !== ctx.session.user.id) {
        await ctx.db.insert(notification).values({
          userId      : post.authorId,
          type        : parentId ? "reply" : "comment",
          referenceId : newComment!.id,
        });
      }

      return newComment;
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const existing = await ctx.db.query.comment.findFirst({ where: eq(comment.id, input.id) });
      if (!existing) throw new Error("Comment not found");
      if (existing.authorId !== ctx.session.user.id)
        throw new Error("Unauthorized");

      // Soft delete to preserve thread structure
      await ctx.db
        .update(comment)
        .set({ isDeleted: true, content: "[deleted]", updatedAt: new Date() })
        .where(eq(comment.id, input.id));

      return { success: true };
    }),

  moderate: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // Blog authors can moderate comments on their own posts
      const c = await ctx.db.query.comment.findFirst({
        where : eq(comment.id, input.id),
        with  : { blog: { columns: { authorId: true } } },
      });
      if (!c) throw new Error("Not found");

      const isBlogAuthor = c.blog.authorId === ctx.session.user.id;
      const isAdmin      = (ctx.session.user as { role?: string }).role === "admin";

      if (!isBlogAuthor && !isAdmin) throw new Error("Unauthorized");

      await ctx.db
        .update(comment)
        .set({ isDeleted: true, content: "[removed by moderator]", updatedAt: new Date() })
        .where(eq(comment.id, input.id));

      return { success: true };
    }),
});