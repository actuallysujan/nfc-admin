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
import { PeopleSocialIcons } from "@/features/portfolio/components/PeopleSocialIcons";

function formatYearRange(startDate, endDate, isCurrent) {
  const start = startDate ? new Date(startDate).getFullYear() : "";
  const end = isCurrent
    ? "PRESENT"
    : endDate
      ? new Date(endDate).getFullYear()
      : "";
  if (start && end) return `${start} - ${end}`;
  if (start) return `${start}`;
  return isCurrent ? "PRESENT" : "";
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

export function SwissEditorialTemplate({ profile, extras, navbar }) {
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
  const initials = getInitials(fullName) || "CV";
  const roleTitle = (profile?.currentPosition || "CREATIVE DEVELOPER").toUpperCase();
  const valueLine =
    extras?.valueStatement ||
    profile?.bio ||
    `Designing and building thoughtful digital products for ${fullName}'s clients and teams.`;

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
    <div className="min-h-screen overflow-x-hidden bg-[#141414] text-[#111111]">
      {navbar}

      <main className="mx-auto max-w-6xl space-y-5 px-3 py-6 sm:space-y-7 sm:px-6 sm:py-10">
        {/* 1. HERO + INDEX GRID */}
        <section id="top" className="grid gap-5 lg:grid-cols-12">
          {/* Left Hero Cream Card */}
          <div className="flex flex-col justify-between bg-[#f5efe4] p-6 sm:p-9 lg:col-span-7">
            <div className="grid items-center gap-6 sm:grid-cols-12">
              <div className="space-y-3 sm:col-span-7">
                <h1 className="portfolio-display text-5xl leading-[0.92] tracking-tight text-[#111111] sm:text-6xl">
                  {fullName.toUpperCase()}
                </h1>
                <p className="portfolio-display text-2xl tracking-wide text-[#d93025] sm:text-3xl">
                  {roleTitle}
                </p>
                <p className="text-xs font-medium leading-relaxed text-neutral-700 sm:text-sm">
                  {valueLine}
                </p>
                <PeopleSocialIcons
                  socialLinks={extras?.socialLinks}
                  variant="swiss"
                  className="pt-1"
                />
              </div>

              <div className="relative mx-auto w-44 shrink-0 sm:col-span-5 sm:w-full">
                <div className="absolute -right-2 -top-2 bottom-2 w-1/2 bg-[#d93025]" />
                <div className="relative aspect-[3/3.6] overflow-hidden border-2 border-[#111111] bg-[#e5dccb]">
                  {profile?.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt={fullName}
                      className="h-full w-full object-cover grayscale contrast-125"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#111111]">
                      <UserRound className="h-12 w-12" />
                      <span className="portfolio-display text-2xl">
                        {initials}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Black Action Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 bg-[#111111] px-4 py-3 text-[#f5efe4]">
              <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest sm:text-[11px]">
                <span>CREATE</span>
                <span className="text-[#d93025]">|</span>
                <span>INSPIRE</span>
                <span className="text-[#d93025]">|</span>
                <span>STAND OUT</span>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href="#showcase"
                  className="bg-[#d93025] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#b91c1c]"
                >
                  View work
                </a>
                <a
                  href="#contact"
                  className="border border-[#f5efe4]/40 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#f5efe4] transition-colors hover:bg-[#f5efe4] hover:text-[#111111]"
                >
                  Contact me
                </a>
              </div>
            </div>
          </div>

          {/* Right Contents / Index Card */}
          <div className="flex flex-col justify-between bg-[#f5efe4] p-6 sm:p-8 lg:col-span-5">
            <h2 className="portfolio-display text-4xl tracking-tight text-[#111111] sm:text-5xl">
              CONTENTS
            </h2>

            <div className="mt-4 bg-[#d93025] p-5 text-[#111111]">
              <ol className="space-y-2 text-sm font-extrabold uppercase tracking-wide sm:text-base">
                <li>
                  <a href="#about" className="flex items-center gap-3 hover:text-white">
                    <span>01.</span>
                    <span>ABOUT</span>
                  </a>
                </li>
                <li>
                  <a href="#skills" className="flex items-center gap-3 hover:text-white">
                    <span>02.</span>
                    <span>EXPERIENCE &amp; EDUCATION</span>
                  </a>
                </li>
                <li>
                  <a href="#techstack" className="flex items-center gap-3 hover:text-white">
                    <span>03.</span>
                    <span>SKILLS &amp; TECHSTACK</span>
                  </a>
                </li>
                <li>
                  <a href="#projects" className="flex items-center gap-3 hover:text-white">
                    <span>04.</span>
                    <span>PROJECTS</span>
                  </a>
                </li>
                <li>
                  <a href="#showcase" className="flex items-center gap-3 hover:text-white">
                    <span>05.</span>
                    <span>PORTFOLIO</span>
                  </a>
                </li>
                <li>
                  <a href="#contact" className="flex items-center gap-3 hover:text-white">
                    <span>06.</span>
                    <span>CONTACT</span>
                  </a>
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* 2. .ABOUT CARD */}
        <section id="about" className="bg-[#f5efe4] p-6 sm:p-9">
          <h2 className="portfolio-display mb-5 text-4xl tracking-tight text-[#111111] sm:text-5xl">
            .ABOUT
          </h2>

          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="aspect-[4/4.2] overflow-hidden border border-[#111111]/20 bg-[#e5dccb]">
                {profile?.profileImage ? (
                  <img
                    src={profile.profileImage}
                    alt={fullName}
                    className="h-full w-full object-cover grayscale contrast-125"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[#111111]">
                    <span className="portfolio-display text-5xl">{initials}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between bg-[#111111] p-6 text-[#f5efe4] md:col-span-8">
              <div className="space-y-4">
                <p className="portfolio-display text-xl uppercase tracking-wide text-white sm:text-2xl">
                  {extras?.whatImGoodAt ||
                    "IDEAS, SKILLS AND A VISION FOR TOMORROW."}
                </p>

                <p className="text-xs leading-6 text-[#f5efe4]/85 sm:text-sm">
                  {profile?.bio ||
                    `My name is ${fullName}. Passionate about craft and problem-solving, I design and build projects that make a measurable impact.`}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {extras?.availability && (
                    <span className="bg-[#d93025] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      {extras.availability}
                    </span>
                  )}

                  {profile?.permanentAddress && (
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.permanentAddress)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Open in Google Maps"
                      className="inline-flex items-center gap-1.5 border border-[#f5efe4]/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#f5efe4] transition-colors hover:bg-[#f5efe4] hover:text-[#111111]"
                    >
                      <MapPin className="h-3 w-3 text-[#d93025]" />
                      {profile.permanentAddress}
                    </a>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#f5efe4]/20 pt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#f5efe4]/80">
                <span>CURIOUS</span>
                <span className="text-[#d93025]">|</span>
                <span>RIGOROUS</span>
                <span className="text-[#d93025]">|</span>
                <span>CREATIVE</span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. EXPERIENCE & EDUCATION */}
        {(experience.length > 0 || education.length > 0) && (
        <section id="skills" className="grid gap-5 lg:grid-cols-12">
          {/* Experience Cream + Red Card */}
          <div className="flex flex-col justify-between bg-[#f5efe4] p-6 sm:p-8 lg:col-span-7">
            <div>
              <h2 className="portfolio-display text-4xl tracking-tight text-[#111111] sm:text-5xl">
                .EXPERIENCE
              </h2>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-neutral-600">
                CONCRETE PROJECTS, MEASURABLE RESULTS &amp; COLLABORATIONS.
              </p>
            </div>

            <div className="mt-5 bg-[#d93025] p-5 text-[#111111]">
              {experience.length > 0 ? (
                <div className="grid gap-4 divide-y divide-[#111111]/30 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                  {experience.map((exp, idx) => {
                    const range = formatYearRange(
                      exp.startDate,
                      exp.endDate,
                      exp.isCurrent
                    );
                    return (
                      <div
                        key={exp._id || idx}
                        className="pt-3 first:pt-0 sm:px-3 sm:pt-0 sm:first:pl-0"
                      >
                        <p className="text-xs font-black uppercase tracking-wide text-[#111111]">
                          {exp.position}
                        </p>
                        <p className="text-xs font-semibold text-white">
                          {exp.company}
                        </p>
                        {exp.description && (
                          <p className="mt-1.5 line-clamp-3 text-[11px] leading-relaxed text-[#111111]/90">
                            {exp.description}
                          </p>
                        )}
                        {range && (
                          <p className="portfolio-display mt-3 text-lg text-[#111111]">
                            {range}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs font-bold uppercase text-white">
                  Add work experience in Update Profile.
                </p>
              )}
            </div>
          </div>

          {/* Education Dark Card */}
          <div className="flex flex-col justify-between bg-[#111111] p-6 text-[#f5efe4] sm:p-8 lg:col-span-5">
            <div>
              <h2 className="portfolio-display text-4xl tracking-tight text-[#d93025] sm:text-5xl">
                .EDUCATION
              </h2>

              {education.length > 0 ? (
                <div className="mt-5 space-y-4 divide-y divide-[#f5efe4]/20">
                  {education.map((edu, idx) => {
                    const range = formatYearRange(
                      edu.startDate,
                      edu.endDate,
                      false
                    );
                    return (
                      <div key={edu._id || idx} className="pt-4 first:pt-0">
                        {range && (
                          <p className="portfolio-display text-lg text-[#d93025]">
                            {range}
                          </p>
                        )}
                        <p className="text-sm font-extrabold uppercase text-white">
                          {edu.degree}
                        </p>
                        <p className="text-xs font-medium text-[#f5efe4]/80">
                          {edu.institution}
                          {edu.fieldOfStudy ? ` · ${edu.fieldOfStudy}` : ""}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="mt-4 text-xs text-[#f5efe4]/70">
                  Add education &amp; certifications in Update Profile.
                </p>
              )}
            </div>
          </div>
        </section>
        )}

        {/* 4. SKILLS & TECHSTACK + WORKFLOW */}
        {(hasSkills || workProcess.length > 0) && (
          <section id="techstack" className="bg-[#f5efe4] p-6 sm:p-9">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="flex items-center justify-center bg-[#d93025] p-6 lg:col-span-3">
                <h2 className="portfolio-display text-center text-4xl tracking-tight text-[#111111] sm:text-5xl">
                  SKILLS &amp; TECHSTACK
                </h2>
              </div>

              <div className="space-y-5 lg:col-span-9">
                {hasSkills && (
                  <div className="grid gap-4 sm:grid-cols-3">
                    {[
                      { label: "Development", items: skills.development },
                      { label: "Design", items: skills.design },
                      { label: "Other Tools", items: skills.tools },
                    ]
                      .filter((g) => g.items?.length > 0)
                      .map((group) => (
                        <div
                          key={group.label}
                          className="border border-[#111111] bg-white/60 p-4"
                        >
                          <h3 className="mb-2.5 text-xs font-black uppercase tracking-widest text-[#d93025]">
                            {group.label}
                          </h3>
                          <div className="flex flex-wrap gap-1.5">
                            {group.items.map((item) => (
                              <span
                                key={item}
                                className="bg-[#111111] px-2.5 py-1 text-[11px] font-semibold text-[#f5efe4]"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                  </div>
                )}

                {workProcess.length > 0 && (
                  <div className="border-t border-[#111111]/20 pt-4">
                    <p className="mb-3 text-xs font-black uppercase tracking-widest text-[#111111]">
                      HOW I WORK
                    </p>
                    <div className="grid gap-3 sm:grid-cols-5">
                      {workProcess.map((step, idx) => (
                        <div key={step.step || idx} className="bg-[#e5dccb] p-3">
                          <span className="portfolio-display text-lg text-[#d93025]">
                            {step.step || `0${idx + 1}`}
                          </span>
                          <p className="text-xs font-extrabold uppercase text-[#111111]">
                            {step.title}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-snug text-neutral-700">
                            {step.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* 5. .PROJECTS (CASE STUDIES) */}
        {projects.length > 0 && (
          <section id="projects" className="bg-[#f5efe4] p-6 sm:p-9">
            <h2 className="portfolio-display mb-6 text-4xl tracking-tight text-[#111111] sm:text-5xl">
              .PROJECTS
            </h2>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((proj, idx) => (
                <article
                  key={proj._id || proj.id || idx}
                  className="flex flex-col border border-[#111111] bg-white/50 p-4"
                >
                  <span className="mb-2 text-[10px] font-black uppercase tracking-widest text-[#d93025]">
                    PROJECT 0{idx + 1}
                  </span>

                  {proj.coverImage && (
                    <div className="mb-3 aspect-video overflow-hidden border border-[#111111]/20 bg-[#e5dccb]">
                      <img
                        src={proj.coverImage}
                        alt={proj.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <h3 className="text-base font-extrabold uppercase text-[#111111]">
                    {proj.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-neutral-700">
                    {proj.summary}
                  </p>

                  {parseTechStack(proj.techStack).length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {parseTechStack(proj.techStack)
                        .slice(0, 4)
                        .map((tech) => (
                          <span
                            key={tech}
                            className="bg-[#111111] px-2 py-0.5 text-[10px] font-semibold text-[#f5efe4]"
                          >
                            {tech}
                          </span>
                        ))}
                    </div>
                  )}

                  <div className="mt-auto flex items-center justify-between border-t border-[#111111]/20 pt-3">
                    <button
                      type="button"
                      onClick={() => setActiveProject(proj)}
                      className="text-xs font-extrabold uppercase tracking-wider text-[#d93025] underline underline-offset-4 hover:text-[#111111]"
                    >
                      Read Case Study
                    </button>

                    <div className="flex items-center gap-2 text-[#111111]">
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                      {proj.githubUrl && (
                        <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer">
                          <FolderGit2 className="h-4 w-4" />
                        </a>
                      )}
                      {proj.designUrl && (
                        <a href={proj.designUrl} target="_blank" rel="noopener noreferrer">
                          <Layers className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* 6. .MY GALLERY + NOW + MY RESUME */}
        <section id="showcase" className="bg-[#f5efe4] p-6 sm:p-9">
          <div className="mb-5">
            <h2 className="portfolio-display text-4xl tracking-tight text-[#111111] sm:text-5xl">
              .MY GALLERY
            </h2>
            <p className="mt-1 text-xs font-bold uppercase tracking-widest text-[#d93025]">
              Moments &amp; Memories
            </p>
          </div>

          {images.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {images.map((img, idx) => (
                <button
                  key={img._id || idx}
                  type="button"
                  onClick={() => setSelectedImage(img)}
                  className="group relative aspect-[3/3.4] overflow-hidden border border-[#111111]/25 bg-[#e5dccb] text-left"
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
                      <span className="absolute left-2 top-2 inline-flex items-center gap-1 bg-[#111111] px-2 py-0.5 text-[10px] font-bold uppercase text-[#f5efe4]">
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
                    <div className="absolute inset-x-0 bottom-0 bg-[#111111]/85 px-2.5 py-1.5 text-[11px] font-semibold text-[#f5efe4]">
                      <p className="truncate">{img.caption}</p>
                    </div>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <p className="border border-dashed border-[#111111]/30 py-8 text-center text-xs font-bold uppercase tracking-widest text-neutral-600">
              Upload gallery images in Update Profile to showcase your work here.
            </p>
          )}

          {(extras?.nowLine || extras?.resumeUrl) && (
            <div className="mt-6 flex flex-col items-start justify-between gap-4 bg-[#111111] p-5 text-[#f5efe4] sm:flex-row sm:items-center">
              {extras?.nowLine ? (
                <div className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#d93025]" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#d93025]">
                      NOW
                    </p>
                    <p className="text-sm font-medium">{extras.nowLine}</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 shrink-0 text-[#d93025]" />
                  <div>
                    <p className="portfolio-display text-2xl tracking-wide text-white sm:text-3xl">
                      MY RESUME
                    </p>
                    <p className="text-xs text-[#f5efe4]/75">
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
                  className="inline-flex shrink-0 items-center gap-2 bg-[#d93025] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#b91c1c]"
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
          <section className="bg-[#f5efe4] p-6 sm:p-9">
            <h2 className="portfolio-display mb-5 text-4xl tracking-tight text-[#111111] sm:text-5xl">
              .TESTIMONIALS
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {testimonials.map((t, idx) => (
                <blockquote
                  key={t._id || t.id || idx}
                  className="flex flex-col justify-between border border-[#111111] bg-white/60 p-5"
                >
                  <div>
                    <Quote className="mb-2 h-5 w-5 text-[#d93025]" />
                    <p className="text-sm leading-relaxed text-[#111111]">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-4 border-t border-[#111111]/20 pt-3">
                    <p className="text-xs font-extrabold uppercase text-[#111111]">
                      {t.name}
                    </p>
                    <p className="text-[11px] text-neutral-600">{t.role}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </section>
        )}

        {/* 8. WORK TOGETHER / CONTACT */}
        <footer id="contact" className="bg-[#f5efe4] p-6 sm:p-9">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div>
                <h2 className="portfolio-display text-4xl leading-none text-[#111111] sm:text-5xl">
                  LET&apos;S WORK
                </h2>
                <p className="portfolio-display text-4xl leading-none text-[#d93025] sm:text-5xl">
                  TOGETHER
                </p>
              </div>

              <p className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                AMBITIOUS PROJECTS START WITH A CONVERSATION.
              </p>

              <div className="space-y-2 pt-2 text-xs font-semibold text-[#111111]">
                {profile?.mobileNumber && (
                  <button
                    type="button"
                    onClick={() => handleCopy("Phone", profile.mobileNumber)}
                    className="flex items-center gap-2 hover:text-[#d93025]"
                  >
                    {copiedField === "Phone" ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Phone className="h-4 w-4 text-[#d93025]" />
                    )}
                    <span>{profile.mobileNumber}</span>
                  </button>
                )}

                {profile?.email && (
                  <button
                    type="button"
                    onClick={() => handleCopy("Email", profile.email)}
                    className="flex items-center gap-2 break-all hover:text-[#d93025]"
                  >
                    {copiedField === "Email" ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Mail className="h-4 w-4 text-[#d93025]" />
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
                    className="flex items-center gap-2 underline underline-offset-4 hover:text-[#d93025]"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-[#d93025]" />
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
                      className="bg-[#111111] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#f5efe4] transition-colors hover:bg-[#d93025]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="space-y-3 bg-[#111111] p-6 text-[#f5efe4] lg:col-span-7"
            >
              <p className="portfolio-display text-2xl text-white">
                CONTACT ME
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  placeholder="Your Name"
                  disabled={isSending}
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="h-10 border border-[#f5efe4]/25 bg-black/50 px-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#d93025] focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  disabled={isSending}
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="h-10 border border-[#f5efe4]/25 bg-black/50 px-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#d93025] focus:outline-none"
                />
              </div>
              <textarea
                rows={3}
                placeholder="Your message..."
                disabled={isSending}
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                className="w-full border border-[#f5efe4]/25 bg-black/50 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#d93025] focus:outline-none"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex items-center gap-2 bg-[#d93025] px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#b91c1c] disabled:opacity-50"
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

          <p className="mt-6 border-t border-[#111111]/20 pt-4 text-center text-xs font-semibold uppercase tracking-wider text-neutral-600">
            &copy; {new Date().getFullYear()} {fullName}. All rights reserved.
          </p>
        </footer>
      </main>

      {/* Gallery Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl bg-[#f5efe4] p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close preview"
              className="absolute right-5 top-5 z-10 flex h-8 w-8 items-center justify-center bg-[#111111] text-white hover:bg-[#d93025]"
            >
              <X className="h-4 w-4" />
            </button>
            {selectedImage.mediaType === "video" ? (
              <video
                src={selectedImage.url}
                controls
                autoPlay
                playsInline
                className="max-h-[80vh] w-auto object-contain bg-black"
              />
            ) : (
              <img
                src={selectedImage.url}
                alt={selectedImage.caption || "Portfolio preview"}
                className="max-h-[80vh] w-auto object-contain"
              />
            )}
            {selectedImage.caption && (
              <p className="pt-2 text-center text-xs font-bold uppercase text-[#111111]">
                {selectedImage.caption}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Case Study Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border-2 border-[#111111] bg-[#f5efe4] p-6 text-[#111111]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close case study"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center bg-[#111111] text-white hover:bg-[#d93025]"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="portfolio-display pr-8 text-3xl text-[#111111]">
              {activeProject.title}
            </h3>
            {activeProject.role && (
              <p className="mt-1 text-xs font-extrabold uppercase tracking-wider text-[#d93025]">
                Role: {activeProject.role}
              </p>
            )}

            {activeProject.coverImage && (
              <img
                src={activeProject.coverImage}
                alt={activeProject.title}
                className="mt-4 aspect-video w-full border border-[#111111]/20 object-cover"
              />
            )}

            <div className="mt-5 space-y-4 text-sm">
              {activeProject.summary && (
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-neutral-600">
                    Overview
                  </h4>
                  <p className="mt-1">{activeProject.summary}</p>
                </div>
              )}
              {activeProject.problem && (
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-neutral-600">
                    Problem Solved
                  </h4>
                  <p className="mt-1">{activeProject.problem}</p>
                </div>
              )}
              {activeProject.challenge && (
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-neutral-600">
                    Key Challenge &amp; Solution
                  </h4>
                  <p className="mt-1">{activeProject.challenge}</p>
                </div>
              )}
              {activeProject.outcome && (
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-neutral-600">
                    Outcome / Impact
                  </h4>
                  <p className="mt-1 font-bold text-[#d93025]">
                    {activeProject.outcome}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-[#111111]/20 pt-4">
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#d93025] px-4 py-2 text-xs font-bold uppercase text-white"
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
                  className="inline-flex items-center gap-1.5 bg-[#111111] px-4 py-2 text-xs font-bold uppercase text-white"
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
                  className="inline-flex items-center gap-1.5 border border-[#111111] px-4 py-2 text-xs font-bold uppercase text-[#111111]"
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
                  className="inline-flex items-center gap-1.5 border border-[#111111] px-4 py-2 text-xs font-bold uppercase text-[#111111]"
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
