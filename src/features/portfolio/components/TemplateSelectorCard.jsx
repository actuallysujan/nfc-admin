"use client";

import { Check, LayoutTemplate } from "lucide-react";
import { toast } from "sonner";
import {
  PORTFOLIO_TEMPLATES,
  TEMPLATE_IDS,
  setStoredTemplate,
} from "@/features/portfolio/templates/template.constants";

function TemplateMiniPreview({ template }) {
  if (template.id === TEMPLATE_IDS.CINEMA_CRIMSON) {
    return (
      <div className="mb-3 overflow-hidden rounded-xl border border-red-900/40 bg-[#121212] p-2">
        <div className="mb-1.5 rounded bg-gradient-to-br from-[#8d1414] to-[#560b0b] p-2">
          <div className="flex items-center justify-between gap-2">
            <div className="space-y-1">
              <div className="h-2.5 w-16 rounded-xs bg-[#f3ede4]" />
              <div className="h-1.5 w-10 rounded-xs bg-black/70" />
            </div>
            <div className="h-7 w-8 rounded border-2 border-zinc-900 bg-black/60" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1">
          <div className="h-4 bg-[#f3ede4]" />
          <div className="h-4 bg-[#f3ede4]" />
          <div className="h-4 bg-[#f3ede4]" />
        </div>
      </div>
    );
  }

  if (template.id === TEMPLATE_IDS.SWISS_EDITORIAL) {
    return (
      <div className="mb-3 overflow-hidden rounded-xl border border-white/15 bg-[#141414] p-2">
        <div className="mb-1.5 grid grid-cols-12 gap-1.5">
          <div className="col-span-7 bg-[#f5efe4] p-1.5">
            <div className="h-2 w-12 bg-[#111111]" />
            <div className="mt-1 h-1.5 w-8 bg-[#d93025]" />
          </div>
          <div className="col-span-5 bg-[#d93025] p-1.5">
            <div className="h-1 w-6 bg-[#111111]" />
            <div className="mt-1 h-1 w-8 bg-[#111111]" />
          </div>
        </div>
        <div className="grid grid-cols-12 gap-1.5">
          <div className="col-span-5 h-5 bg-[#f5efe4]" />
          <div className="col-span-7 h-5 border border-white/20 bg-[#111111]" />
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
  const isCrimsonActive = activeTemplate === TEMPLATE_IDS.CINEMA_CRIMSON;
  const isSwissActive = activeTemplate === TEMPLATE_IDS.SWISS_EDITORIAL;

  const handleSelect = (template) => {
    if (template.id === activeTemplate) return;
    setStoredTemplate(userId, template.id);
    onChange?.(template.id);
    toast.success(`Switched website & portfolio theme to ${template.name}`);
  };

  return (
    <div
      className={`rounded-2xl border p-6 transition-colors ${
        isCrimsonActive
          ? "border-red-900/50 bg-[#230909]/85"
          : isSwissActive
            ? "border-[#d93025]/40 bg-[#1a1a1a]"
            : "border-white/10 bg-zinc-900/80"
      }`}
    >
      <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
            <LayoutTemplate
              className={`h-5 w-5 ${
                isCrimsonActive
                  ? "text-red-400"
                  : isSwissActive
                    ? "text-[#d93025]"
                    : "text-amber-400"
              }`}
            />
            Portfolio &amp; Website Theme
          </h2>
          <p className="text-xs text-zinc-400">
            Switching templates updates your portfolio, public NFC card, and editor theme.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {PORTFOLIO_TEMPLATES.map((template) => {
          const isSelected = activeTemplate === template.id;
          const selectedRing = isCrimsonActive
            ? "border-red-500 bg-[#861313]/25 ring-1 ring-red-500/40"
            : isSwissActive
              ? "border-[#d93025] bg-[#d93025]/10 ring-1 ring-[#d93025]/40"
              : "border-amber-400 bg-amber-500/10 ring-1 ring-amber-400/40";
          const selectedPill = isCrimsonActive
            ? "bg-[#f3ede4] text-[#141414]"
            : isSwissActive
              ? "bg-[#d93025] text-white"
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
