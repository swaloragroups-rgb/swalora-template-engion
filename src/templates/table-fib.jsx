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

function BA() {
    const { wordBank: g, categories: d, title: p } = window.QUIZ_DATA.fib_with_table,
      v = d.reduce((G, K) => G + K.answers.length, 0),
      [b, w] = k.useState({}),
      [_, U] = k.useState(0),
      [A, T] = k.useState(!1),
      X = (G, K, F) => {
        w((H) => {
          const L = [...(H[G] || [])];
          return ((L[K] = F.toLowerCase()), { ...H, [G]: L });
        });
      },
      Y = () => {
        let G = 0;
        (d.forEach((K) => {
          const F = b[K.title] || [];
          K.answers.forEach((H, L) => {
            F[L]?.toLowerCase() === H.toLowerCase() && G++;
          });
        }),
          U(G),
          T(!0));
      },
      z = () => {
        (w({}), U(0), T(!1));
      },
      N = A || Object.values(b).every((G) => G.every((K) => !K?.trim()));
    return f.jsxs("div", {
      className: "min-h-screen bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif] p-6 pb-28",
      children: [
        f.jsx("div", {
          className: "max-w-5xl mx-auto",
          children: f.jsx(TemplateHeader, {
            titlePrefix: window.QUIZ_DATA?.fib_with_table?.titlePrefix || window.QUIZ_DATA?.titlePrefix,
            title: p,
          }),
        }),
        g?.length > 0 &&
          f.jsx("div", {
            className: "max-w-5xl mx-auto mb-6",
            children: f.jsx(WordBank, {
              words: g,
              disabled: A,
              usedWords: Object.values(b).flat().filter(Boolean),
              onWordClick: (G) => {
                if (A) return;
                const K = d[0]?.answers.length || 0;
                for (let F = 0; F < K; F++) {
                  for (const H of d) {
                    if (!b[H.title]?.[F]?.trim()) {
                      X(H.title, F, G);
                      return;
                    }
                  }
                }
              },
            }),
          }),
        f.jsx("div", {
          className:
            "bg-[var(--theme-bgcolor)] rounded-2xl shadow-lg border border-[var(--theme-border)] overflow-hidden max-w-5xl mx-auto",
          children: f.jsxs("table", {
            className: "w-full text-center border-collapse",
            children: [
              f.jsx("thead", {
                className: "bg-[var(--theme-color)] text-[var(--theme-on-primary)]",
                children: f.jsx("tr", {
                  children: d.map((G) =>
                    f.jsx(
                      "th",
                      { className: "p-4 font-semibold", children: G.title },
                      G.title,
                    ),
                  ),
                }),
              }),
              f.jsx("tbody", {
                children: Array.from({ length: d[0]?.answers.length || 0 }).map(
                  (G, K) =>
                    f.jsx(
                      "tr",
                      {
                        className: "border-t",
                        children: d.map((F) =>
                          f.jsx(
                            "td",
                            {
                              className: "p-4",
                              children: f.jsxs("div", {
                                className:
                                  "flex flex-row items-center justify-center gap-1",
                                children: [
                                  f.jsx("input", {
                                    type: "text",
                                    className: `w-28 border-b-2 text-center py-1 focus:outline-none transition font-bold
                          ${A ? (b[F.title]?.[K]?.toLowerCase() === F.answers[K].toLowerCase() ? "border-[var(--theme-success-border)] bg-[var(--theme-success-soft)] text-[var(--theme-success)] font-bold" : "border-[var(--theme-error-border)] bg-[var(--theme-error-soft)] text-[var(--theme-error)] font-bold") : "border-[var(--theme-color)]/60 focus:border-[var(--theme-color-active)]"}
                        `,
                                    value: b[F.title]?.[K] || "",
                                    onChange: (H) =>
                                      X(F.title, K, H.target.value),
                                    disabled: A,
                                  }),
                                  f.jsx(rn, {
                                    answer: F.answers[K],
                                    visible:
                                      A &&
                                      b[F.title]?.[K]?.toLowerCase() !==
                                        F.answers[K].toLowerCase(),
                                  }),
                                ],
                              }),
                            },
                            F.title,
                          ),
                        ),
                      },
                      K,
                    ),
                ),
              }),
            ],
          }),
        }),
        f.jsx(it, {
          score: _,
          totalQuestions: v,
          submitted: A,
          currentPage: 0,
          totalPages: 1,
          isFirstPage: !0,
          isLastPage: !0,
          onPrevPage: () => {},
          onNextPage: () => {},
          onCheck: Y,
          checkDisabled: N,
          checkLabel: "Submit",
          onReset: z,
          idPrefix: "table-fib",
        }),
      ],
    });
  };

export default BA;
