import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const AA = () => {
      const g = window.QUIZ_DATA,
        { title: d, questions: p } = g.mcq_with_images,
        [v, b] = k.useState(0),
        [w, _] = k.useState(new Array(p.length).fill(-1)),
        [U, A] = k.useState(!1),
        T = p[v],
        X = (K) => {
          if (U) return;
          const F = [...w];
          ((F[v] = K), _(F));
        },
        Y = () => A(!0),
        z = () => {
          (_(new Array(p.length).fill(-1)), A(!1), b(0));
        },
        N = w.reduce((K, F, H) => {
          const L = p[H].correctIndex;
          return F === L ? K + 1 : K;
        }, 0),
        G = w[v] !== -1;
      return f.jsxs("div", {
        className: "w-full h-screen flex flex-col bg-[var(--theme-surface-muted)]",
        children: [
          f.jsxs("div", {
            className: "flex-1 flex flex-col items-center justify-center p-6",
            children: [
              f.jsx("h1", { className: "font-bold text-lg mb-6", children: f.jsxs(f.Fragment, { children: [((g?.mcq_with_images?.titlePrefix || window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: g?.mcq_with_images?.titlePrefix || window.QUIZ_DATA?.titlePrefix })), d ] })}),
              f.jsxs("div", {
                className:
                  "bg-[var(--theme-bgcolor)] rounded-xl shadow p-6 w-full max-w-3xl flex flex-col items-center",
                children: [
                  f.jsx("div", {
                    className: "self-start mb-4",
                    children: f.jsxs("h2", {
                      className: "font-semibold text-base",
                      children: [v + 1, ". ", T.question],
                    }),
                  }),
                  f.jsx("div", {
                    className: "grid grid-cols-2 gap-4 w-full",
                    children: T.options.map((K, F) => {
                      const H = w[v] === F,
                        L = T.correctIndex === F;
                      let M = "bg-[var(--theme-surface)] border-[var(--theme-border-strong)]";
                      U
                        ? L
                          ? (M = "bg-[var(--theme-success-soft)] border-[var(--theme-success-border)] text-[var(--theme-success)]")
                          : H &&
                            !L &&
                            (M = "bg-[var(--theme-error-soft)] border-[var(--theme-error-border)] text-[var(--theme-error)]")
                        : H && (M = "bg-[var(--theme-primary-light)] border-[var(--theme-primary-border)]");
                      const Q = typeof K == "string" ? K : K.label,
                        j = typeof K == "object" ? K.image : null;
                      return f.jsxs(
                        "button",
                        {
                          onClick: () => X(F),
                          disabled: U,
                          className: `flex flex-col items-center gap-2 px-4 py-3 text-base font-semibold rounded-xl border-2 transition cursor-pointer ${M}`,
                          children: [
                            j &&
                              f.jsx("img", {
                                src: j,
                                alt: Q,
                                className: "h-24 object-contain",
                              }),
                            f.jsx("span", { children: Q }),
                          ],
                        },
                        F,
                      );
                    }),
                  }),
                ],
              }),
            ],
          }),
          f.jsx(it, {
            score: N,
            totalQuestions: p.length,
            submitted: U,
            currentPage: v,
            totalPages: p.length,
            isFirstPage: v === 0,
            isLastPage: v === p.length - 1,
            onPrevPage: () => {
              (A(!1), b((K) => K - 1));
            },
            onNextPage: () => {
              (A(!1), b((K) => K + 1));
            },
            onCheck: Y,
            checkDisabled: !G || U,
            onReset: z,
            idPrefix: "mcq-img",
          }),
        ],
      });
    };

export default AA;
