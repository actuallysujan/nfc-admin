import { Anton, Caveat } from "next/font/google";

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

export async function generateMetadata({ params }) {
  const { userId } = await params;
  return {
    title: "Portfolio | NFC Business Card",
    description: `View the professional portfolio — NFC Smart Business Card #${userId}`,
  };
}

/**
 * Public layout for /u/[userId].
 * Intentionally has NO RoleGuard — anyone can view this page.
 */
export default function PublicProfileLayout({ children }) {
  return (
    <div className={`${portfolioDisplay.variable} ${portfolioScript.variable}`}>
      {children}
    </div>
  );
}
