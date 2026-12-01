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

const inputCls =
  "h-9 border-slate-200 bg-white text-xs text-slate-900 placeholder:text-slate-400";
const inputLgCls =
  "h-10 border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400";

export function ExtrasManager({
  editMode = "developer",
  profile,
  onSaveToBackend,
  isSaving,
  onUploadResume,
  onDeleteResume,
  isUploadingResume,
  isDeletingResume,
  careerSlot = null,
  educationSlot = null,
}) {
  const isPeople = editMode === "people";
  const isDeveloper = !isPeople;
  const resumeInputRef = useRef(null);
  const { extras, updateExtras } = usePortfolioExtras(profile?.userId);
  const merged = mergeProfileWithExtras(profile, extras);
  const [draft, setDraft] = useState(null);
  const current = draft || merged;

  const currentHowIWork = current.howIWork ?? profile?.howIWork ?? [];
  const currentArticles = current.articles ?? profile?.articles ?? [];
  const currentExperiments = current.experiments ?? profile?.experiments ?? [];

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

  const addListItem = (field, fallbackSource, newItem, idPrefix) => {
    setDraft((prev) => {
      const base = prev || merged;
      const existing = base[field] ?? fallbackSource ?? [];
      const itemWithId = idPrefix
        ? { id: `${idPrefix}_${Date.now()}`, ...newItem }
        : newItem;
      return { ...base, [field]: [...existing, itemWithId] };
    });
  };

  const updateListItem = (field, fallbackSource, idx, key, value) => {
    setDraft((prev) => {
      const base = prev || merged;
      const next = [...(base[field] ?? fallbackSource ?? [])];
      next[idx] = { ...next[idx], [key]: value };
      return { ...base, [field]: next };
    });
  };

  const removeListItem = (field, fallbackSource, idx) => {
    setDraft((prev) => {
      const base = prev || merged;
      const existing = base[field] ?? fallbackSource ?? [];
      return { ...base, [field]: existing.filter((_, i) => i !== idx) };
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

    const sanitizedHowIWork = currentHowIWork
      .filter((step) => step.title?.trim())
      .map((step, idx) => ({
        stepNumber: Number(step.stepNumber) || idx + 1,
        title: step.title.trim(),
        description: step.description || "",
      }));

    const sanitizedArticles = currentArticles
      .filter((art) => art.title?.trim())
      .map((art) => ({
        title: art.title.trim(),
        url: art.url || "",
        platform: art.platform || "",
        publishedAt: art.publishedAt || undefined,
        summary: art.summary || "",
      }));

    const sanitizedExperiments = currentExperiments
      .filter((exp) => exp.title?.trim())
      .map((exp) => ({
        title: exp.title.trim(),
        url: exp.url || "",
        tag: exp.tag || "",
        description: exp.description || "",
      }));

    const rawCurExp =
      current.currentRoleExperienceYears ?? profile?.currentRoleExperienceYears;
    const rawTotExp =
      current.totalExperienceYears ?? profile?.totalExperienceYears;

    const payload = {
      valueStatement: current.valueStatement || "",
      availability: current.availability || "",
      whatImGoodAt: current.whatImGoodAt || "",
      nowLine: current.nowLine || "",
      whatIDoInLife: current.whatIDoInLife ?? profile?.whatIDoInLife ?? "",
      personalBio: current.personalBio ?? profile?.personalBio ?? "",
      ...(rawCurExp !== "" && rawCurExp !== null && rawCurExp !== undefined
        ? { currentRoleExperienceYears: Number(rawCurExp) }
        : {}),
      ...(rawTotExp !== "" && rawTotExp !== null && rawTotExp !== undefined
        ? { totalExperienceYears: Number(rawTotExp) }
        : {}),
      skills: current.skills || { development: [], design: [], tools: [] },
      socialLinks: current.socialLinks || {},
      projects: sanitizedProjects,
      testimonials: sanitizedTestimonials,
      howIWork: sanitizedHowIWork,
      articles: sanitizedArticles,
      experiments: sanitizedExperiments,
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
    <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <Sparkles className="h-5 w-5 text-sky-500" />
            {isPeople
              ? "People View Details & Socials"
              : "Developer View Sections & Links"}
          </h2>
          <p className="text-xs text-slate-500">
            {isPeople
              ? "Manage what you do in life, personal bio, availability, and personal social accounts."
              : "Manage resume PDF, experience years, skills, projects, workflow, articles, experiments & developer links."}
          </p>
        </div>

        <Button
          type="button"
          disabled={isSaving}
          onClick={handleSaveExtras}
          className="bg-sky-500 font-bold text-white hover:bg-sky-600"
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

      {/* Resume PDF Upload (Developer View) */}
      {isDeveloper && (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50/50 p-4">
        <div>
          <p className="text-sm font-semibold text-slate-900">Resume (PDF)</p>
          <p className="text-xs text-slate-500">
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
            className="border-sky-200 bg-white text-xs font-semibold text-sky-700 hover:bg-sky-100"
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
                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-sky-500 px-3 text-xs font-semibold text-white hover:bg-sky-600"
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
                className="border-red-200 bg-red-50 text-xs text-red-600 hover:bg-red-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </>
          )}
        </div>
      </div>
      )}

      {/* People & Developer Headline Fields */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5 sm:col-span-2">
          <Label className="text-slate-700">
            One-Sentence Value Statement (Hero)
          </Label>
          <Input
            placeholder="I build fast mobile apps & high-converting UI systems for startups."
            value={current.valueStatement || ""}
            onChange={(e) => setField("valueStatement", e.target.value)}
            className={inputLgCls}
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-slate-700">Availability</Label>
          <Input
            placeholder="Open to full-time & freelance"
            value={current.availability || ""}
            onChange={(e) => setField("availability", e.target.value)}
            className={inputLgCls}
          />
        </div>

        {isDeveloper && (
          <>
            <div className="space-y-1.5">
              <Label className="text-slate-700">
                What I&apos;m Good At (1 line)
              </Label>
              <Input
                placeholder="Turning complex ideas into fast, intuitive products."
                value={current.whatImGoodAt || ""}
                onChange={(e) => setField("whatImGoodAt", e.target.value)}
                className={inputLgCls}
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-slate-700">
                Current Role Experience (Years, optional)
              </Label>
              <Input
                type="number"
                min="0"
                step="0.5"
                placeholder="Auto-calculated from Experience if blank"
                value={
                  current.currentRoleExperienceYears ??
                  profile?.currentRoleExperienceYears ??
                  ""
                }
                onChange={(e) =>
                  setField("currentRoleExperienceYears", e.target.value)
                }
                className={inputLgCls}
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-slate-700">
                Total Experience (Years, optional)
              </Label>
              <Input
                type="number"
                min="0"
                step="0.5"
                placeholder="Auto-calculated from Experience if blank"
                value={
                  current.totalExperienceYears ??
                  profile?.totalExperienceYears ??
                  ""
                }
                onChange={(e) =>
                  setField("totalExperienceYears", e.target.value)
                }
                className={inputLgCls}
              />
            </div>
          </>
        )}

        <div className="space-y-1.5 sm:col-span-2">
          <Label className="text-slate-700">
            Now (Currently building / learning)
          </Label>
          <Input
            placeholder="Building an AI-assisted NFC smart card platform."
            value={current.nowLine || ""}
            onChange={(e) => setField("nowLine", e.target.value)}
            className={inputLgCls}
          />
        </div>

        {isPeople && (
          <>
            <div className="space-y-1.5 sm:col-span-2">
              <Label className="text-slate-700">
                What I Do in Life (People View)
              </Label>
              <Input
                placeholder="Software Engineer, Photographer & Traveller"
                value={current.whatIDoInLife ?? profile?.whatIDoInLife ?? ""}
                onChange={(e) => setField("whatIDoInLife", e.target.value)}
                className={inputLgCls}
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label className="text-slate-700">
                Personal Bio (People View)
              </Label>
              <textarea
                rows={3}
                placeholder="How you introduce yourself to the outer world..."
                value={current.personalBio ?? profile?.personalBio ?? ""}
                onChange={(e) => setField("personalBio", e.target.value)}
                className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:bg-white focus:outline-none"
              />
            </div>
          </>
        )}
      </div>

      {/* 3. Career Timeline (from EditProfileScreen) */}
      {isDeveloper && careerSlot}

      {/* 4. Skills & Tech Stack (Developer View) */}
      {isDeveloper && (
      <div className="space-y-3 border-t border-slate-200 pt-5">
        <h3 className="text-sm font-semibold text-slate-900">
          4. Skills &amp; Tech Stack (comma-separated)
        </h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label className="text-xs text-slate-600">Development</Label>
            <Input
              defaultValue={(current.skills?.development || []).join(", ")}
              onBlur={(e) => setSkillsText("development", e.target.value)}
              placeholder="React, Next.js, Node.js, MongoDB"
              className={inputCls}
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-slate-600">Design</Label>
            <Input
              defaultValue={(current.skills?.design || []).join(", ")}
              onBlur={(e) => setSkillsText("design", e.target.value)}
              placeholder="Figma, Prototyping, UI/UX"
              className={inputCls}
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-slate-600">Other Tools</Label>
            <Input
              defaultValue={(current.skills?.tools || []).join(", ")}
              onBlur={(e) => setSkillsText("tools", e.target.value)}
              placeholder="Git, Postman, Vercel"
              className={inputCls}
            />
          </div>
        </div>
      </div>
      )}

      {/* Personal Social Accounts (People View only) */}
      {isPeople && (
        <div className="space-y-3 border-t border-slate-200 pt-5">
          <h3 className="text-sm font-semibold text-slate-900">
            Personal Social Accounts
          </h3>
          <div className="grid gap-3 sm:grid-cols-3">
            <Input
              placeholder="Website URL"
              value={current.socialLinks?.website || ""}
              onChange={(e) => setSocial("website", e.target.value)}
              className={inputCls}
            />
            <Input
              placeholder="WhatsApp link (https://wa.me/...)"
              value={current.socialLinks?.whatsapp || ""}
              onChange={(e) => setSocial("whatsapp", e.target.value)}
              className={inputCls}
            />
            <Input
              placeholder="Instagram URL"
              value={current.socialLinks?.instagram || ""}
              onChange={(e) => setSocial("instagram", e.target.value)}
              className={inputCls}
            />
            <Input
              placeholder="Facebook URL"
              value={current.socialLinks?.facebook || ""}
              onChange={(e) => setSocial("facebook", e.target.value)}
              className={inputCls}
            />
            <Input
              placeholder="Twitter / X URL"
              value={current.socialLinks?.twitter || ""}
              onChange={(e) => setSocial("twitter", e.target.value)}
              className={inputCls}
            />
            <Input
              placeholder="YouTube URL"
              value={current.socialLinks?.youtube || ""}
              onChange={(e) => setSocial("youtube", e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
      )}

      {/* 5. Featured Case Study Projects (Developer View) */}
      {isDeveloper && (
      <>
      <div className="space-y-3 border-t border-slate-200 pt-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900">
            5. Projects I Built ({current.projects?.length || 0})
          </h3>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() =>
              addListItem(
                "projects",
                [],
                {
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
                "proj"
              )
            }
            className="border-sky-200 bg-sky-50 text-xs font-semibold text-sky-700 hover:bg-sky-100"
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
              className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-sky-600">
                  Project #{idx + 1}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => removeListItem("projects", [], idx)}
                  className="text-red-500 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Input
                  placeholder="Project Title *"
                  value={proj.title}
                  onChange={(e) =>
                    updateListItem("projects", [], idx, "title", e.target.value)
                  }
                  className={inputCls}
                />
                <Input
                  placeholder="Your Role (e.g. Lead Developer)"
                  value={proj.role}
                  onChange={(e) =>
                    updateListItem("projects", [], idx, "role", e.target.value)
                  }
                  className={inputCls}
                />
                <Input
                  placeholder="Short Summary"
                  value={proj.summary}
                  onChange={(e) =>
                    updateListItem(
                      "projects",
                      [],
                      idx,
                      "summary",
                      e.target.value
                    )
                  }
                  className={`${inputCls} sm:col-span-2`}
                />
                <Input
                  placeholder="Cover Image URL"
                  value={proj.coverImage}
                  onChange={(e) =>
                    updateListItem(
                      "projects",
                      [],
                      idx,
                      "coverImage",
                      e.target.value
                    )
                  }
                  className={inputCls}
                />
                <Input
                  placeholder="Tech stack (comma-separated)"
                  value={techString}
                  onChange={(e) =>
                    updateListItem(
                      "projects",
                      [],
                      idx,
                      "techStack",
                      e.target.value
                    )
                  }
                  className={inputCls}
                />
                <Input
                  placeholder="Problem it solved"
                  value={proj.problem}
                  onChange={(e) =>
                    updateListItem(
                      "projects",
                      [],
                      idx,
                      "problem",
                      e.target.value
                    )
                  }
                  className={inputCls}
                />
                <Input
                  placeholder="Key challenge & how you solved it"
                  value={proj.challenge}
                  onChange={(e) =>
                    updateListItem(
                      "projects",
                      [],
                      idx,
                      "challenge",
                      e.target.value
                    )
                  }
                  className={inputCls}
                />
                <Input
                  placeholder="Result / Outcome (e.g. 40% faster checkout)"
                  value={proj.outcome}
                  onChange={(e) =>
                    updateListItem(
                      "projects",
                      [],
                      idx,
                      "outcome",
                      e.target.value
                    )
                  }
                  className={inputCls}
                />
                <Input
                  placeholder="Live URL"
                  value={proj.liveUrl}
                  onChange={(e) =>
                    updateListItem(
                      "projects",
                      [],
                      idx,
                      "liveUrl",
                      e.target.value
                    )
                  }
                  className={inputCls}
                />
                <Input
                  placeholder="GitHub URL"
                  value={proj.githubUrl}
                  onChange={(e) =>
                    updateListItem(
                      "projects",
                      [],
                      idx,
                      "githubUrl",
                      e.target.value
                    )
                  }
                  className={inputCls}
                />
                <Input
                  placeholder="Figma / Behance URL"
                  value={proj.designUrl}
                  onChange={(e) =>
                    updateListItem(
                      "projects",
                      [],
                      idx,
                      "designUrl",
                      e.target.value
                    )
                  }
                  className={inputCls}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* How I Work (Developer View) */}
      <div className="space-y-3 border-t border-slate-200 pt-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900">
            How I Work — Developer Workflow ({currentHowIWork.length})
          </h3>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() =>
              addListItem("howIWork", profile?.howIWork, {
                stepNumber: currentHowIWork.length + 1,
                title: "",
                description: "",
              })
            }
            className="border-sky-200 bg-sky-50 text-xs font-semibold text-sky-700 hover:bg-sky-100"
          >
            <Plus className="mr-1.5 h-3.5 w-3.5" />
            Add Step
          </Button>
        </div>

        {currentHowIWork.map((step, idx) => (
          <div
            key={step._id || idx}
            className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-12"
          >
            <Input
              type="number"
              min="1"
              placeholder="#"
              value={step.stepNumber ?? idx + 1}
              onChange={(e) =>
                updateListItem(
                  "howIWork",
                  profile?.howIWork,
                  idx,
                  "stepNumber",
                  e.target.value
                )
              }
              className={`${inputCls} sm:col-span-2`}
            />
            <Input
              placeholder="Step Title (e.g. Architecture & API Design)"
              value={step.title || ""}
              onChange={(e) =>
                updateListItem(
                  "howIWork",
                  profile?.howIWork,
                  idx,
                  "title",
                  e.target.value
                )
              }
              className={`${inputCls} sm:col-span-9`}
            />
            <div className="flex justify-end sm:col-span-1">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() =>
                  removeListItem("howIWork", profile?.howIWork, idx)
                }
                className="text-red-500 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <Input
              placeholder="Short description..."
              value={step.description || ""}
              onChange={(e) =>
                updateListItem(
                  "howIWork",
                  profile?.howIWork,
                  idx,
                  "description",
                  e.target.value
                )
              }
              className={`${inputCls} sm:col-span-12`}
            />
          </div>
        ))}
      </div>

      {/* Articles & Writing (Developer View) */}
      <div className="space-y-3 border-t border-slate-200 pt-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900">
            Articles &amp; Technical Writing ({currentArticles.length})
          </h3>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() =>
              addListItem("articles", profile?.articles, {
                title: "",
                url: "",
                platform: "",
                publishedAt: "",
                summary: "",
              })
            }
            className="border-sky-200 bg-sky-50 text-xs font-semibold text-sky-700 hover:bg-sky-100"
          >
            <Plus className="mr-1.5 h-3.5 w-3.5" />
            Add Article
          </Button>
        </div>

        {currentArticles.map((art, idx) => (
          <div
            key={art._id || idx}
            className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2"
          >
            <Input
              placeholder="Article Title *"
              value={art.title || ""}
              onChange={(e) =>
                updateListItem(
                  "articles",
                  profile?.articles,
                  idx,
                  "title",
                  e.target.value
                )
              }
              className={inputCls}
            />
            <div className="flex gap-2">
              <Input
                placeholder="Article URL"
                value={art.url || ""}
                onChange={(e) =>
                  updateListItem(
                    "articles",
                    profile?.articles,
                    idx,
                    "url",
                    e.target.value
                  )
                }
                className={inputCls}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() =>
                  removeListItem("articles", profile?.articles, idx)
                }
                className="text-red-500 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <Input
              placeholder="Platform (e.g. Medium, Dev.to)"
              value={art.platform || ""}
              onChange={(e) =>
                updateListItem(
                  "articles",
                  profile?.articles,
                  idx,
                  "platform",
                  e.target.value
                )
              }
              className={inputCls}
            />
            <Input
              type="date"
              value={
                art.publishedAt ? String(art.publishedAt).slice(0, 10) : ""
              }
              onChange={(e) =>
                updateListItem(
                  "articles",
                  profile?.articles,
                  idx,
                  "publishedAt",
                  e.target.value
                )
              }
              className={inputCls}
            />
            <Input
              placeholder="One-line summary..."
              value={art.summary || ""}
              onChange={(e) =>
                updateListItem(
                  "articles",
                  profile?.articles,
                  idx,
                  "summary",
                  e.target.value
                )
              }
              className={`${inputCls} sm:col-span-2`}
            />
          </div>
        ))}
      </div>

      {/* Experiments & Labs (Developer View) */}
      <div className="space-y-3 border-t border-slate-200 pt-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900">
            Experiments &amp; Labs ({currentExperiments.length})
          </h3>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() =>
              addListItem("experiments", profile?.experiments, {
                title: "",
                url: "",
                tag: "",
                description: "",
              })
            }
            className="border-sky-200 bg-sky-50 text-xs font-semibold text-sky-700 hover:bg-sky-100"
          >
            <Plus className="mr-1.5 h-3.5 w-3.5" />
            Add Experiment
          </Button>
        </div>

        {currentExperiments.map((exp, idx) => (
          <div
            key={exp._id || idx}
            className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2"
          >
            <Input
              placeholder="Experiment Title *"
              value={exp.title || ""}
              onChange={(e) =>
                updateListItem(
                  "experiments",
                  profile?.experiments,
                  idx,
                  "title",
                  e.target.value
                )
              }
              className={inputCls}
            />
            <div className="flex gap-2">
              <Input
                placeholder="Live / Repo URL"
                value={exp.url || ""}
                onChange={(e) =>
                  updateListItem(
                    "experiments",
                    profile?.experiments,
                    idx,
                    "url",
                    e.target.value
                  )
                }
                className={inputCls}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() =>
                  removeListItem("experiments", profile?.experiments, idx)
                }
                className="text-red-500 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <Input
              placeholder="Tag (e.g. AI, CLI, WebGL)"
              value={exp.tag || ""}
              onChange={(e) =>
                updateListItem(
                  "experiments",
                  profile?.experiments,
                  idx,
                  "tag",
                  e.target.value
                )
              }
              className={inputCls}
            />
            <Input
              placeholder="Short description..."
              value={exp.description || ""}
              onChange={(e) =>
                updateListItem(
                  "experiments",
                  profile?.experiments,
                  idx,
                  "description",
                  e.target.value
                )
              }
              className={inputCls}
            />
          </div>
        ))}
      </div>

      {/* 8. Education & Certifications (from EditProfileScreen) */}
      {educationSlot}

      {/* 9. Recommendations (Testimonials) */}
      <div className="space-y-3 border-t border-slate-200 pt-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900">
            9. Recommendations ({current.testimonials?.length || 0})
          </h3>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() =>
              addListItem(
                "testimonials",
                [],
                {
                  name: "",
                  role: "",
                  quote: "",
                },
                "test"
              )
            }
            className="border-sky-200 bg-sky-50 text-xs font-semibold text-sky-700 hover:bg-sky-100"
          >
            <Plus className="mr-1.5 h-3.5 w-3.5" />
            Add Testimonial
          </Button>
        </div>

        {(current.testimonials || []).map((t, idx) => (
          <div
            key={t._id || t.id || idx}
            className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2"
          >
            <Input
              placeholder="Client / Manager Name"
              value={t.name}
              onChange={(e) =>
                updateListItem(
                  "testimonials",
                  [],
                  idx,
                  "name",
                  e.target.value
                )
              }
              className={inputCls}
            />
            <div className="flex gap-2">
              <Input
                placeholder="Role / Company"
                value={t.role}
                onChange={(e) =>
                  updateListItem(
                    "testimonials",
                    [],
                    idx,
                    "role",
                    e.target.value
                  )
                }
                className={inputCls}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => removeListItem("testimonials", [], idx)}
                className="text-red-500 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            <Input
              placeholder="One-line quote..."
              value={t.quote}
              onChange={(e) =>
                updateListItem(
                  "testimonials",
                  [],
                  idx,
                  "quote",
                  e.target.value
                )
              }
              className={`${inputCls} sm:col-span-2`}
            />
          </div>
        ))}
      </div>

      {/* 10. Connect & Hire (Developer & Contact Links) */}
      <div className="space-y-3 border-t border-slate-200 pt-5">
        <h3 className="text-sm font-semibold text-slate-900">
          10. Connect &amp; Hire Links
        </h3>
        <div className="grid gap-3 sm:grid-cols-3">
          <Input
            placeholder="LinkedIn URL"
            value={current.socialLinks?.linkedin || ""}
            onChange={(e) => setSocial("linkedin", e.target.value)}
            className={inputCls}
          />
          <Input
            placeholder="GitHub URL"
            value={current.socialLinks?.github || ""}
            onChange={(e) => setSocial("github", e.target.value)}
            className={inputCls}
          />
          <Input
            placeholder="Naukri Profile URL"
            value={current.socialLinks?.naukri || ""}
            onChange={(e) => setSocial("naukri", e.target.value)}
            className={inputCls}
          />
          <Input
            placeholder="Behance URL"
            value={current.socialLinks?.behance || ""}
            onChange={(e) => setSocial("behance", e.target.value)}
            className={inputCls}
          />
          <Input
            placeholder="Dribbble URL"
            value={current.socialLinks?.dribbble || ""}
            onChange={(e) => setSocial("dribbble", e.target.value)}
            className={inputCls}
          />
          <Input
            placeholder="Website URL"
            value={current.socialLinks?.website || ""}
            onChange={(e) => setSocial("website", e.target.value)}
            className={inputCls}
          />
          <Input
            placeholder="WhatsApp link (https://wa.me/...)"
            value={current.socialLinks?.whatsapp || ""}
            onChange={(e) => setSocial("whatsapp", e.target.value)}
            className={inputCls}
          />
          <Input
            placeholder="Calendly URL"
            value={current.socialLinks?.calendly || ""}
            onChange={(e) => setSocial("calendly", e.target.value)}
            className={inputCls}
          />
        </div>
      </div>
      </>
      )}
    </div>
  );
}
