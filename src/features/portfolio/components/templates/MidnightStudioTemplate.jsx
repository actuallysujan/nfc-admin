"use client";

import { useState } from "react";
import { Check, Mail, MapPin, Phone, UserRound, X } from "lucide-react";
import { toast } from "sonner";
import { PortfolioProjectsSection } from "@/features/portfolio/components/sections/PortfolioProjectsSection";
import { PortfolioWorkflowAndExtras } from "@/features/portfolio/components/sections/PortfolioWorkflowAndExtras";
import { PortfolioContactSection } from "@/features/portfolio/components/sections/PortfolioContactSection";

function formatYearRange(startDate, endDate, isCurrent) {
  const start = startDate ? new Date(startDate).getFullYear() : "";
  const end = isCurrent
    ? "Present"
    : endDate
      ? new Date(endDate).getFullYear()
      : "";
  if (start && end) return `${start} - ${end}`;
  if (start) return `${start}`;
  return isCurrent ? "Present" : "";
}

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

const SOFTWARE_SKILLS = [
  { code: "Ps", style: "bg-[#001e36] text-[#31a8ff] border-[#31a8ff]/40" },
  { code: "Lr", style: "bg-[#001e36] text-[#31a8ff] border-[#31a8ff]/40" },
  { code: "Ai", style: "bg-[#330000] text-[#ff9a00] border-[#ff9a00]/40" },
  { code: "Pr", style: "bg-[#1a0033] text-[#d896ff] border-[#d896ff]/40" },
  { code: "Ae", style: "bg-[#00005b] text-[#9999ff] border-[#9999ff]/40" },
  { code: "Fg", style: "bg-zinc-900 text-emerald-400 border-emerald-400/40" },
];

