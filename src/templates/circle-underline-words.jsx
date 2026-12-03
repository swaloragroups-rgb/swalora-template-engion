import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const Pb = 4;

const hN = () => {
      const g = window.QUIZ_DATA,
        {
          titlePrefix: d,
          title: p,
          instruction: v = "",
          image: b = "",
          wordBank: w = [],
          questions: _ = [],
        } = g?.circle_underline_words || {},
        [U, A] = k.useState("circle"),
        [T, X] = k.useState({}),
        [Y, z] = k.useState({}),
        [N, G] = k.useState(!1),
        [K, F] = k.useState(0),
        H = Math.ceil(_.length / Pb),
        L = K * Pb,
        M = _.slice(L, L + Pb),
        Q = (C) => {
          N ||
            (U === "circle" && X((Z) => ({ ...Z, [C]: !Z[C] })),
            U === "underline" && z((Z) => ({ ...Z, [C]: !Z[C] })));
        },
        j = N
          ? _.reduce((C, Z) => {
              let W = !0;
              return (
                Z.words.forEach((ae) => {
                  const re = `${Z.id}-${ae}`,
                    xe = T[re],
                    de = Y[re];
                  (Z.circle.includes(ae) && !xe && (W = !1),
                    Z.underline.includes(ae) && !de && (W = !1),
                    !Z.circle.includes(ae) && xe && (W = !1),
                    !Z.underline.includes(ae) && de && (W = !1));
                }),
                C + (W ? 1 : 0)
              );
            }, 0)
          : 0;
      _.every((C) =>
        C.words.some((Z) => {
          const W = `${C.id}-${Z}`;
          return T[W] || Y[W];
        }),
      );
      const J = () => {
        (X({}), z({}), G(!1), F(0));
      };
      return f.jsxs("div", {
        className: "h-screen flex flex-col bg-[var(--theme-bgcolor)] overflow-hidden",
        children: [
          f.jsx("div", {
            className: "flex-1 px-6 py-6",
            children: f.jsxs("div", {
              className: "max-w-7xl mx-auto",
              children: [
                f.jsxs("div", {
                  className: "flex items-center gap-3 mb-4",
                  children: [
                    f.jsx("div", {
                      className:
                        "bg-[var(--theme-color)] text-white font-bold w-8 h-8 flex items-center justify-center rounded-sm",
                      children: d,
                    }),
                    f.jsx("h2", {
                      className: "text-[20px] font-semibold",
                      children: p,
                    }),
                  ],
                }),
                v &&
                  f.jsx("p", { className: "text-gray-600 mb-4", children: v }),
                w.length > 0 &&
                  f.jsx("div", {
                    className: "flex flex-wrap gap-3 mb-6",
                    children: w.map((C) =>
                      f.jsx(
                        "span",
                        {
                          className: "px-3 py-1 border rounded-full bg-white",
                          children: C,
                        },
                        C,
                      ),
                    ),
                  }),
                f.jsxs("div", {
                  className: "flex gap-4 mb-6",
                  children: [
                    f.jsx("button", {
                      onClick: () => A("circle"),
                      className: `px-4 py-2 rounded font-semibold
              ${U === "circle" ? "bg-[var(--theme-color-active)] text-white" : "bg-gray-200"}`,
                      children: "Circle",
                    }),
                    f.jsx("button", {
                      onClick: () => A("underline"),
                      className: `px-4 py-2 rounded font-semibold
              ${U === "underline" ? "bg-[var(--theme-color)] text-white" : "bg-gray-200"}`,
                      children: "Underline",
                    }),
                  ],
                }),
                f.jsxs("div", {
                  className: `grid gap-10 ${b ? "lg:grid-cols-2" : ""}`,
                  children: [
                    f.jsx("div", {
                      className: "space-y-6 text-[20px]",
                      children: M.map((C) =>
                        f.jsxs(
                          "div",
                          {
                            className: "flex flex-wrap gap-2",
                            children: [
                              f.jsxs("span", {
                                className: "font-semibold",
                                children: [C.id, "."],
                              }),
                              C.words.map((Z) => {
                                const W = `${C.id}-${Z}`,
                                  ae = T[W],
                                  re = Y[W];
                                let xe = "";
                                if (
                                  (ae && (xe += " border rounded-full px-2"),
                                  re && (xe += " underline decoration-2"),
                                  N)
                                ) {
                                  const de = C.circle.includes(Z),
                                    Ae = C.underline.includes(Z);
                                  (ae
                                    ? (xe += de
                                        ? " border-[var(--theme-success-border)] border-2 shadow-sm"
                                        : " border-[var(--theme-error-border)] border-2 shadow-sm")
                                    : de &&
                                      (xe +=
                                        " border-2 border-dashed border-[var(--theme-success-border)] opacity-80 px-2 rounded-full"),
                                    re
                                      ? (xe += Ae
                                          ? " decoration-green-600 decoration-3"
                                          : " decoration-red-600 decoration-3")
                                      : Ae &&
                                        (xe +=
                                          " underline decoration-dashed decoration-green-400 decoration-2 opacity-80"));
                                }
                                return f.jsx(
                                  "span",
                                  {
                                    onClick: () => Q(W),
                                    className: `cursor-pointer px-1 ${xe}`,
                                    children: Z,
                                  },
                                  W,
                                );
                              }),
                            ],
                          },
                          C.id,
                        ),
                      ),
                    }),
                    b &&
                      f.jsx("div", {
                        className: "flex justify-center",
                        children: f.jsx("img", {
                          src: b,
                          className: "max-w-full h-auto object-contain",
                        }),
                      }),
                  ],
                }),
              ],
            }),
          }),
          f.jsx(it, {
            score: j,
            totalQuestions: _.length,
            submitted: N,
            currentPage: K,
            totalPages: H,
            isFirstPage: K === 0,
            isLastPage: K === H - 1,
            onPrevPage: () => F((C) => Math.max(0, C - 1)),
            onNextPage: () => F((C) => Math.min(H - 1, C + 1)),
            onCheck: () => G(!0),
            checkDisabled: N,
            onReset: J,
            idPrefix: "circle-underline",
          }),
        ],
      });
    };

export default hN;
