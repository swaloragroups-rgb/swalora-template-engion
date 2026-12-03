import React, { useMemo, useState } from "react";
import confetti from "canvas-confetti";
import ActivityFooter from "../components/ActivityFooter.tsx";
import AnswerBadge from "../components/AnswerBadge.tsx";
import TemplateHeader from "../components/TemplateHeader.tsx";
import WordBank from "../components/WordBank.tsx";

interface InlineQuestion {
  id: number | string;
  before: string;
  after: string;
  answer: string;
}

interface FibInlineData {
  titlePrefix?: string;
  title?: string;
  wordBox?: string[];
  questions?: InlineQuestion[];
}

export default function FibWithInlineTemplate() {
  const data: FibInlineData = window.QUIZ_DATA?.fib_with_InLine || {};
  const questions = data.questions || [];

  const [answers, setAnswers] = useState<Record<string | number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(
    () =>
      questions.filter(
        (q) =>
          (answers[q.id] || "").trim().toLowerCase() ===
          (q.answer || "").trim().toLowerCase(),
      ).length,
    [questions, answers],
  );

  const allAnswered =
    questions.length > 0 &&
    questions.every((q) => (answers[q.id] || "").trim() !== "");

  const handleCheck = () => {
    setSubmitted(true);
    if (questions.length > 0 && score === questions.length) {
      confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
    }
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-[var(--theme-bgcolor)] flex flex-col font-['Poppins',sans-serif]">
      <div className="flex-1 max-w-5xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-8">
        <div className="bg-[var(--theme-bgcolor)] rounded-2xl shadow-sm border border-[var(--theme-border)] p-4 sm:p-8">
          <TemplateHeader
            titlePrefix={data.titlePrefix}
            title={data.title}
            fallbackTitle="Fill in the blanks."
          />

          <WordBank
            words={data.wordBox}
            className="mb-5"
            disabled={submitted}
            usedWords={Object.values(answers).filter(Boolean)}
            onWordClick={(word) => {
              if (submitted) return;
              const target = questions.find((q) => !(answers[q.id] || "").trim());
              if (target) {
                setAnswers((prev) => ({ ...prev, [target.id]: word }));
              }
            }}
          />

          <div className="space-y-3 sm:space-y-4">
            {questions.map((q, idx) => {
              const userVal = (answers[q.id] || "").trim().toLowerCase();
              const expected = (q.answer || "").trim().toLowerCase();
              const isCorrect = submitted && userVal === expected;
              const isWrong = submitted && userVal !== expected;

              return (
                <div
                  key={q.id}
                  className="p-3 sm:p-4 rounded-xl bg-[var(--theme-bgcolor)] border border-[var(--theme-border)] text-sm sm:text-base text-[var(--theme-text)] leading-relaxed flex flex-wrap items-center gap-2"
                >
                  <span className="font-bold text-[var(--theme-color)] mr-1">{idx + 1}.</span>
                  <span>{q.before}</span>
                  <input
                    type="text"
                    disabled={submitted}
                    value={answers[q.id] || ""}
                    onChange={(e) =>
                      setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder="..."
                    className={`w-28 sm:w-36 px-2.5 sm:px-3 py-1 rounded-lg border-2 text-center font-semibold outline-none transition-colors ${
                      isCorrect
                        ? "border-[var(--theme-success-border)] bg-[var(--theme-success-soft)] text-[var(--theme-success)]"
                        : isWrong
                          ? "border-[var(--theme-error-border)] bg-[var(--theme-error-soft)] text-[var(--theme-error)]"
                          : "border-[var(--theme-border-strong)] bg-[var(--theme-bgcolor)] focus:border-[var(--theme-color)]"
                    }`}
                  />
                  <span>{q.after}</span>
                  <AnswerBadge answer={q.answer} visible={isWrong} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <ActivityFooter
        score={score}
        totalQuestions={questions.length}
        submitted={submitted}
        currentPage={0}
        totalPages={1}
        isFirstPage={true}
        isLastPage={true}
        onPrevPage={() => {}}
        onNextPage={() => {}}
        onCheck={handleCheck}
        checkDisabled={submitted || !allAnswered}
        onReset={handleReset}
        idPrefix="fib-inline"
      />
    </div>
  );
}
