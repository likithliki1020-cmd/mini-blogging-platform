import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
      <p className="section-label text-primary">404</p>
      <h1
        className="text-6xl font-black tracking-tighter md:text-8xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Page Not Found
      </h1>
      <p className="max-w-md text-muted-foreground">
        The page you're looking for doesn't exist, was removed, or had its URL changed.
      </p>
      <div className="gold-rule mx-auto" />
      <Button asChild variant="outline" className="rounded-none">
        <Link href="/">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
        </Link>
      </Button>
    </main>
  );
}