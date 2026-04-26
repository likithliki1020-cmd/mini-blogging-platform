import { z } from "zod";

// --- Shared ---

export const paginationSchema = z.object({
  page  : z.number().int().min(1).default(1),
  limit : z.number().int().min(1).max(100).default(12),
});

// --- Blog ---

export const blogCreateSchema = z.object({
  title      : z.string().min(3, "Title must be at least 3 characters").max(255, "Title too long"),
  content    : z.string().min(1, "Content cannot be empty"),
  excerpt    : z.string().max(500, "Excerpt too long").optional(),
  coverImage : z.string().url("Must be a valid URL").optional().or(z.literal("")),
  status     : z.enum(["draft", "published"]),   // no .default() — always explicit
  categoryId : z.string().optional(),
  tags       : z.array(z.string().min(1).max(50)).max(10, "Max 10 tags").optional(),
});

export const blogUpdateSchema = blogCreateSchema.partial().extend({
  id     : z.string().min(1),
  status : z.enum(["draft", "published"]).optional(), // optional on update
});

export type BlogCreateInput = z.infer<typeof blogCreateSchema>;
export type BlogUpdateInput = z.infer<typeof blogUpdateSchema>;

// --- Comment ---

export const commentCreateSchema = z.object({
  content  : z.string().min(1, "Comment cannot be empty").max(2000, "Comment too long"),
  blogId   : z.string().min(1),
  parentId : z.string().optional(),
});

export type CommentCreateInput = z.infer<typeof commentCreateSchema>;

// --- Auth ---

export const loginSchema = z.object({
  email    : z.string().email("Invalid email address"),
  password : z.string().min(8, "Password must be at least 8 characters"),
});

export const registerSchema = z
  .object({
    name            : z.string().min(2, "Name must be at least 2 characters").max(100),
    email           : z.string().email("Invalid email address"),
    password        : z.string()
                       .min(8, "Password must be at least 8 characters")
                       .regex(/[A-Z]/, "Must contain an uppercase letter")
                       .regex(/[0-9]/, "Must contain a number"),
    confirmPassword : z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message : "Passwords do not match",
    path    : ["confirmPassword"],
  });

export type LoginInput    = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;

// --- Profile ---

export const profileUpdateSchema = z.object({
  name     : z.string().min(2).max(100).optional(),
  username : z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(40, "Username too long")
    .regex(/^[a-z0-9_-]+$/, "Only lowercase letters, numbers, _ and - allowed")
    .optional(),
  bio   : z.string().max(500, "Bio too long").optional(),
  image : z.string().url("Must be a valid URL").optional().or(z.literal("")),
});

export type ProfileUpdateInput = z.infer<typeof profileUpdateSchema>;

// --- Search ---

export const searchSchema = z.object({
  q            : z.string().min(1).max(200),
  categorySlug : z.string().optional(),
  tagSlug      : z.string().optional(),
  page         : z.number().int().min(1).default(1),
});

export type SearchInput = z.infer<typeof searchSchema>;