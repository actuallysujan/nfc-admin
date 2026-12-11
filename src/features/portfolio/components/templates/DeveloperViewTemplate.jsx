"use client";

import { useState } from "react";
import {
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  Check,
  Code2,
  ExternalLink,
  FileDown,
  FlaskConical,
  FolderGit2,
  Globe,
  GraduationCap,
  Layers,
  Loader2,
  Mail,
  MapPin,
  Phone,
  PlayCircle,
  Quote,
  Send,
  Sparkles,
  Terminal,
  UserRound,
  Workflow,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { publicApi } from "@/api/public.api";
import "@/features/portfolio/styles/portfolio.css";

function formatDateRange(startDate, endDate, isCurrent) {
  const fmt = (val) => {
    if (!val) return "";
    const d = new Date(val);
    return Number.isNaN(d.getTime())
      ? ""
      : d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  };
  const start = fmt(startDate);
  const end = isCurrent ? "Present" : fmt(endDate);
  if (start && end) return `${start} – ${end}`;
  return start || end || "";
}

function formatShortDate(val) {
  if (!val) return "";
  const d = new Date(val);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

function LinkedInBrandIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#0077B5" />
      <path
        fill="#FFFFFF"
        d="M7.12 9.54H4.58v8.42h2.54V9.54zm-1.27-4.05a1.47 1.47 0 1 0 0 2.94 1.47 1.47 0 0 0 0-2.94zM19.42 13.06c0-2.46-1.31-3.61-3.06-3.61-1.41 0-2.04.78-2.39 1.32v-1.23h-2.54c.03.75 0 8.42 0 8.42h2.54v-4.7c0-.25.02-.5.09-.68.2-.5.66-1.02 1.42-1.02 1 0 1.4.77 1.4 1.89v4.51h2.54v-4.9z"
      />
    </svg>
  );
}

function GitHubBrandIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#1F2328"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.58 7.18 9.97.53.1.72-.23.72-.51 0-.25-.01-.91-.01-1.79-2.92.63-3.54-1.41-3.54-1.41-.48-1.21-1.17-1.53-1.17-1.53-.95-.65.07-.64.07-.64 1.05.07 1.61 1.08 1.61 1.08.94 1.61 2.46 1.14 3.06.87.09-.68.37-1.14.67-1.41-2.33-.27-4.78-1.17-4.78-5.19 0-1.15.41-2.09 1.08-2.82-.11-.27-.47-1.33.1-2.77 0 0 .88-.28 2.89 1.08a10.05 10.05 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.44.21 2.5.1 2.77.67.73 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.32.72.97.72 1.95 0 1.41-.01 2.55-.01 2.89 0 .28.19.61.73.51A10.5 10.5 0 0 0 22.5 12c0-5.8-4.7-10.5-10.5-10.5z"
      />
    </svg>
  );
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

