"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, Bell, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/dashboard",               label: "Overview",      icon: LayoutDashboard },
  { href: "/dashboard/notifications", label: "Notifications", icon: Bell            },
  { href: "/dashboard/settings",      label: "Settings",      icon: Settings        },
] as const;

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <nav className="space-y-0.5">
      <p className="section-label mb-3 px-3">My Account</p>
      {LINKS.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className={cn(
            "flex items-center gap-2.5 rounded-none border-l-2 px-3 py-2 text-sm transition-colors",
            pathname === href
              ? "border-primary bg-muted font-medium text-foreground"
              : "border-transparent text-muted-foreground hover:bg-muted hover:text-foreground",
          )}
        >
          <Icon className="h-4 w-4" />
          {label}
        </Link>
      ))}
    </nav>
  );
}