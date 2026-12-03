import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const gN = () => {
      const g = window.QUIZ_DATA,
        d = g.alphabetical_sentence.questions,
        [p, v] = k.useState(Array(d.length).fill("")),
        [b, w] = k.useState(!1),
        _ = d.filter(
          (X, Y) =>
            p[Y].trim().toLowerCase() === X.answer.join(", ").toLowerCase(),
        ).length,
        U = (X, Y) => {
          if (b) return;
          const z = [...p];
          ((z[Y] = X), v(z));
        },
        A = () => {
          (v(Array(d.length).fill("")), w(!1));
        },
        T = p.every((X) => X.trim() !== "");
      return f.jsxs("div", {
        className:
          "w-full min-h-screen flex flex-col bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif]",
        children: [
          f.jsxs("div", {
            className: "flex-1 px-4 md:px-10 py-8",
            children: [
              f.jsx("h2", {
                className: "text-xl md:text-2xl font-semibold mb-8",
                children: f.jsxs(f.Fragment, { children: [(window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA.titlePrefix }), g.title] }),
              }),
              f.jsx("div", {
                className: "max-w-4xl mx-auto flex flex-col gap-6",
                children: d.map((X, Y) => {
                  const z =
                    p[Y].trim().toLowerCase() ===
                    X.answer.join(", ").toLowerCase();
                  return f.jsxs(
                    "div",
                    {
                      className: "flex flex-col gap-2",
                      children: [
                        f.jsxs("p", {
                          className: "text-lg",
                          children: [
                            f.jsxs("span", {
                              className: "font-semibold mr-2",
                              children: [Y + 1, "."],
                            }),
                            X.words.join(", "),
                          ],
                        }),
                        f.jsxs("div", {
                          className: "flex flex-row items-center gap-2",
                          children: [
                            f.jsx("input", {
                              type: "text",
                              value: p[Y],
                              onChange: (N) => U(N.target.value, Y),
                              disabled: b,
                              className: `
                      flex-1 min-w-0
                      border-b-2
                      bg-transparent font-bold
                      py-1
                      outline-none
                      text-lg
                      ${b ? (z ? "border-[var(--theme-success-border)] text-[var(--theme-success)]" : "border-[var(--theme-error-border)] text-[var(--theme-error)]") : "border-[var(--theme-border-strong)] focus:border-[var(--theme-color)]"}
                    `,
                            }),
                            f.jsx(rn, {
                              answer: X.answer.join(", "),
                              visible: b && !z,
                            }),
                          ],
                        }),
                      ],
                    },
                    Y,
                  );
                }),
              }),
            ],
          }),
          f.jsx(it, {
            score: _,
            totalQuestions: d.length,
            submitted: b,
            currentPage: 0,
            totalPages: 1,
            isFirstPage: !0,
            isLastPage: !0,
            onPrevPage: () => {},
            onNextPage: () => {},
            onCheck: () => w(!0),
            checkDisabled: !T || b,
            onReset: A,
            idPrefix: "alphabetical-sentence",
          }),
        ],
      });
    };

export default gN;
