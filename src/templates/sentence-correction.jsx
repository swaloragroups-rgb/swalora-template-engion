import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const qb = 5;

const ZA = () => {
      const g = window.QUIZ_DATA,
        {
          titlePrefix: d,
          title: p,
          questions: v = [],
        } = g?.sentence_correction || {},
        [b, w] = k.useState({}),
        [_, U] = k.useState(!1),
        [A, T] = k.useState(0);
      if (!v.length) return null;
      const X = v.length,
        Y = Math.max(1, Math.ceil(X / qb)),
        z = A * qb,
        N = v.slice(z, z + qb),
        G = v.reduce((H, L, M) => {
          const Q = `q_${L.id}_${M}`;
          return (
            H + (b[Q]?.trim().toLowerCase() === L.answer.toLowerCase() ? 1 : 0)
          );
        }, 0),
        K = v.every((H, L) => b[`q_${H.id}_${L}`]),
        F = () => {
          (w({}), U(!1), T(0));
        };
      return f.jsxs("div", {
        className: "min-h-screen flex flex-col bg-[var(--theme-bgcolor)]",
        children: [
          f.jsx("div", {
            className: "flex-1 px-4 md:px-16 pt-6 overflow-y-auto",
            children: f.jsxs("div", {
              className: "max-w-5xl mx-auto",
              children: [
                f.jsxs("div", {
                  className: "flex items-center gap-3 mb-6",
                  children: [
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
                  className: "space-y-8 pb-20",
                  children: N.map((H, L) => {
                    const M = z + L,
                      Q = `q_${H.id}_${M}`,
                      j = b[Q]?.trim().toLowerCase() === H.answer.toLowerCase();
                    return f.jsxs(
                      "div",
                      {
                        children: [
                          f.jsxs("p", {
                            className: "text-[18px] mb-2 leading-relaxed",
                            children: [
                              f.jsxs("b", {
                                className: "mr-1",
                                children: [M + 1, "."],
                              }),
                              " ",
                              H.sentence,
                            ],
                          }),
                          f.jsxs("div", {
                            className:
                              "flex flex-row items-center w-full gap-2",
                            children: [
                              f.jsx("input", {
                                type: "text",
                                value: b[Q] || "",
                                onChange: (J) =>
                                  w((C) => ({ ...C, [Q]: J.target.value })),
                                disabled: _,
                                className: `flex-1 bg-transparent outline-none border-b-2 border-dotted text-[18px] py-1
                                ${_ ? (j ? "border-[var(--theme-success-border)] text-[var(--theme-success)] font-bold" : "border-[var(--theme-error-border)] text-[var(--theme-error)] font-bold") : "border-[var(--theme-muted)] focus:border-[var(--theme-color-active)]"}`,
                              }),
                              f.jsx(rn, { answer: H.answer, visible: _ && !j }),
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
            idPrefix: "sentence-correction",
          }),
        ],
      });
    },
    kb = 3;

export default ZA;
