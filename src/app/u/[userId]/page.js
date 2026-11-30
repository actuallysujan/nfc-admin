import { PublicPortfolioScreen } from "@/features/portfolio/components/PublicPortfolioScreen";

/**
 * Public portfolio page — no authentication required.
 * Shareable URL: /u/<userId>
 */
export default async function PublicProfilePage({ params }) {
  const { userId } = await params;
  return <PublicPortfolioScreen userId={userId} />;
}
