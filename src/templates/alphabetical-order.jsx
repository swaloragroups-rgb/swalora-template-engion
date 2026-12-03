import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const mN = ({ data: g }) => {
      const { title: d, questions: p } = g,
        v = 4,
        [b, w] = k.useState(0),
        _ = Math.ceil(p.length / v),
        [U, A] = k.useState(p.map((L) => Array(L.answers.length).fill(""))),
        [T, X] = k.useState(!1),
        Y = (L, M, Q) => {
          if (T) return;
          const j = [...U];
          ((j[L] = [...j[L]]), (j[L][M] = Q), A(j));
        },
        z = (L, M) =>
          U[L][M].trim().toLowerCase() === p[L].answers[M].toLowerCase(),
        N = (L) => p[L].answers.every((M, Q) => z(L, Q)),
        G = p.reduce((L, M, Q) => L + (N(Q) ? 1 : 0), 0),
        K = () => {
          (A(p.map((L) => Array(L.answers.length).fill(""))), X(!1), w(0));
        },
        F = U.every((L) => L.every((M) => M.trim() !== "")),
        H = p.slice(b * v, (b + 1) * v);
      return f.jsxs("div", {
        className: "min-h-screen flex flex-col bg-[var(--theme-bgcolor)]",
        style: { fontFamily: "'Poppins', sans-serif" },
        children: [
          f.jsxs("div", {
            className:
              "flex-1 px-4 py-4 w-full max-w-[1100px] mx-auto overflow-y-auto no-scrollbar",
            children: [
              f.jsx("div", {
                className: "mb-4 text-center",
                children: f.jsx("h2", {
                  className: "text-[var(--theme-text)] font-bold text-[20px]",
                  children: f.jsxs(f.Fragment, { children: [((g?.titlePrefix || window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: g?.titlePrefix || window.QUIZ_DATA?.titlePrefix })), d] }),
                }),
              }),
              f.jsx("div", {
                className: "flex flex-col gap-4",
                children: H.map((L, M) => {
                  const Q = b * v + M;
                  return f.jsxs(
                    "div",
                    {
                      className:
                        "flex items-start gap-3 p-3 rounded-2xl border border-[var(--theme-border-subtle)] bg-[var(--theme-bgcolor)]/40 shadow-sm",
                      children: [
                        f.jsx("div", {
                          className:
                            "w-6 h-6 shrink-0 bg-[var(--theme-primary)] text-[var(--theme-on-primary)] rounded-full flex items-center justify-center font-bold text-sm shadow-sm mt-0.5",
                          children: L.id,
                        }),
                        f.jsxs("div", {
                          className: "flex-1 flex flex-col gap-3",
                          children: [
                            f.jsx("div", {
                              className: "flex flex-wrap gap-2",
                              children: L.words.map((j, J) =>
                                f.jsx(
                                  "div",
                                  {
                                    className:
                                      "bg-[var(--theme-primary-soft)] px-3 py-0.5 rounded-full text-[var(--theme-text)] font-medium text-[16px] shadow-sm",
                                    children: j,
                                  },
                                  J,
                                ),
                              ),
                            }),
                            f.jsx("div", {
                              className: "flex flex-wrap gap-x-3 gap-y-3 mt-1",
                              children: L.answers.map((j, J) => {
                                const C = z(Q, J);
                                return f.jsxs(
                                  "div",
                                  {
                                    className: "flex items-center gap-1",
                                    children: [
                                      f.jsx("input", {
                                        type: "text",
                                        value: U[Q][J],
                                        onChange: (Z) =>
                                          Y(Q, J, Z.target.value),
                                        disabled: T,
                                        className: `w-full max-w-[120px] border-b-2 border-dotted text-center outline-none transition-all text-[16px] py-0.5 font-bold
                              ${T ? (C ? "text-[var(--theme-success)] border-[var(--theme-success-border)] bg-[var(--theme-success-soft)]" : "text-[var(--theme-error)] border-[var(--theme-error-border)] bg-[var(--theme-error)]") : "border-[var(--theme-border-strong)] focus:border-[var(--theme-color)] text-[var(--theme-text)] bg-transparent"}
                            `,
                                        placeholder: "............",
                                      }),
                                      f.jsx(rn, {
                                        answer: p[Q].answers[J],
                                        visible: T && !C,
                                      }),
                                    ],
                                  },
                                  J,
                                );
                              }),
                            }),
                          ],
                        }),
                      ],
                    },
                    L.id,
                  );
                }),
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
            idPrefix: "alphabetical-order",
          }),
        ],
      });
    };

export default mN;
