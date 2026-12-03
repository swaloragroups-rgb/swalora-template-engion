import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const HA = () => {
      const d = window.QUIZ_DATA?.fib_with_Simple;
      if (!d || !d.questions) return null;
      const p = d.questions,
        v = p.length,
        [b, w] = k.useState(() => {
          const N = p.map(() => "");
          return (p.length > 0 && (N[0] = p[0].answer), N);
        }),
        [_, U] = k.useState(!1),
        A = (N, G) => {
          if (_) return;
          const K = [...b];
          ((K[G] = N), w(K));
        },
        T = () => {
          U(!0);
        },
        X = () => {
          const N = p.map(() => "");
          (p.length > 0 && (N[0] = p[0].answer), w(N), U(!1));
        },
        Y = b.reduce(
          (N, G, K) =>
            G.trim().toLowerCase() === p[K].answer.toLowerCase() ? N + 1 : N,
          0,
        ),
        z = _;
      return f.jsxs("div", {
        className: "w-full h-screen bg-[var(--theme-surface)] flex flex-col overflow-hidden",
        children: [
          f.jsxs("div", {
            className: "flex-1 p-12 flex flex-col",
            children: [
              f.jsx("h1", {
                className: "font-bold mb-12",
                style: { fontSize: 22 },
                children: f.jsxs(f.Fragment, { children: [(window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA.titlePrefix }), d.title] }),
              }),
              f.jsx("div", {
                className: "grid grid-cols-5 gap-14 max-w-6xl mx-auto",
                children: p.map((N, G) => {
                  const K =
                      _ && b[G].trim().toLowerCase() === N.answer.toLowerCase(),
                    F =
                      _ &&
                      b[G] &&
                      b[G].trim().toLowerCase() !== N.answer.toLowerCase();
                  return f.jsxs(
                    "div",
                    {
                      className: "flex flex-row items-center justify-center",
                      children: [
                        f.jsx("input", {
                          type: "text",
                          value: b[G],
                          disabled: _ || G === 0,
                          onChange: (H) => A(H.target.value, G),
                          className: `w-44 text-center border-b-2 outline-none bg-transparent transition font-bold
                    ${K ? "border-[var(--theme-success-border)] text-[var(--theme-success)]" : F ? "border-[var(--theme-error-border)] text-[var(--theme-error)]" : "border-[var(--theme-muted)]"}
                  `,
                          style: { fontSize: 22 },
                        }),
                        f.jsx(rn, { answer: N.answer, visible: !!F }),
                      ],
                    },
                    N.id,
                  );
                }),
              }),
            ],
          }),
          f.jsx(it, {
            score: Y,
            totalQuestions: v,
            submitted: _,
            currentPage: 0,
            totalPages: 1,
            isFirstPage: !0,
            isLastPage: !0,
            onPrevPage: () => {},
            onNextPage: () => {},
            onCheck: T,
            checkDisabled: z,
            checkLabel: "Submit",
            onReset: X,
            idPrefix: "a2-write",
          }),
        ],
      });
    };

export default HA;
