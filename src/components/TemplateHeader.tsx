import React from "react";

interface TemplateHeaderProps {
  titlePrefix?: string;
  title?: string;
  fallbackTitle?: string;
  className?: string;
}

export const TemplateHeader: React.FC<TemplateHeaderProps> = ({
  titlePrefix,
  title,
  fallbackTitle = "",
  className = "",
}) => {
  const prefix = titlePrefix || window.QUIZ_DATA?.titlePrefix || "";
  const text = title || window.QUIZ_DATA?.title || fallbackTitle;

  if (!prefix && !text) return null;

  return (
    <div className={`flex items-center gap-3 mb-5 ${className}`}>
      {prefix && (
        <span className="w-8 h-8 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] font-bold text-sm flex items-center justify-center shrink-0 shadow-sm">
          {prefix}
        </span>
      )}
      {text && (
        <h1 className="text-lg sm:text-xl font-bold text-[var(--theme-text-strong)] leading-snug">
          {text}
        </h1>
      )}
    </div>
  );
};

export default TemplateHeader;
