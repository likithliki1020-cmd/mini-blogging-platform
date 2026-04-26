"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2 } from "lucide-react";

import { Button }   from "@/components/ui/button";
import { Input }    from "@/components/ui/input";
import { Label }    from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { OAuthButtons }  from "./oauth-buttons";
import { authClient }    from "@/server/better-auth/client";
import {
  loginSchema,    type LoginInput,
  registerSchema, type RegisterInput,
} from "@/lib/validators";

type Mode = "login" | "register";

export function AuthForm({ mode }: { mode: Mode }) {
  const router   = useRouter();
  const [showPw, setShowPw] = useState(false);
  const isLogin  = mode === "login";

  const form = useForm<LoginInput | RegisterInput>({
    resolver: zodResolver(isLogin ? loginSchema : registerSchema),
    defaultValues: isLogin
      ? { email: "", password: "" }
      : { name: "", email: "", password: "", confirmPassword: "" },
  });

  const { register, handleSubmit, formState: { errors, isSubmitting } } = form;

  async function onSubmit(data: LoginInput | RegisterInput) {
    try {
      if (isLogin) {
        const d = data as LoginInput;
        const { error } = await authClient.signIn.email({
          email    : d.email,
          password : d.password,
        });
        if (error) throw new Error(error.message ?? "Sign in failed");
        toast.success("Welcome back!");
        router.push("/dashboard");
        router.refresh();
      } else {
        const d = data as RegisterInput;
        const { error } = await authClient.signUp.email({
          name     : d.name,
          email    : d.email,
          password : d.password,
        });
        if (error) throw new Error(error.message ?? "Registration failed");
        toast.success("Account created! Welcome to InkWell.");
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <div className="space-y-6">
      {/* OAuth */}
      <OAuthButtons />

      <div className="flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-xs text-muted-foreground">or continue with email</span>
        <Separator className="flex-1" />
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {!isLogin && (
          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">
              Full Name
            </Label>
            <Input
              id="name"
              className="rounded-none"
              placeholder="Jane Doe"
              {...register("name" as never)}
            />
            {"name" in errors && errors.name && (
              <p className="text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>
        )}

        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            className="rounded-none"
            placeholder="you@example.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password" className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">
            Password
          </Label>
          <div className="relative">
            <Input
              id="password"
              type={showPw ? "text" : "password"}
              className="rounded-none pr-10"
              placeholder={isLogin ? "••••••••" : "Min. 8 characters"}
              {...register("password")}
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setShowPw(!showPw)}
              aria-label={showPw ? "Hide password" : "Show password"}
            >
              {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs text-destructive">{errors.password.message}</p>
          )}
        </div>

        {!isLogin && (
          <div className="space-y-1.5">
            <Label htmlFor="confirmPassword" className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">
              Confirm Password
            </Label>
            <Input
              id="confirmPassword"
              type={showPw ? "text" : "password"}
              className="rounded-none"
              placeholder="••••••••"
              {...register("confirmPassword" as never)}
            />
            {"confirmPassword" in errors && errors.confirmPassword && (
              <p className="text-xs text-destructive">{(errors as { confirmPassword?: { message?: string } }).confirmPassword?.message}</p>
            )}
          </div>
        )}

        <Button
          type="submit"
          className="w-full rounded-none font-semibold tracking-wide"
          disabled={isSubmitting}
        >
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isLogin ? "Sign In" : "Create Account"}
        </Button>
      </form>
    </div>
  );
}