import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const MS = ({ part: g }) => {
      const [d, p] = k.useState(!1),
        v = g.image && !d,
        b = !v && g.text;
      return f.jsx("div", {
        className:
          "w-24 h-24 sm:w-28 sm:h-28 border border-[var(--theme-border)] rounded-lg bg-[var(--theme-bgcolor)] flex items-center justify-center overflow-hidden shrink-0",
        children: v
          ? f.jsx("img", {
              src: g.image,
              alt: "",
              className: "w-full h-full object-contain p-2",
              onError: () => p(!0),
            })
          : b
            ? f.jsx("span", {
                className:
                  "text-base sm:text-lg font-bold text-[var(--theme-text)] text-center px-2 break-words",
                children: g.text,
              })
            : f.jsx("span", {
                className: "text-xs text-[var(--theme-muted-light)] text-center px-2",
                children: "No content",
              }),
      });
    },
    oN = () => {
      const g = window.QUIZ_DATA,
        {
          titlePrefix: d,
          title: p,
          questions: v = [],
        } = g?.compound_nouns_pictures || {},
        [b, w] = k.useState({}),
        [_, U] = k.useState(!1),
        [A, T] = k.useState(0);
      if (!v.length) return null;
      const X = v.length,
        Y = Math.max(1, Math.ceil(X / Kb)),
        z = A * Kb,
        N = v.slice(z, z + Kb),
        G = v.reduce((H, L, M) => {
          const Q = `q_${L.id}_${M}`;
          return (
            H + (b[Q]?.trim().toLowerCase() === L.answer?.toLowerCase() ? 1 : 0)
          );
        }, 0),
        K = v.every((H, L) => b[`q_${H.id}_${L}`]?.trim()),
        F = () => {
          (w({}), U(!1), T(0));
        };
      return f.jsxs("div", {
        className: "min-h-screen flex flex-col bg-[var(--theme-bgcolor)]",
        children: [
          f.jsx("div", {
            className: "flex-1 px-4 md:px-16 pt-6 overflow-y-auto pb-20",
            children: f.jsxs("div", {
              className: "max-w-5xl mx-auto",
              children: [
                f.jsxs("div", {
                  className: "flex items-center gap-3 mb-6",
                  children: [
                    d &&
                      f.jsx("div", {
                        className:
                          "bg-[var(--theme-color)] text-[var(--theme-on-primary)] font-bold w-7 h-7 flex items-center justify-center text-sm shrink-0",
                        children: d,
                      }),
                    f.jsx("h2", {
                      className: "text-lg md:text-[22px] font-bold",
                      children: p,
                    }),
                  ],
                }),
                f.jsx("div", {
                  className: "grid grid-cols-1 sm:grid-cols-2 gap-6 pb-20",
                  children: N.map((H, L) => {
                    const M = z + L,
                      Q = `q_${H.id}_${M}`,
                      J =
                        (b[Q] || "").trim().toLowerCase() ===
                        H.answer?.toLowerCase();
                    return f.jsxs(
                      "div",
                      {
                        className:
                          "bg-[var(--theme-bgcolor)] rounded-xl border border-[var(--theme-border)] p-4 flex flex-col gap-4 shadow-sm",
                        children: [
                          f.jsxs("span", {
                            className: "text-[18px] font-bold text-[var(--theme-text)]",
                            children: [M + 1, "."],
                          }),
                          f.jsxs("div", {
                            className:
                              "flex items-center justify-center gap-3 flex-wrap",
                            children: [
                              f.jsx(MS, { part: H.part1 }),
                              f.jsx("span", {
                                className:
                                  "text-2xl font-bold text-[var(--theme-muted-light)] select-none",
                                children: "+",
                              }),
                              f.jsx(MS, { part: H.part2 }),
                              f.jsx("span", {
                                className: "text-xl text-[var(--theme-muted-light)] select-none",
                                children: "→",
                              }),
                            ],
                          }),
                          f.jsxs("div", {
                            className:
                              "flex flex-row items-center w-full mt-3 gap-2",
                            children: [
                              f.jsx("input", {
                                type: "text",
                                value: b[Q] || "",
                                onChange: (C) =>
                                  w((Z) => ({ ...Z, [Q]: C.target.value })),
                                disabled: _,
                                className: `flex-1 min-w-0 bg-transparent outline-none border-b-2 border-dotted text-[18px] py-1 text-center
                        ${_ ? (J ? "border-[var(--theme-success-border)] text-[var(--theme-success)] font-bold" : "border-[var(--theme-error-border)] text-[var(--theme-error)] font-bold") : "border-[var(--theme-muted)] focus:border-[var(--theme-color-active)]"}`,
                              }),
                              f.jsx(rn, { answer: H.answer, visible: _ && !J }),
                            ],
                          }),
                        ],
                      },
                      Q,
                    );
                  }),
                }),
              ],
            }),
          }),
          f.jsx(it, {
            score: G,
            totalQuestions: X,
            submitted: _,
            currentPage: A,
            totalPages: Y,
            isFirstPage: A === 0,
            isLastPage: A === Y - 1,
            onPrevPage: () => T((H) => Math.max(0, H - 1)),
            onNextPage: () => T((H) => Math.min(Y - 1, H + 1)),
            onCheck: () => U(!0),
            checkDisabled: !K || _,
            onReset: F,
            idPrefix: "compound-nouns-pictures",
          }),
        ],
      });
    },
    Kb = 7;

export default oN;
