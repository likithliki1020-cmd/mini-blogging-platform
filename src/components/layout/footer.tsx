import Link from "next/link";
import { APP_NAME } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6">
        <Link
          href="/"
          className="font-black tracking-tighter text-foreground/60 hover:text-foreground transition-colors"
          style={{ fontFamily: "var(--font-display)", fontSize: "1rem" }}
        >
          Ink<span className="text-primary/70">Well</span>
        </Link>
        <span>© {new Date().getFullYear()} {APP_NAME}. All rights reserved.</span>
        <div className="flex gap-4">
          <Link href="/explore" className="hover:text-foreground transition-colors">Explore</Link>
          <Link href="/blog/new" className="hover:text-foreground transition-colors">Write</Link>
        </div>
      </div>
    </footer>
  );
}