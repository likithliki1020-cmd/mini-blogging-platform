import type { Metadata } from "next";
import Link from "next/link";

import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Sign In" };

export default function LoginPage() {
  return (
    <div className="animate-fade-up">
      <div className="mb-8">
        <p className="section-label mb-2 text-primary">Welcome back</p>
        <h1
          className="text-3xl font-bold text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Sign in to InkWell
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-primary underline underline-offset-4 hover:text-primary/80 transition-colors">
            Create one free
          </Link>
        </p>
      </div>
      <AuthForm mode="login" />
    </div>
  );
}