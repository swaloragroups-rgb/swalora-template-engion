import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const xi = React;
const f = { jsx, jsxs, Fragment };

const RN = () => {
      const g = window.QUIZ_DATA,
        d = g?.select_and_tick?.questions || [],
        [p, v] = k.useState({}),
        [b, w] = k.useState({}),
        [_, U] = k.useState(!1),
        [A, T] = k.useState(0),
        [X, Y] = k.useState(4);
      k.useEffect(() => {
        const j = () => {
          const J = window.innerWidth;
          J < 640 ? Y(1) : J < 1024 ? Y(2) : Y(3);
        };
        return (
          j(),
          window.addEventListener("resize", j),
          () => window.removeEventListener("resize", j)
        );
      }, []);
      const z = Math.ceil(d.length / Math.max(1, X)),
        N = Math.min(A || 0, Math.max(0, z - 1));
      k.useEffect(() => {
        A !== N && T(N);
      }, [A, N]);
      const G = N * X,
        K = d.slice(G, G + X),
        F = () => {
          N < z - 1 && T(N + 1);
        },
        H = () => {
          N > 0 && T(N - 1);
        },
        L = () => U(!0),
        M = () => {
          (v({}), w({}), U(!1), T(0));
        },
        Q = d.filter((j) => {
          const J = p[j.id] === j.correctWord;
          if (j.images && j.images.length > 0) {
            const C = j.images.find((Z) => Z.correct)?.id;
            return J && b[j.id] === C;
          }
          return J;
        }).length;
      return f.jsxs("div", {
        className:
          "max-w-7xl mx-auto p-4 md:p-6 flex flex-col min-h-[calc(100vh-4rem)]",
        children: [
          f.jsx("h2", {
            className:
              "text-lg md:text-xl text-center font-semibold mb-6 md:mb-10",
            children: f.jsxs(f.Fragment, { children: [(window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA.titlePrefix }), g.title] }),
          }),
          f.jsx("div", {
            className:
              "flex justify-center items-start gap-4 sm:gap-6 md:gap-8 flex-wrap flex-1 py-4",
            children: K.map((j, J) => {
              (p[j.id], j.correctWord);
              const C = G + J + 1;
              return f.jsxs(
                "div",
                {
                  className:
                    "w-full max-w-[340px] sm:w-[320px] md:w-[350px] bg-[var(--theme-bgcolor)] rounded-xl shadow-md p-5 md:p-6 flex flex-col relative",
                  children: [
                    f.jsxs("div", {
                      className:
                        "absolute -top-3 -left-3 bg-[var(--theme-success)] text-[var(--theme-on-primary)] text-sm px-3 py-1 rounded-full shadow flex items-center gap-1 z-10",
                      children: [C, f.jsx("span", { children: "▷" })],
                    }),
                    j.image &&
                      f.jsx("div", {
                        className: "flex justify-center mb-4 mt-2",
                        children: f.jsx("img", {
                          src: j.image,
                          alt: "",
                          className:
                            "w-full max-h-32 md:max-h-40 object-contain rounded-md",
                        }),
                      }),
                    f.jsxs("p", {
                      className: `text-center text-sm md:text-base ${j.image ? "mt-0 mb-2" : "mt-3 mb-4"}`,
                      children: [
                        j.before &&
                          f.jsx("span", {
                            className: "mr-1",
                            children: j.before,
                          }),
                        j.options &&
                          j.options.map((Z, W) => {
                            const ae = p[j.id] === Z,
                              re = j.correctWord === Z;
                            let xe =
                              "mx-1 px-2 py-1 rounded-full cursor-pointer border inline-block transition-all ";
                            return (
                              _
                                ? re
                                  ? (xe += ae
                                      ? "bg-[var(--theme-success)] text-[var(--theme-on-primary)] font-bold shadow-sm"
                                      : "border-dashed border-[var(--theme-success-border)] text-[var(--theme-success)] bg-[var(--theme-success-soft)]")
                                  : ae
                                    ? (xe +=
                                        "bg-[var(--theme-error)] text-[var(--theme-on-primary)] line-through opacity-80")
                                    : (xe +=
                                        "bg-[var(--theme-bgcolor)] text-[var(--theme-muted-light)] opacity-50")
                                : (xe += ae
                                    ? "bg-[var(--theme-color)] text-[var(--theme-on-primary)] shadow-md scale-105"
                                    : "bg-[var(--theme-surface)] hover:bg-[var(--theme-surface-muted)] shadow-sm"),
                              f.jsxs(
                                xi.Fragment,
                                {
                                  children: [
                                    f.jsx("span", {
                                      onClick: () =>
                                        !_ && v((de) => ({ ...de, [j.id]: Z })),
                                      className: xe,
                                      children: Z,
                                    }),
                                    W < j.options.length - 1 &&
                                      j.image &&
                                      f.jsx("span", {
                                        className:
                                          "font-bold text-[var(--theme-muted-light)] mx-1",
                                        children: "/",
                                      }),
                                  ],
                                },
                                Z,
                              )
                            );
                          }),
                        j.after &&
                          f.jsx("span", {
                            className: "ml-1",
                            children: j.after,
                          }),
                      ],
                    }),
                    j.images &&
                      j.images.length > 0 &&
                      f.jsx("div", {
                        className:
                          "flex gap-4 justify-center mt-auto pt-4 flex-wrap",
                        children: j.images.map((Z) => {
                          const W = b[j.id] === Z.id,
                            ae = Z.correct;
                          let re =
                            "mt-2 w-8 h-8 md:w-10 md:h-10 text-sm md:text-base rounded-full font-bold transition-all ";
                          return (
                            _
                              ? ae
                                ? (re += W
                                    ? "bg-[var(--theme-success)] text-[var(--theme-on-primary)]"
                                    : "border-2 border-dashed border-[var(--theme-success-border)] bg-[var(--theme-bgcolor)] text-[var(--theme-success)]")
                                : W
                                  ? (re += "bg-[var(--theme-error)] text-[var(--theme-on-primary)]")
                                  : (re +=
                                      "bg-[var(--theme-surface-muted)] text-[var(--theme-muted-light)] opacity-50")
                              : (re += W
                                  ? "bg-[var(--theme-color)] text-[var(--theme-on-primary)]"
                                  : "bg-[var(--theme-primary)] hover:bg-[var(--theme-primary)]"),
                            f.jsxs(
                              "div",
                              {
                                className:
                                  "text-center flex flex-col items-center",
                                children: [
                                  f.jsx("img", {
                                    src: Z.src,
                                    alt: "",
                                    className: `w-20 h-20 md:w-24 md:h-24 object-contain rounded-md border-2 ${_ && ae ? "border-[var(--theme-success-border)]" : "border-[var(--theme-border)]"}`,
                                  }),
                                  f.jsx("button", {
                                    onClick: () =>
                                      !_ &&
                                      w((xe) => ({ ...xe, [j.id]: Z.id })),
                                    className: re,
                                    children: Z.id,
                                  }),
                                ],
                              },
                              Z.id,
                            )
                          );
                        }),
                      }),
                  ],
                },
                j.id,
              );
            }),
          }),
          f.jsx("div", {
            className:
              "mt-8 pt-6 border-t border-[var(--theme-border-strong)] w-full mt-auto shrink-0",
            children: f.jsx(it, {
              score: Q,
              totalQuestions: d.length,
              submitted: _,
              currentPage: N,
              totalPages: z,
              isFirstPage: N === 0,
              isLastPage: N === z - 1,
              onPrevPage: H,
              onNextPage: F,
              onCheck: L,
              checkDisabled: _,
              onReset: M,
              idPrefix: "select-tick",
            }),
          }),
        ],
      });
    },
    Wb = 4;

export default RN;
