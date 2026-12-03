import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const Fb = 3;

const yN = () => {
      const g = window.QUIZ_DATA,
        {
          title: d,
          passages: p,
          questions: v = [],
        } = g?.sleep_debate_phrasal_verbs || {},
        [b, w] = k.useState({}),
        [_, U] = k.useState(!1),
        [A, T] = k.useState(0),
        X = Math.ceil(p.length / Fb),
        Y = A * Fb,
        z = p.slice(Y, Y + Fb),
        N = (H, L) => {
          _ || w((M) => ({ ...M, [H]: L }));
        },
        G = p.filter((H, L) => b[L] === H.correct).length,
        K = p.every((H, L) => b[L]),
        F = () => {
          (w({}), U(!1), T(0));
        };
      return f.jsxs("div", {
        className: "h-screen flex flex-col bg-[var(--theme-surface)] overflow-hidden",
        children: [
          f.jsx("h1", {
            className: "text-[28px] md:text-[32px] font-bold ml-4 mt-4",
            children: f.jsxs(f.Fragment, { children: [((window.QUIZ_DATA?.sleep_debate_phrasal_verbs?.titlePrefix || window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA?.sleep_debate_phrasal_verbs?.titlePrefix || window.QUIZ_DATA?.titlePrefix })), v] }),
          }),
          f.jsx("div", {
            className: "flex-1 flex items-center justify-center px-4",
            children: f.jsxs("div", {
              className: "w-full max-w-6xl",
              children: [
                f.jsx("h2", {
                  className:
                    "text-center text-[28px] md:text-[32px] font-bold text-[var(--theme-primary)] mb-8",
                  children: d,
                }),
                f.jsx(
                  "div",
                  {
                    className:
                      "space-y-6 text-[18px] md:text-[20px] leading-relaxed",
                    children: z.map((H, L) => {
                      const M = Y + L;
                      return f.jsxs(
                        "div",
                        {
                          className: "text-[var(--theme-text)]",
                          children: [
                            H.speaker &&
                              f.jsxs("span", {
                                className: "font-bold mr-2",
                                children: [H.speaker, ":"],
                              }),
                            H.textBefore &&
                              f.jsxs("span", { children: [H.textBefore, " "] }),
                            f.jsx("span", {
                              className:
                                "inline-flex items-center mx-2 bg-[var(--theme-bgcolor)] px-3 py-1 rounded shadow-sm",
                              children: H.options.map((Q, j) => {
                                const J = b[M] === Q,
                                  C = Q === H.correct;
                                return f.jsxs(
                                  "span",
                                  {
                                    className: "flex items-center",
                                    children: [
                                      f.jsx("span", {
                                        onClick: () => N(M, Q),
                                        className: `cursor-pointer px-1
                              ${_ ? (C ? "font-bold text-[var(--theme-success)]" : J ? "font-bold text-[var(--theme-error)]" : "") : J ? "font-bold text-[var(--theme-color)]" : ""}`,
                                        children: Q,
                                      }),
                                      j < H.options.length - 1 &&
                                        f.jsx("span", {
                                          className: "mx-1 font-semibold",
                                          children: "/",
                                        }),
                                    ],
                                  },
                                  Q,
                                );
                              }),
                            }),
                            H.textAfter &&
                              f.jsxs("span", { children: [" ", H.textAfter] }),
                          ],
                        },
                        M,
                      );
                    }),
                  },
                  A,
                ),
              ],
            }),
          }),
          f.jsx(it, {
            score: G,
            totalQuestions: p.length,
            submitted: _,
            currentPage: A,
            totalPages: X,
            isFirstPage: A === 0,
            isLastPage: A === X - 1,
            onPrevPage: () => T((H) => Math.max(0, H - 1)),
            onNextPage: () => T((H) => Math.min(X - 1, H + 1)),
            onCheck: () => U(!0),
            checkDisabled: !K || _,
            onReset: F,
            idPrefix: "sleep-debate",
          }),
        ],
      });
    };

export default yN;
