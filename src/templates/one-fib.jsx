import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";
import TemplateHeader from "../components/TemplateHeader.tsx";
import WordBank from "../components/WordBank.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const YA = 70;

const GA = () => {
      const g = window.QUIZ_DATA,
        {
          title: d,
          questions: p,
          wordBox: v = [],
          image: b,
        } = g.fib_with_OneBlank,
        w = k.useRef(null),
        [_, U] = k.useState({}),
        [A, T] = k.useState(!1),
        [X, Y] = k.useState(0),
        [z, N] = k.useState(1),
        [G, K] = k.useState(0),
        F = p.length;
      k.useEffect(() => {
        const C = () => {
          if (!w.current) return;
          const Z = w.current.clientHeight,
            W = Math.max(1, Math.floor(Z / YA));
          N(W);
        };
        return (
          C(),
          window.addEventListener("resize", C),
          () => window.removeEventListener("resize", C)
        );
      }, []);
      const H = G * z,
        L = p.slice(H, H + z),
        M = Math.ceil(F / z),
        Q = (C, Z) => {
          U((W) => ({ ...W, [C]: Z }));
        },
        j = () => {
          let C = 0;
          (p.forEach((Z) => {
            _[Z.id]?.trim() === Z.answer && C++;
          }),
            Y(C),
            T(!0));
        },
        J = () => {
          (U({}), T(!1), Y(0), K(0));
        };
      return f.jsxs("div", {
        className: "h-screen flex flex-col bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif] p-6 overflow-hidden",
        children: [
          f.jsx("div", {
            className: "max-w-5xl w-full mx-auto shrink-0",
            children: f.jsx(TemplateHeader, {
              titlePrefix: g?.fib_with_OneBlank?.titlePrefix || g?.titlePrefix,
              title: d,
            }),
          }),
          v.length > 0 &&
            f.jsx("div", {
              className: "max-w-5xl w-full mx-auto mb-5 shrink-0",
              children: f.jsx(WordBank, {
                words: v,
                disabled: A,
                usedWords: Object.values(_).filter(Boolean),
                onWordClick: (C) => {
                  if (A) return;
                  const Z = L.find((W) => !_[W.id]?.trim()) || p.find((W) => !_[W.id]?.trim());
                  Z && Q(Z.id, C);
                },
              }),
            }),
          f.jsxs("div", {
            className: "max-w-5xl w-full mx-auto flex flex-col md:flex-row gap-4 flex-1 min-h-0",
            children: [
              b &&
                f.jsx("div", {
                  className: `\r
            flex-shrink-0\r
            w-full md:w-[45%]\r
            bg-[var(--theme-bgcolor)] rounded-2xl shadow-lg\r
            flex items-center justify-center\r
            overflow-hidden p-3\r
            min-h-[200px]\r
          `,
                  children: f.jsx("img", {
                    src: b,
                    alt: "Activity reference",
                    className:
                      "max-w-full max-h-full object-contain rounded-lg",
                    draggable: !1,
                  }),
                }),
              f.jsx("div", {
                ref: w,
                className: `flex-1 bg-[var(--theme-bgcolor)] rounded-2xl shadow-lg p-6 overflow-hidden ${b ? "" : "w-full"}`,
                children: f.jsx("div", {
                  className: "flex flex-col justify-start gap-6",
                  children: L.map((C) =>
                    f.jsxs(
                      "div",
                      {
                        className: "flex items-center gap-4 text-lg flex-wrap",
                        children: [
                          f.jsxs("span", {
                            className: "font-medium text-[var(--theme-text)] w-6",
                            children: [C.id, "."],
                          }),
                          f.jsx("span", {
                            className: "text-[var(--theme-text-secondary)] w-40",
                            children: C.word,
                          }),
                          f.jsxs("div", {
                            className: "inline-flex items-center",
                            children: [
                              f.jsx("input", {
                                type: "text",
                                className: `border-b-2 text-center focus:outline-none transition min-w-[120px]
                      ${A ? (_[C.id]?.trim() === C.answer ? "border-[var(--theme-success-border)] bg-[var(--theme-success-soft)] text-[var(--theme-success)] font-bold" : "border-[var(--theme-error-border)] bg-[var(--theme-error-soft)] text-[var(--theme-error)] font-bold") : "border-[var(--theme-color)]/60 focus:border-[var(--theme-color-active)]"}`,
                                value: _[C.id] || "",
                                onChange: (Z) => Q(C.id, Z.target.value),
                                disabled: A,
                              }),
                              f.jsx(rn, {
                                answer: C.answer,
                                visible: A && _[C.id]?.trim() !== C.answer,
                              }),
                            ],
                          }),
                        ],
                      },
                      C.id,
                    ),
                  ),
                }),
              }),
            ],
          }),
          f.jsx(it, {
            score: X,
            totalQuestions: F,
            submitted: A,
            currentPage: G,
            totalPages: M,
            isFirstPage: G === 0,
            isLastPage: G === M - 1,
            onPrevPage: () => K((C) => Math.max(0, C - 1)),
            onNextPage: () => K((C) => Math.min(M - 1, C + 1)),
            onCheck: j,
            checkDisabled: !1,
            checkLabel: "Submit",
            onReset: J,
            idPrefix: "table-fib",
          }),
        ],
      });
    },
    Xb = 4;

export default GA;
