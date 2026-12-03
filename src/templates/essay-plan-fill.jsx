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
const Jb = 5;

const kA = () => {
      const g = window.QUIZ_DATA,
        {
          titlePrefix: d,
          title: p,
          image: v,
          wordBank: b = [],
          questions: w = [],
        } = g?.essay_plan_fill || {},
        [_, U] = k.useState({}),
        [A, T] = k.useState(!1),
        [X, Y] = k.useState(0),
        z = Math.ceil(w.length / Jb),
        N = X * Jb,
        G = w.slice(N, N + Jb),
        K = (Q) => {
          if (A) return;
          const j = w.find((J) => !_[J.id]);
          j && U((J) => ({ ...J, [j.id]: Q }));
        },
        F = (Q, j) => {
          A || U((J) => ({ ...J, [Q]: j }));
        },
        H = w.filter(
          (Q) => _[Q.id]?.toLowerCase() === Q.answer.toLowerCase(),
        ).length,
        L = G.every((Q) => _[Q.id]),
        M = () => {
          (U({}), T(!1), Y(0));
        };
      return f.jsxs("div", {
        className: "h-screen flex flex-col bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif] overflow-hidden",
        children: [
          f.jsx("div", {
            className: "flex-1 px-4 sm:px-6 py-4 sm:py-6",
            children: f.jsxs("div", {
              className: "max-w-7xl mx-auto",
              children: [
                f.jsx(TemplateHeader, {
                  titlePrefix: d || g?.titlePrefix,
                  title: p,
                }),
                b.length > 0 &&
                  f.jsx(WordBank, {
                    words: b,
                    className: "mb-6",
                    disabled: A,
                    usedWords: Object.values(_).filter(Boolean),
                    onWordClick: K,
                  }),
                f.jsxs("div", {
                  className: "grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10",
                  children: [
                    v &&
                      f.jsx("div", {
                        className:
                          "flex justify-center items-start order-1 lg:order-2",
                        children: f.jsx("img", {
                          src: v,
                          className: `\r
                                    w-full\r
                                    max-w-[420px]\r
                                    lg:max-w-[500px]\r
                                    max-h-[60vh]\r
                                    object-contain\r
                                    `,
                        }),
                      }),
                    f.jsx("div", {
                      className:
                        "space-y-5 sm:space-y-6 text-[14px] sm:text-[16px] lg:text-[18px] order-2 lg:order-1",
                      children: G.map((Q) =>
                        f.jsxs(
                          "div",
                          {
                            className: "leading-relaxed",
                            children: [
                              Q.textBefore,
                              f.jsxs("div", {
                                className: "inline-flex items-center",
                                children: [
                                  f.jsx("input", {
                                    type: "text",
                                    value: _[Q.id] || "",
                                    onChange: (j) => F(Q.id, j.target.value),
                                    disabled: A,
                                    className: `
                        mx-2
                        w-[80px] sm:w-[100px] lg:w-[120px]
                        border-b-2 border-dotted
                        bg-transparent outline-none
                        text-center font-bold
                        text-[14px] sm:text-[16px] lg:text-[18px]
                        ${A ? (_[Q.id]?.trim().toLowerCase() === Q.answer.toLowerCase() ? "border-[var(--theme-success-border)] text-[var(--theme-success)]" : "border-[var(--theme-error-border)] text-[var(--theme-error)]") : "border-[var(--theme-border-strong)] focus:border-[var(--theme-primary-border)]"}
                        `,
                                  }),
                                  f.jsx(rn, {
                                    answer: Q.answer,
                                    visible:
                                      A &&
                                      _[Q.id]?.trim().toLowerCase() !==
                                        Q.answer.toLowerCase(),
                                  }),
                                ],
                              }),
                              Q.textAfter,
                            ],
                          },
                          Q.id,
                        ),
                      ),
                    }),
                  ],
                }),
              ],
            }),
          }),
          f.jsx(it, {
            score: H,
            totalQuestions: w.length,
            submitted: A,
            currentPage: X,
            totalPages: z,
            isFirstPage: X === 0,
            isLastPage: X === z - 1,
            onPrevPage: () => Y((Q) => Math.max(0, Q - 1)),
            onNextPage: () => Y((Q) => Math.min(z - 1, Q + 1)),
            onCheck: () => T(!0),
            checkDisabled: !L || A,
            onReset: M,
            idPrefix: "essay-plan",
          }),
        ],
      });
    },
    AS = 135,
    JA = 1,
    $A = 3;

export default kA;
