"use client";

import { Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePortfolioProfile } from "@/features/portfolio/hooks/usePortfolioProfile";
import { PortfolioNavbar } from "@/features/portfolio/components/PortfolioNavbar";
import { PortfolioHero } from "@/features/portfolio/components/PortfolioHero";
import { PortfolioAbout } from "@/features/portfolio/components/PortfolioAbout";
import { PortfolioSkillsAndCareer } from "@/features/portfolio/components/PortfolioSkillsAndCareer";
import { PortfolioGallery } from "@/features/portfolio/components/PortfolioGallery";
import { PortfolioFooter } from "@/features/portfolio/components/PortfolioFooter";
import "@/features/portfolio/styles/portfolio.css";

export function PortfolioScreen() {
  const { profile, isLoading, isFetching, error, refetch } =
    usePortfolioProfile();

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

  return (
    <div className="portfolio-canvas">
      <div className="relative z-10">
        <PortfolioNavbar
          fullName={fullName}
          onRefresh={() => refetch()}
          isRefreshing={isFetching}
        />
        <PortfolioHero profile={profile} />
        <PortfolioAbout profile={profile} />
        <PortfolioSkillsAndCareer profile={profile} />
        <PortfolioGallery profile={profile} />
        <PortfolioFooter profile={profile} />
      </div>
    </div>
  );
}
