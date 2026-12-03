import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const PA = ({ data: g }) => {
      const { title: d, headers: p, questions: v } = g,
        [b, w] = k.useState(v.map(() => "")),
        [_, U] = k.useState(!1),
        [A, T] = k.useState(0),
        X = 10,
        Y = Math.ceil(v.length / X),
        z = (L, M) => {
          if (_) return;
          const Q = [...b];
          ((Q[L] = M), w(Q));
        },
        N = (L) => {
          const M = v[L],
            Q = M.answerKey === "singular" ? M.singular : M.plural;
          return b[L].trim().toLowerCase() === Q.toLowerCase();
        },
        G = v.reduce((L, M, Q) => L + (N(Q) ? 1 : 0), 0),
        K = () => {
          (w(v.map(() => "")), U(!1), T(0));
        },
        F = b.every((L) => L.trim() !== ""),
        H = v.slice(A * X, (A + 1) * X);
      return f.jsxs("div", {
        className:
          "min-h-screen flex flex-col bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif]",
        children: [
          f.jsxs("div", {
            className:
              "flex-1 px-4 py-8 w-full max-w-[900px] mx-auto overflow-y-auto no-scrollbar",
            children: [
              f.jsx("div", {
                className: "mb-8 text-center",
                children: f.jsx("h2", {
                  className:
                    "text-[var(--theme-text)] font-bold text-[28px] uppercase tracking-tight",
                  children: f.jsxs(f.Fragment, { children: [((g?.titlePrefix || window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: g?.titlePrefix || window.QUIZ_DATA?.titlePrefix })), d] }),
                }),
              }),
              f.jsx("div", {
                className:
                  "border-[3px] border-[var(--theme-border)] rounded-[24px] overflow-hidden shadow-xl bg-[var(--theme-surface)]",
                children: f.jsxs("table", {
                  className: "w-full border-collapse bg-[var(--theme-bgcolor)]",
                  children: [
                    f.jsx("thead", {
                      children: f.jsxs("tr", {
                        className: "bg-linear-to-r from-[var(--theme-primary-soft)] to-[var(--theme-surface)]",
                        children: [
                          f.jsx("th", {
                            className:
                              "py-5 px-6 border-b-2 border-r-2 border-[var(--theme-border)] w-[12%]",
                          }),
                          p.map((L, M) =>
                            f.jsx(
                              "th",
                              {
                                className: `py-5 text-[24px] font-bold text-[var(--theme-text)] border-b-2 border-[var(--theme-border)] ${M === 0 ? "border-r-2" : ""}`,
                                children: L,
                              },
                              M,
                            ),
                          ),
                        ],
                      }),
                    }),
                    f.jsx("tbody", {
                      children: H.map((L, M) => {
                        const Q = A * X + M,
                          j = N(Q);
                        return f.jsxs(
                          "tr",
                          {
                            className:
                              "group hover:bg-[var(--theme-bgcolor)]/50 transition-colors",
                            children: [
                              f.jsx("td", {
                                className:
                                  "py-4 px-4 text-center border-b border-r-2 border-[var(--theme-border)]",
                                children: f.jsx("div", {
                                  className:
                                    "w-9 h-9 mx-auto rounded-full bg-[var(--theme-primary-soft)] text-[var(--theme-text)] font-bold flex items-center justify-center text-[18px]",
                                  children: L.id,
                                }),
                              }),
                              f.jsx("td", {
                                className:
                                  "py-4 px-8 border-b border-r-2 border-[var(--theme-border)] text-[22px]",
                                children:
                                  L.answerKey === "singular"
                                    ? f.jsxs("div", {
                                        className:
                                          "flex flex-col items-center justify-center w-full",
                                        children: [
                                          f.jsx("input", {
                                            type: "text",
                                            value: b[Q],
                                            onChange: (J) =>
                                              z(Q, J.target.value),
                                            disabled: _,
                                            placeholder:
                                              "................................",
                                            className: `w-full text-center outline-none border-b-2 border-dotted transition-all duration-300 font-bold
                              ${_ ? (j ? "text-[var(--theme-success)] border-[var(--theme-success-border)] bg-[var(--theme-success-soft)]/30" : "text-[var(--theme-error)] border-[var(--theme-error-border)] bg-[var(--theme-error-soft)]/30") : "border-[var(--theme-primary-border)] focus:border-[var(--theme-color)] text-[var(--theme-color)] placeholder:text-[var(--theme-muted-light)]"}
                            `,
                                          }),
                                          _ &&
                                            !j &&
                                            f.jsxs("div", {
                                              className:
                                                "text-[var(--theme-success)] font-bold text-sm mt-1",
                                              children: ["(", L.singular, ")"],
                                            }),
                                        ],
                                      })
                                    : f.jsx("div", {
                                        className:
                                          "text-center text-[var(--theme-text)] font-medium",
                                        children: L.singular,
                                      }),
                              }),
                              f.jsx("td", {
                                className:
                                  "py-4 px-8 border-b border-[var(--theme-border)] text-[22px]",
                                children:
                                  L.answerKey === "plural"
                                    ? f.jsxs("div", {
                                        className:
                                          "flex flex-col items-center justify-center w-full",
                                        children: [
                                          f.jsx("input", {
                                            type: "text",
                                            value: b[Q],
                                            onChange: (J) =>
                                              z(Q, J.target.value),
                                            disabled: _,
                                            placeholder:
                                              "................................",
                                            className: `w-full text-center outline-none border-b-2 border-dotted transition-all duration-300 font-bold
                              ${_ ? (j ? "text-[var(--theme-success)] border-[var(--theme-success-border)] bg-[var(--theme-success-soft)]/30" : "text-[var(--theme-error)] border-[var(--theme-error-border)] bg-[var(--theme-error-soft)]/30") : "border-[var(--theme-primary-border)] focus:border-[var(--theme-color)] text-[var(--theme-color)] placeholder:text-[var(--theme-muted-light)]"}
                            `,
                                          }),
                                          _ &&
                                            !j &&
                                            f.jsxs("div", {
                                              className:
                                                "text-[var(--theme-success)] font-bold text-sm mt-1",
                                              children: ["(", L.plural, ")"],
                                            }),
                                        ],
                                      })
                                    : f.jsx("div", {
                                        className:
                                          "text-center text-[var(--theme-text)] font-medium",
                                        children: L.plural,
                                      }),
                              }),
                            ],
                          },
                          L.id,
                        );
                      }),
                    }),
                  ],
                }),
              }),
            ],
          }),
          f.jsx(it, {
            score: G,
            totalQuestions: v.length,
            submitted: _,
            currentPage: A,
            totalPages: Y,
            isFirstPage: A === 0,
            isLastPage: A === Y - 1,
            onPrevPage: () => T(Math.max(0, A - 1)),
            onNextPage: () => T(Math.min(Y - 1, A + 1)),
            onCheck: () => U(!0),
            checkDisabled: _ || !F,
            onReset: K,
            idPrefix: "singular-plural",
          }),
        ],
      });
    },
    NS = 165,
    FA = 1,
    WA = 3;

export default PA;
