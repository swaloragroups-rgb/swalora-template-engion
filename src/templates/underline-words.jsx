import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const Kb = 7;

const cN = () => {
      const g = window.QUIZ_DATA,
        d = g.underline_words,
        p = d?.title || g.title || "",
        v = d?.titlePrefix || g.titlePrefix || "",
        b = d?.questions || [],
        [w, _] = k.useState(0),
        [U, A] = k.useState({}),
        [T, X] = k.useState(!1),
        Y = b.length,
        z = Math.ceil(Y / Kb),
        N = w * Kb,
        G = b.slice(N, N + Kb),
        K = w === 0,
        F = w === z - 1,
        H = (j, J) => {
          T || A((C) => ({ ...C, [j]: J }));
        },
        L = () => {
          (A({}), X(!1), _(0));
        },
        M = b.reduce((j, J, C) => {
          const Z = (U[C] || "").trim().toLowerCase(),
            W = J.correctAnswer.trim().toLowerCase();
          return j + (Z === W ? 1 : 0);
        }, 0),
        Q = b.every((j, J) => (U[J] || "").trim().length > 0);
      return f.jsxs("div", {
        className: "w-full h-screen flex flex-col bg-[var(--theme-bgcolor)]",
        children: [
          f.jsx("div", {
            className: "flex-1 flex flex-col px-4 py-8 overflow-y-auto",
            children: f.jsxs("div", {
              className: "max-w-[860px] mx-auto w-full",
              children: [
                f.jsxs("div", {
                  className: "flex items-center gap-3 mb-10",
                  children: [
                    v &&
                      f.jsx("span", {
                        className:
                          "bg-[var(--theme-color)] text-[var(--theme-on-primary)] italic font-bold text-xl px-3 py-1 rounded-sm shadow-sm",
                        children: v,
                      }),
                    f.jsx("h2", {
                      className: "text-[var(--theme-text)] font-bold text-[22px]",
                      children: p,
                    }),
                  ],
                }),
                f.jsx("div", {
                  className: "flex flex-col gap-6",
                  children: G.map((j, J) => {
                    const C = N + J,
                      Z = j.sentence.split(" "),
                      W = U[C] || "",
                      ae =
                        T &&
                        W.trim().toLowerCase() ===
                          j.correctAnswer.trim().toLowerCase(),
                      re = T && !ae;
                    return f.jsxs(
                      "div",
                      {
                        className: "flex flex-wrap items-center gap-4 md:gap-8",
                        children: [
                          f.jsx("div", {
                            className:
                              "bg-[var(--theme-primary)] text-[var(--theme-text-strong)] w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg shrink-0",
                            children: C + 1,
                          }),
                          f.jsx("div", {
                            className:
                              "flex flex-wrap items-center bg-[var(--theme-surface)] rounded-full px-4 py-2 flex-1 min-w-[250px]",
                            children: Z.map((xe, de) => {
                              const Le =
                                xe.replace(/[.,!?]/g, "") === j.underlinedWord;
                              let oe = "text-[var(--theme-text)] text-[18px]";
                              return (
                                Le &&
                                  (T
                                    ? (oe =
                                        "underline decoration-[var(--theme-error)] decoration-[3px] underline-offset-4 text-[var(--theme-error)] font-bold text-[18px]")
                                    : (oe =
                                        "underline decoration-[var(--theme-error)] decoration-[3px] underline-offset-4 font-bold text-[18px]")),
                                f.jsx(
                                  "span",
                                  { className: `mr-1.5 ${oe}`, children: xe },
                                  de,
                                )
                              );
                            }),
                          }),
                          f.jsxs("div", {
                            className: "flex items-center gap-2",
                            children: [
                              f.jsx("input", {
                                type: "text",
                                value: W,
                                onChange: (xe) => H(C, xe.target.value),
                                disabled: T,
                                placeholder: "Rewrite...",
                                className: `border-2 rounded-lg px-3 py-1.5 text-[16px] w-[160px] outline-none transition-all
                                                ${T ? (ae ? "border-[var(--theme-success-border)] bg-[var(--theme-success-soft)] text-[var(--theme-success)] font-semibold" : "border-[var(--theme-error-border)] bg-[var(--theme-error-soft)] text-[var(--theme-error)]") : "border-[var(--theme-border-strong)] focus:border-[var(--theme-primary)] bg-[var(--theme-bgcolor)]"}`,
                              }),
                              f.jsx(rn, {
                                answer: j.correctAnswer,
                                visible: T && re,
                              }),
                              T &&
                                ae &&
                                f.jsx("span", {
                                  className: "text-[var(--theme-success)] font-bold text-lg",
                                  children: "✔",
                                }),
                            ],
                          }),
                        ],
                      },
                      C,
                    );
                  }),
                }),
              ],
            }),
          }),
          f.jsx(it, {
            score: M,
            totalQuestions: Y,
            submitted: T,
            currentPage: w,
            totalPages: z,
            isFirstPage: K,
            isLastPage: F,
            onPrevPage: () => _((j) => j - 1),
            onNextPage: () => _((j) => j + 1),
            onCheck: () => X(!0),
            checkDisabled: !Q || T,
            onReset: L,
            idPrefix: "uw",
          }),
        ],
      });
    },
    Ib = 6;

export default cN;
