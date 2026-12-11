"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Code2,
  CreditCard,
  LogOut,
  Menu,
  Pencil,
  RefreshCw,
  Share2,
  UserRound,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/store/auth.context";
import { ROLES } from "@/store/auth.constants";
import {
  DEFAULT_TEMPLATE_ID,
  TEMPLATE_IDS,
  resolveActiveTemplate,
} from "@/features/portfolio/templates/template.constants";

const PEOPLE_NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#showcase", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

const DEVELOPER_NAV_LINKS = [
  { href: "#career", label: "Career" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#dev-contact", label: "Contact" },
];

function ViewToggle({ activeView, onViewChange, isDeveloper }) {
  return (
    <div
      className={`inline-flex items-center rounded-lg border p-0.5 ${
        isDeveloper
          ? "border-sky-200 bg-sky-50"
          : "border-white/15 bg-black/30"
      }`}
    >
      <button
        type="button"
        onClick={() => onViewChange?.("people")}
        className={`inline-flex h-6 items-center gap-1 rounded-md px-2.5 text-[11px] font-semibold transition-colors ${
          activeView === "people"
            ? "bg-white text-zinc-950 shadow-xs"
            : isDeveloper
              ? "text-slate-600 hover:text-sky-700"
              : "text-zinc-300 hover:text-white"
        }`}
      >
        <UserRound className="h-3 w-3" />
        People
      </button>
      <button
        type="button"
        onClick={() => onViewChange?.("developer")}
        className={`inline-flex h-6 items-center gap-1 rounded-md px-2.5 text-[11px] font-semibold transition-colors ${
          activeView === "developer"
            ? "bg-sky-500 text-white shadow-xs"
            : "text-zinc-300 hover:text-white"
        }`}
      >
        <Code2 className="h-3 w-3" />
        Developer
      </button>
    </div>
  );
}

export function PortfolioNavbar({
  fullName,
  onRefresh,
  isRefreshing,
  activeTemplate,
  activeView = "people",
  onViewChange,
}) {
  const router = useRouter();
  const { logout, user, role } = useAuth();
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAdmin = role === ROLES.SUPER_ADMIN || role === ROLES.ADMIN;
  const isDeveloper = activeView === "developer";
  const resolvedTemplate =
    activeTemplate || resolveActiveTemplate({ profile: user });
  const isTerracotta =
    !isDeveloper && resolvedTemplate === TEMPLATE_IDS.TERRACOTTA_EDITORIAL;
  const isStudio =
    !isDeveloper && resolvedTemplate === TEMPLATE_IDS.STUDIO_AMBER;
  const navLinks = isDeveloper ? DEVELOPER_NAV_LINKS : PEOPLE_NAV_LINKS;

  const handleLogout = () => {
    setMobileMenuOpen(false);
    logout();
    router.replace("/login");
  };

  const handleShare = async () => {
    const params = new URLSearchParams();
    if (resolvedTemplate !== DEFAULT_TEMPLATE_ID) {
      params.set("t", resolvedTemplate);
    }
    if (activeView === "developer") {
      params.set("v", "developer");
    }
    const qs = params.toString();
    const shareUrl = user?.userId
      ? `${window.location.origin}/u/${user.userId}${qs ? `?${qs}` : ""}`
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
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
        isDeveloper
          ? "border-sky-200 bg-white/95"
          : isTerracotta
            ? "border-[#D8C7B8] bg-[#FAF4EC]/95"
            : isStudio
              ? "border-[#DDD3C2] bg-[#F7F1E5]/95"
              : "border-white/10 bg-[#09090b]/90"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-2.5">
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg shadow-sm ${
              isDeveloper
                ? "bg-sky-500 text-white"
                : isTerracotta
                  ? "bg-[#CE5A28] text-[#FAF4EC]"
                  : isStudio
                    ? "bg-[#E0522B] text-[#F7F1E5]"
                    : "bg-amber-500 text-zinc-950"
            }`}
          >
            <CreditCard className="h-4 w-4" />
          </span>
          <span
            className={`truncate text-sm font-semibold tracking-wide ${
              isDeveloper
                ? "text-slate-900"
                : isTerracotta
                  ? "font-bold text-[#CE5A28]"
                  : isStudio
                    ? "font-bold text-[#141414]"
                    : "text-amber-400"
            }`}
          >
            {fullName || "Portfolio"}
          </span>
        </a>

        <nav className="hidden items-center gap-6 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-xs font-medium uppercase tracking-widest transition-colors ${
                isDeveloper
                  ? "text-slate-600 hover:text-sky-600"
                  : isTerracotta
                    ? "text-[#3E3732] hover:text-[#CE5A28]"
                    : isStudio
                      ? "text-[#423C34] hover:text-[#E0522B]"
                      : "text-zinc-300 hover:text-amber-400"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          {isAdmin && (
            <Link
              href="/admin/dashboard"
              className={`inline-flex h-7 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors ${
                isDeveloper
                  ? "border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100"
                  : "border-white/15 bg-white/5 text-zinc-100 hover:bg-white/15 hover:text-white"
              }`}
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
            className={
              isDeveloper
                ? "text-sky-600 hover:bg-sky-50 hover:text-sky-700"
                : "text-zinc-300 hover:bg-white/10 hover:text-white"
            }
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
                : isDeveloper
                  ? "border border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100"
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

          <ViewToggle
            activeView={activeView}
            onViewChange={onViewChange}
            isDeveloper={isDeveloper}
          />

          <Link
            href="/profile/edit"
            className={`inline-flex h-7 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
              isDeveloper
                ? "bg-sky-500 text-white hover:bg-sky-600"
                : isTerracotta
                  ? "bg-[#CE5A28] text-[#FAF4EC] hover:bg-[#B44A1D]"
                  : isStudio
                    ? "bg-[#EBB424] text-[#141414] hover:bg-[#dca519]"
                    : "bg-amber-500 text-zinc-950 hover:bg-amber-400"
            }`}
          >
            <Pencil className="h-3.5 w-3.5" />
            Update Profile
          </Link>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className={
              isDeveloper
                ? "border-sky-200 bg-white text-sky-700 hover:bg-sky-50"
                : "border-white/15 bg-white/5 text-zinc-100 hover:bg-white/15 hover:text-white"
            }
          >
            <LogOut className="mr-1.5 h-3.5 w-3.5" />
            Logout
          </Button>
        </div>

        {/* Mobile Compact Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:hidden">
          <Button
            type="button"
            size="sm"
            onClick={handleShare}
            className={`h-8 px-2.5 text-xs ${
              copied
                ? "bg-green-500 text-white hover:bg-green-400"
                : "border border-white/15 bg-white/5 text-zinc-100 hover:bg-white/15"
            }`}
          >
            {copied ? (
              <>
                <Check className="mr-1 h-3.5 w-3.5" />
                Copied
              </>
            ) : (
              <>
                <Share2 className="mr-1 h-3.5 w-3.5" />
                Share
              </>
            )}
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="text-zinc-200 hover:bg-white/10"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div
          className={`border-t px-4 py-4 sm:hidden ${
            isDeveloper
              ? "border-sky-200 bg-white"
              : isTerracotta
                ? "border-[#D8C7B8] bg-[#FAF4EC]"
                : "border-white/10 bg-[#09090b]"
          }`}
        >
          <div className="mb-3 flex justify-center">
            <ViewToggle
              activeView={activeView}
              onViewChange={(v) => {
                onViewChange?.(v);
                setMobileMenuOpen(false);
              }}
              isDeveloper={isDeveloper}
            />
          </div>

          <nav className="mb-4 grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-white/5 px-3 py-2 text-center text-xs font-medium uppercase tracking-wider text-zinc-200 hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-2">
            {isAdmin && (
              <Link
                href="/admin/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-zinc-100"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Dashboard
              </Link>
            )}

            <Link
              href="/profile/edit"
              onClick={() => setMobileMenuOpen(false)}
              className={`inline-flex h-9 items-center justify-center gap-2 rounded-lg px-3 text-xs font-semibold ${
                isDeveloper
                  ? "bg-sky-500 text-white"
                  : isTerracotta
                    ? "bg-[#CE5A28] text-[#FAF4EC]"
                    : "bg-amber-500 text-zinc-950"
              }`}
            >
              <Pencil className="h-3.5 w-3.5" />
              Update Profile &amp; Theme
            </Link>

            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  onRefresh?.();
                  setMobileMenuOpen(false);
                }}
                disabled={isRefreshing}
                className="h-9 border-white/15 bg-white/5 text-xs text-zinc-100"
              >
                <RefreshCw
                  className={`mr-1.5 h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`}
                />
                Refresh
              </Button>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="h-9 border-white/15 bg-white/5 text-xs text-zinc-100"
              >
                <LogOut className="mr-1.5 h-3.5 w-3.5" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
