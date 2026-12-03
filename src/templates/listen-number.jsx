import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const Wb = 4;

const MN = () => {
      const d = window.QUIZ_DATA?.number_activity,
        [p, v] = k.useState(new Array(d?.questions.length).fill("")),
        [b, w] = k.useState(!1),
        [_, U] = k.useState(0);
      if (!d) return null;
      const A = Math.ceil(d.questions.length / Wb),
        T = _ * Wb,
        X = d.questions.slice(T, T + Wb),
        Y = (L, M) => {
          if (b || ((M = M.toLowerCase()), !/^[a-d]?$/.test(M))) return;
          const Q = [...p];
          ((Q[L] = M), v(Q));
        },
        z = () => w(!0),
        N = () => {
          (v(new Array(d.questions.length).fill("")), w(!1), U(0));
        },
        G = d.questions.reduce(
          (L, M, Q) => (p[Q] === M.correct ? L + 1 : L),
          0,
        ),
        K = p.every((L) => L !== ""),
        F = () => {
          _ < A - 1 && U((L) => L + 1);
        },
        H = () => {
          _ > 0 && U((L) => L - 1);
        };
      return f.jsxs("div", {
        className:
          "w-full min-h-screen bg-[var(--theme-bgcolor)] flex flex-col p-4 md:p-8 font-sans",
        children: [
          f.jsx("h1", {
            className: "text-2xl font-bold text-[var(--theme-text)] mb-6",
            children: f.jsxs(f.Fragment, { children: [(window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA.titlePrefix }), d.title] }),
          }),
          f.jsx("div", {
            className:
              "w-full max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20",
            children: X.map((L, M) => {
              const Q = T + M,
                j = p[Q] === L.correct;
              return f.jsxs(
                "div",
                {
                  className: "flex flex-col items-center",
                  children: [
                    f.jsxs("div", {
                      className:
                        "relative rounded-xl overflow-hidden shadow-md w-full",
                      children: [
                        f.jsx("img", {
                          src: L.image,
                          alt: "",
                          className: "w-full h-40 object-cover",
                        }),
                        f.jsx("div", {
                          className:
                            "absolute top-2 left-2 bg-[var(--theme-primary)] text-[var(--theme-text-strong)] font-bold w-8 h-8 rounded-full flex items-center justify-center",
                          children: L.id,
                        }),
                      ],
                    }),
                    f.jsxs("div", {
                      className: "mt-3 flex items-center gap-2",
                      children: [
                        f.jsx("input", {
                          type: "text",
                          value: p[Q],
                          maxLength: 1,
                          disabled: b,
                          onChange: (J) => Y(Q, J.target.value),
                          className: `w-12 h-8 text-center border rounded-full outline-none font-bold text-lg shrink-0
                  ${b ? (j ? "border-[var(--theme-success-border)] text-[var(--theme-success)]" : "border-[var(--theme-error-border)] text-[var(--theme-error)]") : "border-[var(--theme-border-strong)] focus:border-[var(--theme-color)]"}`,
                        }),
                        f.jsx(rn, { answer: L.correct, visible: b && !j }),
                      ],
                    }),
                  ],
                },
                L.id,
              );
            }),
          }),
          f.jsx(it, {
            score: G,
            totalQuestions: d.questions.length,
            submitted: b,
            onCheck: z,
            onReset: N,
            checkDisabled: !K || b,
            totalPages: A,
            currentPage: _,
            isFirstPage: _ === 0,
            isLastPage: _ === A - 1,
            onPrevPage: H,
            onNextPage: F,
            idPrefix: "lan",
          }),
        ],
      });
    };

export default MN;
