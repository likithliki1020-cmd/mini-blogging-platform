import { relations } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  unique,
  varchar,
} from "drizzle-orm/pg-core";

// ─── Enums ────────────────────────────────────────────────────────────────────

export const blogStatusEnum = pgEnum("blog_status", ["draft", "published", "archived"]);
export const userRoleEnum   = pgEnum("user_role",   ["user", "admin"]);
export const notifTypeEnum  = pgEnum("notif_type",  ["comment", "reply", "like"]);

// ─── better-auth managed tables ──────────────────────────────────────────────

export const user = pgTable("user", {
  id            : text("id").primaryKey(),
  name          : text("name").notNull(),
  email         : text("email").notNull().unique(),
  emailVerified : boolean("email_verified").notNull().default(false),
  image         : text("image"),
  createdAt     : timestamp("created_at").notNull().defaultNow(),
  updatedAt     : timestamp("updated_at").notNull().defaultNow(),
  // Extended fields
  username      : varchar("username", { length: 40 }).unique(),
  bio           : text("bio"),
  role          : userRoleEnum("role").notNull().default("user"),
  isActive      : boolean("is_active").notNull().default(true),
});

export const session = pgTable("session", {
  id             : text("id").primaryKey(),
  expiresAt      : timestamp("expires_at").notNull(),
  token          : text("token").notNull().unique(),
  createdAt      : timestamp("created_at").notNull().defaultNow(),
  updatedAt      : timestamp("updated_at").notNull().defaultNow(),
  ipAddress      : text("ip_address"),
  userAgent      : text("user_agent"),
  userId         : text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
  id                    : text("id").primaryKey(),
  accountId             : text("account_id").notNull(),
  providerId            : text("provider_id").notNull(),
  userId                : text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  accessToken           : text("access_token"),
  refreshToken          : text("refresh_token"),
  idToken               : text("id_token"),
  accessTokenExpiresAt  : timestamp("access_token_expires_at"),
  refreshTokenExpiresAt : timestamp("refresh_token_expires_at"),
  scope                 : text("scope"),
  password              : text("password"),
  createdAt             : timestamp("created_at").notNull().defaultNow(),
  updatedAt             : timestamp("updated_at").notNull().defaultNow(),
});

export const verification = pgTable("verification", {
  id         : text("id").primaryKey(),
  identifier : text("identifier").notNull(),
  value      : text("value").notNull(),
  expiresAt  : timestamp("expires_at").notNull(),
  createdAt  : timestamp("created_at").defaultNow(),
  updatedAt  : timestamp("updated_at").defaultNow(),
});

// ─── App Tables ───────────────────────────────────────────────────────────────

export const category = pgTable("category", {
  id        : text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name      : varchar("name", { length: 80 }).notNull().unique(),
  slug      : varchar("slug", { length: 80 }).notNull().unique(),
  createdAt : timestamp("created_at").notNull().defaultNow(),
});

export const tag = pgTable("tag", {
  id   : text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name : varchar("name", { length: 50 }).notNull().unique(),
  slug : varchar("slug", { length: 50 }).notNull().unique(),
});

export const blog = pgTable(
  "blog",
  {
    id          : text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    title       : varchar("title", { length: 255 }).notNull(),
    slug        : varchar("slug", { length: 300 }).notNull().unique(),
    content     : text("content").notNull().default(""),
    excerpt     : varchar("excerpt", { length: 500 }),
    coverImage  : text("cover_image"),
    status      : blogStatusEnum("status").notNull().default("draft"),
    authorId    : text("author_id").notNull().references(() => user.id, { onDelete: "cascade" }),
    categoryId  : text("category_id").references(() => category.id, { onDelete: "set null" }),
    views       : integer("views").notNull().default(0),
    publishedAt : timestamp("published_at"),
    createdAt   : timestamp("created_at").notNull().defaultNow(),
    updatedAt   : timestamp("updated_at").notNull().defaultNow(),
  },
  (t) => ({
    authorIdx   : index("blog_author_idx").on(t.authorId),
    statusIdx   : index("blog_status_idx").on(t.status),
    categoryIdx : index("blog_category_idx").on(t.categoryId),
  }),
);

export const blogTag = pgTable(
  "blog_tag",
  {
    blogId : text("blog_id").notNull().references(() => blog.id, { onDelete: "cascade" }),
    tagId  : text("tag_id").notNull().references(() => tag.id,  { onDelete: "cascade" }),
  },
  (t) => ({
    pk: primaryKey({ columns: [t.blogId, t.tagId] }),
  }),
);

export const comment = pgTable(
  "comment",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    content: text("content").notNull(),
    blogId: text("blog_id").notNull().references(() => blog.id, { onDelete: "cascade" }),
    authorId: text("author_id").notNull().references(() => user.id, { onDelete: "cascade" }),
    // Change this line:
    parentId: text("parent_id").references((): any => comment.id, { onDelete: "cascade" }), 
    isDeleted: boolean("is_deleted").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  // ...
);

export const like = pgTable(
  "like",
  {
    id        : text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    blogId    : text("blog_id").notNull().references(() => blog.id, { onDelete: "cascade" }),
    userId    : text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
    createdAt : timestamp("created_at").notNull().defaultNow(),
  },
  (t) => ({
    uniqueLike : unique("unique_like").on(t.blogId, t.userId),
    blogIdx    : index("like_blog_idx").on(t.blogId),
  }),
);

export const notification = pgTable(
  "notification",
  {
    id          : text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    userId      : text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
    type        : notifTypeEnum("type").notNull(),
    referenceId : text("reference_id").notNull(), // commentId or blogId
    isRead      : boolean("is_read").notNull().default(false),
    createdAt   : timestamp("created_at").notNull().defaultNow(),
  },
  (t) => ({
    userIdx : index("notif_user_idx").on(t.userId),
  }),
);

// ─── Relations ────────────────────────────────────────────────────────────────

export const userRelations = relations(user, ({ many }) => ({
  blogs         : many(blog),
  comments      : many(comment),
  likes         : many(like),
  notifications : many(notification),
}));

export const blogRelations = relations(blog, ({ one, many }) => ({
  author   : one(user,     { fields: [blog.authorId],   references: [user.id] }),
  category : one(category, { fields: [blog.categoryId], references: [category.id] }),
  tags     : many(blogTag),
  comments : many(comment),
  likes    : many(like),
}));

export const categoryRelations = relations(category, ({ many }) => ({
  blogs: many(blog),
}));

export const tagRelations = relations(tag, ({ many }) => ({
  blogs: many(blogTag),
}));

export const blogTagRelations = relations(blogTag, ({ one }) => ({
  blog : one(blog, { fields: [blogTag.blogId], references: [blog.id] }),
  tag  : one(tag,  { fields: [blogTag.tagId],  references: [tag.id]  }),
}));

export const commentRelations = relations(comment, ({ one, many }) => ({
  blog    : one(blog,    { fields: [comment.blogId],   references: [blog.id]    }),
  author  : one(user,    { fields: [comment.authorId], references: [user.id]    }),
  parent  : one(comment, { fields: [comment.parentId], references: [comment.id], relationName: "replies" }),
  replies : many(comment, { relationName: "replies" }),
}));

export const likeRelations = relations(like, ({ one }) => ({
  blog : one(blog, { fields: [like.blogId], references: [blog.id] }),
  user : one(user, { fields: [like.userId], references: [user.id] }),
}));

export const notificationRelations = relations(notification, ({ one }) => ({
  user: one(user, { fields: [notification.userId], references: [user.id] }),
}));