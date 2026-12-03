import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";

const k = React;
const xi = React;
const f = { jsx, jsxs, Fragment };
const OS = "REORDER_ITEM";

const lN = () => {
      const g = window.QUIZ_DATA;
      if (!g?.matching_image?.pairs) return null;
      const d = g.matching_image.pairs,
        p =
          g.matching_image.title ||
          "Match the pictures with the correct answers.",
        v = g.matching_image.titlePrefix || "",
        b = (J) => [...J].sort(() => Math.random() - 0.5),
        w = d,
        _ = () =>
          b(
            d.map((J) => ({
              id: J.id,
              rightImage: J.rightImage,
              rightText: J.rightText,
            })),
          ),
        [U, A] = k.useState(_()),
        [T, X] = k.useState(!1),
        Y = (J, C) => {
          const Z = [...U],
            W = Z[J];
          (Z.splice(J, 1), Z.splice(C, 0, W), A(Z));
        },
        z = (J) => !!J?.leftImage?.trim(),
        N = (J) => !!J?.rightImage?.trim(),
        G = (J) => !!J?.leftText?.trim(),
        K = (J) => !!J?.rightText?.trim(),
        F = ({
          image: J,
          text: C,
          isCorrect: Z,
          submitted: W,
          draggable: ae = !1,
          dragRef: re,
          dropRef: xe,
          correctHint: de,
        }) => {
          const Ae = !!J,
            Le = !!C;
          return f.jsxs("div", {
            className: "flex flex-col items-center w-full gap-2",
            children: [
              f.jsxs("div", {
                ref: (oe) => {
                  oe && re && xe && re(xe(oe));
                },
                className: `
            flex-1 min-w-0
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
            ${ae ? "cursor-move" : ""}
            ${W ? (Z ? "border-[var(--theme-success-border)] bg-[var(--theme-success-soft)]" : "border-[var(--theme-error-border)] bg-[var(--theme-error-soft)]") : "border-[var(--theme-border)] hover:border-[var(--theme-color)]"}
          `,
                children: [
                  Ae &&
                    f.jsx("div", {
                      className: "w-full flex justify-center mb-2",
                      children: f.jsx("img", {
                        src: J,
                        alt: "",
                        className: "max-h-24 md:max-h-32 object-contain w-auto",
                        onError: (oe) => {
                          oe.currentTarget.style.display = "none";
                        },
                      }),
                    }),
                  Le &&
                    f.jsx("p", {
                      className: `leading-snug px-1 font-bold ${Ae ? "text-sm md:text-base" : "text-base md:text-lg font-medium"}`,
                      children: C,
                    }),
                ],
              }),
              f.jsx(rn, { answer: de, visible: W && !Z && !!de }),
            ],
          });
        },
        H = ({ pair: J }) => {
          const C = z(J) ? J.leftImage : null,
            Z = G(J) ? J.leftText : null;
          return !C && !Z
            ? null
            : f.jsx(F, { image: C, text: Z, submitted: !1, isCorrect: !1 });
        },
        L = ({ item: J, index: C, leftItem: Z }) => {
          const [, W] = Fm(() => ({
              type: OS,
              item: { index: C },
              canDrag: !T,
            })),
            [, ae] = Wm(() => ({
              accept: OS,
              hover: (Ae) => {
                Ae.index !== C && (Y(Ae.index, C), (Ae.index = C));
              },
            })),
            re = T && J.id === Z.id,
            xe = N(J) ? J.rightImage : null,
            de = K(J) ? J.rightText : null;
          return !xe && !de
            ? null
            : f.jsx(F, {
                image: xe,
                text: de,
                isCorrect: re,
                submitted: T,
                draggable: !0,
                dragRef: W,
                dropRef: ae,
                correctHint:
                  Z.rightText || Z.rightImage?.split("/").pop()?.split(".")[0],
              });
        },
        M = () => X(!0),
        Q = () => {
          (A(_()), X(!1));
        },
        j = T ? U.reduce((J, C, Z) => (C.id === w[Z].id ? J + 1 : J), 0) : 0;
      return f.jsxs("div", {
        className: "min-h-screen flex flex-col bg-[var(--theme-bgcolor)]",
        children: [
          f.jsxs("div", {
            className: "flex-1 px-3 md:px-6 pt-4",
            children: [
              f.jsxs("div", {
                className:
                  "flex items-center w-[80%] gap-3 mb-4 pb-3 border-b-2 border-[var(--theme-border-strong)] mx-auto",
                children: [
                  v &&
                    f.jsx("div", {
                      className:
                        "w-9 h-9 md:w-10 md:h-10 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] flex items-center justify-center font-bold text-sm md:text-base shrink-0 shadow-md",
                      children: v,
                    }),
                  f.jsx("h2", {
                    className: "font-bold text-base md:text-lg text-[var(--theme-text)]",
                    children: p,
                  }),
                ],
              }),
              f.jsx("div", {
                className:
                  "grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-6xl mx-auto pb-4",
                children: w.map((J, C) =>
                  f.jsxs(
                    xi.Fragment,
                    {
                      children: [
                        f.jsx(H, { pair: J }),
                        f.jsx(L, { item: U[C], index: C, leftItem: J }),
                      ],
                    },
                    J.id,
                  ),
                ),
              }),
            ],
          }),
          f.jsx("div", {
            className: "border-t border-[var(--theme-border)] p-3",
            children: f.jsx(it, {
              score: j,
              totalQuestions: w.length,
              submitted: T,
              currentPage: 0,
              totalPages: 1,
              isFirstPage: !0,
              isLastPage: !0,
              onPrevPage: () => {},
              onNextPage: () => {},
              onCheck: M,
              checkDisabled: T,
              onReset: Q,
              idPrefix: "match-img",
            }),
          }),
        ],
      });
    },
    jS = "CONNECTOR",
    RS = "RIGHT_ITEM";

export default lN;
