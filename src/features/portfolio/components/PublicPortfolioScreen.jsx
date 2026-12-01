"use client";

import { useState } from "react";
import { Loader2, AlertCircle } from "lucide-react";
import { usePublicProfile } from "@/features/portfolio/hooks/usePublicProfile";
import { usePortfolioTheme } from "@/features/portfolio/hooks/usePortfolioTheme";
import { usePortfolioExtras } from "@/features/portfolio/hooks/usePortfolioExtras";
import { PublicPortfolioNavbar } from "@/features/portfolio/components/PublicPortfolioNavbar";
import { PortfolioHero } from "@/features/portfolio/components/PortfolioHero";
import { PortfolioAbout } from "@/features/portfolio/components/PortfolioAbout";
import { PortfolioGallery } from "@/features/portfolio/components/PortfolioGallery";
import { PortfolioFooter } from "@/features/portfolio/components/PortfolioFooter";
import { PortfolioWorkflowAndExtras } from "@/features/portfolio/components/sections/PortfolioWorkflowAndExtras";
import { PortfolioContactSection } from "@/features/portfolio/components/sections/PortfolioContactSection";
import { TerracottaEditorialTemplate } from "@/features/portfolio/components/templates/TerracottaEditorialTemplate";
import { SwissEditorialTemplate } from "@/features/portfolio/components/templates/SwissEditorialTemplate";
import { DeveloperViewTemplate } from "@/features/portfolio/components/templates/DeveloperViewTemplate";
import { TEMPLATE_IDS } from "@/features/portfolio/templates/template.constants";
import { mergeProfileWithExtras } from "@/features/portfolio/templates/portfolioExtras.storage";
import { buildPeopleViewData } from "@/features/portfolio/templates/portfolioViews.helper";
import "@/features/portfolio/styles/portfolio.css";

/**
 * Public (unauthenticated) portfolio view rendered at /u/[userId].
 * No edit, no refresh, no logout — read-only.
 */
export function PublicPortfolioScreen({
  userId,
  templateParam = "",
  viewParam = "",
}) {
  const [activeView, setActiveView] = useState(
    viewParam === "developer" ? "developer" : "people"
  );
  const { data: profile, isLoading, error } = usePublicProfile(userId);
  const { activeTemplate } = usePortfolioTheme({
    profile,
    searchTemplate: templateParam,
  });
  const { extras: localExtras } = usePortfolioExtras(profile?.userId || userId);
  const extras = mergeProfileWithExtras(profile, localExtras);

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
      activeView={activeView}
      onViewChange={setActiveView}
    />
  );

  if (activeView === "developer") {
    return (
      <DeveloperViewTemplate
        profile={profile}
        extras={extras}
        navbar={navbar}
      />
    );
  }

  const { peopleProfile, peopleExtras } = buildPeopleViewData(profile, extras);

  if (activeTemplate === TEMPLATE_IDS.TERRACOTTA_EDITORIAL) {
    return (
      <TerracottaEditorialTemplate
        profile={peopleProfile}
        extras={peopleExtras}
        navbar={navbar}
      />
    );
  }

  if (activeTemplate === TEMPLATE_IDS.SWISS_EDITORIAL) {
    return (
      <SwissEditorialTemplate
        profile={peopleProfile}
        extras={peopleExtras}
        navbar={navbar}
      />
    );
  }

  return (
    <div className="portfolio-canvas">
      <div className="relative z-10">
        {navbar}
        <PortfolioHero profile={peopleProfile} extras={peopleExtras} />
        <PortfolioAbout profile={peopleProfile} extras={peopleExtras} />
        <PortfolioGallery profile={peopleProfile} />
        <PortfolioWorkflowAndExtras extras={peopleExtras} variant="editorial" />
        <PortfolioContactSection
          profile={peopleProfile}
          extras={peopleExtras}
          variant="editorial"
        />
        <PortfolioFooter profile={peopleProfile} />
      </div>
    </div>
  );
}
