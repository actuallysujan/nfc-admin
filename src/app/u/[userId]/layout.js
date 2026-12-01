import { Anton, Caveat, Cinzel } from "next/font/google";
import { API_BASE_URL } from "@/config/env";
import { resolveMediaUrl } from "@/api/auth.api";

const portfolioDisplay = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-portfolio-display",
});

const portfolioScript = Caveat({
  weight: ["600", "700"],
  subsets: ["latin"],
  variable: "--font-portfolio-script",
});

const portfolioGothic = Cinzel({
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-portfolio-gothic",
});

export async function generateMetadata({ params }) {
  const { userId } = await params;

  try {
    const res = await fetch(`${API_BASE_URL}/auth/public/users/${userId}`, {
      next: { revalidate: 60 },
    });
    if (res.ok) {
      const data = await res.json();
      const user = data.user || {};
      const fullName =
        [user.fullName || user.name, user.lastName].filter(Boolean).join(" ") ||
        "Portfolio";
      const role = user.currentPosition || "Digital Portfolio";
      const title = user.seo?.metaTitle || `${fullName} — ${role} | NFC Portfolio`;
      const description =
        user.seo?.metaDescription ||
        user.valueStatement ||
        user.bio ||
        `Explore ${fullName}'s ${role} portfolio, projects, and contact details.`;
      const ogImage = resolveMediaUrl(
        user.seo?.socialShareImage || user.profileImage || ""
      );

      return {
        title,
        description,
        openGraph: {
          title: user.seo?.metaTitle || `${fullName} — ${role}`,
          description,
          type: "profile",
          ...(ogImage ? { images: [{ url: ogImage }] } : {}),
        },
        twitter: {
          card: ogImage ? "summary_large_image" : "summary",
          title: user.seo?.metaTitle || `${fullName} — ${role}`,
          description,
          ...(ogImage ? { images: [ogImage] } : {}),
        },
      };
    }
  } catch {
    // Fallback metadata below
  }

  return {
    title: "Portfolio | NFC Business Card",
    description: "View this professional portfolio & NFC Smart Business Card.",
  };
}

/**
 * Public layout for /u/[userId].
 * Intentionally has NO RoleGuard — anyone can view this page.
 */
export default function PublicProfileLayout({ children }) {
  return (
    <div
      className={`${portfolioDisplay.variable} ${portfolioScript.variable} ${portfolioGothic.variable}`}
    >
      {children}
    </div>
  );
}
