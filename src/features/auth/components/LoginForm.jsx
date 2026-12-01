"use client";

import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CreditCard,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLogin } from "@/features/auth/hooks/useLogin";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const {
    form,
    onSubmit,
    authError,
    clearError,
    isSubmitting,
    isCheckingSession,
  } = useLogin();

  const {
    register,
    formState: { errors },
  } = form;

  if (isCheckingSession) {
    return (
      <Card className="w-full max-w-md border-slate-200/90 bg-white/95 shadow-xl shadow-[#07131F]/10">
        <CardContent className="flex flex-col items-center justify-center gap-3 py-16 text-[#07131F]">
          <Loader2 className="h-6 w-6 animate-spin text-[#07131F]" />
          <p className="text-sm font-medium">Checking session...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md border-slate-200/90 bg-white/95 shadow-xl shadow-[#07131F]/10 backdrop-blur">
      <CardHeader className="space-y-3 pb-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#07131F] text-white shadow-sm shadow-[#07131F]/25">
          <CreditCard className="h-5 w-5" />
        </div>

        <div className="space-y-1 pt-1">
          <CardTitle className="text-2xl font-bold tracking-tight text-[#07131F]">
            Sign In
          </CardTitle>
          <CardDescription className="text-sm text-slate-500">
            Sign in with your account credentials to access your dashboard or profile.
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="pt-4">
        <form onSubmit={onSubmit} noValidate className="space-y-5">
          {authError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-3 text-sm text-destructive"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email" className="text-slate-700">
              Email address
            </Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#07131F]/60" />
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.email)}
                className="h-10 border-slate-200 bg-slate-50/40 pl-9 focus-visible:border-[#07131F] focus-visible:ring-[#07131F]/20"
                {...register("email", {
                  onChange: () => {
                    if (authError) clearError();
                  },
                })}
              />
            </div>
            {errors.email && (
              <p className="text-xs font-medium text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-slate-700">
              Password
            </Label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#07131F]/60" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.password)}
                className="h-10 border-slate-200 bg-slate-50/40 pl-9 pr-10 focus-visible:border-[#07131F] focus-visible:ring-[#07131F]/20"
                {...register("password", {
                  onChange: () => {
                    if (authError) clearError();
                  },
                })}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                disabled={isSubmitting}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 transition-colors hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs font-medium text-destructive">
                {errors.password.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="h-10 w-full gap-2 bg-[#07131F] font-semibold text-white shadow-sm shadow-[#07131F]/25 transition-colors hover:bg-[#0d2136]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                Sign in
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