export function DeveloperViewTemplate({ profile, extras, navbar }) {
  const [activeProject, setActiveProject] = useState(null);
  const [copiedField, setCopiedField] = useState(null);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const dev = profile?.views?.developer;
  const fullName =
    [profile?.fullName, profile?.lastName].filter(Boolean).join(" ") ||
    profile?.name ||
    "Developer";
  const initials = getInitials(fullName) || "DEV";

  const currentPosition =
    dev?.title ||
    profile?.developerTitle ||
    dev?.currentPosition ||
    profile?.currentPosition ||
    "Software Developer";
  const devRole = dev?.role || profile?.developerRole || "";
  const bio = dev?.bio || profile?.bio || "";
  const valueStatement = dev?.valueStatement || extras?.valueStatement || "";
  const whatImGoodAt = dev?.whatImGoodAt || extras?.whatImGoodAt || "";
  const nowLine = dev?.nowLine || extras?.nowLine || "";
  const location =
    dev?.location || profile?.location || profile?.permanentAddress || "";
  const availability = dev?.availability || extras?.availability || "";

  const currentRoleExpYears =
    dev?.currentRoleExperienceYears ?? profile?.currentRoleExperienceYears ?? 0;
  const totalExpYears =
    dev?.totalExperienceYears ?? profile?.totalExperienceYears ?? 0;

  const experience = dev?.experience || profile?.experience || [];
  const currentRoles =
    dev?.currentRole || experience.filter((e) => e.isCurrent);
  const previousCompanies =
    dev?.previousCompanies || experience.filter((e) => !e.isCurrent);

  const education = dev?.education || profile?.education || [];
  const projects =
    dev?.projects?.length > 0 ? dev.projects : extras?.projects || [];
  const skills = extras?.skills || dev?.skills || profile?.skills || {};
  const howIWork = dev?.howIWork?.length
    ? dev.howIWork
    : profile?.howIWork || extras?.howIWork || [];
  const articles = dev?.articles?.length
    ? dev.articles
    : profile?.articles || [];
  const experiments = dev?.experiments?.length
    ? dev.experiments
    : profile?.experiments || [];
  const testimonials = dev?.testimonials?.length
    ? dev.testimonials
    : extras?.testimonials || profile?.testimonials || [];
  const resumeUrl = dev?.resume?.url || profile?.resumeUrl || extras?.resumeUrl;

  const social = {
    ...(extras?.socialLinks || {}),
    ...(profile?.socialLinks || {}),
    ...(dev?.contact || {}),
  };

  const devLinks = [
    { key: "linkedin", label: "LinkedIn", url: social.linkedin, icon: LinkedInBrandIcon },
    { key: "github", label: "GitHub", url: social.github, icon: GitHubBrandIcon },
    { key: "naukri", label: "Naukri", url: social.naukri },
    { key: "behance", label: "Behance", url: social.behance },
    { key: "dribbble", label: "Dribbble", url: social.dribbble },
    { key: "website", label: "Website", url: social.website, icon: Globe },
    { key: "calendly", label: "Calendly", url: social.calendly, icon: Calendar },
  ].filter((item) => Boolean(item.url));

  const email =
    dev?.email ||
    dev?.contact?.email ||
    profile?.developerEmail ||
    profile?.email ||
    "";
  const phone =
    dev?.mobileNumber ||
    dev?.contact?.mobileNumber ||
    profile?.developerMobileNumber ||
    profile?.mobileNumber ||
    "";

  const handleCopy = async (label, value) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      toast.success(`${label} copied`);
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

  const skillGroups = [
    { label: "Development", items: skills.development || [] },
    { label: "Design", items: skills.design || [] },
    { label: "Tools & Cloud", items: skills.tools || [] },
  ].filter((g) => g.items.length > 0);

  return (
    <div className="dev-profile-root min-h-screen overflow-x-hidden bg-white text-slate-900">
      {navbar}

      <main className="mx-auto max-w-5xl space-y-6 px-3 py-6 sm:space-y-8 sm:px-6 sm:py-10">
        {/* 1. DEVELOPER HERO CARD */}
        <section
          id="top"
          className="rounded-2xl border border-sky-200 p-6 shadow-sm sm:p-8"
          style={{
            background:
              "linear-gradient(135deg, #ffffff 0%, #e0f2fe 65%, #f0f9ff 100%)",
          }}
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            {profile?.profileImage ? (
              <img
                src={profile.profileImage}
                alt={fullName}
                className="h-24 w-24 shrink-0 rounded-2xl border-2 border-sky-200 object-cover shadow-sm sm:h-28 sm:w-28"
              />
            ) : (
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-2 border-sky-200 bg-sky-100 text-2xl font-bold text-sky-700 sm:h-28 sm:w-28">
                {initials}
              </div>
            )}

            <div className="min-w-0 flex-1 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-100 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-sky-700">
                  <Terminal className="h-3.5 w-3.5" />
                  Developer Profile
                </span>
                {availability && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-xs font-medium text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {availability}
                  </span>
                )}
              </div>

              <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  {fullName}
                </h1>
                <p className="mt-0.5 text-base font-semibold text-sky-600">
                  {currentPosition}
                  {devRole && devRole !== currentPosition ? (
                    <span className="ml-2 text-sm font-medium text-slate-500">
                      · {devRole}
                    </span>
                  ) : null}
                </p>
              </div>

              {nowLine && (
                <div className="mt-1 rounded-xl border border-sky-200 bg-white/80 px-4 py-2.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-600">
                    <Sparkles className="h-3.5 w-3.5" />
                    Currently Building &amp; Learning
                  </p>
                  <p className="dev-paragraph mt-1 text-sm text-slate-700">
                    {nowLine}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Redirections & Resume */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-sky-200/80 pt-5">
            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-lg bg-sky-500 px-4 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-sky-600"
              >
                <FileDown className="h-4 w-4" />
                My Resume (PDF)
              </a>
            )}
            {devLinks.map((link) => {
              const Icon = link.icon || ExternalLink;
              return (
                <a
                  key={link.key}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 text-xs font-semibold text-sky-700 transition-colors hover:border-sky-300 hover:bg-sky-50"
                >
                  <Icon className="h-3.5 w-3.5 text-sky-500" />
                  {link.label}
                </a>
              );
            })}
            <a
              href="#dev-contact"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 text-xs font-semibold text-sky-700 transition-colors hover:border-sky-300 hover:bg-sky-50"
            >
              <Mail className="h-3.5 w-3.5 text-sky-500" />
              Contact
            </a>
          </div>
        </section>

        {/* 2. ABOUT ME & PHOTO */}
        {(bio || valueStatement || whatImGoodAt || profile?.profileImage) && (
          <section>
            <h2 className="dev-heading mb-4 flex items-center gap-2 text-2xl font-bold uppercase text-slate-900 sm:text-3xl">
              <UserRound className="h-5 w-5 text-sky-500" />
              About Me
            </h2>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="grid items-start gap-6 md:grid-cols-12">
                <div className="space-y-4 md:col-span-8">
                  {bio && (
                    <p className="dev-paragraph whitespace-pre-line text-sm leading-relaxed text-slate-600">
                      {bio}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50/70 px-3 py-1.5 font-semibold text-sky-700">
                      <Briefcase className="h-3.5 w-3.5 text-sky-500" />
                      Current Role: {currentRoleExpYears}{" "}
                      {currentRoleExpYears === 1 ? "yr" : "yrs"}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50/70 px-3 py-1.5 font-semibold text-slate-700">
                      <Code2 className="h-3.5 w-3.5 text-sky-500" />
                      Total Experience: {totalExpYears}{" "}
                      {totalExpYears === 1 ? "yr" : "yrs"}
                    </span>
                    {location && (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-600">
                        <MapPin className="h-3.5 w-3.5 text-sky-500" />
                        {location}
                      </span>
                    )}
                  </div>

                  {(valueStatement || whatImGoodAt) && (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {valueStatement && (
                        <div className="rounded-xl border border-sky-100 bg-sky-50/70 p-3.5">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-sky-600">
                            What I Bring
                          </p>
                          <p className="dev-paragraph mt-1 text-sm text-slate-800">
                            {valueStatement}
                          </p>
                        </div>
                      )}
                      {whatImGoodAt && (
                        <div className="rounded-xl border border-sky-100 bg-sky-50/70 p-3.5">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-sky-600">
                            Core Strength
                          </p>
                          <p className="dev-paragraph mt-1 text-sm text-slate-800">
                            {whatImGoodAt}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="md:col-span-4">
                  <div className="overflow-hidden rounded-2xl border border-sky-200 bg-sky-50 shadow-sm">
                    {profile?.profileImage ? (
                      <img
                        src={profile.profileImage}
                        alt={fullName}
                        className="aspect-square w-full object-cover"
                      />
                    ) : (
                      <div className="flex aspect-square w-full flex-col items-center justify-center gap-2 text-sky-600">
                        <UserRound className="h-12 w-12 text-sky-400" />
                        <span className="text-xs font-semibold uppercase tracking-wider text-sky-500">
                          Developer Photo
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 3. CAREER TIMELINE */}
        {experience.length > 0 && (
          <section id="career" className="py-2">
            <div className="mb-6 text-left">
              <h2 className="dev-heading text-3xl font-bold uppercase tracking-tight text-slate-900 sm:text-4xl">
                Career
              </h2>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.22em] text-sky-600">
                Where I Work
              </p>
              <div className="mt-2 h-0.5 w-8 rounded-full bg-sky-400" />
            </div>

            <div className="relative pl-6 sm:pl-9">
              {/* Vertical timeline line */}
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-2 top-3 w-0.5 bg-sky-200 sm:left-3"
              />

              <div className="space-y-6">
                {experience.map((exp, idx) => {
                  const roleTitle = exp.position || exp.role || exp.title;
                  const headline = [roleTitle, exp.company]
                    .filter(Boolean)
                    .join(" - ");
                  const metaLine = [exp.location, exp.type]
                    .filter(Boolean)
                    .join(" · ");
                  const dateRange = formatDateRange(
                    exp.startDate,
                    exp.endDate,
                    exp.isCurrent
                  );
                  const expTags = Array.isArray(exp.tags)
                    ? exp.tags.filter(Boolean)
                    : [];

                  return (
                    <div
                      key={exp._id || `career-${idx}`}
                      className="relative"
                    >
                      {/* Timeline node */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-white sm:-left-[30px] ${
                          exp.isCurrent
                            ? "bg-sky-500 ring-4 ring-sky-100"
                            : "bg-sky-400 ring-4 ring-sky-50"
                        }`}
                      />

                      <article className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition hover:border-sky-200 sm:p-7">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1">
                            <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                              {headline}
                            </h3>
                            {metaLine && (
                              <p className="text-xs font-medium text-slate-500">
                                {metaLine}
                              </p>
                            )}
                          </div>

                          {dateRange && (
                            <span className="shrink-0 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
                              {dateRange}
                            </span>
                          )}
                        </div>

                        {exp.description && (
                          <p className="dev-paragraph mt-3.5 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                            {exp.description}
                          </p>
                        )}

                        {expTags.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {expTags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1 text-xs font-medium text-slate-600"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </article>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* 4. SKILLS & TECH STACK */}
        {skillGroups.length > 0 && (
          <section id="skills">
            <h2 className="dev-heading mb-4 flex items-center gap-2 text-2xl font-bold uppercase text-slate-900 sm:text-3xl">
              <Layers className="h-5 w-5 text-sky-500" />
              Skills &amp; Tech Stack
            </h2>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="grid gap-4 sm:grid-cols-3">
                {skillGroups.map((group) => (
                  <div
                    key={group.label}
                    className="rounded-xl border border-sky-100 bg-sky-50/40 p-4"
                  >
                    <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-sky-700">
                      {group.label}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-sky-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                        >
                          {skill}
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
          <section id="projects">
            <h2 className="dev-heading mb-4 flex items-center gap-2 text-2xl font-bold uppercase text-slate-900 sm:text-3xl">
              <FolderGit2 className="h-5 w-5 text-sky-500" />
              Projects I Built ({projects.length})
            </h2>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="grid gap-5 sm:grid-cols-2">
              {projects.map((proj, idx) => {
                const tech = parseTechStack(proj.techStack);
                return (
                  <article
                    key={proj._id || `${proj.title}-${idx}`}
                    className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-sky-300 hover:shadow-md"
                  >
                    {proj.coverImage ? (
                      <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                        <img
                          src={proj.coverImage}
                          alt={proj.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : null}

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-base font-bold text-slate-900">
                            {proj.title}
                          </h3>
                          {proj.role && (
                            <span className="shrink-0 rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700">
                              {proj.role}
                            </span>
                          )}
                        </div>
                        {proj.summary && (
                          <p className="dev-paragraph text-xs leading-relaxed text-slate-600">
                            {proj.summary}
                          </p>
                        )}
                        {tech.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {tech.slice(0, 6).map((t) => (
                              <span
                                key={t}
                                className="rounded border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-medium text-sky-700"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                        <button
                          type="button"
                          onClick={() => setActiveProject(proj)}
                          className="inline-flex h-8 items-center gap-1 rounded-md bg-sky-500 px-3 text-xs font-semibold text-white transition-colors hover:bg-sky-600"
                        >
                          Case Study
                        </button>
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-8 items-center gap-1 rounded-md border border-sky-200 bg-sky-50 px-2.5 text-xs font-semibold text-sky-700 hover:bg-sky-100"
                          >
                            <ExternalLink className="h-3 w-3" />
                            Live
                          </a>
                        )}
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-8 items-center gap-1 rounded-md border border-sky-200 bg-sky-50 px-2.5 text-xs font-semibold text-sky-700 hover:bg-sky-100"
                          >
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
              </div>
            </div>
          </section>
        )}

        {/* 6. HOW I WORK */}
        {howIWork.length > 0 && (
          <section>
            <h2 className="dev-heading mb-4 flex items-center gap-2 text-2xl font-bold uppercase text-slate-900 sm:text-3xl">
              <Workflow className="h-5 w-5 text-sky-500" />
              How I Work
            </h2>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="grid gap-3 sm:grid-cols-3">
                {howIWork.map((step, idx) => (
                  <div
                    key={step._id || idx}
                    className="rounded-xl border border-sky-100 bg-sky-50/50 p-4"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sky-500 text-xs font-bold text-white">
                      {step.stepNumber || idx + 1}
                    </span>
                    <h3 className="mt-2.5 text-sm font-bold text-slate-900">
                      {step.title}
                    </h3>
                    {step.description && (
                      <p className="dev-paragraph mt-1 text-xs leading-relaxed text-slate-600">
                        {step.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 7. ARTICLES & EXPERIMENTS */}
        {(articles.length > 0 || experiments.length > 0) && (
          <div className="grid gap-6 md:grid-cols-2">
            {articles.length > 0 && (
              <section>
                <h2 className="dev-heading mb-4 flex items-center gap-2 text-2xl font-bold uppercase text-slate-900 sm:text-3xl">
                  <BookOpen className="h-5 w-5 text-sky-500" />
                  Articles &amp; Writing
                </h2>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="space-y-3">
                    {articles.map((art, idx) => (
                      <div
                        key={art._id || idx}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold text-slate-900">
                            {art.title}
                          </h3>
                          {art.url && (
                            <a
                              href={art.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 items-center gap-1 rounded-md bg-sky-100 px-2.5 py-1 text-xs font-semibold text-sky-700 hover:bg-sky-200"
                            >
                              Read
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                        {(art.platform || art.publishedAt) && (
                          <p className="mt-1 text-xs font-medium text-sky-600">
                            {[art.platform, formatShortDate(art.publishedAt)]
                              .filter(Boolean)
                              .join(" • ")}
                          </p>
                        )}
                        {art.summary && (
                          <p className="dev-paragraph mt-1.5 text-xs leading-relaxed text-slate-600">
                            {art.summary}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {experiments.length > 0 && (
              <section>
                <h2 className="dev-heading mb-4 flex items-center gap-2 text-2xl font-bold uppercase text-slate-900 sm:text-3xl">
                  <FlaskConical className="h-5 w-5 text-sky-500" />
                  Experiments &amp; Labs
                </h2>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="space-y-3">
                    {experiments.map((exp, idx) => (
                      <div
                        key={exp._id || idx}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-bold text-slate-900">
                              {exp.title}
                            </h3>
                            {exp.tag && (
                              <span className="mt-1 inline-block rounded bg-sky-100 px-2 py-0.5 text-[11px] font-semibold text-sky-700">
                                {exp.tag}
                              </span>
                            )}
                          </div>
                          {exp.url && (
                            <a
                              href={exp.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 items-center gap-1 rounded-md bg-sky-100 px-2.5 py-1 text-xs font-semibold text-sky-700 hover:bg-sky-200"
                            >
                              Open
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                        {exp.description && (
                          <p className="dev-paragraph mt-1.5 text-xs leading-relaxed text-slate-600">
                            {exp.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}
          </div>
        )}

        {/* 8. EDUCATION */}
        {education.length > 0 && (
          <section>
            <h2 className="dev-heading mb-4 flex items-center gap-2 text-2xl font-bold uppercase text-slate-900 sm:text-3xl">
              <GraduationCap className="h-5 w-5 text-sky-500" />
              Education &amp; Certifications
            </h2>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="grid gap-3 sm:grid-cols-2">
                {education.map((edu, idx) => (
                  <div
                    key={edu._id || `edu-${idx}`}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <h3 className="text-sm font-bold text-slate-900">
                      {edu.degree || edu.course}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-sky-600">
                      {edu.institution}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {formatDateRange(edu.startDate, edu.endDate, false)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 9. TESTIMONIALS */}
        {testimonials.length > 0 && (
          <section>
            <h2 className="dev-heading mb-4 flex items-center gap-2 text-2xl font-bold uppercase text-slate-900 sm:text-3xl">
              <Quote className="h-5 w-5 text-sky-500" />
              Recommendations
            </h2>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="grid gap-4 sm:grid-cols-2">
                {testimonials.map((t, idx) => (
                  <blockquote
                    key={t._id || idx}
                    className="rounded-xl border border-sky-100 bg-sky-50/40 p-4"
                  >
                    <p className="dev-paragraph text-sm italic leading-relaxed text-slate-700">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <footer className="mt-3 text-xs font-semibold text-slate-900">
                      {t.name}
                      {(t.role || t.company) && (
                        <span className="font-normal text-sky-600">
                          {" "}
                          • {[t.role, t.company].filter(Boolean).join(", ")}
                        </span>
                      )}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 10. CONTACT & DEVELOPER PROFILES */}
        <section id="dev-contact">
          <h2 className="dev-heading mb-4 text-2xl font-bold uppercase text-slate-900 sm:text-3xl">
            Connect &amp; Hire
          </h2>
          <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-6 shadow-sm sm:p-8">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-4">
                <p className="dev-paragraph text-sm text-slate-600">
                  Reach out directly or inspect code, experience, and developer profiles.
                </p>

              <div className="space-y-2.5 text-sm">
                {email && (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-sky-200 bg-white px-4 py-2.5">
                    <a
                      href={`mailto:${email}`}
                      className="flex items-center gap-2 font-medium text-sky-700 hover:text-sky-800"
                    >
                      <Mail className="h-4 w-4 text-sky-500" />
                      {email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy("Email", email)}
                      className="text-xs font-semibold text-sky-600 hover:text-sky-700"
                    >
                      {copiedField === "Email" ? (
                        <Check className="h-4 w-4 text-emerald-600" />
                      ) : (
                        "Copy"
                      )}
                    </button>
                  </div>
                )}

                {phone && (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-sky-200 bg-white px-4 py-2.5">
                    <a
                      href={`tel:${phone}`}
                      className="flex items-center gap-2 font-medium text-sky-700 hover:text-sky-800"
                    >
                      <Phone className="h-4 w-4 text-sky-500" />
                      {phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy("Phone", phone)}
                      className="text-xs font-semibold text-sky-600 hover:text-sky-700"
                    >
                      {copiedField === "Phone" ? (
                        <Check className="h-4 w-4 text-emerald-600" />
                      ) : (
                        "Copy"
                      )}
                    </button>
                  </div>
                )}
              </div>

              {devLinks.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {devLinks.map((link) => {
                    const Icon = link.icon || ExternalLink;
                    return (
                      <a
                        key={link.key}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3 py-1.5 text-xs font-semibold text-sky-700 transition-colors hover:bg-sky-100"
                      >
                        <Icon className="h-3.5 w-3.5 text-sky-500" />
                        {link.label}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="space-y-3 rounded-xl border border-sky-200 bg-white p-5 shadow-sm"
            >
              <input
                type="text"
                placeholder="Your Name"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:bg-white focus:outline-none"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:bg-white focus:outline-none"
              />
              <textarea
                rows={3}
                placeholder="Tell me about your role or project..."
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={isSending}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-sky-500 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-sky-600 disabled:opacity-60"
              >
                {isSending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                {isSending ? "Sending..." : "Send Message"}
              </button>
            </form>
            </div>
          </div>
        </section>
      </main>

      {/* Case Study Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-sky-200 bg-white p-6 text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-sky-50 text-sky-700 hover:bg-sky-500 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="pr-8 text-2xl font-bold text-slate-900">
              {activeProject.title}
            </h3>
            {activeProject.role && (
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-sky-600">
                {activeProject.role}
              </p>
            )}
            {activeProject.coverImage && (
              <img
                src={activeProject.coverImage}
                alt={activeProject.title}
                className="mt-4 max-h-64 w-full rounded-xl object-cover"
              />
            )}
            {activeProject.summary && (
              <p className="dev-paragraph mt-4 text-sm leading-relaxed text-slate-600">
                {activeProject.summary}
              </p>
            )}
            <div className="mt-4 space-y-3 text-sm">
              {activeProject.problem && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p className="text-xs font-bold uppercase text-sky-600">
                    Problem
                  </p>
                  <p className="dev-paragraph mt-1 text-slate-700">{activeProject.problem}</p>
                </div>
              )}
              {activeProject.challenge && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p className="text-xs font-bold uppercase text-sky-600">
                    Challenge
                  </p>
                  <p className="dev-paragraph mt-1 text-slate-700">
                    {activeProject.challenge}
                  </p>
                </div>
              )}
              {activeProject.outcome && (
                <div className="rounded-xl border border-sky-200 bg-sky-50 p-3.5">
                  <p className="text-xs font-bold uppercase text-sky-700">
                    Outcome
                  </p>
                  <p className="dev-paragraph mt-1 text-slate-800">{activeProject.outcome}</p>
                </div>
              )}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 text-xs font-bold text-white hover:bg-sky-600"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live Demo
                </a>
              )}
              {activeProject.githubUrl && (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3.5 text-xs font-semibold text-sky-700 hover:bg-sky-100"
                >
                  GitHub Repo
                </a>
              )}
              {activeProject.demoVideoUrl && (
                <a
                  href={activeProject.demoVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3.5 text-xs font-semibold text-sky-700 hover:bg-sky-100"
                >
                  <PlayCircle className="h-3.5 w-3.5" />
                  Watch Demo
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
