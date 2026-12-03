import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const RS = "RIGHT_ITEM";
const jS = "CONNECTOR";

const aN = () => {
      const g = window.QUIZ_DATA;
      if (!g?.matching_image_3col?.pairs) return null;
      const d = g.matching_image_3col.pairs,
        p = g.matching_image_3col.connectors || [],
        v = (C) => [...C].sort(() => Math.random() - 0.5),
        b = () =>
          v(
            d.map((C) => ({
              id: C.id,
              rightImage: C.rightImage,
              rightText: C.rightText,
            })),
          ),
        [w, _] = k.useState(b()),
        [U, A] = k.useState({}),
        [T, X] = k.useState(!1),
        Y = (C, Z) => {
          if (T) return;
          const W = [...w],
            ae = W[C];
          (W.splice(C, 1), W.splice(Z, 0, ae), _(W));
        },
        z = (C) => !!C?.leftImage?.trim(),
        N = (C) => !!C?.rightImage?.trim(),
        G = ({
          image: C,
          text: Z,
          isCorrect: W,
          submitted: ae,
          draggable: re = !1,
          dragRef: xe,
          dropRef: de,
          correctHint: Ae,
        }) => {
          const oe = !!C ? "min-h-[90px]" : "h-[70px]";
          return f.jsxs("div", {
            className: "flex flex-col items-center w-full gap-2",
            children: [
              f.jsxs("div", {
                ref: (ie) => {
                  ie && xe && de && xe(de(ie));
                },
                className: `
            flex-1 min-w-0
            ${oe}
            p-3
            rounded-xl
            shadow
            border-2
            flex
            flex-col
            items-center
            justify-center
            text-center
            transition-all
            duration-200
            bg-[var(--theme-bgcolor)]
            w-full
            ${re ? "cursor-move" : ""}
            ${ae ? (W ? "border-[var(--theme-success-border)] bg-[var(--theme-success-soft)]" : "border-[var(--theme-error-border)] bg-[var(--theme-error-soft)]") : "border-[var(--theme-border)] hover:border-[var(--theme-color-active)]"}
          `,
                children: [
                  C &&
                    f.jsx("div", {
                      className: "w-full flex justify-center mb-2",
                      children: f.jsx("img", {
                        src: C,
                        alt: "",
                        className: "max-h-24 object-contain w-auto",
                        onError: (ie) => {
                          ie.currentTarget.style.display = "none";
                        },
                      }),
                    }),
                  Z &&
                    f.jsx("p", {
                      className: `leading-snug px-1 font-bold ${C ? "text-sm md:text-base" : "text-[15px] md:text-[16px] font-medium"}`,
                      children: Z,
                    }),
                ],
              }),
              f.jsx(rn, { answer: Ae, visible: ae && !W && !!Ae }),
            ],
          });
        },
        K = ({ word: C }) => {
          const [{ isDragging: Z }, W] = Fm(() => ({
              type: jS,
              item: { word: C },
              canDrag: !T,
              collect: (re) => ({ isDragging: re.isDragging() }),
            })),
            ae = Object.values(U).includes(C);
          return f.jsx("div", {
            ref: W,
            className: `px-4 py-1.5 rounded-full border text-sm font-semibold
        ${T || ae ? "bg-[var(--theme-surface)] text-[var(--theme-muted-light)] border-[var(--theme-border)]" : "bg-[var(--theme-bgcolor)] border-[var(--theme-color)] text-[var(--theme-color)] cursor-move"}
        ${Z ? "opacity-40" : ""}
        `,
            children: C,
          });
        },
        F = ({ pair: C }) => {
          const [{ isOver: Z }, W] = Wm(() => ({
              accept: jS,
              drop: (xe) => {
                A((de) => ({ ...de, [C.id]: xe.word }));
              },
              collect: (xe) => ({ isOver: xe.isOver() }),
            })),
            ae = U[C.id],
            re = T && ae === C.correctConnector;
          return f.jsxs("div", {
            className: "flex flex-col items-center w-full gap-2",
            children: [
              f.jsx("div", {
                ref: W,
                className: `h-[70px] w-full flex items-center justify-center rounded-xl border-2 font-bold
          ${T ? (re ? "border-[var(--theme-success-border)] bg-[var(--theme-success-soft)] text-[var(--theme-success)]" : "border-[var(--theme-error-border)] bg-[var(--theme-error-soft)] text-[var(--theme-error)]") : Z ? "border-[var(--theme-color)] bg-[var(--theme-primary-soft)]" : "border-[var(--theme-border)] bg-[var(--theme-bgcolor)]"}`,
                children: ae || "",
              }),
              f.jsx(rn, { answer: C.correctConnector, visible: T && !re }),
            ],
          });
        },
        H = ({ pair: C }) => {
          const Z = z(C) ? C.leftImage : null,
            W = C.leftText;
          return f.jsx(G, { image: Z, text: W, submitted: !1, isCorrect: !1 });
        },
        L = ({
          item: C,
          leftItem: Z,
          isCorrect: W,
          submitted: ae,
          dragRef: re,
          dropRef: xe,
        }) => {
          const de = N(C) ? C.rightImage : null,
            Ae = C.rightText;
          return f.jsx(G, {
            image: de,
            text: Ae,
            isCorrect: W,
            submitted: ae,
            draggable: !0,
            dragRef: re,
            dropRef: xe,
            correctHint:
              Z.rightText || Z.rightImage?.split("/").pop()?.split(".")[0],
          });
        },
        M = ({ item: C, index: Z, leftItem: W }) => {
          const [, ae] = Fm(() => ({
              type: RS,
              item: { index: Z },
              canDrag: !T,
            })),
            [, re] = Wm(() => ({
              accept: RS,
              hover: (de) => {
                de.index !== Z && (Y(de.index, Z), (de.index = Z));
              },
            })),
            xe = T && C.id === W.id;
          return f.jsx(L, {
            item: C,
            leftItem: W,
            isCorrect: xe,
            submitted: T,
            dragRef: ae,
            dropRef: re,
          });
        },
        Q = () => {
          (_(b()), A({}), X(!1));
        },
        j = w.reduce((C, Z, W) => {
          const ae = U[d[W].id] === d[W].correctConnector,
            re = Z.id === d[W].id;
          return ae && re ? C + 1 : C;
        }, 0),
        J = Object.keys(U).length === d.length;
      return f.jsxs("div", {
        className: "min-h-screen flex flex-col bg-[var(--theme-bgcolor)]",
        style: { "--theme-color-active": "var(--theme-primary)" },
        children: [
          f.jsx("div", {
            className: "flex-1 flex flex-col items-center px-6 py-10",
            children: f.jsxs("div", {
              className: "w-full max-w-[1000px]",
              children: [
                f.jsx("p", {
                  className:
                    "text-[var(--theme-color)] font-semibold text-[18px] mb-8 text-center",
                  children: f.jsxs(f.Fragment, { children: [(window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA.titlePrefix }), g.title || "Arrange the Correct Matches"] }),
                }),
                f.jsx("div", {
                  className: "flex justify-center gap-3 mb-8 flex-wrap",
                  children: p.map((C) => f.jsx(K, { word: C }, C)),
                }),
                f.jsx("div", {
                  className: "grid gap-6",
                  children: d.map((C, Z) =>
                    f.jsxs(
                      "div",
                      {
                        className: "grid grid-cols-3 gap-6 items-center",
                        children: [
                          f.jsx(H, { pair: C }),
                          f.jsx(F, { pair: C }),
                          f.jsx(M, { item: w[Z], index: Z, leftItem: C }),
                        ],
                      },
                      C.id,
                    ),
                  ),
                }),
              ],
            }),
          }),
          f.jsx(it, {
            score: j,
            totalQuestions: d.length,
            submitted: T,
            currentPage: 0,
            totalPages: 1,
            isFirstPage: !0,
            isLastPage: !0,
            onPrevPage: () => {},
            onNextPage: () => {},
            onCheck: () => X(!0),
            checkDisabled: !J || T,
            onReset: Q,
            idPrefix: "match-3col",
          }),
        ],
      });
    };

export default aN;
