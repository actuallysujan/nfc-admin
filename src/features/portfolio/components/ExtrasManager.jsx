"use client";

import { useRef, useState } from "react";
import {
  FileDown,
  FileUp,
  Loader2,
  Plus,
  Save,
  Sparkles,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePortfolioExtras } from "@/features/portfolio/hooks/usePortfolioExtras";
import { mergeProfileWithExtras } from "@/features/portfolio/templates/portfolioExtras.storage";

export function ExtrasManager({
  profile,
  onSaveToBackend,
  isSaving,
  onUploadResume,
  onDeleteResume,
  isUploadingResume,
  isDeletingResume,
  isMidnight = false,
}) {
  const userId = profile?.userId;
  const { extras: localExtras, updateExtras } = usePortfolioExtras(userId);
  const merged = mergeProfileWithExtras(profile, localExtras);
  const resumeInputRef = useRef(null);

  const [draft, setDraft] = useState(null);
  const current = draft || merged;

  const setField = (key, value) => {
    setDraft((prev) => ({ ...(prev || merged), [key]: value }));
  };

  const setSocial = (key, value) => {
    setDraft((prev) => {
      const base = prev || merged;
      return {
        ...base,
        socialLinks: { ...(base.socialLinks || {}), [key]: value },
      };
    });
  };

  const setSkillsText = (group, text) => {
    const list = text
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    setDraft((prev) => {
      const base = prev || merged;
      return {
        ...base,
        skills: { ...(base.skills || {}), [group]: list },
      };
    });
  };

  const addProject = () => {
    setDraft((prev) => {
      const base = prev || merged;
      return {
        ...base,
        projects: [
          ...(base.projects || []),
          {
            id: `proj_${Date.now()}`,
            title: "",
            summary: "",
            coverImage: "",
            role: "",
            techStack: [],
            problem: "",
            challenge: "",
            outcome: "",
            liveUrl: "",
            githubUrl: "",
            designUrl: "",
            demoVideoUrl: "",
          },
        ],
      };
    });
  };

  const updateProject = (idx, key, value) => {
    setDraft((prev) => {
      const base = prev || merged;
      const next = [...(base.projects || [])];
      next[idx] = { ...next[idx], [key]: value };
      return { ...base, projects: next };
    });
  };

  const removeProject = (idx) => {
    setDraft((prev) => {
      const base = prev || merged;
      return {
        ...base,
        projects: (base.projects || []).filter((_, i) => i !== idx),
      };
    });
  };

  const addTestimonial = () => {
    setDraft((prev) => {
      const base = prev || merged;
      return {
        ...base,
        testimonials: [
          ...(base.testimonials || []),
          { id: `test_${Date.now()}`, name: "", role: "", quote: "" },
        ],
      };
    });
  };

  const updateTestimonial = (idx, key, value) => {
    setDraft((prev) => {
      const base = prev || merged;
      const next = [...(base.testimonials || [])];
      next[idx] = { ...next[idx], [key]: value };
      return { ...base, testimonials: next };
    });
  };

  const removeTestimonial = (idx) => {
    setDraft((prev) => {
      const base = prev || merged;
      return {
        ...base,
        testimonials: (base.testimonials || []).filter((_, i) => i !== idx),
      };
    });
  };

  const handleResumeSelect = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.type !== "application/pdf") {
      toast.error("Please select a PDF file.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Resume PDF must be 10MB or less.");
      return;
    }
    await onUploadResume(file);
  };

  const handleSaveExtras = async () => {
    const sanitizedProjects = (current.projects || [])
      .filter((p) => p.title?.trim())
      .map((p) => ({
        title: p.title.trim(),
        summary: p.summary || "",
        coverImage: p.coverImage || "",
        role: p.role || "",
        techStack: Array.isArray(p.techStack)
          ? p.techStack
          : String(p.techStack || "")
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean),
        problem: p.problem || "",
        challenge: p.challenge || "",
        outcome: p.outcome || "",
        liveUrl: p.liveUrl || "",
        githubUrl: p.githubUrl || "",
        designUrl: p.designUrl || "",
        demoVideoUrl: p.demoVideoUrl || p.videoUrl || "",
      }));

    const sanitizedTestimonials = (current.testimonials || []).filter(
      (t) => t.name?.trim() && t.quote?.trim()
    );

    const payload = {
      valueStatement: current.valueStatement || "",
      availability: current.availability || "",
      whatImGoodAt: current.whatImGoodAt || "",
      nowLine: current.nowLine || "",
      skills: current.skills || { development: [], design: [], tools: [] },
      socialLinks: current.socialLinks || {},
      projects: sanitizedProjects,
      testimonials: sanitizedTestimonials,
    };

    try {
      await onSaveToBackend(payload);
      updateExtras(current);
      setDraft(null);
    } catch {
      // toast error handled by mutation hook
    }
  };

  return (
    <div
      className={`space-y-6 rounded-2xl border p-6 ${
        isMidnight
          ? "border-sky-400/20 bg-[#051424]/85"
          : "border-white/10 bg-zinc-900/80"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
            <Sparkles
              className={`h-5 w-5 ${
                isMidnight ? "text-sky-300" : "text-amber-400"
              }`}
            />
            Extended Portfolio Sections
          </h2>
          <p className="text-xs text-zinc-400">
            Synced directly to your backend profile: availability, grouped skills, projects, social links, resume PDF &amp; testimonials.
          </p>
        </div>

        <Button
          type="button"
          disabled={isSaving}
          onClick={handleSaveExtras}
          className={
            isMidnight
              ? "bg-[#bae6fd] font-bold text-[#041222] hover:bg-sky-200"
              : "bg-amber-500 font-bold text-zinc-950 hover:bg-amber-400"
          }
        >
          {isSaving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Save Extended Sections
            </>
          )}
        </Button>
      </div>

      {/* Resume PDF Upload */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-zinc-950/70 p-4">
        <div>
          <p className="text-sm font-semibold text-white">Resume (PDF)</p>
          <p className="text-xs text-zinc-400">
            {profile?.resumeUrl
              ? profile.resumeFilename || "Resume PDF uploaded"
              : "Upload a PDF resume (max 10MB) for visitors to download."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={resumeInputRef}
            type="file"
            accept="application/pdf"
            onChange={handleResumeSelect}
            className="hidden"
          />

          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={isUploadingResume || isDeletingResume}
            onClick={() => resumeInputRef.current?.click()}
            className="border-white/15 bg-white/5 text-xs text-zinc-100 hover:bg-white/10"
          >
            {isUploadingResume ? (
              <>
                <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <FileUp className="mr-1.5 h-3.5 w-3.5" />
                {profile?.resumeUrl ? "Replace PDF" : "Upload PDF"}
              </>
            )}
          </Button>

          {profile?.resumeUrl && (
            <>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 text-xs font-medium text-zinc-100 hover:bg-white/10"
              >
                <FileDown className="h-3.5 w-3.5" />
                View
              </a>

              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={isDeletingResume || isUploadingResume}
                onClick={onDeleteResume}
                className="border-red-500/30 bg-red-500/10 text-xs text-red-300 hover:bg-red-500/20"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Value Statement, Availability, Strengths, Now */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5 sm:col-span-2">
          <Label className="text-zinc-300">One-Sentence Value Statement (Hero)</Label>
          <Input
            placeholder="I build fast mobile apps & high-converting UI systems for startups."
            value={current.valueStatement || ""}
            onChange={(e) => setField("valueStatement", e.target.value)}
            className="h-10 border-white/15 bg-zinc-950 text-white placeholder:text-zinc-500"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-zinc-300">Availability</Label>
          <Input
            placeholder="Open to full-time & freelance"
            value={current.availability || ""}
            onChange={(e) => setField("availability", e.target.value)}
            className="h-10 border-white/15 bg-zinc-950 text-white placeholder:text-zinc-500"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-zinc-300">What I&apos;m Good At (1 line)</Label>
          <Input
            placeholder="Turning complex ideas into fast, intuitive products."
            value={current.whatImGoodAt || ""}
            onChange={(e) => setField("whatImGoodAt", e.target.value)}
            className="h-10 border-white/15 bg-zinc-950 text-white placeholder:text-zinc-500"
          />
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label className="text-zinc-300">Now (Currently building / learning)</Label>
          <Input
            placeholder="Building an AI-assisted NFC smart card platform."
            value={current.nowLine || ""}
            onChange={(e) => setField("nowLine", e.target.value)}
            className="h-10 border-white/15 bg-zinc-950 text-white placeholder:text-zinc-500"
          />
        </div>
      </div>

      {/* Grouped Skills */}
      <div className="space-y-3 border-t border-white/10 pt-5">
        <h3 className="text-sm font-semibold text-white">
          Grouped Skills (comma-separated)
        </h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label className="text-xs text-zinc-300">Development</Label>
            <Input
              defaultValue={(current.skills?.development || []).join(", ")}
              onBlur={(e) => setSkillsText("development", e.target.value)}
              placeholder="React, Next.js, Node.js, MongoDB"
              className="h-9 border-white/15 bg-zinc-950 text-xs text-white"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-zinc-300">Design</Label>
            <Input
              defaultValue={(current.skills?.design || []).join(", ")}
              onBlur={(e) => setSkillsText("design", e.target.value)}
              placeholder="Figma, Prototyping, UI/UX"
              className="h-9 border-white/15 bg-zinc-950 text-xs text-white"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-zinc-300">Other Tools</Label>
            <Input
              defaultValue={(current.skills?.tools || []).join(", ")}
              onBlur={(e) => setSkillsText("tools", e.target.value)}
              placeholder="Git, Postman, Vercel"
              className="h-9 border-white/15 bg-zinc-950 text-xs text-white"
            />
          </div>
        </div>
      </div>

      {/* Social & Booking Links */}
      <div className="space-y-3 border-t border-white/10 pt-5">
        <h3 className="text-sm font-semibold text-white">
          Social &amp; Contact Links
        </h3>
        <div className="grid gap-3 sm:grid-cols-3">
          <Input
            placeholder="LinkedIn URL"
            value={current.socialLinks?.linkedin || ""}
            onChange={(e) => setSocial("linkedin", e.target.value)}
            className="h-9 border-white/15 bg-zinc-950 text-xs text-white"
          />
          <Input
            placeholder="GitHub URL"
            value={current.socialLinks?.github || ""}
            onChange={(e) => setSocial("github", e.target.value)}
            className="h-9 border-white/15 bg-zinc-950 text-xs text-white"
          />
          <Input
            placeholder="Behance URL"
            value={current.socialLinks?.behance || ""}
            onChange={(e) => setSocial("behance", e.target.value)}
            className="h-9 border-white/15 bg-zinc-950 text-xs text-white"
          />
          <Input
            placeholder="Dribbble URL"
            value={current.socialLinks?.dribbble || ""}
            onChange={(e) => setSocial("dribbble", e.target.value)}
            className="h-9 border-white/15 bg-zinc-950 text-xs text-white"
          />
          <Input
            placeholder="WhatsApp link (https://wa.me/...)"
            value={current.socialLinks?.whatsapp || ""}
            onChange={(e) => setSocial("whatsapp", e.target.value)}
            className="h-9 border-white/15 bg-zinc-950 text-xs text-white"
          />
          <Input
            placeholder="Calendly URL"
            value={current.socialLinks?.calendly || ""}
            onChange={(e) => setSocial("calendly", e.target.value)}
            className="h-9 border-white/15 bg-zinc-950 text-xs text-white"
          />
        </div>
      </div>

      {/* Featured Case Study Projects */}
      <div className="space-y-3 border-t border-white/10 pt-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white">
            Featured Projects / Case Studies ({current.projects?.length || 0})
          </h3>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={addProject}
            className="border-white/15 bg-white/5 text-xs text-zinc-200 hover:bg-white/10"
          >
            <Plus className="mr-1.5 h-3.5 w-3.5" />
            Add Project
          </Button>
        </div>

        {(current.projects || []).map((proj, idx) => {
          const techString = Array.isArray(proj.techStack)
            ? proj.techStack.join(", ")
            : proj.techStack || "";
          return (
            <div
              key={proj._id || proj.id || idx}
              className="space-y-3 rounded-xl border border-white/10 bg-zinc-950/70 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-400">
                  Project #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeProject(idx)}
                  className="text-xs text-red-400 hover:text-red-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Input
                  placeholder="Project Title *"
                  value={proj.title}
                  onChange={(e) => updateProject(idx, "title", e.target.value)}
                  className="h-9 border-white/15 bg-zinc-900 text-xs text-white"
                />
                <Input
                  placeholder="Your Role (e.g. Lead Developer & UI Designer)"
                  value={proj.role}
                  onChange={(e) => updateProject(idx, "role", e.target.value)}
                  className="h-9 border-white/15 bg-zinc-900 text-xs text-white"
                />
                <Input
                  placeholder="One-line summary"
                  value={proj.summary}
                  onChange={(e) => updateProject(idx, "summary", e.target.value)}
                  className="h-9 border-white/15 bg-zinc-900 text-xs text-white sm:col-span-2"
                />
                <Input
                  placeholder="Cover Image URL"
                  value={proj.coverImage}
                  onChange={(e) =>
                    updateProject(idx, "coverImage", e.target.value)
                  }
                  className="h-9 border-white/15 bg-zinc-900 text-xs text-white"
                />
                <Input
                  placeholder="Tech stack (comma-separated)"
                  value={techString}
                  onChange={(e) =>
                    updateProject(idx, "techStack", e.target.value)
                  }
                  className="h-9 border-white/15 bg-zinc-900 text-xs text-white"
                />
                <Input
                  placeholder="Problem it solved"
                  value={proj.problem}
                  onChange={(e) => updateProject(idx, "problem", e.target.value)}
                  className="h-9 border-white/15 bg-zinc-900 text-xs text-white"
                />
                <Input
                  placeholder="Key challenge & how you solved it"
                  value={proj.challenge}
                  onChange={(e) =>
                    updateProject(idx, "challenge", e.target.value)
                  }
                  className="h-9 border-white/15 bg-zinc-900 text-xs text-white"
                />
                <Input
                  placeholder="Result / Outcome (e.g. 40% faster checkout)"
                  value={proj.outcome}
                  onChange={(e) => updateProject(idx, "outcome", e.target.value)}
                  className="h-9 border-white/15 bg-zinc-900 text-xs text-white"
                />
                <Input
                  placeholder="Live URL"
                  value={proj.liveUrl}
                  onChange={(e) => updateProject(idx, "liveUrl", e.target.value)}
                  className="h-9 border-white/15 bg-zinc-900 text-xs text-white"
                />
                <Input
                  placeholder="GitHub URL"
                  value={proj.githubUrl}
                  onChange={(e) =>
                    updateProject(idx, "githubUrl", e.target.value)
                  }
                  className="h-9 border-white/15 bg-zinc-900 text-xs text-white"
                />
                <Input
                  placeholder="Figma / Behance URL"
                  value={proj.designUrl}
                  onChange={(e) =>
                    updateProject(idx, "designUrl", e.target.value)
                  }
                  className="h-9 border-white/15 bg-zinc-900 text-xs text-white"
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Testimonials */}
      <div className="space-y-3 border-t border-white/10 pt-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white">
            Testimonials ({current.testimonials?.length || 0})
          </h3>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={addTestimonial}
            className="border-white/15 bg-white/5 text-xs text-zinc-200 hover:bg-white/10"
          >
            <Plus className="mr-1.5 h-3.5 w-3.5" />
            Add Testimonial
          </Button>
        </div>

        {(current.testimonials || []).map((t, idx) => (
          <div
            key={t._id || t.id || idx}
            className="grid gap-3 rounded-xl border border-white/10 bg-zinc-950/70 p-4 sm:grid-cols-2"
          >
            <Input
              placeholder="Client / Manager Name"
              value={t.name}
              onChange={(e) => updateTestimonial(idx, "name", e.target.value)}
              className="h-9 border-white/15 bg-zinc-900 text-xs text-white"
            />
            <div className="flex gap-2">
              <Input
                placeholder="Role / Company"
                value={t.role}
                onChange={(e) => updateTestimonial(idx, "role", e.target.value)}
                className="h-9 border-white/15 bg-zinc-900 text-xs text-white"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => removeTestimonial(idx)}
                className="text-red-400 hover:text-red-300"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <Input
              placeholder="One-line quote..."
              value={t.quote}
              onChange={(e) => updateTestimonial(idx, "quote", e.target.value)}
              className="h-9 border-white/15 bg-zinc-900 text-xs text-white sm:col-span-2"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
