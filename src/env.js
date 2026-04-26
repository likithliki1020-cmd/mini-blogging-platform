import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    // ── Database ────────────────────────────────────
    DATABASE_URL : z.string().url(),
    NODE_ENV     : z.enum(["development", "test", "production"]).default("development"),

    // ── better-auth ─────────────────────────────────
    BETTER_AUTH_SECRET : z.string().min(32),
    BETTER_AUTH_URL    : z.string().url().default("http://localhost:3000"),

    // ── OAuth ────────────────────────────────────────
    BETTER_AUTH_GITHUB_CLIENT_ID     : z.string(),
    BETTER_AUTH_GITHUB_CLIENT_SECRET : z.string(),
  },
  client: {
    NEXT_PUBLIC_APP_URL : z.string().url().default("http://localhost:3000"),
  },
  runtimeEnv: {
    DATABASE_URL                     : process.env.DATABASE_URL,
    NODE_ENV                         : process.env.NODE_ENV,
    BETTER_AUTH_SECRET               : process.env.BETTER_AUTH_SECRET,
    BETTER_AUTH_URL                  : process.env.BETTER_AUTH_URL,
    BETTER_AUTH_GITHUB_CLIENT_ID     : process.env.BETTER_AUTH_GITHUB_CLIENT_ID,
    BETTER_AUTH_GITHUB_CLIENT_SECRET : process.env.BETTER_AUTH_GITHUB_CLIENT_SECRET,
    NEXT_PUBLIC_APP_URL              : process.env.NEXT_PUBLIC_APP_URL,
  },
  skipValidation : !!process.env.SKIP_ENV_VALIDATION,
  emptyStringAsUndefined: true,
});