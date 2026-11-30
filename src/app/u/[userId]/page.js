import { PublicPortfolioScreen } from "@/features/portfolio/components/PublicPortfolioScreen";

/**
 * Public portfolio page — no authentication required.
 * Shareable URL: /u/<userId> or /u/<userId>?t=cobalt-studio
 */
export default async function PublicProfilePage({ params, searchParams }) {
  const { userId } = await params;
  const resolvedSearchParams = await searchParams;
  const templateParam =
    typeof resolvedSearchParams?.t === "string" ? resolvedSearchParams.t : "";

  return (
    <PublicPortfolioScreen userId={userId} templateParam={templateParam} />
  );
}
