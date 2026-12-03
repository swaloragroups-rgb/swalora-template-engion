import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const xi = React;
const f = { jsx, jsxs, Fragment };

const OA = () => {
      const g = window.QUIZ_DATA?.color_box;
      if (!g)
        return f.jsx("div", {
          className:
            "w-full h-screen flex items-center justify-center bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif]",
          children: f.jsx("p", {
            className: "text-[var(--theme-muted)] text-lg",
            children: "Loading Color Box data...",
          }),
        });
      const { questions: d } = g,
        p = window.QUIZ_DATA?.title || "D. Select the correct answer.",
        [v, b] = k.useState(new Array(d.length).fill(-1)),
        [w, _] = k.useState(!1),
        U = v.every((Y) => Y !== -1),
        A = d.reduce((Y, z, N) => Y + (v[N] === z.correctIndex ? 1 : 0), 0),
        T = (Y, z) => {
          if (w) return;
          const N = [...v];
          ((N[Y] = z), b(N));
        },
        X = () => {
          (b(new Array(d.length).fill(-1)), _(!1));
        };
      return f.jsxs("div", {
        className:
          "min-h-screen flex flex-col bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif]",
        children: [
          f.jsx("div", {
            className: "flex-1 flex flex-col items-center px-4 py-10 md:py-12",
            children: f.jsxs("div", {
              className: "w-full max-w-[900px]",
              children: [
                f.jsx("h1", {
                  className:
                    "text-[var(--theme-color)] font-semibold text-[22px] md:text-[24px] mb-6 px-2",
                  children: f.jsxs(f.Fragment, { children: [((window.QUIZ_DATA?.color_box?.titlePrefix || window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA?.color_box?.titlePrefix || window.QUIZ_DATA?.titlePrefix })), p] }),
                }),
                f.jsx("div", {
                  className:
                    "bg-[var(--theme-bgcolor)] rounded-2xl shadow-sm border border-[var(--theme-border-subtle)]/50 overflow-hidden",
                  children: f.jsx("div", {
                    className: "flex flex-col divide-y divide-[var(--theme-border-subtle)]",
                    children: d.map((Y, z) => {
                      const N = v[z];
                      return (
                        w && Y.correctIndex,
                        f.jsxs(
                          "div",
                          {
                            className:
                              "flex items-start md:items-center gap-3 px-6 py-5 hover:bg-[var(--theme-bgcolor)]/50 transition-colors",
                            children: [
                              f.jsx("div", {
                                className:
                                  "flex items-center justify-center h-[32px]",
                                children: f.jsx("div", {
                                  className:
                                    "w-2 h-2 rounded-full bg-[var(--theme-surface-strong)] shrink-0",
                                }),
                              }),
                              f.jsxs("div", {
                                className:
                                  "flex flex-col md:flex-row md:items-center flex-wrap gap-x-3 gap-y-2",
                                children: [
                                  f.jsxs("span", {
                                    className:
                                      "text-[20px] md:text-[22px] text-[var(--theme-text)] tracking-wide",
                                    children: [z + 1, ". ", Y.sentence],
                                  }),
                                  f.jsx("div", {
                                    className:
                                      "flex items-center flex-wrap gap-2 text-[20px] md:text-[22px] ml-0 md:ml-2",
                                    children: Y.options.map((G, K) => {
                                      const F = N === K,
                                        H = K === Y.correctIndex;
                                      let L =
                                        "px-2 rounded transition-all duration-200 cursor-pointer select-none ";
                                      return (
                                        w
                                          ? (H
                                              ? (L +=
                                                  "bg-[var(--theme-success)] text-[var(--theme-on-primary)] shadow-sm")
                                              : F && !H
                                                ? (L +=
                                                    "bg-[var(--theme-error)] text-[var(--theme-on-primary)] shadow-sm line-through")
                                                : (L +=
                                                    "text-[var(--theme-color)]/50 hover:bg-transparent"),
                                            (L += " cursor-default"))
                                          : F
                                            ? (L +=
                                                "bg-[var(--theme-color)] text-[var(--theme-on-primary)] shadow-sm")
                                            : (L +=
                                                "text-[var(--theme-color)] hover:bg-[var(--theme-primary-soft)]"),
                                        f.jsxs(
                                          xi.Fragment,
                                          {
                                            children: [
                                              K > 0 &&
                                                f.jsx("span", {
                                                  className:
                                                    "text-[var(--theme-muted-light)] font-light mx-1 scale-y-110",
                                                  children: "/",
                                                }),
                                              f.jsx("span", {
                                                className: L,
                                                onClick: () => T(z, K),
                                                children: G,
                                              }),
                                            ],
                                          },
                                          K,
                                        )
                                      );
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          },
                          Y.id,
                        )
                      );
                    }),
                  }),
                }),
              ],
            }),
          }),
          f.jsx(it, {
            score: A,
            totalQuestions: d.length,
            submitted: w,
            onCheck: () => _(!0),
            checkDisabled: !U || w,
            onReset: X,
            idPrefix: "color-box",
            currentPage: 0,
            totalPages: 1,
            isFirstPage: !0,
            isLastPage: !0,
            onPrevPage: () => {},
            onNextPage: () => {},
          }),
        ],
      });
    };

export default OA;
