import { PublicPortfolioScreen } from "@/features/portfolio/components/PublicPortfolioScreen";

/**
 * Public portfolio page — no authentication required.
 * Shareable URL: /u/<userId>?t=<template>&v=<people|developer>
 */
export default async function PublicProfilePage({ params, searchParams }) {
  const { userId } = await params;
  const resolvedSearchParams = await searchParams;
  const templateParam =
    typeof resolvedSearchParams?.t === "string" ? resolvedSearchParams.t : "";
  const viewParam =
    resolvedSearchParams?.v === "developer" ? "developer" : "people";

  return (
    <PublicPortfolioScreen
      userId={userId}
      templateParam={templateParam}
      viewParam={viewParam}
    />
  );
}
