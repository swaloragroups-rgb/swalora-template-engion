import React, { useMemo, useState } from "react";
import confetti from "canvas-confetti";
import ActivityFooter from "../components/ActivityFooter.tsx";
import TemplateHeader from "../components/TemplateHeader.tsx";

interface FibAlphabetData {
  title?: string;
  titlePrefix?: string;
  letters?: string[];
  answers?: Record<number, string>;
}

export default function FibAlphabetTemplate() {
  const data: FibAlphabetData = window.QUIZ_DATA?.fib_alphabet || {};
  const letters = data.letters || [];
  const answers = data.answers || {};

  const blankIndices = useMemo(
    () => letters.map((ch, idx) => (ch === "_" ? idx : -1)).filter((idx) => idx !== -1),
    [letters],
  );

  const [inputs, setInputs] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(
    () =>
      blankIndices.filter((idx) => {
        const expected = (answers[idx] || "").trim().toLowerCase();
        const actual = (inputs[idx] || "").trim().toLowerCase();
        return expected !== "" && actual === expected;
      }).length,
    [blankIndices, answers, inputs],
  );

  const allFilled =
    blankIndices.length > 0 &&
    blankIndices.every((idx) => (inputs[idx] || "").trim() !== "");

  const handleCheck = () => {
    setSubmitted(true);
    if (blankIndices.length > 0 && score === blankIndices.length) {
      confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
    }
  };

  const handleReset = () => {
    setInputs({});
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-[var(--theme-bgcolor)] flex flex-col font-['Poppins',sans-serif]">
      <div className="flex-1 max-w-5xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-8">
        <div className="bg-[var(--theme-bgcolor)] rounded-2xl shadow-sm border border-[var(--theme-border)] p-4 sm:p-8">
          <TemplateHeader
            titlePrefix={data.titlePrefix}
            title={data.title}
            fallbackTitle="Fill in the missing letters."
          />

          <div className="flex flex-wrap gap-2.5 sm:gap-3 justify-center py-4">
            {letters.map((ch, idx) => {
              if (ch !== "_") {
                return (
                  <div
                    key={idx}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[var(--theme-surface)] border border-[var(--theme-border)] flex items-center justify-center text-lg sm:text-xl font-bold text-[var(--theme-text)] select-none"
                  >
                    {ch}
                  </div>
                );
              }

              const expected = (answers[idx] || "").trim().toLowerCase();
              const actual = (inputs[idx] || "").trim().toLowerCase();
              const isCorrect = submitted && actual === expected;
              const isWrong = submitted && actual !== expected;

              return (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <input
                    type="text"
                    maxLength={1}
                    disabled={submitted}
                    value={inputs[idx] || ""}
                    onChange={(e) =>
                      setInputs((prev) => ({ ...prev, [idx]: e.target.value }))
                    }
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl border-2 text-center text-lg sm:text-xl font-bold outline-none transition-colors ${
                      isCorrect
                        ? "border-[var(--theme-success-border)] bg-[var(--theme-success-soft)] text-[var(--theme-success)]"
                        : isWrong
                          ? "border-[var(--theme-error-border)] bg-[var(--theme-error-soft)] text-[var(--theme-error)]"
                          : "border-[var(--theme-color)]/60 bg-[var(--theme-bgcolor)] text-[var(--theme-text)] focus:border-[var(--theme-color)]"
                    }`}
                  />
                  {isWrong && (
                    <span className="text-xs font-bold text-[var(--theme-success)] bg-[var(--theme-success-soft)] px-1.5 py-0.5 rounded">
                      {answers[idx]}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <ActivityFooter
        score={score}
        totalQuestions={blankIndices.length}
        submitted={submitted}
        currentPage={0}
        totalPages={1}
        isFirstPage={true}
        isLastPage={true}
        onPrevPage={() => {}}
        onNextPage={() => {}}
        onCheck={handleCheck}
        checkDisabled={submitted || !allFilled}
        onReset={handleReset}
        idPrefix="fib-alphabet"
      />
    </div>
  );
}
