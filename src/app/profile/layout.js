import { Anton, Caveat, Cinzel } from "next/font/google";
import { RoleGuard } from "@/features/auth/components/RoleGuard";
import { VALID_ROLES } from "@/store/auth.constants";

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

export const metadata = {
  title: "Portfolio | NFC Business Card",
  description: "Personal NFC Smart Business Card Portfolio",
};

export default function ProfileLayout({ children }) {
  return (
    <div
      className={`${portfolioDisplay.variable} ${portfolioScript.variable} ${portfolioGothic.variable}`}
    >
      <RoleGuard allowedRoles={VALID_ROLES}>{children}</RoleGuard>
    </div>
  );
}
