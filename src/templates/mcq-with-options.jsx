import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const Yb = 4;

const DA = () => {
      const g = window.QUIZ_DATA,
        d = g.mcq_with_options.questions,
        [p, v] = k.useState(Array(d.length).fill(-1)),
        [b, w] = k.useState(!1),
        [_, U] = k.useState(0),
        A = d.length,
        T = Math.ceil(A / Yb),
        X = _ * Yb,
        Y = d.slice(X, X + Yb),
        z = p.filter((M, Q) => M === d[Q].correctIndex).length,
        N = Y.every((M, Q) => p[X + Q] !== -1),
        G = _ === T - 1,
        K = _ === 0,
        F = () => {
          (v(Array(d.length).fill(-1)), w(!1), U(0));
        },
        H = (M, Q) => {
          const j = p[M] === Q,
            J = Q === d[M].correctIndex;
          return b
            ? J
              ? "border-[var(--theme-success-border)] bg-[var(--theme-success)]"
              : j && !J
                ? "border-[var(--theme-error-border)] bg-[var(--theme-error)]"
                : "border-[var(--theme-border-strong)] bg-transparent"
            : j
              ? "border-[var(--theme-color-active)] bg-[var(--theme-color-active)]"
              : "border-[var(--theme-border-strong)] bg-transparent";
        },
        L = (M) =>
          !b || p[M] === -1
            ? "border-l-[var(--theme-color-active)]"
            : p[M] === d[M].correctIndex
              ? "border-l-green-500"
              : "border-l-red-500";
      return f.jsxs("div", {
        id: "mcq-text-root",
        className:
          "w-full h-screen flex flex-col bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif]",
        children: [
          f.jsx("div", {
            className: "flex-1 overflow-y-auto px-4 py-8 hide-scrollbar",
            children: f.jsxs("div", {
              className: "max-w-3xl mx-auto w-full flex flex-col gap-4",
              children: [
                f.jsx("p", {
                  className:
                    "text-[var(--theme-color)] font-semibold text-[18px]",
                  children: f.jsxs(f.Fragment, { children: [(window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA.titlePrefix }), g.title] }),
                }),
                Y.map((M, Q) => {
                  const j = X + Q;
                  return f.jsxs(
                    "div",
                    {
                      className: `
                  bg-[var(--theme-bgcolor)] rounded-sm border-l-4 shadow-sm px-4 py-4
                  ${L(j)}
                `,
                      children: [
                        f.jsxs("p", {
                          className:
                            "text-[var(--theme-color)] font-semibold text-[18px] mb-3",
                          children: [j + 1, ". ", M.question],
                        }),
                        f.jsx("div", {
                          className: "grid grid-cols-2 gap-x-8 gap-y-2",
                          children: M.options.map((J, C) =>
                            f.jsxs(
                              "label",
                              {
                                className: `
                        flex items-center gap-2 py-1 select-none text-[17px]
                        ${b ? "cursor-default" : "cursor-pointer"}
                      `,
                                onClick: () => {
                                  b ||
                                    v((Z) => {
                                      const W = [...Z];
                                      return ((W[j] = C), W);
                                    });
                                },
                                children: [
                                  f.jsx("span", {
                                    className: `
                          w-[16px] h-[16px] rounded-full border-2
                          flex items-center justify-center shrink-0
                          transition-all duration-200
                          ${H(j, C)}
                        `,
                                    children:
                                      p[j] === C &&
                                      f.jsx("span", {
                                        className:
                                          "w-[7px] h-[7px] rounded-full bg-[var(--theme-bgcolor)]",
                                      }),
                                  }),
                                  f.jsx("span", {
                                    className:
                                      "text-[var(--theme-color)] text-[17px]",
                                    children: J,
                                  }),
                                ],
                              },
                              C,
                            ),
                          ),
                        }),
                      ],
                    },
                    j,
                  );
                }),
              ],
            }),
          }),
          f.jsx(it, {
            score: z,
            totalQuestions: A,
            submitted: b,
            currentPage: _,
            totalPages: T,
            isFirstPage: K,
            isLastPage: G,
            onPrevPage: () => U((M) => M - 1),
            onNextPage: () => U((M) => M + 1),
            onCheck: () => w(!0),
            checkDisabled: !N || b,
            onReset: F,
            idPrefix: "mcq",
          }),
        ],
      });
    };

export default DA;
