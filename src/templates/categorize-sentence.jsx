import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const vN = ({ data: g }) => {
      const { title: d, questions: p } = g,
        [v, b] = k.useState(p.map(() => "")),
        [w, _] = k.useState(!1),
        U = (z, N) => {
          if (w) return;
          const G = [...v];
          ((G[z] = N.toUpperCase()), b(G));
        },
        A = (z) => v[z] === p[z].answer,
        T = p.reduce((z, N, G) => z + (A(G) ? 1 : 0), 0),
        X = () => {
          (b(p.map(() => "")), _(!1));
        },
        Y = d.replace(/^[A-Z]\.\s*/, "");
      return (
        d.match(/^([A-Z])\./) && d.match(/^([A-Z])\./)[1],
        f.jsxs("div", {
          className: "min-h-screen flex flex-col bg-[var(--theme-bgcolor)]",
          style: { fontFamily: "'Poppins', sans-serif" },
          children: [
            f.jsx("div", {
              className: "flex-1 px-4 py-10",
              children: f.jsxs("div", {
                className: "w-full max-w-[820px] mx-auto",
                children: [
                  f.jsx("div", {
                    className: "mb-10",
                    children: f.jsx("h2", {
                      className: "text-[var(--theme-text)] font-bold text-[22px]",
                      children: f.jsxs(f.Fragment, { children: [((g?.titlePrefix || window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: g?.titlePrefix || window.QUIZ_DATA?.titlePrefix })), Y] }),
                    }),
                  }),
                  f.jsx("div", {
                    className: "flex flex-col gap-6",
                    children: p.map((z, N) => {
                      const G = A(N);
                      return f.jsxs(
                        "div",
                        {
                          className: "flex items-center justify-between group",
                          children: [
                            f.jsxs("div", {
                              className:
                                "text-[20px] text-[var(--theme-text)] leading-relaxed",
                              children: [z.id, ". ", z.text],
                            }),
                            f.jsxs("div", {
                              className:
                                "flex flex-col items-center justify-center ml-8 w-[80px]",
                              children: [
                                f.jsx("input", {
                                  type: "text",
                                  maxLength: 1,
                                  value: v[N],
                                  onChange: (K) => U(N, K.target.value),
                                  disabled: w,
                                  className: `w-[48px] h-[48px] rounded-[8px] bg-[var(--theme-bgcolor)] text-center text-[22px] font-bold outline-none border-2 transition-all
                        ${w ? (G ? "border-[var(--theme-success-border)] text-[var(--theme-success)] bg-[var(--theme-success-soft)]" : "border-[var(--theme-error-border)] text-[var(--theme-error)] bg-[var(--theme-error-soft)]") : "border-[var(--theme-border-strong)] focus:border-[var(--theme-primary)] shadow-sm"}`,
                                }),
                                w &&
                                  !G &&
                                  f.jsxs("span", {
                                    className:
                                      "text-[var(--theme-success)] font-bold text-sm mt-1",
                                    children: ["(", p[N].answer, ")"],
                                  }),
                              ],
                            }),
                          ],
                        },
                        z.id,
                      );
                    }),
                  }),
                ],
              }),
            }),
            f.jsx(it, {
              score: T,
              totalQuestions: p.length,
              submitted: w,
              currentPage: 0,
              totalPages: 1,
              isFirstPage: !0,
              isLastPage: !0,
              onPrevPage: () => {},
              onNextPage: () => {},
              onCheck: () => _(!0),
              checkDisabled: w || v.some((z) => z.trim() === ""),
              onReset: X,
              idPrefix: "categorize-sentence",
            }),
          ],
        })
      );
    };

export default vN;
