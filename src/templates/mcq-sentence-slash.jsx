import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const xi = React;
const f = { jsx, jsxs, Fragment };

const NA = () => {
      const g = window.QUIZ_DATA?.mcq_sentence_slash;
      if (!g || !g.questions)
        return f.jsx("div", {
          className: "p-10 text-gray-500 font-medium text-center",
          children: "Quiz data not found.",
        });
      const d = g.questions,
        [p, v] = k.useState(Array(d.length).fill(-1)),
        [b, w] = k.useState(!1),
        [_, U] = k.useState(0),
        [A, T] = k.useState(!1);
      k.useEffect(() => {
        const G = () => {
          T(window.innerWidth < 1024);
        };
        return (
          G(),
          window.addEventListener("resize", G),
          () => window.removeEventListener("resize", G)
        );
      }, []);
      const X = p.filter((G, K) => G === d[K].correctIndex).length,
        Y = (G, K) => {
          b ||
            v((F) => {
              const H = [...F];
              return ((H[G] = K), H);
            });
        },
        z = () => {
          (v(Array(d.length).fill(-1)), w(!1), U(0));
        },
        N = (G, K) =>
          f.jsxs(
            "div",
            {
              className:
                "flex flex-col sm:flex-row items-center sm:items-start bg-white p-4 rounded-xl shadow-sm border border-gray-100 w-full",
              children: [
                G.image &&
                  f.jsx("img", {
                    src: G.image,
                    alt: "",
                    className:
                      "h-24 sm:h-28 object-contain mb-3 sm:mb-0 sm:mr-5 flex-shrink-0",
                  }),
                f.jsxs("div", {
                  className:
                    "flex flex-wrap items-center gap-y-2 text-[15px] sm:text-[16px] md:text-[18px] font-medium text-gray-800 w-full leading-relaxed",
                  children: [
                    G.prefix &&
                      f.jsx("span", { className: "mr-2", children: G.prefix }),
                    f.jsx("div", {
                      className:
                        "bg-gray-100 rounded-full px-3 py-1 flex flex-wrap items-center shadow-inner",
                      children: G.options.map((F, H) => {
                        const L = p[K] === H,
                          M = H === G.correctIndex;
                        let Q =
                          "cursor-pointer px-2 py-1 transition-all duration-200 text-[14px] sm:text-[15px]";
                        return (
                          b
                            ? M
                              ? (Q +=
                                  " border-2 border-[var(--theme-success-border)] rounded-full text-[var(--theme-success)] bg-[var(--theme-success-soft)]")
                              : L && !M
                                ? (Q +=
                                    " border-2 border-[var(--theme-error-border)] rounded-full text-[var(--theme-error)] bg-[var(--theme-error-soft)]")
                                : (Q +=
                                    " border-2 border-transparent text-gray-500")
                            : L
                              ? (Q +=
                                  " border-2 border-[var(--theme-color)] rounded-full text-[var(--theme-color)] bg-[var(--theme-primary-soft)]")
                              : (Q +=
                                  " border-2 border-transparent hover:text-[var(--theme-primary)]"),
                          f.jsxs(
                            xi.Fragment,
                            {
                              children: [
                                f.jsx("span", {
                                  onClick: () => Y(K, H),
                                  className: Q,
                                  children: F,
                                }),
                                H < G.options.length - 1 &&
                                  f.jsx("span", {
                                    className: "mx-1 text-gray-400 font-light",
                                    children: "/",
                                  }),
                              ],
                            },
                            H,
                          )
                        );
                      }),
                    }),
                    G.suffix &&
                      f.jsx("span", { className: "ml-2", children: G.suffix }),
                  ],
                }),
              ],
            },
            G.id,
          );
      return f.jsxs("div", {
        className:
          "min-h-screen bg-[var(--theme-surface)] px-4 sm:px-8 lg:px-16 py-8 flex flex-col",
        children: [
          f.jsx("div", {
            className: "mb-6 text-center sm:text-left",
            children: f.jsxs("h2", {
              className:
                "text-[20px] sm:text-[22px] md:text-[26px] font-semibold text-gray-800",
              children: [((g?.titlePrefix || window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-white text-xs font-bold mr-2 align-middle", children: g?.titlePrefix || window.QUIZ_DATA?.titlePrefix })), 
                f.jsx("span", {
                  className:
                    "text-[var(--theme-color)] font-bold bg-[var(--theme-primary-soft)] px-3 py-1 rounded-full mr-3 text-sm",
                  children: "A.",
                }),
                g.title,
              ],
            }),
          }),
          !A &&
            f.jsx("div", {
              className:
                "grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14 w-full max-w-6xl mx-auto",
              children: d.map((G, K) => N(G, K)),
            }),
          A &&
            f.jsx("div", {
              className: "flex justify-center mb-14 px-2",
              children: N(d[_], _),
            }),
          f.jsx(it, {
            score: X,
            totalQuestions: d.length,
            submitted: b,
            currentPage: _,
            totalPages: d.length,
            isFirstPage: !A || _ === 0,
            isLastPage: !A || _ === d.length - 1,
            onPrevPage: () => {
              A && U((G) => Math.max(G - 1, 0));
            },
            onNextPage: () => {
              A && U((G) => Math.min(G + 1, d.length - 1));
            },
            onCheck: () => w(!0),
            checkDisabled: p.includes(-1) || b,
            onReset: z,
            idPrefix: "mcq-sentence",
          }),
        ],
      });
    },
    Gb = 6;

export default NA;
