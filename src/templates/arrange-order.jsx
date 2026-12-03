import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const CS = "WORD";

const nN = () => {
      const g = window.QUIZ_DATA;
      if (!g || g.type !== "arrange-order")
        return f.jsx("div", {
          className: "text-center text-[var(--theme-error)] mt-10",
          children: "No Arrange Order Data Found",
        });
      const d = g.arrange_order?.questions || [],
        [p, v] = k.useState(0),
        [b, w] = k.useState({}),
        [_, U] = k.useState(!1),
        A = d[p],
        T = k.useMemo(() => [...A.words].sort(() => Math.random() - 0.5), [p]),
        X = b[p] || [],
        Y = T.filter(
          (F, H) =>
            !X.includes(F) ||
            X.filter((L) => L === F).length < T.filter((L) => L === F).length,
        ),
        z = _
          ? d.reduce((F, H, L) => {
              const M = b[L] || [],
                Q =
                  M.length === H.answer.length &&
                  M.every(
                    (j, J) => j?.toLowerCase() === H.answer[J]?.toLowerCase(),
                  );
              return F + (Q ? 1 : 0);
            }, 0)
          : 0,
        N = ({ word: F }) => {
          const [{ isDragging: H }, L] = Fm(() => ({
            type: CS,
            item: { word: F },
            collect: (M) => ({ isDragging: !!M.isDragging() }),
          }));
          return f.jsx("span", {
            ref: L,
            className: `px-4 py-2 bg-[var(--theme-success)] text-[var(--theme-on-primary)] rounded-md cursor-move shadow
        hover:bg-[var(--theme-primary-hover)] transition
        ${H ? "opacity-50" : ""}`,
            children: F,
          });
        },
        G = ({ position: F }) => {
          const [{ isOver: H }, L] = Wm(() => ({
              accept: CS,
              drop: (C) => {
                _ ||
                  w((Z) => {
                    const W = { ...Z },
                      ae = W[p] || [];
                    return ((ae[F] = C.word), (W[p] = [...ae]), W);
                  });
              },
              collect: (C) => ({ isOver: !!C.isOver() }),
            })),
            M = b[p] || [],
            Q = A.answer || [],
            j = _ && M[F]?.toLowerCase() === Q[F]?.toLowerCase(),
            J = _ && M[F] && M[F]?.toLowerCase() !== Q[F]?.toLowerCase();
          return f.jsxs("div", {
            className: "flex flex-row items-center gap-1",
            children: [
              f.jsx("div", {
                ref: L,
                className: `min-w-[80px] h-10 flex items-center justify-center border rounded-md text-sm px-2 font-bold
          ${_ ? (j ? "border-[var(--theme-success-border)] bg-[var(--theme-success-soft)] text-[var(--theme-success)]" : J ? "border-[var(--theme-error-border)] bg-[var(--theme-error-soft)] text-[var(--theme-error)]" : "border-[var(--theme-border-strong)] shadow-inner") : H ? "bg-[var(--theme-primary-soft)] border-[var(--theme-primary-border)]" : "bg-[var(--theme-bgcolor)] border-[var(--theme-border-strong)]"}`,
                children: M[F] || "",
              }),
              f.jsx(rn, { answer: Q[F], visible: !!J }),
            ],
          });
        },
        K = () => {
          (w({}), U(!1), v(0));
        };
      return f.jsxs("div", {
        className: "max-w-4xl mx-auto p-6",
        children: [
          f.jsx("h1", {
            className: "text-xl text-center font-semibold mb-8",
            children: f.jsxs(f.Fragment, { children: [(window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA.titlePrefix }), g.title] }),
          }),
          f.jsxs("div", {
            className: "text-center mb-6 font-medium",
            children: ["Question ", p + 1, " of ", d.length],
          }),
          f.jsx("div", {
            className: "flex flex-wrap justify-center gap-3 mb-8",
            children: Y.map((F, H) => f.jsx(N, { word: F }, H)),
          }),
          f.jsxs("div", {
            className:
              "bg-[var(--theme-bgcolor)] p-6 rounded-xl shadow-md flex flex-wrap gap-2 justify-center",
            children: [
              A.words.map((F, H) => f.jsx(G, { position: H }, H)),
              f.jsx("span", { children: "." }),
            ],
          }),
          f.jsx("div", {
            className: "mt-8",
            children: f.jsx(it, {
              score: z,
              totalQuestions: d.length,
              submitted: _,
              currentPage: p,
              totalPages: d.length,
              isFirstPage: p === 0,
              isLastPage: p === d.length - 1,
              onPrevPage: () => v((F) => Math.max(F - 1, 0)),
              onNextPage: () => v((F) => Math.min(F + 1, d.length - 1)),
              onCheck: () => U(!0),
              checkDisabled: _,
              onReset: K,
              idPrefix: "arrange",
            }),
          }),
        ],
      });
    },
    OS = "REORDER_ITEM";

export default nN;
