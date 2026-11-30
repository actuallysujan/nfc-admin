import { CreditCard } from "lucide-react";
import { LoginForm } from "@/features/auth/components/LoginForm";

export const metadata = {
  title: "Sign In | NFC Business Card",
  description: "Sign in to the NFC Smart Business Card platform",
};

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50/70 px-4 py-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.08),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(15,23,42,0.06),transparent_45%)]" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-6">
        <div className="flex items-center gap-2.5 text-slate-800">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
            <CreditCard className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold tracking-tight text-slate-900">
              NFC Business Card
            </p>
            <p className="text-xs text-slate-500">
              Smart Business Card Platform
            </p>
          </div>
        </div>

        <LoginForm />
      </div>
    </main>
  );
}
