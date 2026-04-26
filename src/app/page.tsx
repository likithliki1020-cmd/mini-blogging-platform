import Link from "next/link";
import { ArrowRight, BookOpen, Feather, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { APP_NAME } from "@/lib/constants";
import { api, HydrateClient } from "@/trpc/server";

export default async function LandingPage() {
  // Prefetch recent published blogs for preview strip
  void api.blog.getFeed.prefetch({ page: 1, limit: 3 });

  return (
    <HydrateClient>
      <main className="min-h-screen bg-background">
        {/* ── Hero ─────────────────────────────────────── */}
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 text-center">
          {/* Background radial glow */}
          <div
            className="pointer-events-none absolute inset-0 z-0"
            aria-hidden
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 40%, hsl(38 55% 55% / 0.08) 0%, transparent 70%)",
            }}
          />

          {/* Horizontal rule decoration */}
          <div className="relative z-10 mb-8 flex items-center gap-4">
            <span className="h-px w-16 bg-primary/40" />
            <span className="section-label text-primary/70">Est. 2025</span>
            <span className="h-px w-16 bg-primary/40" />
          </div>

          {/* Wordmark */}
          <h1
            className="relative z-10 animate-fade-up text-[clamp(4rem,12vw,9rem)] font-black leading-none tracking-tighter text-foreground"
            style={{ fontFamily: "var(--font-display)", animationDelay: "0ms" }}
          >
            Ink
            <span className="text-primary">Well</span>
          </h1>

          <p
            className="relative z-10 mt-6 max-w-xl animate-fade-up text-lg text-muted-foreground"
            style={{ fontFamily: "var(--font-body)", animationDelay: "120ms", animationFillMode: "both" }}
          >
            A platform for writers who think deeply, readers who seek substance,
            and ideas that deserve a home.
          </p>

          <div
            className="relative z-10 mt-10 flex animate-fade-up flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: "220ms", animationFillMode: "both" }}
          >
            <Button asChild size="lg" className="rounded-none px-8 font-semibold tracking-wide">
              <Link href="/explore">
                Start Reading <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-none px-8 font-semibold tracking-wide"
            >
              <Link href="/register">Start Writing</Link>
            </Button>
          </div>

          {/* Scroll cue */}
          <div className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 animate-bounce">
            <div className="h-10 w-px bg-primary/30 mx-auto" />
          </div>
        </section>

        {/* ── Feature Strip ────────────────────────────── */}
        <section className="border-y border-border bg-card px-4 py-20">
          <div className="mx-auto max-w-5xl">
            <p className="section-label mb-10 text-center">Why InkWell</p>
            <div className="grid gap-12 md:grid-cols-3">
              {FEATURES.map((f, i) => (
                <div
                  key={f.title}
                  className="animate-fade-up group"
                  style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center border border-primary/40 text-primary">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3
                    className="mb-2 text-xl font-bold text-foreground"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {f.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA Banner ───────────────────────────────── */}
        <section className="relative overflow-hidden px-4 py-28 text-center">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 80% at 50% 50%, hsl(38 55% 55% / 0.06) 0%, transparent 70%)",
            }}
          />
          <div className="relative mx-auto max-w-2xl">
            <div className="gold-rule mx-auto mb-6" />
            <h2
              className="mb-4 text-4xl font-bold md:text-5xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Your ideas deserve to be read.
            </h2>
            <p className="mb-8 text-muted-foreground">
              Join thousands of writers sharing what matters to them.
            </p>
            <Button asChild size="lg" className="rounded-none px-10 font-semibold tracking-wide">
              <Link href="/register">
                Create Your Account <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* ── Minimal Footer ───────────────────────────── */}
        <footer className="border-t border-border px-4 py-8">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>
              {APP_NAME}
            </span>
            <span>© {new Date().getFullYear()} All rights reserved.</span>
            <div className="flex gap-4">
              <Link href="/explore" className="hover:text-foreground transition-colors">Explore</Link>
              <Link href="/register" className="hover:text-foreground transition-colors">Write</Link>
            </div>
          </div>
        </footer>
      </main>
    </HydrateClient>
  );
}

const FEATURES = [
  {
    icon  : Feather,
    title : "Write Beautifully",
    desc  : "A distraction-free editor built for long-form writing. Rich formatting, code blocks, images — everything a serious writer needs.",
  },
  {
    icon  : BookOpen,
    title : "Discover Ideas",
    desc  : "Browse by category, follow topics, and surface writing that expands your thinking — not just what's trending.",
  },
  {
    icon  : Users,
    title : "Build an Audience",
    desc  : "Your profile, your byline. Readers follow authors, not algorithms. Grow a readership that actually cares.",
  },
] as const;