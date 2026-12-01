import { Briefcase, GraduationCap } from "lucide-react";
import { AmberSquiggle } from "@/features/portfolio/components/PortfolioDecorations";

function formatDateRange(startDate, endDate, isCurrent) {
  const formatYear = (value) => {
    if (!value) return "";
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime())
      ? ""
      : parsed.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  };

  const start = formatYear(startDate);
  const end = isCurrent ? "Present" : formatYear(endDate);

  if (!start && !end) return "";
  if (start && end) return `${start} – ${end}`;
  return start || end;
}

export function PortfolioSkillsAndCareer({ profile }) {
  const scriptLabel = profile?.fullName || profile?.name || "Highlights";
  const experienceList = profile?.experience || [];
  const educationList = profile?.education || [];

  return (
    <section
      id="skills"
      className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14"
    >
      <div className="mb-6 text-center sm:mb-8">
        <div className="relative inline-block">
          <h2 className="portfolio-display text-4xl text-white sm:text-7xl">
            SKILLS &amp; EXPERIENCE
          </h2>
          <p className="portfolio-script -mt-3 text-3xl font-bold sm:-mt-6 sm:text-5xl">
            {scriptLabel}
          </p>
        </div>
        <AmberSquiggle className="mx-auto mt-2 h-7 w-14 rotate-6" />
      </div>

      {/* Crumpled & torn white paper sheet */}
      <div className="portfolio-paper-sheet portfolio-paper-torn-both mx-auto max-w-5xl rounded-sm px-6 py-12 sm:px-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2">
          {/* Experience column */}
          <div className="space-y-5">
            <div className="flex items-center gap-2.5 border-b border-zinc-300 pb-3">
              <Briefcase className="h-5 w-5 text-zinc-900" />
              <h3 className="text-xl font-bold tracking-tight text-zinc-900">
                Experience
              </h3>
            </div>

            {experienceList.length > 0 ? (
              <ul className="space-y-4">
                {experienceList.map((item, idx) => {
                  const range = formatDateRange(
                    item.startDate,
                    item.endDate,
                    item.isCurrent
                  );
                  return (
                    <li
                      key={`${item.company}-${item.position}-${idx}`}
                      className="rounded-lg border border-zinc-300/80 bg-white/60 p-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-bold text-zinc-900">
                          {item.position}
                        </p>
                        {range && (
                          <span className="text-xs font-medium text-zinc-600">
                            {range}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-medium text-amber-700">
                        {item.company}
                      </p>
                      {item.description && (
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">
                          {item.description}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="space-y-3 text-sm text-zinc-700">
                <p className="font-medium text-zinc-900">
                  {profile?.currentPosition || "Creative & Digital Specialist"}
                </p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>Brand Identity &amp; Visual Design</li>
                  <li>Social Media &amp; Campaign Assets</li>
                  <li>Print Media &amp; Packaging Layouts</li>
                  <li>Digital Portfolio &amp; NFC Card Presence</li>
                </ul>
              </div>
            )}
          </div>

          {/* Education & Tools column */}
          <div className="space-y-8">
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 border-b border-zinc-300 pb-3">
                <GraduationCap className="h-5 w-5 text-zinc-900" />
                <h3 className="text-xl font-bold tracking-tight text-zinc-900">
                  Education
                </h3>
              </div>

              {educationList.length > 0 ? (
                <ul className="space-y-4">
                  {educationList.map((edu, idx) => {
                    const range = formatDateRange(edu.startDate, edu.endDate, false);
                    return (
                      <li
                        key={`${edu.institution}-${edu.degree}-${idx}`}
                        className="rounded-lg border border-zinc-300/80 bg-white/60 p-4"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-bold text-zinc-900">{edu.degree}</p>
                          {range && (
                            <span className="text-xs font-medium text-zinc-600">
                              {range}
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-medium text-amber-700">
                          {edu.institution}
                          {edu.fieldOfStudy ? ` · ${edu.fieldOfStudy}` : ""}
                        </p>
                        {edu.description && (
                          <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">
                            {edu.description}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-sm text-zinc-700">
                  Academic background and certifications will appear here once added to your profile.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
