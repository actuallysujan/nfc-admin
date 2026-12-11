"use client";

import { useState } from "react";
import {
  Check,
  Code2,
  CreditCard,
  Link as LinkIcon,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TEMPLATE_IDS } from "@/features/portfolio/templates/template.constants";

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

export function PublicPortfolioNavbar({
  fullName,
  activeTemplate,
  activeView = "people",
  onViewChange,
}) {
  const [copied, setCopied] = useState(false);
  const isDeveloper = activeView === "developer";
  const isTerracotta =
    !isDeveloper && activeTemplate === TEMPLATE_IDS.TERRACOTTA_EDITORIAL;
  const isStudio =
    !isDeveloper && activeTemplate === TEMPLATE_IDS.STUDIO_AMBER;
  const navLinks = isDeveloper ? DEVELOPER_NAV_LINKS : PEOPLE_NAV_LINKS;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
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
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-2">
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

        <nav className="hidden items-center gap-6 lg:flex">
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

        <div className="flex shrink-0 items-center gap-2">
          {/* People / Developer Toggle */}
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
              className={`inline-flex h-6 items-center gap-1 rounded-md px-2 text-[11px] font-semibold transition-colors ${
                activeView === "people"
                  ? "bg-white text-zinc-950 shadow-xs"
                  : isDeveloper
                    ? "text-slate-600 hover:text-sky-700"
                    : "text-zinc-300 hover:text-white"
              }`}
            >
              <UserRound className="h-3 w-3" />
              <span className="hidden xs:inline sm:inline">People</span>
            </button>
            <button
              type="button"
              onClick={() => onViewChange?.("developer")}
              className={`inline-flex h-6 items-center gap-1 rounded-md px-2 text-[11px] font-semibold transition-colors ${
                activeView === "developer"
                  ? "bg-sky-500 text-white shadow-xs"
                  : "text-zinc-300 hover:text-white"
              }`}
            >
              <Code2 className="h-3 w-3" />
              <span className="hidden xs:inline sm:inline">Dev</span>
            </button>
          </div>

          <Button
            type="button"
            size="sm"
            onClick={handleCopyLink}
            className={`shrink-0 transition-all ${
              copied
                ? "bg-green-500 text-white hover:bg-green-400"
                : isDeveloper
                  ? "bg-sky-500 text-white hover:bg-sky-600"
                  : isTerracotta
                    ? "bg-[#CE5A28] text-[#FAF4EC] hover:bg-[#B44A1D]"
                    : isStudio
                      ? "bg-[#EBB424] text-[#141414] hover:bg-[#dca519]"
                      : "bg-amber-500 text-zinc-950 hover:bg-amber-400"
            }`}
          >
            {copied ? (
              <>
                <Check className="mr-1 h-3.5 w-3.5" />
                Copied!
              </>
            ) : (
              <>
                <LinkIcon className="mr-1 h-3.5 w-3.5" />
                <span className="hidden sm:inline">Copy Link</span>
              </>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
