import { CreditCard } from "lucide-react";
import { LoginForm } from "@/features/auth/components/LoginForm";

export const metadata = {
  title: "Sign In | NFC Business Card",
  description: "Sign in to the NFC Smart Business Card platform",
};

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-[#07131F]/10 px-4 py-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(7,19,31,0.12),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(7,19,31,0.07),transparent_48%)]" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#07131F] text-white shadow-md shadow-[#07131F]/25">
            <CreditCard className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold tracking-tight text-[#07131F]">
              NFC Business Card
            </p>
            <p className="text-xs font-medium text-slate-500">
              Smart Business Card Platform
            </p>
          </div>
        </div>

        <LoginForm />
      </div>
    </main>
  );
}
