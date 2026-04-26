"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, Users, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";
import { ADMIN_NAV_LINKS } from "@/lib/constants";

const ICON_MAP = {
  "/admin"         : LayoutDashboard,
  "/admin/blogs"   : FileText,
  "/admin/users"   : Users,
  "/admin/reports" : BarChart3,
} as const;

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <nav className="space-y-0.5">
      <p className="section-label mb-3 px-3">Administration</p>
      {ADMIN_NAV_LINKS.map(({ href, label }) => {
        const Icon = ICON_MAP[href as keyof typeof ICON_MAP] ?? LayoutDashboard;
        return (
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
        );
      })}
    </nav>
  );
}