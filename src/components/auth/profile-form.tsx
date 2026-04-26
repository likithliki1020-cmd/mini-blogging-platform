"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

import { Button }   from "@/components/ui/button";
import { Input }    from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label }    from "@/components/ui/label";
import { api }      from "@/trpc/react";
import { profileUpdateSchema, type ProfileUpdateInput } from "@/lib/validators";

export function ProfileForm() {
  const utils       = api.useUtils();
  const { data: me } = api.user.getMe.useQuery();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileUpdateInput>({
    resolver: zodResolver(profileUpdateSchema),
    values: {
      name     : me?.name     ?? "",
      username : me?.username ?? "",
      bio      : me?.bio      ?? "",
      image    : me?.image    ?? "",
    },
  });

  const update = api.user.updateProfile.useMutation({
    onSuccess: async () => {
      await utils.user.getMe.invalidate();
      toast.success("Profile updated");
    },
    onError: (err) => toast.error(err.message),
  });

  return (
    <form
      onSubmit={handleSubmit((data) => update.mutate(data))}
      className="space-y-5"
    >
      {/* Name */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">
          Display Name
        </Label>
        <Input
          className="rounded-none"
          placeholder="Jane Doe"
          {...register("name")}
        />
        {errors.name && (
          <p className="text-xs text-destructive">{errors.name.message}</p>
        )}
      </div>

      {/* Username */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">
          Username
        </Label>
        <div className="flex items-center">
          <span className="flex h-9 items-center border border-r-0 border-input bg-muted px-3 text-sm text-muted-foreground">
            @
          </span>
          <Input
            className="rounded-none rounded-l-none"
            placeholder="janedoe"
            {...register("username")}
          />
        </div>
        {errors.username && (
          <p className="text-xs text-destructive">{errors.username.message}</p>
        )}
      </div>

      {/* Bio */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">
          Bio
        </Label>
        <Textarea
          className="rounded-none resize-none"
          rows={3}
          placeholder="A few words about yourself…"
          {...register("bio")}
        />
        {errors.bio && (
          <p className="text-xs text-destructive">{errors.bio.message}</p>
        )}
      </div>

      {/* Avatar URL */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">
          Avatar URL
        </Label>
        <Input
          className="rounded-none"
          placeholder="https://example.com/avatar.jpg"
          {...register("image")}
        />
        {errors.image && (
          <p className="text-xs text-destructive">{errors.image.message}</p>
        )}
      </div>

      <Button
        type="submit"
        className="rounded-none font-semibold tracking-wide"
        disabled={isSubmitting || !isDirty || update.isPending}
      >
        {(isSubmitting || update.isPending) && (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        )}
        Save Changes
      </Button>
    </form>
  );
}