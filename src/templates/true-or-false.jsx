import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const Ib = 6;

const zS = (g) => {
      if (g.options && Array.isArray(g.options)) {
        const d = g.options.find((p) => p.isCorrect);
        if (d) return d.label;
      }
      return g.correctAnswer ? g.correctAnswer : "";
    },
    fN = (g) =>
      g.options && Array.isArray(g.options)
        ? g.options.map((d) => d.label)
        : ["True", "False"],
    dN = () => {
      const g = window.QUIZ_DATA,
        { title: d, questions: p } = g.true_or_false,
        [v, b] = k.useState(new Array(p.length).fill("")),
        [w, _] = k.useState(!1),
        [U, A] = k.useState(0),
        T = p.length,
        X = Math.ceil(T / Ib),
        Y = U * Ib,
        z = p.slice(Y, Y + Ib),
        N = v.reduce((M, Q, j) => {
          const J = zS(p[j]),
            C = Q.trim().toLowerCase() === J.toLowerCase();
          return M + (C ? 1 : 0);
        }, 0),
        G = v.every((M) => M.trim() !== ""),
        K = U === 0,
        F = U === X - 1,
        H = (M, Q) => {
          if (w) return;
          const j = [...v];
          ((j[M] = Q), b(j));
        },
        L = () => {
          (b(new Array(p.length).fill("")), _(!1), A(0));
        };
      return f.jsxs("div", {
        id: "true-or-false-root",
        className:
          "w-full h-screen overflow-hidden flex flex-col bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif]",
        children: [
          f.jsx("div", {
            className: "flex-1 flex flex-col justify-center px-4 py-6",
            children: f.jsxs("div", {
              className: "max-w-[860px] mx-auto w-full flex flex-col",
              children: [
                f.jsx("p", {
                  className:
                    "text-[var(--theme-color)] font-semibold text-[15px] mb-3",
                  children: f.jsxs(f.Fragment, { children: [((window.QUIZ_DATA?.true_or_false?.titlePrefix || window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA?.true_or_false?.titlePrefix || window.QUIZ_DATA?.titlePrefix })), d] }),
                }),
                f.jsx("div", {
                  className: "bg-[var(--theme-bgcolor)] rounded-lg shadow-sm overflow-hidden",
                  children: z.map((M, Q) => {
                    const j = Y + Q,
                      J = v[j],
                      C = zS(M),
                      Z = J.trim().toLowerCase() === C.toLowerCase(),
                      W = fN(M);
                    return f.jsxs(
                      "div",
                      {
                        className: `flex items-center justify-between px-4 py-3 border-b border-[var(--theme-border-subtle)] transition-all duration-200 gap-4
                            ${w ? (Z ? "bg-[var(--theme-success)]/5" : "bg-[var(--theme-error)]/5") : ""}
                                    `,
                        children: [
                          f.jsxs("div", {
                            className: "flex items-center gap-2 flex-1",
                            children: [
                              f.jsxs("span", {
                                className:
                                  "text-[var(--theme-muted-light)] text-sm font-semibold w-6 shrink-0",
                                children: [j + 1, "."],
                              }),
                              f.jsx("span", {
                                className:
                                  "text-[var(--theme-color)] text-[15px]",
                                children: M.statement,
                              }),
                            ],
                          }),
                          f.jsx("div", {
                            className: "flex items-center gap-2 shrink-0",
                            children: W.map((ae) => {
                              const re = J === ae,
                                xe = C === ae;
                              let de =
                                "px-4 py-1.5 rounded-md border-2 text-[13px] font-bold transition-all duration-200 cursor-pointer select-none";
                              return (
                                w
                                  ? re && Z && xe
                                    ? (de +=
                                        " border-[var(--theme-success-border)] bg-[var(--theme-success)] text-[var(--theme-on-primary)]")
                                    : re && !Z && !xe
                                      ? (de +=
                                          " border-[var(--theme-error-border)] bg-[var(--theme-error)] text-[var(--theme-on-primary)]")
                                      : !re && xe
                                        ? (de +=
                                            " border-[var(--theme-success-border)] bg-[var(--theme-success)]/10 text-[var(--theme-success)]")
                                        : (de +=
                                            " border-[var(--theme-border)] text-[var(--theme-muted-light)]")
                                  : re
                                    ? (de +=
                                        " border-[var(--theme-color)] bg-[var(--theme-color)] text-[var(--theme-on-primary)]")
                                    : (de +=
                                        " border-[var(--theme-border)] text-[var(--theme-muted-light)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"),
                                f.jsx(
                                  "button",
                                  {
                                    className: de,
                                    onClick: () => H(j, ae),
                                    disabled: w,
                                    children: ae,
                                  },
                                  ae,
                                )
                              );
                            }),
                          }),
                        ],
                      },
                      j,
                    );
                  }),
                }),
              ],
            }),
          }),
          f.jsx(it, {
            score: N,
            totalQuestions: T,
            submitted: w,
            currentPage: U,
            totalPages: X,
            isFirstPage: K,
            isLastPage: F,
            onPrevPage: () => A((M) => M - 1),
            onNextPage: () => A((M) => M + 1),
            onCheck: () => _(!0),
            checkDisabled: !G || w,
            onReset: L,
            idPrefix: "tof",
          }),
        ],
      });
    },
    Pb = 4;

export default dN;
