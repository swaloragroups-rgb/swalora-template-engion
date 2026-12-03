import React from "react";

interface WordBankProps {
  words?: string[];
  allowHtml?: boolean;
  className?: string;
  onWordClick?: (word: string) => void;
  usedWords?: string[];
  disabled?: boolean;
}

/**
 * Unified word-bank / word-blank options bar styled consistently across templates.
 * Supports optional click-to-fill via `onWordClick`.
 */
export const WordBank: React.FC<WordBankProps> = ({
  words = [],
  allowHtml = false,
  className = "",
  onWordClick,
  usedWords = [],
  disabled = false,
}) => {
  if (!words || words.length === 0) return null;

  const normalizedUsed = usedWords.map((w) => String(w).trim().toLowerCase());

  return (
    <div
      className={`w-full flex items-center justify-center sm:justify-start gap-3 flex-wrap px-5 py-3 rounded-lg bg-[var(--theme-wordbank-bg)] border border-[var(--theme-wordbank-border)] ${className}`}
    >
      {words.map((word, idx) => {
        const isUsed = normalizedUsed.includes(String(word).trim().toLowerCase());
        const chipClass = `text-sm font-semibold text-[var(--theme-wordbank-chip-text)] bg-[var(--theme-wordbank-chip-bg)] px-4 py-1 rounded-full border-[1.5px] border-[var(--theme-wordbank-chip-border)] shadow-xs inline-block transition ${
          onWordClick
            ? disabled || isUsed
              ? "opacity-45 cursor-not-allowed"
              : "cursor-pointer hover:border-[var(--theme-color)] active:scale-95"
            : ""
        }`;

        if (onWordClick) {
          return allowHtml ? (
            <button
              key={idx}
              type="button"
              disabled={disabled || isUsed}
              onClick={() => onWordClick(word)}
              className={chipClass}
              dangerouslySetInnerHTML={{
                __html: String(word).replace(/\n/g, "<br />"),
              }}
            />
          ) : (
            <button
              key={idx}
              type="button"
              disabled={disabled || isUsed}
              onClick={() => onWordClick(word)}
              className={chipClass}
            >
              {word}
            </button>
          );
        }

        return allowHtml ? (
          <span
            key={idx}
            className={chipClass}
            dangerouslySetInnerHTML={{
              __html: String(word).replace(/\n/g, "<br />"),
            }}
          />
        ) : (
          <span key={idx} className={chipClass}>
            {word}
          </span>
        );
      })}
    </div>
  );
};

export default WordBank;
