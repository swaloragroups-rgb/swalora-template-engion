import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const jN = () => {
      const g = window.QUIZ_DATA,
        d = g.group_sorting?.wordBank || [],
        p = g.group_sorting?.groups || [],
        [v, b] = k.useState({}),
        [w, _] = k.useState(!1),
        U = (Y, z) => {
          w || b((N) => ({ ...N, [z]: Y }));
        },
        A = () => _(!0),
        T = () => {
          (b({}), _(!1));
        },
        X = d.filter((Y) => {
          const z = p.find((N) => N.answers.includes(Y.text))?.id;
          return v[Y.id] === z;
        }).length;
      return f.jsxs("div", {
        className:
          "max-w-7xl mx-auto p-4 md:p-6 flex flex-col min-h-[calc(100vh-4rem)]",
        children: [
          f.jsx("h2", {
            className:
              "text-lg md:text-xl font-semibold mb-2 text-center text-[var(--theme-color)]",
            children: f.jsxs(f.Fragment, { children: [(window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA.titlePrefix }), g.title] }),
          }),
          f.jsx("p", {
            className: "text-[var(--theme-text-secondary)] text-center mb-6",
            children: g.description,
          }),
          f.jsx("div", {
            className: "w-full flex items-center justify-center sm:justify-start gap-3 flex-wrap px-5 py-3 rounded-lg bg-[var(--theme-wordbank-bg)] border border-[var(--theme-wordbank-border)] mb-10",
            children: d
              .filter((Y) => !v[Y.id])
              .map((Y) =>
                f.jsxs(
                  "div",
                  {
                    draggable: !w,
                    onDragStart: (z) =>
                      z.dataTransfer.setData("wordId", String(Y.id)),
                    className:
                      "text-sm font-semibold text-[var(--theme-wordbank-chip-text)] bg-[var(--theme-wordbank-chip-bg)] px-4 py-1 rounded-full border-[1.5px] border-[var(--theme-wordbank-chip-border)] shadow-xs inline-flex cursor-grab active:cursor-grabbing hover:border-[var(--theme-color)] transition whitespace-nowrap",
                    children: [
                      Y.image &&
                        f.jsx("img", {
                          src: Y.image,
                          alt: Y.text,
                          className: "w-12 h-12 object-contain mb-2",
                        }),
                      f.jsx("span", {
                        className: "font-medium text-[var(--theme-on-primary)]",
                        children: Y.text,
                      }),
                    ],
                  },
                  Y.id,
                ),
              ),
          }),
          f.jsx("div", {
            className: "grid md:grid-cols-3 gap-6",
            children: p.map((Y) =>
              f.jsxs(
                "div",
                {
                  onDragOver: (z) => z.preventDefault(),
                  onDrop: (z) => {
                    const N = Number(z.dataTransfer.getData("wordId"));
                    U(Y.id, N);
                  },
                  className:
                    "border-2 border-solid border-[var(--theme-border-strong)] rounded-2xl p-6 min-h-[220px] bg-[var(--theme-bgcolor)] text-center",
                  children: [
                    f.jsx("h3", {
                      className:
                        "text-xl font-semibold mb-3 text-[var(--theme-color)]",
                      children: Y.label,
                    }),
                    Y.image &&
                      f.jsx("img", {
                        src: Y.image,
                        alt: Y.label,
                        className: "w-14 mx-auto mb-4",
                      }),
                    (() => {
                      const z = d.filter((G) => v[G.id] === Y.id),
                        N = Math.max(3, Y.answers.length, z.length);
                      return Array.from({ length: N }).map((G, K) => {
                        const F = z[K];
                        if (F) {
                          const H = Y.answers.includes(F.text);
                          return f.jsxs(
                            "div",
                            {
                              className: `mt-2 p-2 rounded-lg border-2 border-solid flex flex-col items-center ${w ? (H ? "bg-[var(--theme-success-soft)] border-[var(--theme-success-border)]" : "bg-[var(--theme-error-soft)] border-[var(--theme-error-border)]") : "bg-[var(--theme-bgcolor)] border-[var(--theme-border-strong)]"}`,
                              children: [
                                F.image &&
                                  f.jsx("img", {
                                    src: F.image,
                                    alt: F.text,
                                    className: "w-10 h-10 object-contain mb-1",
                                  }),
                                f.jsx("span", {
                                  className:
                                    "font-medium text-[var(--theme-color)]",
                                  children: F.text,
                                }),
                              ],
                            },
                            `placed-${F.id}`,
                          );
                        }
                        return f.jsx(
                          "div",
                          {
                            className:
                              "mt-2 p-2 rounded-lg border-2 border-dotted border-[var(--theme-border-strong)] flex items-center justify-center min-h-[40px] bg-[var(--theme-bgcolor)]",
                            children: f.jsx("span", {
                              className: "text-[var(--theme-muted-light)] text-sm",
                              children: "Drop here",
                            }),
                          },
                          `blank-${Y.id}-${K}`,
                        );
                      });
                    })(),
                  ],
                },
                Y.id,
              ),
            ),
          }),
          f.jsx(it, {
            score: X,
            totalQuestions: d.length,
            submitted: w,
            currentPage: 0,
            totalPages: 1,
            isFirstPage: !0,
            isLastPage: !0,
            onPrevPage: () => {},
            onNextPage: () => {},
            onCheck: A,
            checkDisabled: w,
            onReset: T,
            idPrefix: "group-sort",
          }),
        ],
      });
    };

export default jN;
