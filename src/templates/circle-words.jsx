import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const Gb = 6;

const _A = () => {
      const g = window.QUIZ_DATA,
        d = g.circle_words.questions,
        [p, v] = k.useState(Array(d.length).fill(-1)),
        [b, w] = k.useState(!1),
        [_, U] = k.useState(0),
        [A, T] = k.useState(null),
        X = d.length,
        Y = Math.ceil(X / Gb),
        z = _ * Gb,
        N = d.slice(z, z + Gb),
        G = p.filter((j, J) => j === d[J].correctIndex).length,
        K = p.every((j) => j !== -1),
        F = _ === Y - 1,
        H = _ === 0,
        L = () => {
          (v(Array(d.length).fill(-1)), w(!1), U(0), T(null));
        },
        M = (j, J) => {
          const C = p[j] === J,
            Z = J === d[j].correctIndex,
            W =
              "w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-200";
          return b
            ? Z
              ? `${W} border-[var(--theme-success-border)] bg-[var(--theme-success)]`
              : C && !Z
                ? `${W} border-[var(--theme-error-border)] bg-[var(--theme-error)]`
                : `${W} border-[var(--theme-border-strong)] bg-transparent`
            : C
              ? `${W} border-[var(--theme-color-active)] bg-[var(--theme-color-active)]`
              : `${W} border-[var(--theme-border-strong)] bg-transparent`;
        },
        Q = (j) => {
          const J = A === j,
            C =
              "grid grid-cols-[40px_repeat(4,1fr)] items-center px-4 py-2.5 border-b border-[var(--theme-border)] transition-all duration-200 rounded-sm";
          if (b) {
            const Z = p[j] === d[j].correctIndex;
            return p[j] === -1
              ? `${C} cursor-default`
              : `${C} cursor-default ${Z ? "bg-[var(--theme-success)]/5" : "bg-[var(--theme-error)]/5"}`;
          }
          return J
            ? `${C} cursor-pointer outline-2 outline-[var(--theme-color)] -outline-offset-2 bg-[var(--theme-bgcolor)]`
            : `${C} cursor-pointer`;
        };
      return f.jsxs("div", {
        id: "circle-words-root",
        className:
          "w-full h-screen overflow-hidden flex flex-col bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif]",
        children: [
          f.jsx("div", {
            className: "flex-1 flex flex-col justify-center px-4 py-4",
            children: f.jsxs("div", {
              className: "max-w-[860px] mx-auto w-full flex flex-col",
              children: [
                f.jsx("p", {
                  className:
                    "text-[var(--theme-color)] font-semibold text-2xl mb-3",
                  children: f.jsxs(f.Fragment, { children: [(window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA.titlePrefix }), g.title] }),
                }),
                f.jsx("div", {
                  className: "bg-[var(--theme-bgcolor)] rounded-lg shadow-sm overflow-hidden",
                  children: N.map((j, J) => {
                    const C = z + J;
                    return f.jsxs(
                      "div",
                      {
                        className: Q(C),
                        onClick: () => !b && T(C),
                        children: [
                          f.jsxs("span", {
                            className: "text-[var(--theme-muted)] text-sm font-semibold",
                            children: [C + 1, "."],
                          }),
                          j.options.map((Z, W) =>
                            f.jsxs(
                              "label",
                              {
                                className: `flex items-center gap-2 py-1 select-none
                        ${b ? "cursor-default" : "cursor-pointer"}`,
                                onClick: (ae) => {
                                  if ((ae.stopPropagation(), !b)) {
                                    const re = [...p];
                                    ((re[C] = W), v(re), T(C));
                                  }
                                },
                                children: [
                                  f.jsx("span", {
                                    className: M(C, W),
                                    children:
                                      (p[C] === W ||
                                        (b && W === j.correctIndex)) &&
                                      f.jsx("span", {
                                        className:
                                          "w-[7px] h-[7px] rounded-full bg-[var(--theme-bgcolor)]",
                                      }),
                                  }),
                                  f.jsx("span", {
                                    className: `text-[var(--theme-color)] text-sm
                          ${b && W === j.correctIndex ? "font-semibold" : "font-normal"}`,
                                    children: Z,
                                  }),
                                ],
                              },
                              W,
                            ),
                          ),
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
            score: G,
            totalQuestions: X,
            submitted: b,
            currentPage: _,
            totalPages: Y,
            isFirstPage: H,
            isLastPage: F,
            onPrevPage: () => U((j) => j - 1),
            onNextPage: () => U((j) => j + 1),
            onCheck: () => w(!0),
            checkDisabled: !K || b,
            onReset: L,
            idPrefix: "cw",
          }),
        ],
      });
    };

export default _A;
