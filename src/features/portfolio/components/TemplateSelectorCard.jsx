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
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors">
      <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <LayoutTemplate className="h-5 w-5 text-sky-500" />
            People View Theme
          </h2>
          <p className="text-xs text-slate-500">
            Choose the theme for your People View portfolio and public NFC card.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {PORTFOLIO_TEMPLATES.map((template) => {
          const isSelected = activeTemplate === template.id;

          return (
            <button
              key={template.id}
              type="button"
              onClick={() => handleSelect(template)}
              className={`group rounded-2xl border p-4 text-left transition-all ${
                isSelected
                  ? "border-sky-400 bg-sky-50/70 ring-1 ring-sky-400/40"
                  : "border-slate-200 bg-slate-50/70 hover:border-sky-300 hover:bg-sky-50/40"
              }`}
            >
              <TemplateMiniPreview template={template} />

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-900">
                    {template.name}
                  </span>
                  <span className="rounded-full bg-slate-200/80 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                    {template.badge}
                  </span>
                </div>

                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    isSelected
                      ? "bg-sky-500 text-white"
                      : "bg-sky-100 text-sky-700 group-hover:bg-sky-200"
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

              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                {template.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
