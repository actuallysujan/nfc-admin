"use client";

import { Check, LayoutTemplate } from "lucide-react";
import { toast } from "sonner";
import {
  PORTFOLIO_TEMPLATES,
  TEMPLATE_IDS,
  setStoredTemplate,
} from "@/features/portfolio/templates/template.constants";

function TemplateMiniPreview({ template }) {
  const isMidnight = template.id === TEMPLATE_IDS.MIDNIGHT_STUDIO;

  if (isMidnight) {
    return (
      <div
        className="mb-3 overflow-hidden rounded-xl border border-sky-400/20 p-2.5"
        style={{
          background:
            "radial-gradient(circle at 75% 20%, #0c2d48 0%, #051424 55%, #030912 100%)",
        }}
      >
        <div className="mb-2 flex items-center justify-between">
          <span className="h-2.5 w-2.5 rounded bg-sky-300/30" />
          <div className="flex gap-1">
            <span className="h-1.5 w-6 rounded-full bg-[#bae6fd]" />
            <span className="h-1.5 w-6 rounded-full bg-sky-200/20" />
          </div>
        </div>
        <div className="mb-2 flex items-center gap-2">
          <div className="h-8 w-10 rounded-r-full bg-[#9f1239] p-1 flex justify-end items-center">
            <span className="h-6 w-6 rounded-full bg-[#051424] border border-white/25" />
          </div>
          <div className="space-y-1">
            <div className="h-2.5 w-16 rounded bg-slate-100" />
            <div className="h-1 w-10 rounded bg-sky-200/70" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1">
          <div className="h-4 rounded bg-sky-950/80 border border-sky-300/20" />
          <div className="h-4 rounded bg-sky-950/80 border border-sky-300/20" />
          <div className="h-4 rounded bg-sky-950/80 border border-sky-300/20" />
        </div>
      </div>
    );
  }

  return (
    <div className="mb-3 overflow-hidden rounded-xl border border-white/15 bg-[#0b0b0d] p-2.5">
      <div className="mb-2 flex items-center justify-between">
        <div className="h-1.5 w-10 rounded bg-amber-400" />
        <div className="h-1.5 w-6 rounded bg-zinc-700" />
      </div>
      <div className="mb-2 flex flex-col items-center py-1.5">
        <div className="h-3 w-20 rounded bg-white" />
        <div className="mt-1 h-1.5 w-12 rounded bg-amber-400" />
      </div>
      <div className="rounded bg-[#f5f5f4] p-2">
        <div className="h-1.5 w-14 rounded bg-zinc-800" />
        <div className="mt-1 h-1 w-20 rounded bg-zinc-400" />
      </div>
    </div>
  );
}

export function TemplateSelectorCard({ userId, activeTemplate, onChange }) {
  const isMidnightActive = activeTemplate === TEMPLATE_IDS.MIDNIGHT_STUDIO;

  const handleSelect = (template) => {
    if (template.id === activeTemplate) return;
    setStoredTemplate(userId, template.id);
    onChange?.(template.id);
    toast.success(`Switched website & portfolio theme to ${template.name}`);
  };

  return (
    <div
      className={`rounded-2xl border p-6 transition-colors ${
        isMidnightActive
          ? "border-sky-400/20 bg-[#051424]/90"
          : "border-white/10 bg-zinc-900/80"
      }`}
    >
      <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
            <LayoutTemplate
              className={`h-5 w-5 ${
                isMidnightActive ? "text-sky-300" : "text-amber-400"
              }`}
            />
            Portfolio &amp; Website Theme
          </h2>
          <p className="text-xs text-zinc-400">
            Switching templates updates your portfolio, public NFC card, and editor theme.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {PORTFOLIO_TEMPLATES.map((template) => {
          const isSelected = activeTemplate === template.id;
          const selectedRing = isMidnightActive
            ? "border-sky-300 bg-sky-400/10 ring-1 ring-sky-300/40"
            : "border-amber-400 bg-amber-500/10 ring-1 ring-amber-400/40";
          const selectedPill = isMidnightActive
            ? "bg-[#bae6fd] text-[#041222]"
            : "bg-amber-500 text-zinc-950";

          return (
            <button
              key={template.id}
              type="button"
              onClick={() => handleSelect(template)}
              className={`group rounded-2xl border p-4 text-left transition-all ${
                isSelected
                  ? selectedRing
                  : "border-white/10 bg-black/30 hover:border-white/25 hover:bg-black/50"
              }`}
            >
              <TemplateMiniPreview template={template} />

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-white">
                    {template.name}
                  </span>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-zinc-300">
                    {template.badge}
                  </span>
                </div>

                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    isSelected
                      ? selectedPill
                      : "bg-white/10 text-zinc-300 group-hover:bg-white/20"
                  }`}
                >
                  {isSelected ? (
                    <>
                      <Check className="h-3 w-3" />
                      Active
                    </>
                  ) : (
                    "Use Theme"
                  )}
                </span>
              </div>

              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                {template.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
