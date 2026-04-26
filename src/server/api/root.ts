import { createCallerFactory, createTRPCRouter } from "@/server/api/trpc";
import { adminRouter }       from "./routers/admin";
import { blogRouter }        from "./routers/blog";
import { commentRouter }     from "./routers/comment";
import { interactionRouter } from "./routers/interaction";
import { userRouter }        from "./routers/user";

export const appRouter = createTRPCRouter({
  blog        : blogRouter,
  comment     : commentRouter,
  interaction : interactionRouter,
  user        : userRouter,
  admin       : adminRouter,
});

export type AppRouter = typeof appRouter;

export const createCaller = createCallerFactory(appRouter);