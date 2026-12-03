import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const IA = ({ data: g }) => {
      const { title: d, questions: p } = g,
        v = 2,
        [b, w] = k.useState(0),
        _ = Math.ceil(p.length / v),
        [U, A] = k.useState(p.map(() => "")),
        [T, X] = k.useState(!1),
        Y = (H, L) => {
          if (T) return;
          const M = [...U];
          ((M[H] = L), A(M));
        },
        z = (H) => U[H].trim().toLowerCase() === p[H].answer.toLowerCase(),
        N = p.reduce((H, L, M) => H + (z(M) ? 1 : 0), 0),
        G = () => {
          (A(p.map(() => "")), X(!1), w(0));
        },
        K = U.every((H) => H.trim() !== ""),
        F = p.slice(b * v, (b + 1) * v);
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
                  className: "text-[var(--theme-text)] font-bold text-[24px]",
                  children: f.jsxs(f.Fragment, { children: [((g?.titlePrefix || window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: g?.titlePrefix || window.QUIZ_DATA?.titlePrefix })), d] }),
                }),
              }),
              f.jsx("div", {
                className: "flex flex-col gap-8",
                children: F.map((H, L) => {
                  const M = b * v + L,
                    Q = z(M),
                    j = M % 2 !== 0;
                  return f.jsxs(
                    "div",
                    {
                      className: `flex flex-col md:flex-row items-center gap-8 p-6 rounded-2xl border border-[var(--theme-border-subtle)] bg-[var(--theme-bgcolor)]/40 shadow-sm ${j ? "md:flex-row-reverse" : ""}`,
                      children: [
                        f.jsxs("div", {
                          className:
                            "flex-1 text-[22px] text-[var(--theme-text)] leading-relaxed",
                          children: [
                            H.before,
                            " ",
                            f.jsx("span", {
                              className: "font-bold",
                              children: H.bold,
                            }),
                            " ",
                            H.middle,
                            " ",
                            f.jsxs("div", {
                              className:
                                "inline-flex flex-col items-center align-middle",
                              children: [
                                f.jsx("input", {
                                  type: "text",
                                  value: U[M],
                                  onChange: (J) => Y(M, J.target.value),
                                  disabled: T,
                                  className: `inline-block w-[140px] border-b-2 border-dotted text-center outline-none transition-all font-bold
                        ${T ? (Q ? "text-[var(--theme-success)] border-[var(--theme-success-border)] bg-[var(--theme-success-soft)]" : "text-[var(--theme-error)] border-[var(--theme-error-border)] bg-[var(--theme-error)]") : "border-[var(--theme-primary-border)] focus:border-[var(--theme-color)] text-[var(--theme-color)] bg-transparent"}
                      `,
                                  placeholder: "..........",
                                }),
                                " ",
                                T &&
                                  !Q &&
                                  f.jsxs("span", {
                                    className:
                                      "text-[var(--theme-success)] font-bold text-sm",
                                    children: ["(", p[M].answer, ")"],
                                  }),
                              ],
                            }),
                            " ",
                            H.after,
                          ],
                        }),
                        f.jsx("div", {
                          className:
                            "w-[180px] h-[120px] shrink-0 bg-[var(--theme-bgcolor)] rounded-xl p-2 shadow-sm border border-[var(--theme-border-subtle)] flex items-center justify-center overflow-hidden",
                          children: f.jsx("img", {
                            src: H.image,
                            alt: "Clue",
                            className:
                              "max-w-full max-h-full object-contain hover:scale-105 transition-transform duration-300",
                            onError: (J) => {
                              J.target.src = `https://placehold.co/180x120?text=${H.answer}`;
                            },
                          }),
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
            idPrefix: "rhyming-words",
          }),
        ],
      });
    };

export default IA;
