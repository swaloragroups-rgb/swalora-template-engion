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
    <aside className="template-sidebar flex h-screen w-full flex-col border-r border-[var(--theme-border)] bg-[var(--theme-bgcolor)] lg:sticky lg:top-0 lg:w-72 lg:shrink-0">
      <div className="border-b border-[var(--theme-border)] px-4 py-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--theme-primary)]">
          Template Engine
        </p>
        <h1 className="mt-1 text-lg font-bold text-[var(--theme-text-strong)]">Choose Template</h1>
        <p className="mt-1 text-xs leading-5 text-[var(--theme-muted)]">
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
                  ? "bg-[var(--theme-primary)] text-[var(--theme-on-primary)] shadow-sm"
                  : "text-[var(--theme-text-secondary)] hover:bg-[var(--theme-primary-soft)] hover:text-[var(--theme-primary)]"
              }`}
            >
              <span
                className={`mr-3 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                  isActive ? "bg-[var(--theme-bgcolor)]/20 text-[var(--theme-on-primary)]" : "bg-[var(--theme-surface)] text-[var(--theme-muted)]"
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
