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

const VA = () => {
      const g = window.QUIZ_DATA || {},
        {
          title: d = "",
          storyTitle: p = "",
          wordBank: v = [],
          blanks: b = [],
          paragraphs: w = [],
        } = g.fib_word_bank || {},
        [_, U] = k.useState(Array(b.length || 0).fill("")),
        [A, T] = k.useState(!1),
        X = b.filter(
          (G, K) => _[K]?.toLowerCase() === G.answer?.toLowerCase(),
        ).length,
        Y = (G, K) => {
          if (A) return;
          const F = [..._];
          ((F[K] = G), U(F));
        },
        z = () => {
          (U(Array(b.length).fill("")), T(!1));
        },
        N = _.length > 0 && _.every((G) => G.trim() !== "");
      return f.jsxs("div", {
        className:
          "w-full min-h-screen flex flex-col bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif]",
        children: [
          f.jsxs("div", {
            className: "flex-1 px-4 sm:px-8 md:px-12 py-6 max-w-5xl w-full mx-auto",
            children: [
              d &&
                f.jsx(TemplateHeader, {
                  titlePrefix: window.QUIZ_DATA?.fib_word_bank?.titlePrefix || window.QUIZ_DATA?.titlePrefix,
                  title: d,
                }),
              v.length > 0 &&
                f.jsx(WordBank, {
                  words: v,
                  className: "mb-6",
                  disabled: A,
                  usedWords: _.filter(Boolean),
                  onWordClick: (G) => {
                    if (A) return;
                    const K = _.findIndex((F) => !F?.trim());
                    K !== -1 && Y(G, K);
                  },
                }),
              f.jsxs("div", {
                className:
                  "bg-[var(--theme-bgcolor)] border border-[var(--theme-border)] rounded-xl p-6 md:p-8 max-w-5xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed shadow-sm",
                children: [
                  p &&
                    f.jsx("h3", {
                      className:
                        "text-center font-bold text-xl md:text-2xl mb-4 text-[var(--theme-text-strong)]",
                      children: p,
                    }),
                  f.jsx("div", {
                    className: "flex flex-wrap gap-x-1 items-center",
                    children: w.map((G, K) => {
                      if (G.type === "text")
                        return f.jsx(
                          "span",
                          { className: "py-1", children: G.value },
                          K,
                        );
                      if (G.type === "blank") {
                        const F = G.blankIndex,
                          H =
                            _[F]?.toLowerCase() === b[F]?.answer?.toLowerCase();
                        return f.jsxs(
                          "span",
                          {
                            className: "flex items-center gap-1 py-1 px-1",
                            children: [
                              f.jsxs("span", {
                                className: "font-semibold text-[var(--theme-text-secondary)]",
                                children: ["(", F + 1, ")"],
                              }),
                              f.jsxs("div", {
                                className: "inline-flex items-center",
                                children: [
                                  f.jsx("input", {
                                    type: "text",
                                    value: _[F] || "",
                                    onChange: (L) => Y(L.target.value, F),
                                    className: `
                                                    w-20 sm:w-24 md:w-28
                                                    text-center
                                                    border-b-2
                                                    bg-transparent
                                                    outline-none font-bold
                                                    transition-colors
                                                    ${A ? (H ? "border-[var(--theme-success-border)] text-[var(--theme-success)]" : "border-[var(--theme-error-border)] text-[var(--theme-error)]") : "border-[var(--theme-muted)] focus:border-[var(--theme-color)]"}
                                                `,
                                  }),
                                  f.jsx(rn, {
                                    answer: b[F].answer,
                                    visible: A && !H,
                                  }),
                                ],
                              }),
                            ],
                          },
                          K,
                        );
                      }
                      return null;
                    }),
                  }),
                ],
              }),
            ],
          }),
          f.jsx(it, {
            score: X,
            totalQuestions: b.length,
            submitted: A,
            currentPage: 0,
            totalPages: 1,
            isFirstPage: !0,
            isLastPage: !0,
            onPrevPage: () => {},
            onNextPage: () => {},
            onCheck: () => T(!0),
            checkDisabled: !N || A,
            onReset: z,
            idPrefix: "fib-wordbank",
          }),
        ],
      });
    },
    Zb = 5;

export default VA;
