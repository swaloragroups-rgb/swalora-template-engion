import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const TS = ["A", "B", "C", "D", "E", "F"],
    wA = ({ questions: g, quizData: d }) => {
      const [p, v] = k.useState(0),
        [b, w] = k.useState(Array(g.length).fill(-1)),
        [_, U] = k.useState(Array(g.length).fill(!1)),
        [A, T] = k.useState(!1),
        X = b.filter((Q, j) => Q === g[j].correctIndex).length,
        Y = g[p],
        z = ((p + 1) / g.length) * 100,
        N = k.useCallback(
          (Q) => {
            if (_[p]) return;
            const j = [...b];
            ((j[p] = Q), w(j));
            const J = [..._];
            ((J[p] = !0), U(J));
          },
          [p, b, _],
        ),
        G = k.useCallback(() => {
          p < g.length - 1 && v((Q) => Q + 1);
        }, [p, g.length]),
        K = k.useCallback(() => {
          p > 0 && v((Q) => Q - 1);
        }, [p]),
        F = k.useCallback(() => {
          (T(!0),
            X / g.length >= 0.6 &&
              EA({ particleCount: 150, spread: 80, origin: { y: 0.6 } }));
        }, [X, g.length]),
        H = k.useCallback(() => {
          (v(0),
            w(Array(g.length).fill(-1)),
            U(Array(g.length).fill(!1)),
            T(!1));
        }, [g.length]),
        L = _.every(Boolean);
      if (A) {
        const Q = X / g.length;
        return f.jsx("div", {
          className:
            "min-h-screen bg-[var(--theme-bgcolor)] flex items-center justify-center p-4",
          children: f.jsxs("div", {
            className:
              "bg-white rounded-3xl shadow-2xl max-w-lg w-full p-10 text-center space-y-6",
            children: [
              f.jsxs("div", {
                className: `mx-auto w-28 h-28 rounded-full flex items-center justify-center text-5xl font-bold text-white shadow-lg ${Q >= 0.8 ? "bg-gradient-to-br from-emerald-400 to-green-600" : Q >= 0.5 ? "bg-gradient-to-br from-amber-400 to-yellow-600" : "bg-gradient-to-br from-rose-400 to-red-600"}`,
                children: [X, "/", g.length],
              }),
              f.jsx("h2", {
                className: "text-2xl font-bold text-gray-800",
                children:
                  Q >= 0.8
                    ? "🎉 Excellent!"
                    : Q >= 0.5
                      ? "👍 Good Job!"
                      : "📚 Keep Practicing!",
              }),
              f.jsxs("p", {
                className: "text-gray-500",
                children: [
                  "You answered ",
                  X,
                  " out of ",
                  g.length,
                  " questions correctly.",
                ],
              }),
              f.jsx("div", {
                className:
                  "w-full bg-gray-100 rounded-full h-3 overflow-hidden",
                children: f.jsx("div", {
                  className: `h-full rounded-full transition-all duration-700 ${Q >= 0.8 ? "bg-[var(--theme-success)]" : Q >= 0.5 ? "bg-[var(--theme-warning)]" : "bg-[var(--theme-error)]"}`,
                  style: { width: `${Q * 100}%` },
                }),
              }),
              f.jsx("div", {
                className: "pt-4 space-y-3",
                children: g.map((j, J) => {
                  const C = b[J] === j.correctIndex;
                  return f.jsxs(
                    "div",
                    {
                      className: `flex items-center gap-3 p-3 rounded-xl text-left text-sm ${C ? "bg-[var(--theme-success-soft)] text-[var(--theme-success)]" : "bg-[var(--theme-error-soft)] text-[var(--theme-error)]"}`,
                      children: [
                        f.jsx("span", {
                          className: "text-lg",
                          children: C ? "✅" : "❌",
                        }),
                        f.jsx("span", {
                          className: "flex-1 line-clamp-1",
                          children: j.question,
                        }),
                      ],
                    },
                    J,
                  );
                }),
              }),
              f.jsx("button", {
                onClick: H,
                className:
                  "mt-4 w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer",
                children: "Try Again",
              }),
            ],
          }),
        });
      }
      const M = d?.mcq_with_options?.image || d?.mcq?.image;
      return f.jsxs("div", {
        className:
          "min-h-screen bg-[var(--theme-bgcolor)] flex flex-col",
        children: [
          f.jsxs("header", {
            className: `px-6 pt-6 pb-2 mx-auto w-full ${M ? "max-w-6xl" : "max-w-3xl"}`,
            children: [
              f.jsx("h1", {
                className:
                  "text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 text-center",
                children: f.jsxs(f.Fragment, { children: [(window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-white text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA.titlePrefix }), d?.title || "Quiz"] }),
              }),
              f.jsxs("div", {
                className: "mt-4 flex items-center gap-3",
                children: [
                  f.jsxs("span", {
                    className: "text-xs font-semibold text-[var(--theme-primary)]",
                    children: [p + 1, "/", g.length],
                  }),
                  f.jsx("div", {
                    className:
                      "flex-1 bg-gray-200 rounded-full h-2 overflow-hidden",
                    children: f.jsx("div", {
                      className:
                        "h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500 ease-out",
                      style: { width: `${z}%` },
                    }),
                  }),
                ],
              }),
            ],
          }),
          f.jsxs("main", {
            className: `flex-1 flex flex-col md:flex-row items-center justify-center px-4 py-6 gap-6 mx-auto w-full ${M ? "max-w-6xl" : "max-w-3xl"}`,
            children: [
              M &&
                f.jsx("div", {
                  className:
                    "w-full md:w-1/2 flex items-center justify-center bg-white/40 p-4 rounded-3xl border border-white/60 shadow-sm h-full max-h-[70vh]",
                  children: f.jsx("img", {
                    src: M,
                    alt: "quiz topic",
                    className: "max-h-full w-full object-contain rounded-2xl",
                  }),
                }),
              f.jsxs("div", {
                className: `w-full ${M ? "md:w-1/2" : "max-w-3xl"}`,
                children: [
                  f.jsxs("div", {
                    className: "bg-white rounded-3xl shadow-xl p-8 space-y-6",
                    children: [
                      f.jsxs("div", {
                        className: "flex items-start gap-4",
                        children: [
                          f.jsx("span", {
                            className:
                              "shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold flex items-center justify-center text-sm shadow",
                            children: p + 1,
                          }),
                          f.jsx("p", {
                            className:
                              "text-lg font-semibold text-gray-800 leading-relaxed pt-1",
                            children: Y.question,
                          }),
                        ],
                      }),
                      Y.image &&
                        f.jsx("div", {
                          className: "flex justify-center",
                          children: f.jsx("img", {
                            src: Y.image,
                            alt: "question illustration",
                            className:
                              "max-h-48 object-contain rounded-xl border border-gray-100 shadow-sm",
                          }),
                        }),
                      f.jsx("div", {
                        className: `grid gap-3 ${Y.optionImages?.length ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2"}`,
                        children: Y.options.map((Q, j) => {
                          const J = b[p] === j,
                            C = _[p],
                            Z = j === Y.correctIndex,
                            W = Y.optionImages?.[j];
                          let ae =
                            "relative flex transition-all duration-300 cursor-pointer border-2 rounded-2xl overflow-hidden ";
                          return (
                            (ae += W
                              ? "flex-col items-center p-3 gap-2 "
                              : "flex-row items-center gap-3 p-4 "),
                            C
                              ? Z
                                ? (ae +=
                                    "border-[var(--theme-success-border)] bg-[var(--theme-success-soft)] shadow-md shadow-emerald-100")
                                : J
                                  ? (ae +=
                                      "border-[var(--theme-error-border)] bg-[var(--theme-error-soft)] shadow-md shadow-rose-100")
                                  : (ae +=
                                      "border-gray-100 bg-[var(--theme-bgcolor)] opacity-60")
                              : J
                                ? (ae +=
                                    "border-[var(--theme-primary-border)] bg-[var(--theme-primary-soft)] shadow-md shadow-indigo-100 scale-[1.02]")
                                : (ae +=
                                    "border-gray-200 bg-white hover:border-[var(--theme-primary-border)] hover:bg-[var(--theme-primary-soft)] hover:shadow-md hover:scale-[1.01]"),
                            f.jsxs(
                              "button",
                              {
                                onClick: () => N(j),
                                disabled: C,
                                className: ae,
                                children: [
                                  W &&
                                    f.jsx("div", {
                                      className: "w-full flex justify-center",
                                      children: f.jsx("img", {
                                        src: W,
                                        alt: `option ${TS[j]}`,
                                        className:
                                          "h-24 w-full object-cover rounded-xl border border-gray-100",
                                      }),
                                    }),
                                  f.jsxs("div", {
                                    className: `flex items-center gap-2 ${W ? "w-full" : "flex-1 min-w-0"}`,
                                    children: [
                                      f.jsx("span", {
                                        className: `shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${C && Z ? "bg-[var(--theme-success)] text-white" : C && J ? "bg-[var(--theme-error)] text-white" : J ? "bg-[var(--theme-primary)] text-white" : "bg-gray-100 text-gray-600"}`,
                                        children: TS[j],
                                      }),
                                      f.jsx("span", {
                                        className: `text-left font-medium text-sm ${C && Z ? "text-[var(--theme-success)]" : C && J ? "text-[var(--theme-error)]" : "text-gray-700"}`,
                                        children: Q,
                                      }),
                                      C &&
                                        Z &&
                                        f.jsx("span", {
                                          className:
                                            "ml-auto text-[var(--theme-success)] text-xl",
                                          children: "✓",
                                        }),
                                      C &&
                                        J &&
                                        !Z &&
                                        f.jsx("span", {
                                          className:
                                            "ml-auto text-[var(--theme-error)] text-xl",
                                          children: "✗",
                                        }),
                                    ],
                                  }),
                                ],
                              },
                              j,
                            )
                          );
                        }),
                      }),
                      _[p] &&
                        f.jsx("div", {
                          className: `p-4 rounded-xl text-sm font-medium ${b[p] === Y.correctIndex ? "bg-[var(--theme-success-soft)] text-[var(--theme-success)] border border-[var(--theme-success-border)]" : "bg-[var(--theme-error-soft)] text-[var(--theme-error)] border border-[var(--theme-error-border)]"}`,
                          children:
                            b[p] === Y.correctIndex
                              ? "🎯 Correct! Well done!"
                              : `💡 The correct answer is: ${Y.options[Y.correctIndex]}`,
                        }),
                    ],
                  }),
                  f.jsxs("div", {
                    className: "flex items-center justify-between mt-6 px-2",
                    children: [
                      f.jsx("button", {
                        onClick: K,
                        disabled: p === 0,
                        className:
                          "px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed bg-white border border-gray-200 text-gray-600 hover:bg-[var(--theme-bgcolor)] hover:shadow-md active:scale-95 cursor-pointer",
                        children: "← Previous",
                      }),
                      f.jsx("div", {
                        className: "flex gap-1.5",
                        children: g.map((Q, j) =>
                          f.jsx(
                            "button",
                            {
                              onClick: () => v(j),
                              className: `w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${j === p ? "bg-[var(--theme-primary)] scale-125" : _[j] ? (b[j] === g[j].correctIndex ? "bg-[var(--theme-success)]" : "bg-[var(--theme-error)]") : "bg-gray-300 hover:bg-gray-400"}`,
                            },
                            j,
                          ),
                        ),
                      }),
                      p === g.length - 1
                        ? f.jsx("button", {
                            onClick: F,
                            disabled: !L,
                            className:
                              "px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:shadow-lg hover:scale-[1.02] active:scale-95 cursor-pointer",
                            children: "Finish ✨",
                          })
                        : f.jsx("button", {
                            onClick: G,
                            className:
                              "px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:shadow-lg hover:scale-[1.02] active:scale-95 cursor-pointer",
                            children: "Next →",
                          }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      });
    },
    getBb = () => window.QUIZ_DATA,
    TA = ({ template: g = "classic" }) => {
      const [d, p] = k.useState([]),
        [v, b] = k.useState(!0);
      return (
        k.useEffect(() => {
          const w = window.QUIZ_DATA?.mcq_with_options?.questions || window.QUIZ_DATA?.mcq?.questions || [];
          (p(w), b(!1));
        }, []),
        v
          ? f.jsx("div", {
              className:
                "h-screen flex items-center justify-center text-xl font-bold",
              children: "Loading Quiz...",
            })
          : f.jsx(wA, { questions: d, quizData: window.QUIZ_DATA })
      );
    };

export default TA;
