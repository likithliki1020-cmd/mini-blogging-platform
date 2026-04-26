import type { Metadata } from "next";
import Link from "next/link";

import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Create Account" };

export default function RegisterPage() {
  return (
    <div className="animate-fade-up">
      <div className="mb-8">
        <p className="section-label mb-2 text-primary">Get started</p>
        <h1
          className="text-3xl font-bold text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Create your account
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Already a member?{" "}
          <Link href="/login" className="text-primary underline underline-offset-4 hover:text-primary/80 transition-colors">
            Sign in
          </Link>
        </p>
      </div>
      <AuthForm mode="register" />
    </div>
  );
}