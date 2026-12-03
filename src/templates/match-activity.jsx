import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const ry = 4;

const sN = () => {
      const { title: g, backgroundImage: d, rightItems: p } = window.QUIZ_DATA.match_activity,
        v = p.length,
        [b, w] = k.useState({}),
        [_, U] = k.useState(!1),
        [A, T] = k.useState(0),
        X = Math.ceil(p.length / ry),
        Y = A * ry,
        z = Y + ry,
        N = p.slice(Y, z),
        G = (j, J) => {
          if (_) return;
          const C = J.slice(-1).toUpperCase();
          w((Z) => ({ ...Z, [j]: C }));
        },
        K = () => {
          U(!0);
        },
        F = () => {
          (w({}), U(!1), T(0));
        },
        H = () => {
          A > 0 && T(A - 1);
        },
        L = () => {
          A < X - 1 && T(A + 1);
        },
        M = p.reduce((j, J) => {
          const C = (b[J.letter] || "").toUpperCase(),
            Z = String(J.correctMatch).toUpperCase();
          return C === Z ? j + 1 : j;
        }, 0),
        Q = _;
      return f.jsx("div", {
        className: "h-screen flex flex-col bg-[var(--theme-bgcolor)] overflow-hidden",
        children: f.jsxs("div", {
          className:
            "flex-1 flex flex-col min-h-0 px-4 md:px-6 pt-4 md:pt-6 max-w-7xl mx-auto w-full",
          children: [
            f.jsxs("div", {
              className:
                "flex items-center gap-3 md:gap-4 mb-3 md:mb-4 shrink-0",
              children: [
                f.jsx("div", {
                  className:
                    "w-10 h-10 md:w-12 md:h-12 rounded-full bg-[var(--color-theme-active)] text-[var(--theme-on-primary)] flex items-center justify-center font-bold text-base md:text-lg shrink-0 shadow-md",
                  children: window.QUIZ_DATA?.match_activity?.titlePrefix || window.QUIZ_DATA?.titlePrefix || "A1",
                }),
                f.jsx("h1", {
                  className:
                    "font-bold text-lg md:text-2xl text-[var(--color-theme)] truncate",
                  children: g,
                }),
              ],
            }),
            f.jsxs("div", {
              className: "flex-1 flex flex-row gap-4 md:gap-6 min-h-0",
              children: [
                f.jsx("div", {
                  className:
                    "w-[45%] shrink-0 flex items-center justify-center",
                  children: f.jsx("img", {
                    src: d,
                    alt: "match scene",
                    className:
                      "w-full h-full max-h-full object-contain rounded-xl shadow-sm border border-[var(--theme-border-subtle)]",
                  }),
                }),
                f.jsxs("div", {
                  className: "flex-1 flex flex-col min-h-0 overflow-y-auto",
                  children: [
                    X > 1 &&
                      f.jsx("div", {
                        className: "flex justify-center mb-3 shrink-0",
                        children: f.jsxs("span", {
                          className: "text-sm font-medium text-[var(--theme-text-secondary)]",
                          children: ["Page ", A + 1, " of ", X],
                        }),
                      }),
                    f.jsx("div", {
                      className:
                        "grid grid-cols-1 gap-3 md:gap-4 content-start",
                      children: N.map((j) => {
                        const J = b[j.letter] || "",
                          C =
                            _ &&
                            J.toUpperCase() ===
                              String(j.correctMatch).toUpperCase();
                        return f.jsxs(
                          "div",
                          {
                            className:
                              "flex items-center gap-2 md:gap-3 bg-[var(--theme-bgcolor)] px-3 py-2 rounded-xl border border-[var(--theme-border)] shadow-sm h-12 md:h-14 w-full",
                            children: [
                              f.jsxs("div", {
                                className: "flex flex-row items-center gap-1",
                                children: [
                                  f.jsx("div", {
                                    className: `w-12 md:w-14 h-10 md:h-12 flex items-center justify-center rounded-lg border-2 text-base md:text-xl font-bold bg-[var(--theme-bgcolor)] shrink-0
                                                ${_ ? (C ? "border-[var(--theme-success-border)] text-[var(--theme-success)]" : "border-[var(--theme-error-border)] text-[var(--theme-error)]") : "border-[var(--color-theme)]"}`,
                                    children: _
                                      ? J
                                      : f.jsx("input", {
                                          type: "text",
                                          maxLength: 1,
                                          value: J,
                                          onChange: (Z) =>
                                            G(j.letter, Z.target.value),
                                          className:
                                            "w-full h-full text-center outline-none bg-transparent uppercase font-bold",
                                          placeholder: "_",
                                        }),
                                  }),
                                  f.jsx(rn, {
                                    answer: String(j.correctMatch),
                                    visible: _ && !C,
                                  }),
                                ],
                              }),
                              f.jsxs("span", {
                                className:
                                  "flex-1 min-w-0 text-sm md:text-base font-medium text-[var(--theme-text)] truncate",
                                children: [
                                  f.jsxs("span", {
                                    className:
                                      "text-[var(--color-theme)] font-bold mr-1",
                                    children: [j.letter, "."],
                                  }),
                                  j.text,
                                ],
                              }),
                            ],
                          },
                          j.letter,
                        );
                      }),
                    }),
                    N.length < ry && f.jsx("div", { className: "flex-1" }),
                  ],
                }),
              ],
            }),
            f.jsx("div", {
              className: "mt-3 pt-3 border-t border-[var(--theme-border-strong)] shrink-0",
              children: f.jsx(it, {
                score: M,
                totalQuestions: v,
                submitted: _,
                currentPage: A,
                totalPages: X,
                isFirstPage: A === 0,
                isLastPage: A === X - 1,
                onPrevPage: H,
                onNextPage: L,
                onCheck: K,
                checkDisabled: Q,
                checkLabel: "Check",
                onReset: F,
                idPrefix: "match-activity",
              }),
            }),
          ],
        }),
      });
    },
    $b = 4;

export default sN;
