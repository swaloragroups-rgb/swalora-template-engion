import React from "react";
import { ActivityTypesEnum } from "../types/ActivityTypes.ts";

export const TEMPLATE_OPTIONS = Array.from(
  new Set(Object.values(ActivityTypesEnum)),
);

function formatTemplateName(value: string): string {
  return value
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

type TemplateSidebarProps = {
  activeType: string;
  onSelect: (type: string) => void;
};

export default function TemplateSidebar({
  activeType,
  onSelect,
}: TemplateSidebarProps) {
  const normalizedActiveType = normalize(activeType);

  return (
    <aside className="template-sidebar flex h-screen w-full flex-col border-r border-slate-200 bg-white lg:sticky lg:top-0 lg:w-72 lg:shrink-0">
      <div className="border-b border-slate-200 px-4 py-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--theme-primary)]">
          Template Engine
        </p>
        <h1 className="mt-1 text-lg font-bold text-slate-900">Choose Template</h1>
        <p className="mt-1 text-xs leading-5 text-slate-500">
          Switch activities instantly from the list below.
        </p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Templates">
        {TEMPLATE_OPTIONS.map((type, index) => {
          const isActive = normalize(type) === normalizedActiveType;
          return (
            <button
              key={`${type}-${index}`}
              type="button"
              onClick={() => onSelect(type)}
              className={`flex w-full items-center rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[var(--theme-primary)] text-white shadow-sm"
                  : "text-slate-600 hover:bg-[var(--theme-primary-soft)] hover:text-[var(--theme-primary)]"
              }`}
            >
              <span
                className={`mr-3 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                  isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                }`}
              >
                {index + 1}
              </span>
              <span className="truncate">{formatTemplateName(type)}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
