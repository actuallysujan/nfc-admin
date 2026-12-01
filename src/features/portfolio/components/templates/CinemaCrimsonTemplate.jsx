"use client";

import { useState } from "react";
import {
  Calendar,
  Check,
  ExternalLink,
  FileDown,
  FileText,
  FolderGit2,
  Globe,
  Layers,
  Loader2,
  Mail,
  MapPin,
  Phone,
  PlayCircle,
  Quote,
  Send,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { publicApi } from "@/api/public.api";
import "@/features/portfolio/styles/portfolio.css";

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

function parseTechStack(techStack) {
  if (Array.isArray(techStack)) return techStack.filter(Boolean);
  if (typeof techStack === "string") {
    return techStack
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
  }
  return [];
}

function CornerWeb({ className = "" }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none h-24 w-24 text-white/20 ${className}`}
    >
      <path
        d="M0 0L120 20M0 0L100 65M0 0L65 100M0 0L20 120"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M28 5C25 18 18 25 5 28M56 10C49 33 33 49 10 56M86 15C75 49 49 75 15 86"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

export function CinemaCrimsonTemplate({ profile, extras, navbar }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeProject, setActiveProject] = useState(null);
  const [copiedField, setCopiedField] = useState(null);

  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const fullName =
    [profile?.fullName, profile?.lastName].filter(Boolean).join(" ") ||
    profile?.name ||
    "NFC Member";
  const initials = getInitials(fullName) || "CC";
  const roleTitle = profile?.currentPosition || "Creative Portfolio";
  const valueLine =
    extras?.valueStatement ||
    profile?.bio ||
    `Welcome to ${fullName}'s curated digital portfolio & NFC smart card.`;

  const experience = Array.isArray(profile?.experience) ? profile.experience : [];
  const education = Array.isArray(profile?.education) ? profile.education : [];
  const images = Array.isArray(profile?.images) ? profile.images : [];
  const projects = Array.isArray(extras?.projects) ? extras.projects : [];
  const testimonials = Array.isArray(extras?.testimonials)
    ? extras.testimonials
    : [];
  const workProcess = Array.isArray(extras?.workProcess)
    ? extras.workProcess
    : [];
  const skills = extras?.skills || {};
  const hasSkills =
    skills.development?.length > 0 ||
    skills.design?.length > 0 ||
    skills.tools?.length > 0;

  const social = extras?.socialLinks || {};
  const socialEntries = [
    { key: "linkedin", label: "LinkedIn", url: social.linkedin },
    { key: "github", label: "GitHub", url: social.github },
    { key: "behance", label: "Behance", url: social.behance },
    { key: "dribbble", label: "Dribbble", url: social.dribbble },
    { key: "website", label: "Website", url: social.website, icon: Globe },
    { key: "whatsapp", label: "WhatsApp", url: social.whatsapp },
    { key: "calendly", label: "Calendly", url: social.calendly, icon: Calendar },
  ].filter((item) => Boolean(item.url));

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

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    if (!profile?.userId) return;

    setIsSending(true);
    try {
      const res = await publicApi.submitContactMessage(profile.userId, {
        name: contactName,
        email: contactEmail,
        message: contactMessage,
      });
      toast.success(res.message || "Message sent!");
      setContactName("");
      setContactEmail("");
      setContactMessage("");
    } catch (err) {
      toast.error(err?.message || "Failed to send message.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#121212] text-[#f3ede4]">
      {navbar}

      <main className="mx-auto max-w-5xl space-y-6 px-3 py-6 sm:space-y-8 sm:px-6 sm:py-10">
        {/* 1. HERO CRIMSON SLIDE */}
        <section
          id="top"
          className="relative overflow-hidden rounded-xl border border-red-900/40 bg-gradient-to-br from-[#941515] via-[#7c1010] to-[#4e0909] p-6 shadow-2xl sm:p-10"
        >
          <CornerWeb className="absolute left-0 top-0" />
          <CornerWeb className="absolute right-0 top-0 -scale-x-100" />

          <div className="relative z-10 grid items-center gap-8 md:grid-cols-12">
            <div className="space-y-4 text-center md:col-span-7 md:text-left">
              <p className="portfolio-gothic text-xs font-bold tracking-[0.28em] text-[#f3ede4]/85">
                {roleTitle}
              </p>

              <h1 className="portfolio-gothic text-4xl font-extrabold leading-[1.02] text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.65)] sm:text-6xl">
                {fullName}
              </h1>

              <p className="mx-auto max-w-lg text-xs leading-relaxed text-[#f3ede4]/90 sm:text-sm md:mx-0">
                {valueLine}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2 md:justify-start">
                <a
                  href="#showcase"
                  className="cinema-ripped-tag bg-[#141414] px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-[#f3ede4] transition-transform hover:scale-105"
                >
                  View work
                </a>
                <a
                  href="#contact"
                  className="cinema-ripped-tag bg-[#f3ede4] px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-[#141414] transition-transform hover:scale-105"
                >
                  Contact me
                </a>
              </div>
            </div>

            {/* Retro CRT / TV Portrait Frame */}
            <div className="md:col-span-5">
              <div className="mx-auto max-w-[270px] rounded-2xl border-4 border-[#1f1f1f] bg-[#141414] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
                <div className="aspect-[4/4] overflow-hidden rounded-xl border-2 border-zinc-800 bg-zinc-900">
                  {profile?.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt={fullName}
                      className="h-full w-full object-cover contrast-110"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#f3ede4]/75">
                      <UserRound className="h-14 w-14" />
                      <span className="portfolio-gothic text-2xl font-bold">
                        {initials}
                      </span>
                    </div>
                  )}
                </div>
                <div className="mt-2.5 flex items-center justify-between px-1">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-red-500" />
                    <span className="h-2 w-2 rounded-full bg-zinc-600" />
                    <span className="h-2 w-2 rounded-full bg-zinc-600" />
                  </div>
                  <span className="portfolio-gothic text-[10px] tracking-widest text-zinc-400">
                    CH-01
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT ME */}
        <section
          id="about"
          className="relative overflow-hidden rounded-xl border border-red-900/40 bg-gradient-to-br from-[#861313] to-[#560b0b] p-6 shadow-xl sm:p-9"
        >
          <CornerWeb className="absolute right-0 top-0 -scale-x-100" />

          <div className="relative z-10 space-y-4">
            <h2 className="portfolio-gothic text-3xl font-bold text-white sm:text-4xl">
              About Me
            </h2>

            <p className="max-w-3xl text-sm leading-7 text-[#f3ede4]/90">
              {profile?.bio ||
                `Hi, I'm ${fullName}. Welcome to my portfolio showcasing my background, craft, and projects.`}
            </p>

            {extras?.whatImGoodAt && (
              <p className="text-xs font-semibold text-amber-200 sm:text-sm">
                What I&apos;m good at:{" "}
                <span className="font-normal text-[#f3ede4]">
                  {extras.whatImGoodAt}
                </span>
              </p>
            )}

            <div className="flex flex-wrap gap-2.5 pt-1">
              {extras?.availability && (
                <span className="cinema-ripped-tag bg-[#141414] px-4 py-1.5 text-xs font-semibold text-emerald-300">
                  ● {extras.availability}
                </span>
              )}

              {profile?.permanentAddress && (
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.permanentAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open in Google Maps"
                  className="cinema-ripped-tag inline-flex items-center gap-1.5 bg-[#f3ede4] px-4 py-1.5 text-xs font-bold text-[#141414] transition-opacity hover:opacity-90"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#861313]" />
                  {profile.permanentAddress}
                </a>
              )}
            </div>
          </div>
        </section>

        {/* 3. EXPERIENCE & EDUCATION (PARCHMENT CARDS) */}
        {(experience.length > 0 || education.length > 0) && (
        <section
          id="skills"
          className="relative overflow-hidden rounded-xl border border-red-900/40 bg-gradient-to-br from-[#7e1111] to-[#4e0909] p-6 shadow-xl sm:p-9"
        >
          <CornerWeb className="absolute left-0 top-0" />

          <div className="relative z-10 grid gap-6 md:grid-cols-2">
            <div className="cinema-parchment p-6 shadow-lg">
              <h2 className="portfolio-gothic mb-4 border-b border-zinc-300 pb-2 text-2xl font-bold text-[#7c1010]">
                Experience
              </h2>
              {experience.length > 0 ? (
                <div className="space-y-4">
                  {experience.map((exp, idx) => {
                    const range = formatYearRange(
                      exp.startDate,
                      exp.endDate,
                      exp.isCurrent
                    );
                    return (
                      <div key={exp._id || idx} className="space-y-0.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-sm font-bold text-zinc-900">
                            {exp.position}
                          </p>
                          {range && (
                            <span className="text-[11px] font-semibold text-[#861313]">
                              {range}
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-semibold text-zinc-600">
                          {exp.company}
                        </p>
                        {exp.description && (
                          <p className="pt-1 text-xs leading-relaxed text-zinc-700">
                            {exp.description}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-zinc-600">
                  Add work experience in Update Profile.
                </p>
              )}
            </div>

            <div className="cinema-parchment p-6 shadow-lg">
              <h2 className="portfolio-gothic mb-4 border-b border-zinc-300 pb-2 text-2xl font-bold text-[#7c1010]">
                Education
              </h2>
              {education.length > 0 ? (
                <div className="space-y-4">
                  {education.map((edu, idx) => {
                    const range = formatYearRange(
                      edu.startDate,
                      edu.endDate,
                      false
                    );
                    return (
                      <div key={edu._id || idx} className="space-y-0.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-sm font-bold text-zinc-900">
                            {edu.degree}
                          </p>
                          {range && (
                            <span className="text-[11px] font-semibold text-[#861313]">
                              {range}
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-semibold text-zinc-600">
                          {edu.institution}
                          {edu.fieldOfStudy ? ` · ${edu.fieldOfStudy}` : ""}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-zinc-600">
                  Add education in Update Profile.
                </p>
              )}
            </div>
          </div>
        </section>
        )}

        {/* 4. SKILLS & TECHSTACK (3 PARCHMENT CARDS LIKE SCOREBOARD) */}
        {hasSkills && (
          <section className="relative overflow-hidden rounded-xl border border-red-900/40 bg-gradient-to-br from-[#861313] to-[#560b0b] p-6 shadow-xl sm:p-9">
            <CornerWeb className="absolute right-0 top-0 -scale-x-100" />
            <div className="relative z-10">
              <div className="mb-6 flex justify-center">
                <span className="cinema-ripped-tag bg-[#141414] px-6 py-2">
                  <h2 className="portfolio-gothic text-xl font-bold text-white sm:text-2xl">
                    Skills &amp; Techstack
                  </h2>
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {[
                  { label: "Development", items: skills.development },
                  { label: "Design", items: skills.design },
                  { label: "Other Tools", items: skills.tools },
                ]
                  .filter((g) => g.items?.length > 0)
                  .map((group) => (
                    <div
                      key={group.label}
                      className="cinema-parchment p-5 text-center shadow-lg"
                    >
                      <h3 className="portfolio-gothic mb-3 text-lg font-bold text-[#7c1010]">
                        {group.label}
                      </h3>
                      <div className="flex flex-wrap justify-center gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded bg-[#141414] px-2.5 py-1 text-xs font-medium text-[#f3ede4]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </section>
        )}

        {/* 5. PROJECTS */}
        {projects.length > 0 && (
          <section
            id="projects"
            className="relative overflow-hidden rounded-xl border border-red-900/40 bg-gradient-to-br from-[#861313] to-[#560b0b] p-6 shadow-xl sm:p-9"
          >
            <h2 className="portfolio-gothic mb-6 text-center text-3xl font-bold text-white">
              Featured Projects
            </h2>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((proj, idx) => (
                <article
                  key={proj._id || proj.id || idx}
                  className="flex flex-col overflow-hidden rounded-lg border border-white/15 bg-[#141414]/90 p-4 shadow-lg"
                >
                  {proj.coverImage && (
                    <div className="mb-3 aspect-video overflow-hidden rounded border border-white/10">
                      <img
                        src={proj.coverImage}
                        alt={proj.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <h3 className="portfolio-gothic text-lg font-bold text-white">
                    {proj.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-zinc-300">
                    {proj.summary}
                  </p>

                  {parseTechStack(proj.techStack).length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {parseTechStack(proj.techStack)
                        .slice(0, 4)
                        .map((tech) => (
                          <span
                            key={tech}
                            className="rounded bg-[#861313]/50 px-2 py-0.5 text-[10px] font-medium text-[#f3ede4]"
                          >
                            {tech}
                          </span>
                        ))}
                    </div>
                  )}

                  <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-3">
                    <button
                      type="button"
                      onClick={() => setActiveProject(proj)}
                      className="text-xs font-bold uppercase tracking-wider text-red-300 underline underline-offset-4 hover:text-white"
                    >
                      Read Case Study
                    </button>

                    <div className="flex items-center gap-2 text-zinc-300">
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 hover:text-white" />
                        </a>
                      )}
                      {proj.githubUrl && (
                        <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer">
                          <FolderGit2 className="h-4 w-4 hover:text-white" />
                        </a>
                      )}
                      {proj.designUrl && (
                        <a href={proj.designUrl} target="_blank" rel="noopener noreferrer">
                          <Layers className="h-4 w-4 hover:text-white" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* 6. FILMSTRIP GALLERY + HOW I WORK + RESUME */}
        <section
          id="showcase"
          className="relative overflow-hidden rounded-xl border border-red-900/40 bg-gradient-to-br from-[#861313] to-[#560b0b] p-6 shadow-xl sm:p-9"
        >
          <CornerWeb className="absolute left-0 top-0" />

          <h2 className="portfolio-gothic relative z-10 mb-6 text-center text-3xl font-bold text-white">
            Portfolio Reel
          </h2>

          {images.length > 0 ? (
            <div className="relative z-10 grid grid-cols-1 gap-4 rounded-lg border-y-4 border-dashed border-[#141414] bg-[#141414]/80 p-4 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((img, idx) => (
                <button
                  key={img._id || idx}
                  type="button"
                  onClick={() => setSelectedImage(img)}
                  className="group relative aspect-[4/3] overflow-hidden rounded border-2 border-[#f3ede4]/80 bg-black text-left"
                >
                  {img.mediaType === "video" ? (
                    <>
                      <video
                        src={img.url}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded bg-black/80 px-2 py-0.5 text-[10px] font-semibold uppercase text-[#f3ede4]">
                        <PlayCircle className="h-3 w-3" />
                        Video
                      </span>
                    </>
                  ) : (
                    <img
                      src={img.url}
                      alt={img.caption || `Work ${idx + 1}`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                  {img.caption && (
                    <div className="absolute inset-x-0 bottom-0 bg-black/80 px-2.5 py-1.5 text-xs text-[#f3ede4]">
                      <p className="truncate">{img.caption}</p>
                    </div>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <p className="relative z-10 rounded border border-dashed border-white/25 py-8 text-center text-xs uppercase tracking-widest text-white/70">
              Upload gallery images in Update Profile to populate the filmstrip reel.
            </p>
          )}

          {workProcess.length > 0 && (
            <div className="relative z-10 mt-8">
              <h3 className="portfolio-gothic mb-4 text-center text-xl font-bold text-white">
                How I Work
              </h3>
              <div className="grid gap-3 sm:grid-cols-5">
                {workProcess.map((step, idx) => (
                  <div
                    key={step.step || idx}
                    className="rounded-lg border border-white/15 bg-[#141414]/80 p-3.5"
                  >
                    <span className="portfolio-gothic text-xs font-bold text-red-400">
                      {step.step || `0${idx + 1}`}
                    </span>
                    <p className="mt-1 text-sm font-bold text-white">
                      {step.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-zinc-300">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(extras?.nowLine || extras?.resumeUrl) && (
            <div className="relative z-10 mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-white/15 bg-[#141414]/90 p-5 sm:flex-row sm:items-center">
              {extras?.nowLine ? (
                <div className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">
                      Now
                    </p>
                    <p className="text-sm font-medium text-white">
                      {extras.nowLine}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 shrink-0 text-red-400" />
                  <div>
                    <p className="portfolio-gothic text-2xl font-bold text-white">
                      MY RESUME
                    </p>
                    <p className="text-xs text-zinc-400">
                      View or download my latest CV in PDF format.
                    </p>
                  </div>
                </div>
              )}

              {extras?.resumeUrl && (
                <a
                  href={extras.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="cinema-ripped-tag inline-flex shrink-0 items-center gap-2 bg-[#f3ede4] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#141414] transition-transform hover:scale-105"
                >
                  <FileDown className="h-4 w-4" />
                  Download Resume (PDF)
                </a>
              )}
            </div>
          )}
        </section>

        {/* 7. TESTIMONIALS */}
        {testimonials.length > 0 && (
          <section className="rounded-xl border border-red-900/40 bg-gradient-to-br from-[#861313] to-[#560b0b] p-6 shadow-xl sm:p-9">
            <h2 className="portfolio-gothic mb-6 text-center text-3xl font-bold text-white">
              Testimonials
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {testimonials.map((t, idx) => (
                <blockquote
                  key={t._id || t.id || idx}
                  className="cinema-parchment flex flex-col justify-between p-5 shadow-lg"
                >
                  <div>
                    <Quote className="mb-2 h-5 w-5 text-[#861313]" />
                    <p className="text-sm leading-relaxed text-zinc-800">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-4 border-t border-zinc-300 pt-3">
                    <p className="text-xs font-bold text-zinc-900">{t.name}</p>
                    <p className="text-[11px] text-zinc-600">{t.role}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </section>
        )}

        {/* 8. CONTACT FOOTER */}
        <footer
          id="contact"
          className="relative overflow-hidden rounded-xl border border-red-900/40 bg-gradient-to-br from-[#7e1111] to-[#4e0909] p-6 shadow-xl sm:p-9"
        >
          <CornerWeb className="absolute right-0 top-0 -scale-x-100" />

          <div className="relative z-10 grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <h2 className="portfolio-gothic text-3xl font-bold text-white">
                Contact Me
              </h2>

              <div className="space-y-2.5 text-xs sm:text-sm">
                {profile?.mobileNumber && (
                  <button
                    type="button"
                    onClick={() => handleCopy("Phone", profile.mobileNumber)}
                    className="flex items-center gap-2.5 text-[#f3ede4] hover:text-white"
                  >
                    {copiedField === "Phone" ? (
                      <Check className="h-4 w-4 text-emerald-300" />
                    ) : (
                      <Phone className="h-4 w-4 text-red-300" />
                    )}
                    <span>{profile.mobileNumber}</span>
                  </button>
                )}

                {profile?.email && (
                  <button
                    type="button"
                    onClick={() => handleCopy("Email", profile.email)}
                    className="flex items-center gap-2.5 break-all text-[#f3ede4] hover:text-white"
                  >
                    {copiedField === "Email" ? (
                      <Check className="h-4 w-4 text-emerald-300" />
                    ) : (
                      <Mail className="h-4 w-4 text-red-300" />
                    )}
                    <span>{profile.email}</span>
                  </button>
                )}

                {profile?.permanentAddress && (
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.permanentAddress)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open in Google Maps"
                    className="flex items-center gap-2.5 text-[#f3ede4] underline underline-offset-4 hover:text-white"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-red-300" />
                    <span>{profile.permanentAddress}</span>
                  </a>
                )}
              </div>

              {socialEntries.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {socialEntries.map((item) => (
                    <a
                      key={item.key}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cinema-ripped-tag bg-[#141414] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#f3ede4] hover:bg-black"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="space-y-3 rounded-xl border border-white/15 bg-[#141414]/85 p-5 lg:col-span-7"
            >
              <p className="portfolio-gothic text-lg font-bold text-white">
                Send a Message
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  placeholder="Your Name"
                  disabled={isSending}
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="h-10 rounded border border-white/15 bg-black/50 px-3 text-sm text-white placeholder:text-zinc-500 focus:border-red-400 focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  disabled={isSending}
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="h-10 rounded border border-white/15 bg-black/50 px-3 text-sm text-white placeholder:text-zinc-500 focus:border-red-400 focus:outline-none"
                />
              </div>
              <textarea
                rows={3}
                placeholder="Your message..."
                disabled={isSending}
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                className="w-full rounded border border-white/15 bg-black/50 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-red-400 focus:outline-none"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isSending}
                  className="cinema-ripped-tag inline-flex items-center gap-2 bg-[#f3ede4] px-6 py-2 text-xs font-bold uppercase tracking-wider text-[#141414] transition-transform hover:scale-105 disabled:opacity-50"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          <p className="relative z-10 mt-6 border-t border-white/15 pt-4 text-center text-xs text-[#f3ede4]/70">
            &copy; {new Date().getFullYear()} {fullName}. All rights reserved.
          </p>
        </footer>
      </main>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl rounded-xl border border-red-900/50 bg-[#141414] p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/80 text-white hover:bg-[#861313]"
            >
              <X className="h-4 w-4" />
            </button>
            {selectedImage.mediaType === "video" ? (
              <video
                src={selectedImage.url}
                controls
                autoPlay
                playsInline
                className="max-h-[80vh] w-auto rounded object-contain bg-black"
              />
            ) : (
              <img
                src={selectedImage.url}
                alt={selectedImage.caption || "Portfolio preview"}
                className="max-h-[80vh] w-auto rounded object-contain"
              />
            )}
            {selectedImage.caption && (
              <p className="px-3 py-2 text-center text-sm text-[#f3ede4]">
                {selectedImage.caption}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Case Study Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-red-900/50 bg-[#141414] p-6 text-[#f3ede4]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close case study"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#861313]"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="portfolio-gothic pr-8 text-2xl font-bold text-white">
              {activeProject.title}
            </h3>
            {activeProject.role && (
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-red-400">
                Role: {activeProject.role}
              </p>
            )}

            {activeProject.coverImage && (
              <img
                src={activeProject.coverImage}
                alt={activeProject.title}
                className="mt-4 aspect-video w-full rounded border border-white/10 object-cover"
              />
            )}

            <div className="mt-5 space-y-4 text-sm text-zinc-200">
              {activeProject.summary && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Overview
                  </h4>
                  <p className="mt-1">{activeProject.summary}</p>
                </div>
              )}
              {activeProject.problem && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Problem Solved
                  </h4>
                  <p className="mt-1">{activeProject.problem}</p>
                </div>
              )}
              {activeProject.challenge && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Key Challenge &amp; Solution
                  </h4>
                  <p className="mt-1">{activeProject.challenge}</p>
                </div>
              )}
              {activeProject.outcome && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Outcome / Impact
                  </h4>
                  <p className="mt-1 font-semibold text-red-300">
                    {activeProject.outcome}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-4">
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded bg-[#861313] px-4 py-2 text-xs font-bold text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live Site
                </a>
              )}
              {activeProject.githubUrl && (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded border border-white/20 px-4 py-2 text-xs font-semibold text-white"
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  GitHub Repo
                </a>
              )}
              {activeProject.designUrl && (
                <a
                  href={activeProject.designUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded border border-white/20 px-4 py-2 text-xs font-semibold text-white"
                >
                  <Layers className="h-3.5 w-3.5" />
                  Figma / Behance
                </a>
              )}
              {(activeProject.demoVideoUrl || activeProject.videoUrl) && (
                <a
                  href={activeProject.demoVideoUrl || activeProject.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded border border-white/20 px-4 py-2 text-xs font-semibold text-white"
                >
                  <PlayCircle className="h-3.5 w-3.5" />
                  Demo Video
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
