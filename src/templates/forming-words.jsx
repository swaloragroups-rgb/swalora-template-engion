import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const bN = ({ data: g }) => {
      const { title: d, questions: p } = g,
        v = 8,
        [b, w] = k.useState(0),
        _ = Math.ceil(p.length / v),
        [U, A] = k.useState(p.map((H) => Array(H.answer.length).fill(""))),
        [T, X] = k.useState(!1),
        Y = (H, L, M) => {
          if (T || (M && !/^[a-zA-Z]$/.test(M))) return;
          const Q = [...U];
          ((Q[H] = [...Q[H]]), (Q[H][L] = M.toLowerCase()), A(Q));
        },
        z = (H) => U[H].join("") === p[H].answer.toLowerCase(),
        N = p.reduce((H, L, M) => H + (z(M) ? 1 : 0), 0),
        G = () => {
          (A(p.map((H) => Array(H.answer.length).fill(""))), X(!1), w(0));
        },
        K = U.every((H) => H.every((L) => L !== "")),
        F = p.slice(b * v, (b + 1) * v);
      return f.jsxs("div", {
        className: "min-h-screen flex flex-col bg-[var(--theme-bgcolor)]",
        style: { fontFamily: "'Poppins', sans-serif" },
        children: [
          f.jsxs("div", {
            className:
              "flex-1 px-4 py-3 w-full max-w-[1100px] mx-auto overflow-y-auto no-scrollbar",
            children: [
              f.jsx("div", {
                className: "mb-4 text-center",
                children: f.jsx("h2", {
                  className: "text-[var(--theme-text)] font-bold text-[20px]",
                  children: f.jsxs(f.Fragment, { children: [((g?.titlePrefix || window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: g?.titlePrefix || window.QUIZ_DATA?.titlePrefix })), d] }),
                }),
              }),
              f.jsx("div", {
                className: "grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4",
                children: F.map((H, L) => {
                  const M = b * v + L,
                    Q = z(M);
                  return f.jsxs(
                    "div",
                    {
                      className:
                        "flex items-start gap-3 p-3 rounded-xl border border-[var(--theme-border-subtle)] bg-[var(--theme-bgcolor)]/40 shadow-sm",
                      children: [
                        f.jsx("div", {
                          className:
                            "w-7 h-7 shrink-0 bg-[var(--theme-primary)] text-[var(--theme-on-primary)] rounded-full flex items-center justify-center font-bold text-sm shadow-sm mt-1",
                          children: H.id,
                        }),
                        f.jsxs("div", {
                          className: "flex flex-col gap-2 overflow-hidden",
                          children: [
                            f.jsx("div", {
                              className:
                                "bg-[var(--theme-primary-soft)] px-3 py-1 rounded-lg w-max",
                              children: f.jsx("span", {
                                className:
                                  "tracking-[0.3em] text-[var(--theme-text)] font-bold text-[16px]",
                                children: H.jumbled,
                              }),
                            }),
                            f.jsxs("div", {
                              className: "flex flex-col gap-1",
                              children: [
                                f.jsx("div", {
                                  className: "flex flex-wrap gap-1.5",
                                  children: Array.from({
                                    length: H.answer.length,
                                  }).map((j, J) =>
                                    f.jsx(
                                      "input",
                                      {
                                        type: "text",
                                        maxLength: 1,
                                        value: U[M][J],
                                        onChange: (C) =>
                                          Y(M, J, C.target.value),
                                        disabled: T,
                                        className: `w-[34px] h-[34px] rounded-md border-2 text-center text-[16px] font-bold outline-none transition-all
                            ${T ? (Q ? "border-[var(--theme-success-border)] text-[var(--theme-success)] bg-[var(--theme-success-soft)]" : "border-[var(--theme-error-border)] text-[var(--theme-error)] bg-[var(--theme-error-soft)]") : "border-[var(--theme-primary-border)] text-[var(--theme-text)] focus:border-[var(--theme-primary)] focus:shadow-md bg-[var(--theme-bgcolor)] shadow-sm"}
                          `,
                                      },
                                      J,
                                    ),
                                  ),
                                }),
                                T &&
                                  !Q &&
                                  f.jsxs("span", {
                                    className:
                                      "text-[var(--theme-success)] font-bold text-sm tracking-widest uppercase mt-1",
                                    children: ["(", H.answer, ")"],
                                  }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    },
                    H.id,
                  );
                }),
              }),
            ],
          }),
          f.jsx(it, {
            score: N,
            totalQuestions: p.length,
            submitted: T,
            currentPage: b,
            totalPages: _,
            isFirstPage: b === 0,
            isLastPage: b === _ - 1,
            onPrevPage: () => w(Math.max(0, b - 1)),
            onNextPage: () => w(Math.min(_ - 1, b + 1)),
            onCheck: () => X(!0),
            checkDisabled: T || !K,
            onReset: G,
            idPrefix: "forming-words",
          }),
        ],
      });
    };

export default bN;
