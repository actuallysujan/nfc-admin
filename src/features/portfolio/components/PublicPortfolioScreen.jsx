"use client";

import { Loader2, AlertCircle } from "lucide-react";
import { usePublicProfile } from "@/features/portfolio/hooks/usePublicProfile";
import { usePortfolioTheme } from "@/features/portfolio/hooks/usePortfolioTheme";
import { PublicPortfolioNavbar } from "@/features/portfolio/components/PublicPortfolioNavbar";
import { PortfolioHero } from "@/features/portfolio/components/PortfolioHero";
import { PortfolioAbout } from "@/features/portfolio/components/PortfolioAbout";
import { PortfolioSkillsAndCareer } from "@/features/portfolio/components/PortfolioSkillsAndCareer";
import { PortfolioGallery } from "@/features/portfolio/components/PortfolioGallery";
import { PortfolioFooter } from "@/features/portfolio/components/PortfolioFooter";
import { MidnightStudioTemplate } from "@/features/portfolio/components/templates/MidnightStudioTemplate";
import { TEMPLATE_IDS } from "@/features/portfolio/templates/template.constants";
import "@/features/portfolio/styles/portfolio.css";

/**
 * Public (unauthenticated) portfolio view rendered at /u/[userId].
 * No edit, no refresh, no logout — read-only.
 */
export function PublicPortfolioScreen({ userId, templateParam = "" }) {
  const { data: profile, isLoading, error } = usePublicProfile(userId);
  const { activeTemplate } = usePortfolioTheme({
    profile,
    searchTemplate: templateParam,
  });

  if (isLoading) {
    return (
      <div className="portfolio-canvas flex min-h-screen flex-col items-center justify-center gap-3">
        <Loader2 className="h-7 w-7 animate-spin text-amber-400" />
        <p className="text-sm font-medium text-zinc-300">Loading portfolio…</p>
      </div>
    );
  }

  if (error || !profile) {
    const isNotFound = error?.message?.toLowerCase().includes("not found");
    return (
      <div className="portfolio-canvas flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-800">
          <AlertCircle className="h-6 w-6 text-amber-400" />
        </div>
        <p className="text-xl font-bold text-white">
          {isNotFound ? "Portfolio Not Found" : "Something went wrong"}
        </p>
        <p className="max-w-xs text-sm text-zinc-400">
          {isNotFound
            ? "This portfolio link is invalid or has been removed."
            : (error?.message ?? "Unable to load this portfolio right now.")}
        </p>
      </div>
    );
  }

  if (!profile.isActive) {
    return (
      <div className="portfolio-canvas flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-800">
          <AlertCircle className="h-6 w-6 text-zinc-500" />
        </div>
        <p className="text-xl font-bold text-white">Profile Unavailable</p>
        <p className="max-w-xs text-sm text-zinc-400">
          This portfolio is not publicly available at this time.
        </p>
      </div>
    );
  }

  const fullName =
    [profile.fullName, profile.lastName].filter(Boolean).join(" ") ||
    profile.name;

  const navbar = (
    <PublicPortfolioNavbar
      fullName={fullName}
      activeTemplate={activeTemplate}
    />
  );

  if (activeTemplate === TEMPLATE_IDS.MIDNIGHT_STUDIO) {
    return <MidnightStudioTemplate profile={profile} navbar={navbar} />;
  }

  return (
    <div className="portfolio-canvas">
      <div className="relative z-10">
        {navbar}
        <PortfolioHero profile={profile} />
        <PortfolioAbout profile={profile} />
        <PortfolioSkillsAndCareer profile={profile} />
        <PortfolioGallery profile={profile} />
        <PortfolioFooter profile={profile} />
      </div>
    </div>
  );
}
