"use client";

import { Globe, MessageCircle } from "lucide-react";

function InstagramIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

function TwitterXIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function YouTubeIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.56 12 3.56 12 3.56s-7.5 0-9.38.51A3.01 3.01 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.01 3.01 0 0 0 2.12-2.13A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8zM9.6 15.6V8.4l6.25 3.6-6.25 3.6z" />
    </svg>
  );
}

const VARIANT_CLASSES = {
  dark: "border-white/15 bg-white/5 text-zinc-100 hover:border-amber-400 hover:bg-amber-500 hover:text-zinc-950",
  terracotta: "border-[#D8C7B8] bg-white text-[#1F1B18] hover:border-[#CE5A28] hover:bg-[#CE5A28] hover:text-[#FAF4EC]",
  swiss: "border-[#111111]/25 bg-white text-[#111111] hover:border-[#d93025] hover:bg-[#d93025] hover:text-white",
};

/**
 * Icon-only social buttons for the top hero section of People View.
 */
export function PeopleSocialIcons({ socialLinks = {}, variant = "dark", className = "" }) {
  const items = [
    { key: "instagram", label: "Instagram", url: socialLinks.instagram, icon: InstagramIcon },
    { key: "facebook", label: "Facebook", url: socialLinks.facebook, icon: FacebookIcon },
    { key: "whatsapp", label: "WhatsApp", url: socialLinks.whatsapp, icon: MessageCircle },
    { key: "twitter", label: "Twitter / X", url: socialLinks.twitter, icon: TwitterXIcon },
    { key: "youtube", label: "YouTube", url: socialLinks.youtube, icon: YouTubeIcon },
    { key: "website", label: "Website", url: socialLinks.website, icon: Globe },
  ].filter((item) => Boolean(item.url));

  if (items.length === 0) return null;

  const btnCls = VARIANT_CLASSES[variant] || VARIANT_CLASSES.dark;

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.key}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all hover:scale-105 ${btnCls}`}
          >
            <Icon className="h-4 w-4" />
          </a>
        );
      })}
    </div>
  );
}
