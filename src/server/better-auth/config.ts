import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";

import { env } from "@/env";
import { db }  from "@/server/db";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
  }),

  secret     : env.BETTER_AUTH_SECRET,
  baseURL    : env.BETTER_AUTH_URL,
  basePath   : "/api/auth",

  emailAndPassword: {
    enabled              : true,
    requireEmailVerification: false,     // set true in prod + add email provider
    minPasswordLength    : 8,
  },

  socialProviders: {
    github: {
      clientId     : env.BETTER_AUTH_GITHUB_CLIENT_ID,
      clientSecret : env.BETTER_AUTH_GITHUB_CLIENT_SECRET,
      redirectURI  : `${env.BETTER_AUTH_URL}/api/auth/callback/github`,
    },
  },

  session: {
    expiresIn         : 60 * 60 * 24 * 30,  // 30 days
    updateAge         : 60 * 60 * 24,        // refresh daily
    cookieCache       : {
      enabled   : true,
      maxAge    : 60 * 5,                    // cache session 5 min
    },
  },

  user: {
    additionalFields: {
      username  : { type: "string", required: false, unique: true },
      bio       : { type: "string", required: false               },
      role      : { type: "string", required: false, defaultValue: "user" },
      isActive  : { type: "boolean", required: false, defaultValue: true  },
    },
  },

  rateLimit: {
    enabled      : true,
    window       : 60,
    max          : 100,
  },

  trustedOrigins: [env.BETTER_AUTH_URL, env.NEXT_PUBLIC_APP_URL],
});

export type Session = typeof auth.$Infer.Session;
export type User    = typeof auth.$Infer.Session.user;