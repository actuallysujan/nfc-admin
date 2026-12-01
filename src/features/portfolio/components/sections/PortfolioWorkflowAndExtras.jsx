"use client";

import { FileDown, FileText, Quote, Sparkles } from "lucide-react";

function SkillGroup({ title, items = [], isMidnight }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <div
      className={`rounded-2xl border p-5 ${
        isMidnight
          ? "border-sky-400/20 bg-[#051424]/85"
          : "border-white/10 bg-zinc-900/75"
      }`}
    >
      <h3
        className={`mb-3 text-xs font-bold uppercase tracking-[0.2em] ${
          isMidnight ? "text-sky-300" : "text-amber-400"
        }`}
      >
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-100"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export function PortfolioWorkflowAndExtras({ extras, variant = "editorial" }) {
  const isMidnight = variant === "midnight";
  const skills = extras?.skills || {};
  const workProcess = extras?.workProcess || [];
  const testimonials = extras?.testimonials || [];
  const hasSkills =
    skills.development?.length > 0 ||
    skills.design?.length > 0 ||
    skills.tools?.length > 0;

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      {/* GROUPED SKILLS (NO PERCENTAGE BARS) */}
      {hasSkills && (
        <section>
          <div className="mb-6 text-center">
            <h2 className="portfolio-display text-3xl text-white sm:text-5xl">
              SKILLS &amp; TECHSTACK
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <SkillGroup
              title="Development"
              items={skills.development}
              isMidnight={isMidnight}
            />
            <SkillGroup
              title="Design"
              items={skills.design}
              isMidnight={isMidnight}
            />
            <SkillGroup
              title="Other Tools"
              items={skills.tools}
              isMidnight={isMidnight}
            />
          </div>
        </section>
      )}

      {/* HOW I WORK (4-5 STEPS) */}
      {workProcess.length > 0 && (
        <section>
          <div className="mb-6 text-center">
            <h2 className="portfolio-display text-3xl text-white sm:text-5xl">
              HOW I WORK
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {workProcess.map((item, idx) => (
              <div
                key={item.step || idx}
                className={`rounded-2xl border p-4 ${
                  isMidnight
                    ? "border-sky-400/20 bg-[#051424]/85"
                    : "border-white/10 bg-zinc-900/75"
                }`}
              >
                <span
                  className={`text-xs font-extrabold tracking-widest ${
                    isMidnight ? "text-sky-300" : "text-amber-400"
                  }`}
                >
                  {item.step || `0${idx + 1}`}
                </span>
                <h3 className="mt-1 text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* NOW LINE + RESUME DOWNLOAD */}
      {(extras?.nowLine || extras?.resumeUrl) && (
        <div
          className={`flex flex-col items-start justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center ${
            isMidnight
              ? "border-sky-400/20 bg-[#051424]/85"
              : "border-white/10 bg-zinc-900/75"
          }`}
        >
          {extras?.nowLine ? (
            <div className="flex items-start gap-3">
              <Sparkles
                className={`mt-0.5 h-5 w-5 shrink-0 ${
                  isMidnight ? "text-sky-300" : "text-amber-400"
                }`}
              />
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
              <FileText
                className={`h-5 w-5 shrink-0 ${
                  isMidnight ? "text-sky-300" : "text-amber-400"
                }`}
              />
              <div>
                <p className="portfolio-display text-2xl tracking-wide text-white sm:text-3xl">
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
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-transform hover:scale-105 ${
                isMidnight
                  ? "bg-[#bae6fd] text-[#041222]"
                  : "bg-amber-500 text-zinc-950"
              }`}
            >
              <FileDown className="h-4 w-4" />
              Download Resume (PDF)
            </a>
          )}
        </div>
      )}

      {/* TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section>
          <div className="mb-6 text-center">
            <h2 className="portfolio-display text-3xl text-white sm:text-5xl">
              TESTIMONIALS
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((item, idx) => (
              <blockquote
                key={item.id || idx}
                className={`flex flex-col justify-between rounded-2xl border p-5 ${
                  isMidnight
                    ? "border-sky-400/20 bg-[#051424]/85"
                    : "border-white/10 bg-zinc-900/75"
                }`}
              >
                <div>
                  <Quote
                    className={`mb-2 h-5 w-5 ${
                      isMidnight ? "text-sky-300/60" : "text-amber-400/60"
                    }`}
                  />
                  <p className="text-sm leading-relaxed text-zinc-200">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-4 border-t border-white/10 pt-3">
                  <p className="text-xs font-bold text-white">{item.name}</p>
                  <p className="text-[11px] text-zinc-400">{item.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
