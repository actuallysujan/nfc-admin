"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CreditCard, LogOut, Pencil, RefreshCw, Share2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/store/auth.context";
import { ROLES } from "@/store/auth.constants";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills & Career" },
  { href: "#showcase", label: "Showcase" },
  { href: "#contact", label: "Contact" },
];

export function PortfolioNavbar({ fullName, onRefresh, isRefreshing }) {
  const router = useRouter();
  const { logout, user, role } = useAuth();
  const [copied, setCopied] = useState(false);

  const isAdmin =
    role === ROLES.SUPER_ADMIN || role === ROLES.ADMIN;

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  const handleShare = async () => {
    const shareUrl = user?.userId
      ? `${window.location.origin}/u/${user.userId}`
      : window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard not available
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090b]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-zinc-950 shadow-sm">
            <CreditCard className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold tracking-wide text-amber-400">
            {fullName || "Portfolio"}
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-widest text-zinc-300 transition-colors hover:text-amber-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Back to Dashboard — only shown for SUPER_ADMIN / ADMIN */}
          {isAdmin && (
            <Link
              href="/admin/dashboard"
              className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-zinc-100 transition-colors hover:bg-white/15 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Dashboard
            </Link>
          )}
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onRefresh}
            disabled={isRefreshing}
            title="Refresh profile"
            aria-label="Refresh profile"
            className="text-zinc-300 hover:bg-white/10 hover:text-white"
          >
            <RefreshCw
              className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
            />
          </Button>

          <Button
            type="button"
            size="sm"
            onClick={handleShare}
            title="Copy shareable portfolio link"
            className={`transition-all ${
              copied
                ? "bg-green-500 text-white hover:bg-green-400"
                : "border border-white/15 bg-white/5 text-zinc-100 hover:bg-white/15 hover:text-white"
            }`}
          >
            {copied ? (
              <>
                <Check className="mr-1.5 h-3.5 w-3.5" />
                Copied!
              </>
            ) : (
              <>
                <Share2 className="mr-1.5 h-3.5 w-3.5" />
                Share
              </>
            )}
          </Button>

          <Link
            href="/profile/edit"
            className="inline-flex h-7 items-center gap-1.5 rounded-lg bg-amber-500 px-3 text-xs font-semibold text-zinc-950 transition-colors hover:bg-amber-400"
          >
            <Pencil className="h-3.5 w-3.5" />
            Update Profile
          </Link>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="border-white/15 bg-white/5 text-zinc-100 hover:bg-white/15 hover:text-white"
          >
            <LogOut className="mr-1.5 h-3.5 w-3.5" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}
