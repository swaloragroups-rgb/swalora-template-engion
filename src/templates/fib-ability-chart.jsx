import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const kb = 3;

const qA = () => {
      const g = window.QUIZ_DATA,
        {
          titlePrefix: d,
          title: p,
          chartImage: v,
          questions: b = [],
        } = g?.ability_chart_fill || {},
        [w, _] = k.useState({}),
        [U, A] = k.useState(!1),
        [T, X] = k.useState(0),
        Y = b.length,
        z = Math.max(1, Math.ceil(Y / kb)),
        N = T * kb,
        G = b.slice(N, N + kb),
        K = T === 0,
        F = T === z - 1,
        H = (j, J) => {
          U || _((C) => ({ ...C, [j]: J }));
        },
        L = b.filter(
          (j) => w[j.id]?.toLowerCase() === j.answer.toLowerCase(),
        ).length,
        M = b.every((j) => w[j.id]),
        Q = () => {
          (_({}), A(!1), X(0));
        };
      return f.jsxs("div", {
        className:
          "h-screen w-full max-w-[100vw] flex flex-col bg-[var(--theme-bgcolor)] overflow-hidden overflow-x-hidden",
        children: [
          f.jsx("div", {
            className: "flex-1 overflow-hidden px-4 sm:px-6 pt-6 pb-2",
            children: f.jsxs("div", {
              className: "max-w-5xl mx-auto w-full overflow-hidden",
              children: [
                f.jsxs("div", {
                  className: "flex items-center gap-3 mb-6",
                  children: [
                    f.jsx("div", {
                      className:
                        "bg-[var(--theme-color)] text-[var(--theme-on-primary)] font-bold w-8 h-8 flex items-center justify-center rounded-full shrink-0",
                      children: d,
                    }),
                    f.jsx("h2", {
                      className:
                        "text-[18px] sm:text-[22px] font-bold text-[var(--theme-text)] break-words",
                      children: p,
                    }),
                  ],
                }),
                v &&
                  f.jsx("div", {
                    className:
                      "flex justify-center mb-6 w-full overflow-hidden",
                    children: f.jsx("div", {
                      className:
                        "w-[400px] h-[400px] flex items-center justify-center overflow-hidden rounded shadow",
                      children: f.jsx("img", {
                        src: v,
                        className: "max-w-full max-h-full object-contain",
                        alt: "ability chart",
                      }),
                    }),
                  }),
                f.jsx("div", {
                  className: "space-y-4",
                  children: G.map((j) =>
                    f.jsxs(
                      "div",
                      {
                        className:
                          "text-[16px] sm:text-[18px] flex flex-wrap items-center gap-1",
                        children: [
                          f.jsxs("span", {
                            className: "mr-1 font-semibold shrink-0",
                            children: [j.id, "."],
                          }),
                          f.jsx("span", {
                            className: "break-words",
                            children: j.textBefore,
                          }),
                          f.jsx("input", {
                            type: "text",
                            value: w[j.id] || "",
                            onChange: (J) => H(j.id, J.target.value),
                            disabled: U,
                            className: `mx-1 w-[100px] sm:w-[120px] text-center bg-transparent outline-none border-b-2 border-dotted
                    ${U ? (w[j.id]?.toLowerCase() === j.answer.toLowerCase() ? "border-[var(--theme-success-border)] text-[var(--theme-success)] font-bold" : "border-[var(--theme-error-border)] text-[var(--theme-error)] font-bold") : "border-[var(--theme-muted)] focus:border-[var(--theme-color-active)]"}`,
                          }),
                          f.jsx("span", {
                            className: "break-words",
                            children: j.textAfter,
                          }),
                          f.jsx(rn, {
                            answer: j.answer,
                            visible:
                              U &&
                              w[j.id]?.toLowerCase() !== j.answer.toLowerCase(),
                          }),
                        ],
                      },
                      j.id,
                    ),
                  ),
                }),
              ],
            }),
          }),
          f.jsx(it, {
            score: L,
            totalQuestions: Y,
            submitted: U,
            currentPage: T,
            totalPages: z,
            isFirstPage: K,
            isLastPage: F,
            onPrevPage: () => X((j) => Math.max(0, j - 1)),
            onNextPage: () => X((j) => Math.min(z - 1, j + 1)),
            onCheck: () => A(!0),
            checkDisabled: !M || U,
            onReset: Q,
            idPrefix: "ability-chart",
          }),
        ],
      });
    },
    Jb = 5;

export default qA;
