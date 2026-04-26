"use client";

import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Save, Eye } from "lucide-react";

import { Button }          from "@/components/ui/button";
import { Input }           from "@/components/ui/input";
import { Textarea }        from "@/components/ui/textarea";
import { Label }           from "@/components/ui/label";
import { BlogEditor }      from "./blog-editor";
import { TagInput }        from "./tag-input";
import { CategorySelect }  from "./category-select";
import { BlogCoverUpload } from "./blog-cover-upload";
import { api }             from "@/trpc/react";
import { blogCreateSchema, type BlogCreateInput } from "@/lib/validators";

interface BlogFormProps {
  mode         : "create" | "edit";
  initialData? : {
    id?         : string;
    title?      : string;
    content?    : string;
    excerpt?    : string;
    coverImage? : string;
    categoryId? : string;
    status?     : "draft" | "published";
    tags?       : string[];
  };
}

export function BlogForm({ mode, initialData }: BlogFormProps) {
  // All hooks must be inside the component function
  const router = useRouter();
  const utils  = api.useUtils();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<BlogCreateInput>({
    resolver: zodResolver(blogCreateSchema),
    defaultValues: {
      title      : initialData?.title      ?? "",
      content    : initialData?.content    ?? "",
      excerpt    : initialData?.excerpt    ?? "",
      coverImage : initialData?.coverImage ?? "",
      status     : initialData?.status     ?? "draft",
      categoryId : initialData?.categoryId,
      tags       : initialData?.tags       ?? [],
    },
  });

  // Mutations inside component — they have access to router, utils, toast
  const createMutation = api.blog.create.useMutation({
    onSuccess: async (blog) => {
      await utils.blog.invalidate();
      if (blog?.status === "published") {
        toast.success("Post published!");
        router.push(`/${blog.slug}`);
      } else {
        toast.success("Draft saved");
        router.push("/dashboard");
      }
    },
    onError: (err) => toast.error(err.message),
  });

  const updateMutation = api.blog.update.useMutation({
    onSuccess: async (blog) => {
      await utils.blog.invalidate();
      if (blog?.status === "published") {
        toast.success("Post updated");
        router.push(`/${blog.slug}`);
      } else {
        toast.success("Draft updated");
        router.push("/dashboard");
      }
    },
    onError: (err) => toast.error(err.message),
  });

  // Curried submit handler — returns correctly typed callback
  function onSubmit(status: "draft" | "published") {
    return (data: BlogCreateInput) => {
      const payload = { ...data, status };
      if (mode === "edit" && initialData?.id) {
        updateMutation.mutate({ ...payload, id: initialData.id });
      } else {
        createMutation.mutate(payload);
      }
    };
  }

  const isPending = createMutation.isPending || updateMutation.isPending || isSubmitting;

  return (
    <form className="space-y-6">
      {/* Title */}
      <div className="space-y-1.5">
        <Input
          className="rounded-none border-0 border-b px-0 text-3xl font-bold shadow-none focus-visible:ring-0 placeholder:text-muted-foreground/40"
          style={{ fontFamily: "var(--font-display)" }}
          placeholder="Your post title…"
          {...register("title")}
        />
        {errors.title && (
          <p className="text-xs text-destructive">{errors.title.message}</p>
        )}
      </div>

      {/* Excerpt */}
      <div className="space-y-1.5">
        <Label className="section-label">Excerpt / Subtitle</Label>
        <Textarea
          className="rounded-none resize-none"
          rows={2}
          placeholder="A short description shown in cards and previews…"
          {...register("excerpt")}
        />
        {errors.excerpt && (
          <p className="text-xs text-destructive">{errors.excerpt.message}</p>
        )}
      </div>

      {/* Cover Image */}
      <Controller
        name="coverImage"
        control={control}
        render={({ field }) => (
          <BlogCoverUpload value={field.value ?? ""} onChange={field.onChange} />
        )}
      />

      {/* Meta row */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label className="section-label">Category</Label>
          <Controller
            name="categoryId"
            control={control}
            render={({ field }) => (
              <CategorySelect value={field.value} onChange={field.onChange} />
            )}
          />
        </div>
        <div className="space-y-1.5">
          <Label className="section-label">Tags</Label>
          <Controller
            name="tags"
            control={control}
            render={({ field }) => (
              <TagInput value={field.value ?? []} onChange={field.onChange} />
            )}
          />
        </div>
      </div>

      {/* Editor */}
      <div className="space-y-1.5">
        <Label className="section-label">Content</Label>
        <Controller
          name="content"
          control={control}
          render={({ field }) => (
            <BlogEditor content={field.value} onChange={field.onChange} />
          )}
        />
        {errors.content && (
          <p className="text-xs text-destructive">{errors.content.message}</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 border-t border-border pt-4">
        <Button
          type="button"
          variant="outline"
          className="rounded-none gap-2"
          disabled={isPending}
          onClick={handleSubmit(onSubmit("draft"))}
        >
          {isPending
            ? <Loader2 className="h-4 w-4 animate-spin" />
            : <Save className="h-4 w-4" />
          }
          Save Draft
        </Button>
        <Button
          type="button"
          className="rounded-none gap-2 px-6 font-semibold tracking-wide"
          disabled={isPending}
          onClick={handleSubmit(onSubmit("published"))}
        >
          {isPending
            ? <Loader2 className="h-4 w-4 animate-spin" />
            : <Eye className="h-4 w-4" />
          }
          {mode === "edit" ? "Update & Publish" : "Publish"}
        </Button>
      </div>
    </form>
  );
}