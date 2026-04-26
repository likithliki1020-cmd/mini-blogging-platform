import Link from "next/link";
import type { Metadata } from "next";

import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = { title: "Account" };

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative grid min-h-screen lg:grid-cols-2">
      {/* ── Left panel — branding ──────────────────── */}
      <div className="relative hidden flex-col justify-between overflow-hidden border-r border-border bg-card p-12 lg:flex">
        {/* Background texture */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 80% at 20% 80%, hsl(38 55% 55% / 0.1) 0%, transparent 60%)",
          }}
        />

        {/* Logo */}
        <Link
          href="/"
          className="relative z-10 text-2xl font-black tracking-tighter text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Ink<span className="text-primary">Well</span>
        </Link>

        {/* Pull quote */}
        <div className="relative z-10">
          <div className="mb-4 h-px w-8 bg-primary" />
          <blockquote
            className="text-2xl font-medium italic leading-snug text-foreground/80 md:text-3xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            "Writing is thinking. To write well is to think clearly."
          </blockquote>
          <p className="mt-4 text-sm text-muted-foreground">— David McCullough</p>
        </div>

        <p className="relative z-10 text-xs text-muted-foreground/60">
          © {new Date().getFullYear()} {APP_NAME}
        </p>
      </div>

      {/* ── Right panel — form ──────────────────────── */}
      <div className="flex flex-col items-center justify-center px-4 py-12 sm:px-8">
        {/* Mobile logo */}
        <Link
          href="/"
          className="mb-10 text-2xl font-black tracking-tighter text-foreground lg:hidden"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Ink<span className="text-primary">Well</span>
        </Link>

        <div className="w-full max-w-[400px]">
          {children}
        </div>
      </div>
    </div>
  );
}