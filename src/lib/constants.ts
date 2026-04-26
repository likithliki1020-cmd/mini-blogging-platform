export const APP_NAME        = "InkWell";
export const APP_DESCRIPTION = "A place for ideas worth reading.";
export const APP_URL         = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const BLOGS_PER_PAGE    = 12;
export const COMMENTS_PER_PAGE = 20;
export const MAX_TAGS_PER_BLOG = 10;
export const MAX_FILE_SIZE_MB  = 4;

export const NAV_LINKS = [
  { label: "Explore", href: "/explore" },
  { label: "Write",   href: "/new"     }, // was /blog/new
] as const;

export const ADMIN_NAV_LINKS = [
  { label: "Overview", href: "/admin"         },
  { label: "Blogs",    href: "/admin/blogs"   },
  { label: "Users",    href: "/admin/users"   },
  { label: "Reports",  href: "/admin/reports" },
] as const;

export const BLOG_STATUSES = {
  draft     : { label: "Draft",     color: "text-amber-500"   },
  published : { label: "Published", color: "text-emerald-500" },
  archived  : { label: "Archived",  color: "text-zinc-500"    },
} as const;

export const ROLES = {
  user  : "user",
  admin : "admin",
} as const;