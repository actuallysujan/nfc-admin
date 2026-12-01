"use client";

import { useState } from "react";
import { Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePortfolioProfile } from "@/features/portfolio/hooks/usePortfolioProfile";
import { usePortfolioTheme } from "@/features/portfolio/hooks/usePortfolioTheme";
import { usePortfolioExtras } from "@/features/portfolio/hooks/usePortfolioExtras";
import { PortfolioNavbar } from "@/features/portfolio/components/PortfolioNavbar";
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

export function PortfolioScreen() {
  const { profile, isLoading, isFetching, error, refetch } =
    usePortfolioProfile();
  const { activeTemplate } = usePortfolioTheme({ profile });
  const [activeView, setActiveView] = useState("people");
  const { extras: localExtras } = usePortfolioExtras(profile?.userId);
  const extras = mergeProfileWithExtras(profile, localExtras);

  if (isLoading) {
    return (
      <div className="portfolio-canvas flex min-h-screen flex-col items-center justify-center gap-3">
        <Loader2 className="h-7 w-7 animate-spin text-amber-400" />
        <p className="text-sm font-medium text-zinc-300">
          Loading your portfolio...
        </p>
      </div>
    );
  }

  if (error && !profile) {
    return (
      <div className="portfolio-canvas flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-base font-medium text-zinc-200">
          Unable to load your portfolio right now.
        </p>
        <Button
          type="button"
          onClick={() => refetch()}
          className="bg-amber-500 text-zinc-950 hover:bg-amber-400"
        >
          <RefreshCw className="mr-2 h-4 w-4" />
          Try Again
        </Button>
      </div>
    );
  }

  const fullName =
    [profile?.fullName, profile?.lastName].filter(Boolean).join(" ") ||
    profile?.name;

  const navbar = (
    <PortfolioNavbar
      fullName={fullName}
      onRefresh={() => refetch()}
      isRefreshing={isFetching}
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
