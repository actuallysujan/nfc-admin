import { MapPin, Briefcase, UserRound } from "lucide-react";
import {
  AmberSquiggle,
  DashedCurvedArrow,
  PenNibGlowBadge,
} from "@/features/portfolio/components/PortfolioDecorations";

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function PortfolioAbout({ profile, extras }) {
  const fullName =
    [profile?.fullName, profile?.lastName].filter(Boolean).join(" ") ||
    profile?.name ||
    "NFC Member";
  const scriptName = profile?.fullName || profile?.name || "Creative";
  const initials = getInitials(fullName) || "U";

  return (
    <section
      id="about"
      className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14"
    >
      <div className="mb-6 flex items-center justify-between text-xs font-medium text-amber-400">
        <span>{fullName}</span>
        <span className="text-zinc-400">Portfolio</span>
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left bio column */}
        <div className="relative space-y-6 lg:col-span-7">
          <div className="relative inline-block">
            <h2 className="portfolio-display text-5xl text-white sm:text-7xl">
              HELLO I&apos;M
            </h2>
            <p className="portfolio-script -mt-4 ml-6 text-4xl font-bold sm:-mt-6 sm:ml-14 sm:text-5xl">
              {scriptName}
            </p>
          </div>

          <DashedCurvedArrow className="pointer-events-none absolute right-4 top-2 hidden h-16 w-20 sm:block" />

          <p className="max-w-xl text-sm leading-7 text-zinc-300 sm:text-base">
            {profile?.bio ||
              `My name is ${fullName}. This portfolio showcases my professional background, skills, and curated work connected to my NFC Smart Business Card.`}
          </p>

          {extras?.whatImGoodAt && (
            <p className="text-xs font-medium text-amber-300 sm:text-sm">
              What I&apos;m good at: <span className="text-zinc-200">{extras.whatImGoodAt}</span>
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            {profile?.currentPosition && (
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-200">
                <Briefcase className="h-3.5 w-3.5 text-amber-400" />
                <span>{profile.currentPosition}</span>
              </div>
            )}

            {profile?.permanentAddress && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.permanentAddress)}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Open in Google Maps"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-amber-400/50 hover:text-amber-300"
              >
                <MapPin className="h-3.5 w-3.5 text-amber-400" />
                <span>{profile.permanentAddress}</span>
              </a>
            )}

            {extras?.availability && (
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>{extras.availability}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4 pt-4">
            <PenNibGlowBadge />
            <AmberSquiggle className="h-7 w-14 opacity-90" />
          </div>
        </div>

        {/* Right sticker cutout portrait column */}
        <div className="relative flex justify-center lg:col-span-5">
          <AmberSquiggle className="pointer-events-none absolute -right-2 top-6 h-8 w-16 rotate-12" />
          <AmberSquiggle className="pointer-events-none absolute -left-3 bottom-8 h-7 w-14 -rotate-12" />

          <div className="portfolio-sticker-frame relative aspect-[4/5] w-full max-w-xs overflow-hidden bg-zinc-900">
            {profile?.profileImage ? (
              <img
                src={profile.profileImage}
                alt={fullName}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-950 p-6 text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-amber-400/60 bg-amber-500/10 text-3xl font-bold text-amber-400">
                  {initials}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <UserRound className="h-3.5 w-3.5" />
                  <span>{fullName}</span>
                </div>
              </div>
            )}

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4">
              <p className="text-sm font-semibold text-white">{fullName}</p>
              <p className="text-xs text-amber-400">
                {profile?.currentPosition || "Verified NFC Profile"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
