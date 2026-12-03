import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const rN = () => {
      const d = window.QUIZ_DATA?.matching_image_number;
      if (!d?.pairs) return null;
      const p = d.pairs,
        v = (H) => [...H].sort(() => Math.random() - 0.5),
        [b, w] = k.useState([]),
        [_, U] = k.useState({}),
        [A, T] = k.useState(!1),
        [X, Y] = k.useState(0);
      k.useEffect(() => {
        w(v(p));
      }, [p]);
      const z = (H, L) => {
          H.dataTransfer.setData("leftId", L.toString());
        },
        N = (H, L) => {
          if ((H.preventDefault(), A)) return;
          const M = Number(H.dataTransfer.getData("leftId"));
          M &&
            U((Q) => {
              const j = { ...Q };
              return (
                Object.keys(j).forEach((J) => {
                  j[Number(J)] === M && delete j[Number(J)];
                }),
                (j[L] = M),
                j
              );
            });
        },
        G = (H) => H.preventDefault(),
        K = () => {
          let H = 0;
          (Object.entries(_).forEach(([L, M]) => {
            Number(L) === M && H++;
          }),
            Y(H),
            T(!0));
        },
        F = () => {
          (U({}), T(!1), Y(0), w(v(p)));
        };
      return f.jsxs("div", {
        className:
          "max-w-6xl mx-auto flex flex-col min-h-[calc(100vh-4rem)] bg-[var(--theme-bgcolor)] p-6",
        children: [
          f.jsx("h2", {
            className:
              "text-[24px] font-semibold text-center mb-10 text-[var(--theme-color)]",
            children: f.jsxs(f.Fragment, { children: [((window.QUIZ_DATA?.matching_text_number?.titlePrefix || window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA?.matching_text_number?.titlePrefix || window.QUIZ_DATA?.titlePrefix })), window.QUIZ_DATA?.title || "Drag the numbers and drop them in the correct boxes."] }),
          }),
          f.jsxs("div", {
            className: "grid md:grid-cols-2 gap-6 flex-1",
            children: [
              f.jsx("div", {
                className: "space-y-5",
                children: p.map((H) =>
                  f.jsxs(
                    "div",
                    {
                      className:
                        "flex items-center gap-4 bg-[var(--theme-surface)] rounded-xl shadow-md p-[10px]",
                      children: [
                        f.jsx("div", {
                          draggable: !A,
                          onDragStart: (L) => z(L, H.id),
                          className:
                            "w-[30px] h-[30px] flex items-center justify-center rounded-md bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-[18px] font-semibold cursor-grab flex-shrink-0",
                          children: H.id,
                        }),
                        f.jsx("div", {
                          className: "flex-1 flex items-center",
                          children: f.jsx("p", {
                            className: "text-[18px] text-[var(--theme-text)] leading-snug",
                            children: H.leftText,
                          }),
                        }),
                      ],
                    },
                    H.id,
                  ),
                ),
              }),
              f.jsx("div", {
                className: "space-y-5",
                children: b.map((H) => {
                  const L = _[H.id],
                    M = A && L === H.id;
                  return f.jsxs(
                    "div",
                    {
                      onDrop: (Q) => N(Q, H.id),
                      onDragOver: G,
                      className: `flex items-center gap-4 rounded-xl shadow-md p-[10px] bg-[var(--theme-surface)] transition

                ${A && L ? (M ? "ring-2 ring-[var(--theme-success-border)] bg-[var(--theme-success-soft)]" : "ring-2 ring-[var(--theme-error-border)] bg-[var(--theme-error-soft)]") : ""}`,
                      children: [
                        f.jsxs("div", {
                          className:
                            "flex flex-row items-center gap-2 shrink-0",
                          children: [
                            f.jsx("div", {
                              className: `w-[34px] h-[34px] flex items-center justify-center rounded-md border-2 text-[18px] font-bold
                    ${A ? (M ? "border-[var(--theme-success-border)] text-[var(--theme-success)] bg-[var(--theme-bgcolor)] shadow-sm" : "border-[var(--theme-error-border)] text-[var(--theme-error)] bg-[var(--theme-bgcolor)] shadow-sm") : "border-[var(--theme-color)] text-[var(--theme-color)] bg-[var(--theme-bgcolor)] shadow-inner"}`,
                              children: L || "",
                            }),
                            f.jsx(rn, {
                              answer: String(H.id),
                              visible: A && !M,
                            }),
                          ],
                        }),
                        f.jsx("div", {
                          className: "flex-1 flex items-center",
                          children: f.jsx("p", {
                            className: "text-[18px] text-[var(--theme-text)] leading-snug",
                            children: H.rightText,
                          }),
                        }),
                      ],
                    },
                    H.id,
                  );
                }),
              }),
            ],
          }),
          f.jsx(it, {
            score: X,
            totalQuestions: p.length,
            submitted: A,
            currentPage: 0,
            totalPages: 1,
            isFirstPage: !0,
            isLastPage: !0,
            onPrevPage: () => {},
            onNextPage: () => {},
            onCheck: K,
            checkDisabled: A || Object.keys(_).length < p.length,
            onReset: F,
            idPrefix: "match-num",
          }),
        ],
      });
    };

export default rN;
