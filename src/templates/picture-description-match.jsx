import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const pN = () => {
      const g = window.QUIZ_DATA,
        {
          titlePrefix: d,
          title: p,
          statements: v = [],
          items: b = [],
        } = g?.picture_description_match || {},
        [w, _] = k.useState({}),
        [U, A] = k.useState(!1),
        [T, X] = k.useState(0),
        [Y, z] = k.useState(4);
      if (
        (k.useEffect(() => {
          const M = () => {
            window.innerWidth < 768 ? z(2) : z(4);
          };
          return (
            M(),
            window.addEventListener("resize", M),
            () => window.removeEventListener("resize", M)
          );
        }, []),
        !b.length)
      )
        return null;
      const N = Math.ceil(b.length / Y),
        G = T * Y,
        K = b.slice(G, G + Y),
        F = b.reduce((M, Q) => M + (w[Q.id] === Q.correct ? 1 : 0), 0),
        H = b.every((M) => w[M.id]),
        L = () => {
          (_({}), A(!1), X(0));
        };
      return f.jsxs("div", {
        className: "min-h-screen flex flex-col bg-[var(--theme-bgcolor)]",
        children: [
          f.jsx("div", {
            className: "flex-1 px-4 md:px-16 pt-6",
            children: f.jsxs("div", {
              className: "max-w-7xl mx-auto",
              children: [
                f.jsxs("div", {
                  className: "flex items-center gap-3 mb-4",
                  children: [
                    f.jsx("div", {
                      className:
                        "bg-[var(--theme-color)] text-[var(--theme-on-primary)] font-bold w-7 h-7 flex items-center justify-center text-sm",
                      children: d,
                    }),
                    f.jsx("h2", {
                      className: "text-lg md:text-[22px] font-bold text-[var(--theme-text)]",
                      children: p,
                    }),
                  ],
                }),
                f.jsx("div", {
                  className:
                    "border border-[var(--theme-primary-border)] rounded-xl p-4 grid grid-cols-1 md:grid-cols-2 gap-2 mb-6 bg-[var(--theme-bgcolor)] text-sm md:text-[18px]",
                  children: v.map((M) =>
                    f.jsxs(
                      "div",
                      {
                        children: [
                          f.jsxs("b", { children: [M.label, "."] }),
                          " ",
                          M.text,
                        ],
                      },
                      M.label,
                    ),
                  ),
                }),
                f.jsx("div", {
                  className: "grid grid-cols-1 sm:grid-cols-2 gap-10",
                  children: K.map((M) =>
                    f.jsxs(
                      "div",
                      {
                        className: "flex flex-col items-center",
                        children: [
                          f.jsxs("div", {
                            className: "text-[18px] font-semibold mb-2",
                            children: [M.id, "."],
                          }),
                          f.jsx("img", {
                            src: M.image,
                            className:
                              "h-28 md:h-32 object-cover rounded-lg mb-3",
                          }),
                          f.jsxs("div", {
                            className:
                              "flex flex-row items-center justify-center gap-2 mt-3 w-full",
                            children: [
                              f.jsx("input", {
                                type: "text",
                                placeholder: "write letter (a–f)",
                                value: w[M.id] || "",
                                onChange: (Q) =>
                                  _((j) => ({
                                    ...j,
                                    [M.id]: Q.target.value.toLowerCase(),
                                  })),
                                disabled: U,
                                className: `flex-1 min-w-0 md:max-w-[160px] max-w-[120px] text-center bg-transparent outline-none border-b-2 border-dotted text-[16px] md:text-[18px]
                      ${U ? (w[M.id] === M.correct ? "border-[var(--theme-success-border)] text-[var(--theme-success)] font-bold" : "border-[var(--theme-error-border)] text-[var(--theme-error)] font-bold") : "border-[var(--theme-muted)] focus:border-[var(--theme-color-active)]"}`,
                              }),
                              f.jsx(rn, {
                                answer: M.correct,
                                visible: U && w[M.id] !== M.correct,
                              }),
                            ],
                          }),
                        ],
                      },
                      M.id,
                    ),
                  ),
                }),
              ],
            }),
          }),
          f.jsx(it, {
            score: F,
            totalQuestions: b.length,
            submitted: U,
            currentPage: T,
            totalPages: N,
            isFirstPage: T === 0,
            isLastPage: T === N - 1,
            onPrevPage: () => X((M) => Math.max(0, M - 1)),
            onNextPage: () => X((M) => Math.min(N - 1, M + 1)),
            onCheck: () => A(!0),
            checkDisabled: !H || U,
            onReset: L,
            idPrefix: "picture-description-match",
          }),
        ],
      });
    },
    Fb = 3;

export default pN;
