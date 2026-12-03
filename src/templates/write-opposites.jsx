import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const xN = ({ data: g }) => {
      const { title: d, questions: p } = g,
        v = 2,
        [b, w] = k.useState(0),
        _ = Math.ceil(p.length / v),
        [U, A] = k.useState({}),
        [T, X] = k.useState(!1),
        Y = (M, Q, j) => {
          T || A((J) => ({ ...J, [`${M}_${Q}`]: j }));
        },
        z = (M, Q, j) =>
          (U[`${M}_${Q}`] || "").trim().toLowerCase() === j.toLowerCase(),
        N = (M) => {
          let Q = !0;
          return (
            M.left.hasInput &&
              M.left.answer &&
              (z(M.id, "left", M.left.answer) || (Q = !1)),
            M.right.hasInput &&
              M.right.answer &&
              (z(M.id, "right", M.right.answer) || (Q = !1)),
            Q
          );
        },
        G = p.reduce((M, Q) => M + (N(Q) ? 1 : 0), 0),
        K = () => {
          (A({}), X(!1), w(0));
        },
        F = p.every((M) => {
          const Q = M.left.hasInput
              ? (U[`${M.id}_left`] || "").trim() !== ""
              : !0,
            j = M.right.hasInput
              ? (U[`${M.id}_right`] || "").trim() !== ""
              : !0;
          return Q && j;
        }),
        H = p.slice(b * v, (b + 1) * v),
        L = (M, Q, j) => {
          const { text: J, image: C, hasInput: Z, answer: W } = j,
            ae = U[`${M}_${Q}`] || "",
            re = Z && W ? z(M, Q, W) : !0;
          return f.jsxs("div", {
            className: "flex flex-col items-center gap-3",
            children: [
              f.jsx("div", {
                className:
                  "w-[120px] h-[120px] bg-[var(--theme-bgcolor)] rounded-xl p-2 shadow-sm border border-[var(--theme-border-subtle)] flex items-center justify-center",
                children: f.jsx("img", {
                  src: C,
                  alt: "Clue",
                  className: "max-w-full max-h-full object-contain",
                  onError: (xe) => {
                    xe.target.src = `https://placehold.co/120x120?text=${W || J}`;
                  },
                }),
              }),
              Z
                ? f.jsxs("div", {
                    className: "flex flex-col items-center",
                    children: [
                      f.jsx("input", {
                        type: "text",
                        value: ae,
                        onChange: (xe) => Y(M, Q, xe.target.value),
                        disabled: T,
                        className: `w-[120px] border-b-2 border-dotted text-center text-[20px] font-bold outline-none transition-all py-1
                ${T ? (re ? "text-[var(--theme-success)] border-[var(--theme-success-border)] bg-[var(--theme-success-soft)]" : "text-[var(--theme-error)] border-[var(--theme-error-border)] bg-[var(--theme-error)]") : "border-[var(--theme-primary-border)] focus:border-[var(--theme-color)] text-[var(--theme-color)] bg-transparent"}
              `,
                        placeholder: ".........",
                      }),
                      T &&
                        !re &&
                        f.jsxs("span", {
                          className: "text-[var(--theme-success)] font-bold text-sm mt-1",
                          children: ["(", W, ")"],
                        }),
                    ],
                  })
                : f.jsx("span", {
                    className: "text-[22px] font-medium text-[var(--theme-text)]",
                    children: J,
                  }),
            ],
          });
        };
      return f.jsxs("div", {
        className: "min-h-screen flex flex-col bg-[var(--theme-bgcolor)]",
        style: { fontFamily: "'Poppins', sans-serif" },
        children: [
          f.jsxs("div", {
            className:
              "flex-1 px-4 py-8 w-full max-w-[1000px] mx-auto overflow-y-auto no-scrollbar",
            children: [
              f.jsx("div", {
                className: "mb-8 text-center",
                children: f.jsx("h2", {
                  className: "text-[var(--theme-text)] font-bold text-[26px]",
                  children: f.jsxs(f.Fragment, { children: [((g?.titlePrefix || window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: g?.titlePrefix || window.QUIZ_DATA?.titlePrefix })), d] }),
                }),
              }),
              f.jsxs("div", {
                className: "grid grid-cols-1 gap-6 relative",
                children: [
                  f.jsx("div", {
                    className:
                      "absolute left-1/2 top-0 bottom-0 w-px bg-[var(--theme-surface-muted)] hidden md:block",
                    style: { transform: "translateX(-0.5px)" },
                  }),
                  H.map((M) =>
                    f.jsxs(
                      "div",
                      {
                        className:
                          "grid grid-cols-1 md:grid-cols-2 gap-12 p-3 rounded-2xl relative",
                        children: [
                          f.jsxs("div", {
                            className:
                              "flex items-center gap-6 justify-end pr-8",
                            children: [
                              f.jsx("div", {
                                className:
                                  "w-8 h-8 shrink-0 bg-[var(--theme-primary)] text-[var(--theme-on-primary)] rounded-full flex items-center justify-center font-bold text-lg shadow-sm",
                                children: M.id,
                              }),
                              L(M.id, "left", M.left),
                            ],
                          }),
                          f.jsx("div", {
                            className:
                              "flex items-center gap-6 justify-start pl-8",
                            children: L(M.id, "right", M.right),
                          }),
                        ],
                      },
                      M.id,
                    ),
                  ),
                ],
              }),
            ],
          }),
          f.jsx(it, {
            score: G,
            totalQuestions: p.length,
            submitted: T,
            currentPage: b,
            totalPages: _,
            isFirstPage: b === 0,
            isLastPage: b === _ - 1,
            onPrevPage: () => w(Math.max(0, b - 1)),
            onNextPage: () => w(Math.min(_ - 1, b + 1)),
            onCheck: () => X(!0),
            checkDisabled: T || !F,
            onReset: K,
            idPrefix: "write-opposites",
          }),
        ],
      });
    };

export default xN;
