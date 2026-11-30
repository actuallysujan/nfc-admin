"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useAuth } from "@/store/auth.context";
import { getHomeRouteForRole } from "@/store/auth.constants";
import { loginSchema } from "@/features/auth/schemas/login.schema";

export function useLogin() {
  const router = useRouter();
  const {
    user,
    login,
    isLoggingIn,
    error: authError,
    clearError,
    isChecking,
    isAuthenticated,
  } = useAuth();

  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    if (!isChecking && isAuthenticated && user?.role) {
      router.replace(getHomeRouteForRole(user.role));
    }
  }, [isChecking, isAuthenticated, user?.role, router]);

  const onSubmit = form.handleSubmit(async (values) => {
    clearError();
    try {
      const result = await login(values);
      toast.success(`Welcome back, ${result.user.name || "User"}`);
      router.replace(getHomeRouteForRole(result.user.role));
    } catch (err) {
      toast.error(err.message || "Login failed. Please check your credentials.");
    }
  });

  return {
    form,
    onSubmit,
    authError,
    clearError,
    isSubmitting: isLoggingIn,
    isCheckingSession: isChecking,
  };
}
