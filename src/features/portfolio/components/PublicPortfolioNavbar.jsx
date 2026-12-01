"use client";

import { useState } from "react";
import { CreditCard, Link as LinkIcon, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TEMPLATE_IDS } from "@/features/portfolio/templates/template.constants";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills & Career" },
  { href: "#showcase", label: "Showcase" },
  { href: "#contact", label: "Contact" },
];

export function PublicPortfolioNavbar({ fullName, activeTemplate }) {
  const [copied, setCopied] = useState(false);
  const isCrimson = activeTemplate === TEMPLATE_IDS.CINEMA_CRIMSON;
  const isSwiss = activeTemplate === TEMPLATE_IDS.SWISS_EDITORIAL;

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
        isCrimson
          ? "border-red-900/50 bg-[#1a0707]/95"
          : isSwiss
            ? "border-[#d93025]/40 bg-[#141414]/95"
            : "border-white/10 bg-[#09090b]/90"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-2.5">
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg shadow-sm ${
              isCrimson
                ? "bg-[#861313] text-[#f3ede4]"
                : isSwiss
                  ? "bg-[#d93025] text-white"
                  : "bg-amber-500 text-zinc-950"
            }`}
          >
            <CreditCard className="h-4 w-4" />
          </span>
          <span
            className={`truncate text-sm font-semibold tracking-wide ${
              isCrimson
                ? "portfolio-gothic text-[#f3ede4]"
                : isSwiss
                  ? "text-[#f5efe4]"
                  : "text-amber-400"
            }`}
          >
            {fullName || "Portfolio"}
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-xs font-medium uppercase tracking-widest text-zinc-300 transition-colors ${
                isCrimson
                  ? "hover:text-red-300"
                  : isSwiss
                    ? "hover:text-[#d93025]"
                    : "hover:text-amber-400"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Button
          type="button"
          size="sm"
          onClick={handleCopyLink}
          className={`shrink-0 transition-all ${
            copied
              ? "bg-green-500 text-white hover:bg-green-400"
              : isCrimson
                ? "bg-[#f3ede4] text-[#141414] hover:bg-white"
                : isSwiss
                  ? "bg-[#d93025] text-white hover:bg-[#b91c1c]"
                  : "bg-amber-500 text-zinc-950 hover:bg-amber-400"
          }`}
        >
          {copied ? (
            <>
              <Check className="mr-1.5 h-3.5 w-3.5" />
              Copied!
            </>
          ) : (
            <>
              <LinkIcon className="mr-1.5 h-3.5 w-3.5" />
              Copy Link
            </>
          )}
        </Button>
      </div>
    </header>
  );
}
