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

const Vb = 8,
    DS = () => {
      const g = window.QUIZ_DATA,
        {
          titlePrefix: d,
          title: p,
          wordBox: v = [],
          questions: b = [],
        } = g?.fib_with_Simple || {},
        [w, _] = k.useState({}),
        [U, A] = k.useState(!1),
        [T, X] = k.useState(0);
      if (
        (k.useEffect(() => {
          const H = {};
          (b.forEach((L) => {
            L.prefilled && (H[L.id] = L.prefilled);
          }),
            _(H));
        }, [b]),
        !b.length)
      )
        return null;
      const Y = Math.ceil(b.length / Vb),
        z = T * Vb,
        N = b.slice(z, z + Vb),
        G = (H) => {
          if (U) return;
          const L = b.find((M) => !w[M.id]);
          L && _((M) => ({ ...M, [L.id]: H }));
        },
        K = b.reduce(
          (H, L) =>
            L.prefilled || !w[L.id]
              ? H
              : H + (w[L.id].toLowerCase() === L.answer.toLowerCase() ? 1 : 0),
          0,
        ),
        F = () => {
          const H = {};
          (b.forEach((L) => {
            L.prefilled && (H[L.id] = L.prefilled);
          }),
            _(H),
            A(!1),
            X(0));
        };
      return f.jsxs("div", {
        className: "h-screen flex flex-col bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif] overflow-hidden",
        children: [
          f.jsx("div", {
            className: "flex-1 flex flex-col px-4 md:px-16 pt-6",
            children: f.jsxs("div", {
              className: "max-w-6xl mx-auto w-full",
              children: [
                f.jsx(TemplateHeader, {
                  titlePrefix: d || g?.titlePrefix,
                  title: p,
                }),
                v.length > 0 &&
                  f.jsx(WordBank, {
                    words: v,
                    className: "mb-6",
                    disabled: U,
                    usedWords: Object.values(w).filter(Boolean),
                    onWordClick: G,
                  }),
                f.jsx("div", {
                  className: "space-y-6",
                  children: N.map((H) => {
                    const L = w[H.id],
                      M = () =>
                        U
                          ? L
                            ? L.toLowerCase() === H.answer.toLowerCase()
                              ? "border-[var(--theme-success-border)] text-[var(--theme-success)] font-bold"
                              : "border-[var(--theme-error-border)] text-[var(--theme-error)] font-bold"
                            : "border-[var(--theme-muted)]"
                          : "border-[var(--theme-color)]/60 focus:border-[var(--theme-color-active)]";
                    return f.jsxs(
                      "div",
                      {
                        className: "flex flex-wrap items-center text-[18px]",
                        children: [
                          f.jsxs("span", {
                            className: "mr-2 font-semibold",
                            children: [H.id, "."],
                          }),
                          f.jsx("span", { children: H.text }),
                          f.jsxs("div", {
                            className: "inline-flex items-center",
                            children: [
                              f.jsx("input", {
                                type: "text",
                                value: L || "",
                                onChange: (Q) =>
                                  _((j) => ({ ...j, [H.id]: Q.target.value })),
                                disabled: U || H.prefilled,
                                className: `mx-2 w-[160px] md:w-[220px] bg-transparent outline-none border-b-2 border-dotted text-center ${M()}`,
                              }),
                              f.jsx(rn, {
                                answer: H.answer,
                                visible:
                                  U &&
                                  !H.prefilled &&
                                  L?.trim().toLowerCase() !==
                                    H.answer.toLowerCase(),
                              }),
                            ],
                          }),
                        ],
                      },
                      H.id,
                    );
                  }),
                }),
              ],
            }),
          }),
          f.jsx(it, {
            score: K,
            totalQuestions: b.filter((H) => !H.prefilled).length,
            submitted: U,
            currentPage: T,
            totalPages: Y,
            isFirstPage: T === 0,
            isLastPage: T === Y - 1,
            onPrevPage: () => X((H) => Math.max(0, H - 1)),
            onNextPage: () => X((H) => Math.min(Y - 1, H + 1)),
            onCheck: () => A(!0),
            checkDisabled: U,
            onReset: F,
            idPrefix: "name-pictures",
          }),
        ],
      });
    },
    YA = 70;

export default DS;
