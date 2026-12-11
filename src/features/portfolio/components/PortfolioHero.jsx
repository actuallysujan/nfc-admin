import { Sparkles } from "lucide-react";
import {
  AmberSquiggle,
  PenNibGlowBadge,
} from "@/features/portfolio/components/PortfolioDecorations";
import { PeopleSocialIcons } from "@/features/portfolio/components/PeopleSocialIcons";

const FLOATING_BADGES = [
  {
    code: "Ps",
    className:
      "right-[12%] top-12 hidden -rotate-12 bg-sky-950/90 text-sky-400 sm:inline-flex",
  },
  {
    code: "Pr",
    className:
      "left-[20%] top-8 hidden rotate-12 bg-indigo-950/90 text-indigo-300 sm:inline-flex",
  },
  {
    code: "Ai",
    className:
      "left-[6%] bottom-10 hidden -rotate-12 bg-amber-950/90 text-amber-400 md:inline-flex",
  },
  {
    code: "Id",
    className:
      "right-[12%] bottom-20 hidden rotate-12 bg-rose-950/90 text-rose-400 md:inline-flex",
  },
];

export function PortfolioHero({ profile, extras }) {
  const fullName =
    [profile?.fullName, profile?.lastName].filter(Boolean).join(" ") ||
    profile?.name ||
    "NFC Member";
  const subtitle = profile?.currentPosition || "Digital Portfolio";
  const valueLine =
    extras?.valueStatement ||
    profile?.bio ||
    `Welcome to ${fullName}'s smart NFC business card & digital portfolio.`;

  return (
    <section
      id="top"
      className="relative mx-auto flex max-w-6xl flex-col justify-between px-4 pb-8 pt-8 sm:px-6 sm:pb-12 sm:pt-12"
    >
      {/* Top micro metadata row */}
      <div className="flex items-center justify-between text-xs font-medium tracking-wider text-zinc-400">
        <span className="flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-amber-400" />
          {subtitle}
        </span>
        <span>{fullName}</span>
      </div>

      {/* Floating decorative software/creative badges */}
      {FLOATING_BADGES.map((badge) => (
        <span
          key={badge.code}
          aria-hidden="true"
          className={`portfolio-tool-badge pointer-events-none absolute h-12 w-12 text-lg font-bold ${badge.className}`}
        >
          {badge.code}
        </span>
      ))}

      <AmberSquiggle className="pointer-events-none absolute left-[52%] top-14 hidden h-7 w-14 rotate-12 opacity-90 sm:block" />
      <AmberSquiggle className="pointer-events-none absolute right-[8%] top-[56%] hidden h-7 w-14 -rotate-6 opacity-90 sm:block" />

      {/* Center hero typography */}
      <div className="relative my-auto flex flex-col items-center py-6 text-center sm:py-10">
        <div className="relative inline-block max-w-full">
          <h1 className="portfolio-display select-none text-[3.35rem] leading-none text-white sm:text-[7.5rem] md:text-[9.5rem] lg:text-[11rem]">
            PORTFOLIO
          </h1>
          <p className="portfolio-script pointer-events-none absolute left-1/2 top-[58%] w-full -translate-x-1/2 -translate-y-1/2 -rotate-3 text-3xl font-bold sm:text-6xl md:text-7xl">
            {subtitle}
          </p>
        </div>

        <p className="mt-5 text-sm font-bold uppercase tracking-[0.25em] text-amber-400">
          {fullName}
        </p>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          {valueLine}
        </p>

        <PeopleSocialIcons
          socialLinks={extras?.socialLinks}
          variant="dark"
          className="mt-5 justify-center"
        />

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#showcase"
            className="rounded-full bg-amber-500 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-950 transition-transform hover:scale-105 hover:bg-amber-400"
          >
            View work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/25 bg-white/5 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-amber-400/60 hover:text-amber-300"
          >
            Contact me
          </a>
        </div>
      </div>

      {/* Bottom decorative accents */}
      <div className="flex items-center justify-between pt-4">
        <PenNibGlowBadge className="-rotate-12 opacity-80" />
        <span className="text-[11px] uppercase tracking-[0.25em] text-zinc-500">
          Scroll to discover
        </span>
      </div>
    </section>
  );
}
