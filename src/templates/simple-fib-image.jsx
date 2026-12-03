import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";
import TemplateHeader from "../components/TemplateHeader.tsx";
import WordBank from "../components/WordBank.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const Xb = 4;

const QA = () => {
      const g = window.QUIZ_DATA,
        {
          title: d,
          titlePrefix: p,
          questions: v = [],
          wordBox: b = [],
        } = g.Fib_Simple_Image || {},
        [w, _] = k.useState({}),
        [U, A] = k.useState(!1),
        [T, X] = k.useState(0),
        Y = Math.ceil(v.length / Xb),
        z = T * Xb,
        N = v.slice(z, z + Xb),
        G = (M) => {
          if (U) return;
          const Q = v.find((j) => !w[j.id]);
          Q && _((j) => ({ ...j, [Q.id]: M }));
        },
        K = (M, Q) => {
          U || _((j) => ({ ...j, [M]: Q }));
        },
        F = v.filter(
          (M) =>
            w[M.id]?.toLowerCase().trim() === M.answer.toLowerCase().trim(),
        ).length,
        H = v.every((M) => w[M.id]),
        L = () => {
          (_({}), A(!1), X(0));
        };
      return f.jsxs("div", {
        className: "min-h-screen flex flex-col bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif]",
        children: [
          f.jsx("div", {
            className: "flex-1 px-4 md:px-6 pt-6 overflow-y-auto",
            children: f.jsxs("div", {
              className: "max-w-6xl mx-auto",
              children: [
                f.jsx(TemplateHeader, {
                  titlePrefix: p || g?.titlePrefix,
                  title: d,
                }),
                b.length > 0 &&
                  f.jsx(WordBank, {
                    words: b,
                    className: "mb-6",
                    disabled: U,
                    usedWords: Object.values(w).filter(Boolean),
                    onWordClick: G,
                  }),
                f.jsx("div", {
                  className:
                    "grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 lg:gap-10 pb-20",
                  children: N.map((M) =>
                    f.jsxs(
                      "div",
                      {
                        className: "flex flex-col items-center",
                        children: [
                          f.jsx("div", {
                            className:
                              "w-full max-w-[320px] rounded-2xl bg-[var(--theme-bgcolor)] border border-[var(--theme-border)] shadow-sm p-3 mb-3 flex items-center justify-center",
                            children: f.jsx("img", {
                              src: M.image,
                              alt: `Question ${M.id}`,
                              className:
                                "w-full h-auto max-h-[220px] object-contain rounded-xl",
                            }),
                          }),
                          f.jsxs("div", {
                            className:
                              "flex flex-wrap items-center justify-center gap-2 text-center",
                            children: [
                              f.jsxs("span", {
                                className: "font-semibold",
                                children: [M.id, "."],
                              }),
                              M.scrambled &&
                                f.jsxs("span", {
                                  className: "text-[16px] text-[var(--theme-muted)] italic",
                                  children: ["(", M.scrambled, ")"],
                                }),
                              f.jsxs("div", {
                                className: "inline-flex items-center",
                                children: [
                                  f.jsx("input", {
                                    type: "text",
                                    value: w[M.id] || "",
                                    onChange: (Q) => K(M.id, Q.target.value),
                                    disabled: U,
                                    className: `w-[150px] bg-transparent outline-none border-b-2 border-dotted text-center text-[18px]
                      ${U ? (w[M.id]?.toLowerCase().trim() === M.answer.toLowerCase().trim() ? "border-[var(--theme-success-border)] text-[var(--theme-success)] font-bold" : "border-[var(--theme-error-border)] text-[var(--theme-error)] font-bold") : "border-[var(--theme-muted)] focus:border-[var(--theme-color-active)]"}`,
                                  }),
                                  f.jsx(rn, {
                                    answer: M.answer,
                                    visible:
                                      U &&
                                      w[M.id]?.toLowerCase().trim() !==
                                        M.answer.toLowerCase().trim(),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      },
                      M.id,
                    ),
                  ),
                }),
              ],
            }),
          }),
          f.jsx(it, {
            score: F,
            totalQuestions: v.length,
            submitted: U,
            currentPage: T,
            totalPages: Y,
            isFirstPage: T === 0,
            isLastPage: T === Y - 1,
            onPrevPage: () => X((M) => Math.max(0, M - 1)),
            onNextPage: () => X((M) => Math.min(Y - 1, M + 1)),
            onCheck: () => A(!0),
            checkDisabled: !H || U,
            onReset: L,
            idPrefix: "label-pictures",
          }),
        ],
      });
    };

export default QA;
