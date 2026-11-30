"use client";

import { useState } from "react";
import { CreditCard, Link as LinkIcon, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills & Career" },
  { href: "#showcase", label: "Showcase" },
  { href: "#contact", label: "Contact" },
];

/**
 * Read-only public navbar — no logout, no edit, no refresh.
 * Shows a "Copy Link" button so visitors can share the URL.
 */
export function PublicPortfolioNavbar({ fullName }) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: select the URL bar
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090b]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Logo */}
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-zinc-950 shadow-sm">
            <CreditCard className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold tracking-wide text-amber-400">
            {fullName || "Portfolio"}
          </span>
        </a>

        {/* Desktop nav */}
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

        {/* Copy link button */}
        <Button
          type="button"
          size="sm"
          onClick={handleCopyLink}
          className={`transition-all ${
            copied
              ? "bg-green-500 text-white hover:bg-green-400"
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
