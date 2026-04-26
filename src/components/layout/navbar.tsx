"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PenLine, Menu, X } from "lucide-react";
import { useState } from "react";

import { Button }           from "@/components/ui/button";
import { ThemeToggle }      from "./theme-toggle";
import { UserMenu }         from "@/components/auth/user-menu";
import { NotificationBell } from "@/components/interaction/notification-bell";
import { useSession }       from "@/hooks/use-session";
import { NAV_LINKS }        from "@/lib/constants";
import { cn }               from "@/lib/utils";

export function Navbar() {
  const pathname        = usePathname();
  const { session }     = useSession();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">

        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-black tracking-tighter text-foreground transition-opacity hover:opacity-80"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Ink<span className="text-primary">Well</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3 py-1.5 text-sm transition-colors hover:text-foreground",
                pathname === link.href
                  ? "text-foreground font-medium"
                  : "text-muted-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-1">
          <ThemeToggle />

          {session ? (
            <>
              <NotificationBell />
              <Button
                asChild
                size="sm"
                className="ml-1 hidden rounded-none px-4 text-xs font-semibold tracking-wide sm:flex"
              >
                <Link href="/new">
                  <PenLine className="mr-1.5 h-3.5 w-3.5" /> Write
                </Link>
              </Button>
              <UserMenu />
            </>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Button asChild variant="ghost" size="sm" className="rounded-none text-xs">
                <Link href="/login">Sign In</Link>
              </Button>
              <Button asChild size="sm" className="rounded-none px-4 text-xs font-semibold tracking-wide">
                <Link href="/register">Get Started</Link>
              </Button>
            </div>
          )}

          {/* Mobile toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="ml-1 h-9 w-9 rounded-none md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "py-2 text-sm transition-colors",
                  pathname === link.href
                    ? "text-foreground font-medium"
                    : "text-muted-foreground",
                )}
              >
                {link.label}
              </Link>
            ))}
            {session ? (
              <Link
                href="/new"
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center gap-1.5 py-2 text-sm font-medium text-primary"
              >
                <PenLine className="h-4 w-4" /> Write a post
              </Link>
            ) : (
              <div className="mt-3 flex flex-col gap-2">
                <Button asChild variant="outline" size="sm" className="rounded-none">
                  <Link href="/login" onClick={() => setOpen(false)}>Sign In</Link>
                </Button>
                <Button asChild size="sm" className="rounded-none">
                  <Link href="/register" onClick={() => setOpen(false)}>Get Started</Link>
                </Button>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}