function SectionPills({ active }) {
  const tabs = [
    { id: "about", label: "PROFIL" },
    { id: "showcase", label: "PROJECT" },
    { id: "contact", label: "CONTACT PERSON" },
  ];

  return (
    <div className="mb-7 flex flex-wrap items-center justify-center gap-2 sm:mb-8 sm:gap-5">
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        return (
          <a
            key={tab.id}
            href={`#${tab.id}`}
            className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-widest transition-colors sm:px-4 sm:text-[11px] ${
              isActive
                ? "bg-[#bae6fd] text-[#041222] shadow-[0_0_20px_rgba(125,211,252,0.35)]"
                : "text-sky-200/65 hover:text-sky-100"
            }`}
          >
            {tab.label}
          </a>
        );
      })}
    </div>
  );
}

export function MidnightStudioTemplate({ profile, extras, navbar }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [copiedField, setCopiedField] = useState(null);

  const fullName =
    [profile?.fullName, profile?.lastName].filter(Boolean).join(" ") ||
    profile?.name ||
    "NFC Member";
  const initials = getInitials(fullName) || "NP";
  const roleTitle = (profile?.currentPosition || "Digital Creator").toUpperCase();
  const currentYear = new Date().getFullYear();
  const experience = Array.isArray(profile?.experience) ? profile.experience : [];
  const education = Array.isArray(profile?.education) ? profile.education : [];
  const images = Array.isArray(profile?.images) ? profile.images : [];

  const handleCopy = async (label, value) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      toast.success(`${label} copied to clipboard`);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      toast.error("Unable to copy");
    }
  };

  return (
    <div
      className="min-h-screen overflow-x-hidden text-slate-100"
      style={{
        background:
          "radial-gradient(circle at 75% 15%, #0c2d48 0%, #061626 42%, #030912 100%)",
      }}
    >
      {navbar}

      <main className="mx-auto max-w-5xl space-y-6 px-3 py-5 sm:space-y-10 sm:px-6 sm:py-12">
        {/* SLIDE 1: HERO */}
        <section
          id="top"
          className="relative overflow-hidden rounded-2xl border border-sky-400/15 bg-gradient-to-br from-[#051424]/95 via-[#071f36]/90 to-[#030b14]/95 shadow-[0_25px_70px_rgba(0,0,0,0.65)]"
        >
          {/* Ambient radial light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky-500/15 blur-3xl"
          />

          <div className="relative z-10 px-6 pb-12 pt-8 sm:px-10 sm:pb-16">
            {/* Top Monogram */}
            <div className="mb-10 flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sky-300/25 bg-sky-950/60 text-sm font-black tracking-tighter text-sky-100">
                {initials}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-300/60">
                {fullName}
              </span>
            </div>

            {/* Hero Main Row */}
            <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:gap-12">
              {/* Crimson Pill Portrait */}
              <div className="mx-auto flex w-44 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#6c091a] via-[#941126] to-[#b11932] p-2 shadow-[0_0_40px_rgba(177,25,50,0.35)] md:mx-0 md:-ml-10 md:w-72 md:justify-end md:rounded-l-none md:rounded-r-full md:py-3 md:pl-0 md:pr-3">
                <div className="h-36 w-36 overflow-hidden rounded-full border-2 border-white/20 bg-[#051424] shadow-xl sm:h-40 sm:w-40">
                  {profile?.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt={fullName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-3xl font-black text-sky-100">
                      {initials}
                    </div>
                  )}
                </div>
              </div>

              {/* PORTFOLIO Title + Year + Role */}
              <div className="text-center md:text-left">
                <div className="flex flex-wrap items-baseline justify-center gap-2 sm:gap-3 md:justify-start">
                  <h1 className="portfolio-display text-5xl tracking-tight text-slate-100 sm:text-7xl">
                    PORTFOLIO
                  </h1>
                  <span className="text-3xl font-extralight tracking-widest text-sky-200/80 sm:text-5xl">
                    {currentYear}
                  </span>
                </div>

                <p className="mt-2.5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-200/80 sm:mt-3 sm:text-xs sm:tracking-[0.28em]">
                  <span className="h-2.5 w-2.5 shrink-0 bg-sky-200" />
                  {roleTitle}
                </p>

                {extras?.valueStatement && (
                  <p className="mt-3 max-w-md text-xs leading-relaxed text-sky-100/80 sm:text-sm">
                    {extras.valueStatement}
                  </p>
                )}

                {/* Primary Hero CTAs */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                  <a
                    href="#showcase"
                    className="rounded-full bg-[#bae6fd] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#041222] transition-transform hover:scale-105"
                  >
                    View work
                  </a>
                  <a
                    href="#contact"
                    className="rounded-full border border-sky-300/30 bg-sky-950/50 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-sky-100 transition-colors hover:bg-sky-900/60"
                  >
                    Contact me
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 2: ABOUT ME, SOFTWARE SKILLS, EDUCATION & EXPERIENCE */}
        <section
          id="about"
          className="relative overflow-hidden rounded-2xl border border-sky-400/15 bg-gradient-to-br from-[#04111f]/95 via-[#072038]/90 to-[#030a13]/95 p-6 shadow-[0_25px_70px_rgba(0,0,0,0.6)] sm:p-10"
        >
          <SectionPills active="about" />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Portrait with Cyan Backlight */}
            <div className="relative flex flex-col items-center text-center lg:col-span-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-sky-300/75">
                HELLO, I AM
              </p>
              <h2 className="mt-1 text-2xl font-extrabold uppercase tracking-wide text-white">
                {fullName}
              </h2>

              <div className="relative mt-6 flex h-72 w-60 items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.35)_0%,transparent_68%)] blur-xl"
                />
                <div className="relative z-10 h-full w-full overflow-hidden rounded-2xl border border-sky-300/20 bg-[#061829] shadow-2xl">
                  {profile?.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt={fullName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-sky-200/70">
                      <UserRound className="h-14 w-14" />
                      <span className="text-xs font-semibold uppercase tracking-widest">
                        {initials}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Bio + Software Skills + Education + Experience */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <h3 className="portfolio-display text-3xl tracking-wide text-white">
                  ABOUT ME
                </h3>
                <p className="mt-2 text-xs leading-6 tracking-wide text-sky-100/80 sm:text-sm">
                  {profile?.bio ||
                    `HI, I'M ${fullName.toUpperCase()}. WELCOME TO MY PORTFOLIO SHOWCASING MY CREATIVE WORK, SKILLS, AND PROFESSIONAL JOURNEY.`}
                </p>
                {extras?.whatImGoodAt && (
                  <p className="mt-2 text-xs font-medium text-sky-300">
                    What I&apos;m good at:{" "}
                    <span className="text-sky-100">{extras.whatImGoodAt}</span>
                  </p>
                )}
                <div className="mt-3 flex flex-wrap gap-2">
                  {profile?.permanentAddress && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/20 bg-sky-950/50 px-3 py-1 text-[11px] text-sky-100">
                      <MapPin className="h-3 w-3 text-sky-300" />
                      {profile.permanentAddress}
                    </span>
                  )}
                  {extras?.availability && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {extras.availability}
                    </span>
                  )}
                </div>
              </div>

              {/* Software Skills */}
              <div>
                <h4 className="portfolio-display text-xl tracking-wide text-white">
                  SOFTWARE SKILLS
                </h4>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {SOFTWARE_SKILLS.map((tool) => (
                    <span
                      key={tool.code}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border text-xs font-bold shadow-md ${tool.style}`}
                    >
                      {tool.code}
                    </span>
                  ))}
                </div>
              </div>

              {/* Education & Experience 2-Column Grid */}
              <div className="grid gap-6 border-t border-sky-300/15 pt-5 sm:grid-cols-2">
                {/* Education */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-sky-200">
                    Education
                  </h4>
                  {education.length > 0 ? (
                    <div className="space-y-3">
                      {education.map((edu, idx) => {
                        const range = formatYearRange(
                          edu.startDate,
                          edu.endDate,
                          false
                        );
                        return (
                          <div key={edu._id || idx} className="text-xs">
                            {range && (
                              <p className="font-semibold text-sky-300">
                                • {range}
                              </p>
                            )}
                            <p className="font-bold uppercase text-white">
                              {edu.institution}
                            </p>
                            <p className="text-sky-100/70">
                              {[edu.degree, edu.fieldOfStudy]
                                .filter(Boolean)
                                .join(" · ")}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-xs text-sky-200/50">
                      Add education in Update Profile.
                    </p>
                  )}
                </div>

                {/* Experience */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-sky-200">
                    Experience
                  </h4>
                  {experience.length > 0 ? (
                    <div className="space-y-3">
                      {experience.map((exp, idx) => {
                        const range = formatYearRange(
                          exp.startDate,
                          exp.endDate,
                          exp.isCurrent
                        );
                        return (
                          <div key={exp._id || idx} className="text-xs">
                            <p className="font-bold uppercase text-white">
                              {exp.position}
                            </p>
                            <p className="text-sky-200/80">
                              {exp.company}
                              {range ? ` (${range})` : ""}
                            </p>
                            {exp.description && (
                              <p className="mt-0.5 line-clamp-2 text-sky-100/65">
                                {exp.description}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-xs text-sky-200/50">
                      Add experience in Update Profile.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 3: RECAP PROJECT / GALLERY */}
        <section
          id="showcase"
          className="relative overflow-hidden rounded-2xl border border-sky-400/15 bg-gradient-to-br from-[#04111f]/95 via-[#072038]/90 to-[#030a13]/95 p-6 shadow-[0_25px_70px_rgba(0,0,0,0.6)] sm:p-10"
        >
          <SectionPills active="showcase" />

          <div className="mb-7 text-center">
            <h3 className="portfolio-display text-3xl tracking-wide text-white sm:text-4xl">
              RECAP PROJECT {currentYear}
            </h3>
            <p className="mt-1 text-xs uppercase tracking-[0.25em] text-sky-300/70">
              Selected Works &amp; Visual Highlights
            </p>
          </div>

          {images.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((img, idx) => (
                <button
                  key={img._id || idx}
                  type="button"
                  onClick={() => setSelectedImage(img)}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-sky-300/20 bg-[#051424] text-left shadow-lg transition-transform hover:-translate-y-1"
                >
                  <img
                    src={img.url}
                    alt={img.caption || `Project ${idx + 1}`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {img.caption && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3 py-2.5">
                      <p className="truncate text-xs font-medium text-sky-50">
                        {img.caption}
                      </p>
                    </div>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-sky-300/20 bg-[#051424]/60 py-12 text-center text-xs uppercase tracking-widest text-sky-200/60">
              Upload gallery images in Update Profile to showcase projects here
            </div>
          )}
        </section>

        {/* SLIDE 4: CONTACT PERSON & THANK YOU */}
        <footer
          id="contact"
          className="relative overflow-hidden rounded-2xl border border-sky-400/15 bg-gradient-to-br from-[#04111f]/95 via-[#072038]/90 to-[#030a13]/95 p-6 shadow-[0_25px_70px_rgba(0,0,0,0.6)] sm:p-10"
        >
          <SectionPills active="contact" />

          <div className="grid items-center gap-8 md:grid-cols-12">
            {/* Circular Portrait + Contact Pills */}
            <div className="flex flex-col items-center gap-6 sm:flex-row md:col-span-7">
              <div className="flex flex-col items-center">
                <div className="h-32 w-32 overflow-hidden rounded-full border-2 border-sky-300/35 bg-[#061829] shadow-[0_0_30px_rgba(56,189,248,0.2)]">
                  {profile?.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt={fullName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-2xl font-black text-sky-100">
                      {initials}
                    </div>
                  )}
                </div>
                <p className="mt-2 text-xs font-bold uppercase tracking-widest text-sky-100">
                  {fullName}
                </p>
              </div>

              <div className="min-w-0 space-y-3 text-left">
                <h4 className="portfolio-display text-2xl tracking-wide text-white">
                  CONTACT ME
                </h4>

                {profile?.mobileNumber && (
                  <button
                    type="button"
                    onClick={() => handleCopy("Phone", profile.mobileNumber)}
                    className="flex max-w-full items-center gap-3 text-xs text-sky-100 transition-colors hover:text-[#bae6fd]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#041222]">
                      {copiedField === "Phone" ? (
                        <Check className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <Phone className="h-4 w-4" />
                      )}
                    </span>
                    <span className="break-all font-medium tracking-wide">
                      {profile.mobileNumber}
                    </span>
                  </button>
                )}

                {profile?.email && (
                  <button
                    type="button"
                    onClick={() => handleCopy("Email", profile.email)}
                    className="flex max-w-full items-center gap-3 text-xs text-sky-100 transition-colors hover:text-[#bae6fd]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#041222]">
                      {copiedField === "Email" ? (
                        <Check className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <Mail className="h-4 w-4" />
                      )}
                    </span>
                    <span className="break-all font-medium tracking-wide">
                      {profile.email}
                    </span>
                  </button>
                )}

                {profile?.permanentAddress && (
                  <div className="flex max-w-full items-center gap-3 text-xs text-sky-100/85">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#041222]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <span className="break-words font-medium tracking-wide">
                      {profile.permanentAddress}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* THANK YOU + YEAR */}
            <div className="text-center md:col-span-5 md:text-right">
              <p className="portfolio-display text-5xl tracking-tight text-slate-100 sm:text-6xl">
                THANK YOU
              </p>
              <p className="text-4xl font-extralight tracking-widest text-sky-200/80 sm:text-5xl">
                {currentYear}
              </p>
            </div>
          </div>
        </footer>
      </main>

      {/* FEATURED PROJECTS, GROUPED SKILLS, HOW I WORK, RESUME & TESTIMONIALS */}
      <PortfolioProjectsSection
        projects={extras?.projects}
        variant="midnight"
      />
      <PortfolioWorkflowAndExtras extras={extras} variant="midnight" />
      <PortfolioContactSection
        profile={profile}
        extras={extras}
        variant="midnight"
      />

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-sky-300/20 bg-[#051424] p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-white hover:bg-black"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={selectedImage.url}
              alt={selectedImage.caption || "Project preview"}
              className="max-h-[80vh] w-auto rounded-xl object-contain"
            />
            {selectedImage.caption && (
              <p className="px-3 py-2 text-center text-sm text-sky-100">
                {selectedImage.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
