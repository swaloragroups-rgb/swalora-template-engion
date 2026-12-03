import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const CA = ({ data: g }) => {
      const { title: d, questions: p } = g,
        v = 6,
        [b, w] = k.useState(0),
        _ = Math.ceil(p.length / v),
        [U, A] = k.useState({}),
        [T, X] = k.useState(!1),
        Y = (L, M) => {
          T ||
            A((Q) => {
              const j = Q[L] || [];
              return j.includes(M)
                ? { ...Q, [L]: j.filter((J) => J !== M) }
                : { ...Q, [L]: [...j, M] };
            });
        },
        z = (L) => {
          const M = U[L.id] || [];
          return M.length !== L.correctIndices.length
            ? !1
            : L.correctIndices.every((Q) => M.includes(Q));
        },
        N = p.reduce((L, M) => L + (z(M) ? 1 : 0), 0),
        G = () => {
          (A({}), X(!1), w(0));
        },
        K = p.every((L) => (U[L.id] || []).length > 0),
        F = p.slice(b * v, (b + 1) * v),
        H = p.some((L) => !!L.word);
      return f.jsxs("div", {
        className: "min-h-screen flex flex-col bg-[var(--theme-bgcolor)]",
        style: { fontFamily: "'Poppins', sans-serif" },
        children: [
          f.jsxs("div", {
            className:
              "flex-1 min-h-0 flex flex-col px-3 sm:px-4 py-2 sm:py-4 w-full max-w-[900px] mx-auto",
            children: [
              f.jsx("div", {
                className: "mb-2 sm:mb-3 shrink-0",
                children: f.jsx("h2", {
                  className:
                    "text-[var(--theme-color)] font-semibold text-[16px] sm:text-[20px] leading-tight",
                  children: f.jsxs(f.Fragment, { children: [((g?.titlePrefix || window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: g?.titlePrefix || window.QUIZ_DATA?.titlePrefix })), d] }),
                }),
              }),
              f.jsx("div", {
                className:
                  "bg-[var(--theme-bgcolor)] rounded-lg shadow-sm overflow-hidden flex flex-col flex-1 min-h-0",
                children: F.map((L) =>
                  f.jsxs(
                    "div",
                    {
                      className:
                        "flex items-center gap-3 sm:gap-6 px-3 sm:px-5 flex-1 border-b border-[var(--theme-border-subtle)] last:border-b-0",
                      children: [
                        f.jsxs("span", {
                          className:
                            "text-[var(--theme-muted-light)] text-[14px] sm:text-[16px] font-semibold w-5 sm:w-6 shrink-0",
                          children: [L.id, "."],
                        }),
                        H &&
                          L.word &&
                          f.jsx("span", {
                            className:
                              "text-[15px] sm:text-[19px] font-bold text-[var(--theme-text)] w-[70px] sm:w-[90px] shrink-0",
                            children: L.word,
                          }),
                        f.jsx("div", {
                          className: "flex flex-1 items-center gap-4 sm:gap-8",
                          children: L.options.map((M, Q) => {
                            const j = (U[L.id] || []).includes(Q),
                              J = L.correctIndices.includes(Q);
                            let C =
                              "text-[15px] sm:text-[19px] px-3 sm:px-4 py-0.5 sm:py-1 rounded-full transition-all border-2 cursor-pointer select-none ";
                            return (
                              T
                                ? J
                                  ? (C +=
                                      "border-[var(--theme-success-border)] bg-[var(--theme-success-soft)] text-[var(--theme-success)] font-semibold")
                                  : j
                                    ? (C +=
                                        "border-[var(--theme-error-border)] bg-[var(--theme-error-soft)] text-[var(--theme-error)]")
                                    : (C += "border-transparent text-[var(--theme-muted-light)]")
                                : j
                                  ? (C +=
                                      "border-[var(--theme-primary-border)] bg-[var(--theme-primary-soft)] text-[var(--theme-text)] font-semibold")
                                  : (C +=
                                      "border-transparent text-[var(--theme-text)] hover:bg-[var(--theme-surface)]"),
                              f.jsx(
                                "button",
                                {
                                  onClick: () => Y(L.id, Q),
                                  disabled: T,
                                  className: C,
                                  children: M,
                                },
                                Q,
                              )
                            );
                          }),
                        }),
                      ],
                    },
                    L.id,
                  ),
                ),
              }),
            ],
          }),
          f.jsx(it, {
            score: N,
            totalQuestions: p.length,
            submitted: T,
            currentPage: b,
            totalPages: _,
            isFirstPage: b === 0,
            isLastPage: b === _ - 1,
            onPrevPage: () => w(Math.max(0, b - 1)),
            onNextPage: () => w(Math.min(_ - 1, b + 1)),
            onCheck: () => X(!0),
            checkDisabled: T || !K,
            onReset: G,
            idPrefix: "circle-words-mult",
          }),
        ],
      });
    };

export default CA;
