"use client";

import { useState } from "react";
import {
  ExternalLink,
  FolderGit2,
  Layers,
  PlayCircle,
  X,
} from "lucide-react";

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

export function PortfolioProjectsSection({ projects = [], variant = "editorial" }) {
  const [activeProject, setActiveProject] = useState(null);
  const isMidnight = variant === "midnight";

  if (!Array.isArray(projects) || projects.length === 0) {
    return null;
  }

  return (
    <section
      id="projects"
      className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mb-8 text-center">
        <h2 className="portfolio-display text-4xl text-white sm:text-6xl">
          FEATURED PROJECTS
        </h2>
        <p
          className={`mt-2 text-xs uppercase tracking-[0.22em] ${
            isMidnight ? "text-sky-300/75" : "text-amber-400"
          }`}
        >
          Case Studies · Problem, Solution &amp; Impact
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((proj, idx) => (
          <article
            key={proj.id || idx}
            className={`flex flex-col overflow-hidden rounded-2xl border transition-transform hover:-translate-y-1 ${
              isMidnight
                ? "border-sky-400/20 bg-[#051424]/90 shadow-lg"
                : "border-white/10 bg-zinc-900/80 shadow-lg"
            }`}
          >
            {proj.coverImage && (
              <div className="aspect-video w-full overflow-hidden bg-black/40">
                <img
                  src={proj.coverImage}
                  alt={proj.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="flex flex-1 flex-col p-5">
              {proj.role && (
                <span
                  className={`mb-2 inline-block w-fit rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    isMidnight
                      ? "bg-[#bae6fd]/15 text-sky-200"
                      : "bg-amber-500/15 text-amber-300"
                  }`}
                >
                  {proj.role}
                </span>
              )}

              <h3 className="text-lg font-bold text-white">{proj.title}</h3>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-300">
                {proj.summary}
              </p>

              {parseTechStack(proj.techStack).length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {parseTechStack(proj.techStack)
                    .slice(0, 4)
                    .map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-medium text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                </div>
              )}

              {proj.outcome && (
                <p
                  className={`mt-3 text-xs font-medium ${
                    isMidnight ? "text-sky-300" : "text-amber-300"
                  }`}
                >
                  Result: {proj.outcome}
                </p>
              )}

              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setActiveProject(proj)}
                  className={`text-xs font-bold uppercase tracking-wider underline underline-offset-4 ${
                    isMidnight
                      ? "text-sky-200 hover:text-white"
                      : "text-amber-400 hover:text-amber-300"
                  }`}
                >
                  Read Case Study
                </button>

                <div className="flex items-center gap-2">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Live Demo"
                      className="text-zinc-300 hover:text-white"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="GitHub"
                      className="text-zinc-300 hover:text-white"
                    >
                      <FolderGit2 className="h-4 w-4" />
                    </a>
                  )}
                  {proj.designUrl && (
                    <a
                      href={proj.designUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Figma / Behance"
                      className="text-zinc-300 hover:text-white"
                    >
                      <Layers className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Case Study Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className={`relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border p-6 ${
              isMidnight
                ? "border-sky-400/20 bg-[#051424]"
                : "border-white/15 bg-zinc-900"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close case study"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="pr-8 text-2xl font-bold text-white">
              {activeProject.title}
            </h3>
            {activeProject.role && (
              <p
                className={`mt-1 text-xs font-semibold uppercase tracking-wider ${
                  isMidnight ? "text-sky-300" : "text-amber-400"
                }`}
              >
                Role: {activeProject.role}
              </p>
            )}

            {activeProject.coverImage && (
              <img
                src={activeProject.coverImage}
                alt={activeProject.title}
                className="mt-4 aspect-video w-full rounded-xl object-cover"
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
                  <p
                    className={`mt-1 font-semibold ${
                      isMidnight ? "text-sky-300" : "text-amber-300"
                    }`}
                  >
                    {activeProject.outcome}
                  </p>
                </div>
              )}

              {parseTechStack(activeProject.techStack).length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Tech Stack &amp; Tools
                  </h4>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {parseTechStack(activeProject.techStack).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/10 px-2.5 py-1 text-xs text-zinc-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-4">
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold ${
                    isMidnight
                      ? "bg-[#bae6fd] text-[#041222]"
                      : "bg-amber-500 text-zinc-950"
                  }`}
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
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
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
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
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
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                >
                  <PlayCircle className="h-3.5 w-3.5" />
                  Demo Video
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
