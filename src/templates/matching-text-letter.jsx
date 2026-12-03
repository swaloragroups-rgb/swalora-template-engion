import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const iN = ({ data: g }) => {
      const { title: d, questions: p, rightOptions: v } = g,
        b = 8,
        [w, _] = k.useState(0),
        U = Math.ceil(p.length / b),
        [A, T] = k.useState({}),
        [X, Y] = k.useState(!1),
        z = (M, Q) => {
          X || T({ ...A, [M]: Q.toLowerCase() });
        },
        N = (M) =>
          (A[M.id] || "").trim().toLowerCase() === M.answer.toLowerCase(),
        G = p.reduce((M, Q) => M + (N(Q) ? 1 : 0), 0),
        K = () => {
          (T({}), Y(!1), _(0));
        },
        F = p.every((M) => (A[M.id] || "").trim() !== ""),
        H = p.slice(w * b, (w + 1) * b),
        L = v.slice(w * b, (w + 1) * b);
      return f.jsxs("div", {
        className: "min-h-screen flex flex-col bg-[var(--theme-bgcolor)]",
        style: { fontFamily: "'Poppins', sans-serif" },
        children: [
          f.jsxs("div", {
            className:
              "flex-1 min-h-0 flex flex-col px-3 sm:px-4 py-2 sm:py-3 w-full max-w-[1100px] mx-auto",
            children: [
              f.jsx("div", {
                className: "mb-1 sm:mb-2 shrink-0",
                children: f.jsx("h2", {
                  className:
                    "text-[var(--theme-color)] font-semibold text-[16px] sm:text-[20px] leading-tight tracking-wide",
                  children: f.jsxs(f.Fragment, { children: [((g?.titlePrefix || window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: g?.titlePrefix || window.QUIZ_DATA?.titlePrefix })), d] }),
                }),
              }),
              f.jsxs("div", {
                className:
                  "grid grid-cols-[1fr_auto_1fr] gap-2 sm:gap-4 shrink-0",
                children: [
                  f.jsx("div", {
                    className:
                      "bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-center py-1 rounded-t-lg font-bold text-[14px] sm:text-[16px]",
                    children: "A",
                  }),
                  f.jsx("div", { className: "w-[40px] sm:w-[50px]" }),
                  f.jsx("div", {
                    className:
                      "bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-center py-1 rounded-t-lg font-bold text-[14px] sm:text-[16px]",
                    children: "B",
                  }),
                ],
              }),
              f.jsx("div", {
                className:
                  "flex-1 min-h-0 bg-[var(--theme-bgcolor)] rounded-b-lg shadow-sm border border-[var(--theme-border-subtle)] border-t-0 flex flex-col",
                children: H.map((M, Q) => {
                  const j = N(M),
                    J = L[Q];
                  return f.jsxs(
                    "div",
                    {
                      className: `grid grid-cols-[1fr_auto_1fr] gap-2 sm:gap-4 items-center px-3 sm:px-4 flex-1 border-b border-[var(--theme-border-subtle)] last:border-b-0 transition-colors duration-200 ${X ? (j ? "bg-[var(--theme-success-soft)]" : "bg-[var(--theme-error-soft)]/40") : "hover:bg-[var(--theme-primary-soft)]"}`,
                      children: [
                        f.jsxs("div", {
                          className:
                            "flex items-center gap-1.5 sm:gap-2 min-w-0",
                          children: [
                            f.jsxs("span", {
                              className:
                                "text-[13px] sm:text-[16px] font-semibold text-[var(--theme-muted-light)] shrink-0 w-5",
                              children: [M.id, "."],
                            }),
                            f.jsx("span", {
                              className:
                                "text-[14px] sm:text-[17px] text-[var(--theme-text)] leading-tight",
                              children: M.leftText,
                            }),
                          ],
                        }),
                        f.jsxs("div", {
                          className:
                            "flex flex-col items-center justify-center",
                          children: [
                            f.jsx("input", {
                              type: "text",
                              maxLength: 1,
                              value: A[M.id] || "",
                              onChange: (C) => z(M.id, C.target.value),
                              disabled: X,
                              className: `w-[36px] sm:w-[44px] h-[30px] sm:h-[36px] border-b-2 border-dotted text-center text-[14px] sm:text-[18px] font-bold outline-none transition-all rounded-sm
                      ${X ? (j ? "text-[var(--theme-success)] border-[var(--theme-success-border)] bg-[var(--theme-success-soft)]" : "text-[var(--theme-error)] border-[var(--theme-error-border)] bg-[var(--theme-error)]") : "border-[var(--theme-primary-border)] focus:border-[var(--theme-color)] text-[var(--theme-color)] bg-transparent"}
                    `,
                              placeholder: "...",
                            }),
                            X &&
                              !j &&
                              f.jsxs("span", {
                                className:
                                  "text-[var(--theme-success)] font-bold text-xs mt-0.5",
                                children: ["(", M.answer, ")"],
                              }),
                          ],
                        }),
                        J &&
                          f.jsxs("div", {
                            className:
                              "flex items-center gap-1.5 sm:gap-2 min-w-0",
                            children: [
                              f.jsxs("span", {
                                className:
                                  "text-[13px] sm:text-[16px] font-bold text-[var(--theme-color-active)] shrink-0 w-5",
                                children: [J.id, "."],
                              }),
                              f.jsx("span", {
                                className:
                                  "text-[14px] sm:text-[17px] text-[var(--theme-text)] leading-tight",
                                children: J.text,
                              }),
                            ],
                          }),
                      ],
                    },
                    M.id,
                  );
                }),
              }),
            ],
          }),
          f.jsx(it, {
            score: G,
            totalQuestions: p.length,
            submitted: X,
            currentPage: w,
            totalPages: U,
            isFirstPage: w === 0,
            isLastPage: w === U - 1,
            onPrevPage: () => _(Math.max(0, w - 1)),
            onNextPage: () => _(Math.min(U - 1, w + 1)),
            onCheck: () => Y(!0),
            checkDisabled: X || !F,
            onReset: K,
            idPrefix: "match-letter",
          }),
        ],
      });
    };

export default iN;
