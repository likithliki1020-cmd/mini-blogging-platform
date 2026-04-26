import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { like, notification } from "@/server/db/schema";
import { blog } from "@/server/db/schema";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "../trpc";

export const interactionRouter = createTRPCRouter({

  getLikeCount: publicProcedure
    .input(z.object({ blogId: z.string() }))
    .query(async ({ ctx, input }) => {
      const likes = await ctx.db.query.like.findMany({
        where  : eq(like.blogId, input.blogId),
        columns: { userId: true },
      });
      const likedByMe = ctx.session?.user
        ? likes.some((l) => l.userId === ctx.session!.user.id)
        : false;
      return { count: likes.length, likedByMe };
    }),

  toggleLike: protectedProcedure
    .input(z.object({ blogId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const existing = await ctx.db.query.like.findFirst({
        where: and(eq(like.blogId, input.blogId), eq(like.userId, ctx.session.user.id)),
      });

      if (existing) {
        await ctx.db.delete(like).where(eq(like.id, existing.id));
        return { liked: false };
      }

      await ctx.db.insert(like).values({ blogId: input.blogId, userId: ctx.session.user.id });

      // Notify blog author
      const post = await ctx.db.query.blog.findFirst({ where: eq(blog.id, input.blogId) });
      if (post && post.authorId !== ctx.session.user.id) {
        await ctx.db.insert(notification).values({
          userId      : post.authorId,
          type        : "like",
          referenceId : input.blogId,
        });
      }

      return { liked: true };
    }),

  getNotifications: protectedProcedure
    .input(z.object({ unreadOnly: z.boolean().default(false) }))
    .query(async ({ ctx, input }) => {
      const { unreadOnly } = input;
      return ctx.db.query.notification.findMany({
        where   : and(
          eq(notification.userId, ctx.session.user.id),
          unreadOnly ? eq(notification.isRead, false) : undefined,
        ),
        orderBy : (n, { desc }) => [desc(n.createdAt)],
        limit   : 50,
      });
    }),

  markAllRead: protectedProcedure.mutation(async ({ ctx }) => {
    await ctx.db
      .update(notification)
      .set({ isRead: true })
      .where(and(eq(notification.userId, ctx.session.user.id), eq(notification.isRead, false)));
    return { success: true };
  }),

  markRead: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(notification)
        .set({ isRead: true })
        .where(and(eq(notification.id, input.id), eq(notification.userId, ctx.session.user.id)));
      return { success: true };
    }),
});