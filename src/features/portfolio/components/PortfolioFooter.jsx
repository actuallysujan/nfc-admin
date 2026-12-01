"use client";

import { Mail, MapPin, Phone, Check, Copy, ExternalLink } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AmberSquiggle } from "@/features/portfolio/components/PortfolioDecorations";

export function PortfolioFooter({ profile }) {
  const [copiedField, setCopiedField] = useState(null);

  const phone = profile?.mobileNumber || "Not provided";
  const address = profile?.permanentAddress || "Not provided";
  const email = profile?.email || "Not provided";

  const copyValue = async (key, value) => {
    if (!value || value === "Not provided" || !navigator?.clipboard) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopiedField(null), 1500);
    } catch {
      toast.error("Unable to copy");
    }
  };

  return (
    <footer id="contact" className="relative pt-8 sm:pt-10">
      <div className="mx-auto max-w-6xl px-4 pb-10 text-center sm:px-6 sm:pb-12">
        <div className="relative inline-block max-w-full">
          <h2 className="portfolio-display text-[2.85rem] text-white sm:text-[6.5rem] md:text-[8.5rem]">
            THANK YOU
          </h2>
        </div>

        <AmberSquiggle className="mx-auto mt-3 h-7 w-16 rotate-6" />

        <div className="mt-6">
          <span className="inline-flex items-center rounded-full border-2 border-white/80 px-7 py-2 text-xs font-bold uppercase tracking-[0.25em] text-white">
            Contact
          </span>
        </div>
      </div>

      {/* Torn white paper bottom contact strip */}
      <div className="portfolio-paper-sheet portfolio-paper-torn-top px-4 pb-10 pt-12 sm:px-6">
        <div className="mx-auto grid max-w-5xl gap-3 sm:grid-cols-3 sm:gap-4">
          <button
            type="button"
            onClick={() => copyValue("phone", phone)}
            className="flex min-w-0 items-center justify-center gap-3 overflow-hidden rounded-xl border border-zinc-300/80 bg-white/70 px-4 py-3 text-left text-sm font-medium text-zinc-900 transition-colors hover:bg-white"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-white">
              <Phone className="h-4 w-4" />
            </span>
            <span className="min-w-0 truncate">{phone}</span>
            {copiedField === "phone" ? (
              <Check className="ml-auto h-3.5 w-3.5 shrink-0 text-emerald-600" />
            ) : (
              phone !== "Not provided" && (
                <Copy className="ml-auto h-3.5 w-3.5 shrink-0 text-zinc-400" />
              )
            )}
          </button>

          {address !== "Not provided" ? (
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
              target="_blank"
              rel="noopener noreferrer"
              title="Open in Google Maps"
              className="flex min-w-0 items-center justify-center gap-3 overflow-hidden rounded-xl border border-zinc-300/80 bg-white/70 px-4 py-3 text-left text-sm font-medium text-zinc-900 transition-colors hover:bg-white"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-white">
                <MapPin className="h-4 w-4" />
              </span>
              <span className="min-w-0 truncate">{address}</span>
              <ExternalLink className="ml-auto h-3.5 w-3.5 shrink-0 text-zinc-400" />
            </a>
          ) : (
            <div className="flex min-w-0 items-center justify-center gap-3 overflow-hidden rounded-xl border border-zinc-300/80 bg-white/70 px-4 py-3 text-left text-sm font-medium text-zinc-900">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-white">
                <MapPin className="h-4 w-4" />
              </span>
              <span className="min-w-0 truncate">{address}</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => copyValue("email", email)}
            className="flex min-w-0 items-center justify-center gap-3 overflow-hidden rounded-xl border border-zinc-300/80 bg-white/70 px-4 py-3 text-left text-sm font-medium text-zinc-900 transition-colors hover:bg-white"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-white">
              <Mail className="h-4 w-4" />
            </span>
            <span className="min-w-0 truncate">{email}</span>
            {copiedField === "email" ? (
              <Check className="ml-auto h-3.5 w-3.5 shrink-0 text-emerald-600" />
            ) : (
              email !== "Not provided" && (
                <Copy className="ml-auto h-3.5 w-3.5 shrink-0 text-zinc-400" />
              )
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
