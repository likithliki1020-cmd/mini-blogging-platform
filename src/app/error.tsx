"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ErrorProps {
  error  : Error & { digest?: string };
  reset  : () => void;
}

export default function ErrorPage({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
      <div className="inline-flex h-14 w-14 items-center justify-center border border-destructive/40 text-destructive">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h1
        className="text-4xl font-bold"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Something went wrong
      </h1>
      <p className="max-w-md text-sm text-muted-foreground">
        {error.message ?? "An unexpected error occurred. Please try again."}
      </p>
      {error.digest && (
        <p className="font-mono text-xs text-muted-foreground/50">
          Error ID: {error.digest}
        </p>
      )}
      <Button onClick={reset} className="rounded-none gap-2">
        <RotateCcw className="h-4 w-4" /> Try Again
      </Button>
    </main>
  );
}