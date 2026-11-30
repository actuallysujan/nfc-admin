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
  const isMidnight = activeTemplate === TEMPLATE_IDS.MIDNIGHT_STUDIO;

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
        isMidnight
          ? "border-sky-400/15 bg-[#040e1a]/90"
          : "border-white/10 bg-[#09090b]/90"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-2.5">
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg shadow-sm ${
              isMidnight
                ? "bg-[#bae6fd] text-[#041222]"
                : "bg-amber-500 text-zinc-950"
            }`}
          >
            <CreditCard className="h-4 w-4" />
          </span>
          <span
            className={`truncate text-sm font-semibold tracking-wide ${
              isMidnight ? "text-sky-200" : "text-amber-400"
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
                isMidnight ? "hover:text-sky-300" : "hover:text-amber-400"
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
              : isMidnight
                ? "bg-[#bae6fd] text-[#041222] hover:bg-sky-200"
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
