import { eq } from "drizzle-orm";
import { z } from "zod";

import { blog, user } from "@/server/db/schema";
import { profileUpdateSchema } from "@/lib/validators";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "../trpc";

export const userRouter = createTRPCRouter({

  getPublicProfile: publicProcedure
    .input(z.object({ username: z.string() }))
    .query(async ({ ctx, input }) => {
      const profile = await ctx.db.query.user.findFirst({
        where   : eq(user.username, input.username),
        columns : { id: true, name: true, username: true, image: true, bio: true, createdAt: true },
      });
      if (!profile) throw new Error("User not found");

      const blogs = await ctx.db.query.blog.findMany({
        where   : eq(blog.authorId, profile.id),
        columns : { id: true, title: true, slug: true, excerpt: true, coverImage: true, publishedAt: true, views: true },
        with    : { category: true, tags: { with: { tag: true } }, likes: { columns: { id: true } } },
      });

      return { ...profile, blogs };
    }),

  updateProfile: protectedProcedure
    .input(profileUpdateSchema)
    .mutation(async ({ ctx, input }) => {
      // Check username uniqueness if changing
      if (input.username) {
        const conflict = await ctx.db.query.user.findFirst({
          where: eq(user.username, input.username),
        });
        if (conflict && conflict.id !== ctx.session.user.id)
          throw new Error("Username already taken");
      }

      const [updated] = await ctx.db
        .update(user)
        .set({ ...input, updatedAt: new Date() })
        .where(eq(user.id, ctx.session.user.id))
        .returning({
          id       : user.id,
          name     : user.name,
          username : user.username,
          bio      : user.bio,
          image    : user.image,
        });

      return updated;
    }),

  getMe: protectedProcedure.query(async ({ ctx }) => {
    return ctx.db.query.user.findFirst({
      where   : eq(user.id, ctx.session.user.id),
      columns : { id: true, name: true, email: true, username: true, image: true, bio: true, role: true, createdAt: true },
    });
  }),
});