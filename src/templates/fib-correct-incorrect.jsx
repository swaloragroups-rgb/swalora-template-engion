import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";
import TemplateHeader from "../components/TemplateHeader.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const zN = () => {
      const g = window.QUIZ_DATA,
        {
          titlePrefix: d,
          title: p,
          questions: v = [],
        } = g?.fib_correct_incorrect || {},
        [b, w] = k.useState({}),
        [_, U] = k.useState(!1),
        [A, T] = k.useState(0),
        [X, Y] = k.useState(1),
        z = k.useRef(null),
        N = k.useRef(null);
      if (!v.length) return null;
      const G = k.useCallback(() => {
        if (!z.current || !N.current) return;
        const C = z.current.clientHeight,
          Z = N.current.offsetHeight + 24,
          W = Math.floor(C / Z);
        Y(Math.max(1, W));
      }, []);
      (k.useEffect(() => {
        if (!z.current) return;
        const C = new ResizeObserver(() => G());
        return (C.observe(z.current), G(), () => C.disconnect());
      }, [G]),
        k.useEffect(() => {
          const C = Math.ceil(v.length / X);
          A >= C && T(Math.max(0, C - 1));
        }, [X, v.length, A]));
      const K = Math.ceil(v.length / X),
        F = A * X,
        H = F < v.length ? v.slice(F, F + X) : [],
        L = v.reduce((C, Z) => {
          let W = 0;
          return (
            Z.incorrect &&
              b[`${Z.id}_incorrect`]?.trim().toLowerCase() ===
                Z.incorrect.toLowerCase() &&
              W++,
            Z.correct &&
              b[`${Z.id}_correct`]?.trim().toLowerCase() ===
                Z.correct.toLowerCase() &&
              W++,
            Z.noun &&
              b[`${Z.id}_noun`]?.trim().toLowerCase() ===
                Z.noun.toLowerCase() &&
              W++,
            Z.noun_case &&
              b[`${Z.id}_noun_case`]?.trim().toLowerCase() ===
                Z.noun_case.toLowerCase() &&
              W++,
            Z.correct_sentence &&
              b[`${Z.id}_correct_sentence`]?.trim().toLowerCase() ===
                Z.correct_sentence.toLowerCase() &&
              W++,
            Z.person &&
              b[`${Z.id}_person`]?.trim().toLowerCase() ===
                Z.person.toLowerCase() &&
              W++,
            Z.number &&
              b[`${Z.id}_number`]?.trim().toLowerCase() ===
                Z.number.toLowerCase() &&
              W++,
            Z.gender &&
              b[`${Z.id}_gender`]?.trim().toLowerCase() ===
                Z.gender.toLowerCase() &&
              W++,
            C + W
          );
        }, 0),
        M = v.every((C) => {
          const Z = [];
          return (
            C.incorrect !== null && Z.push(`${C.id}_incorrect`),
            C.correct !== null && Z.push(`${C.id}_correct`),
            C.noun !== null && Z.push(`${C.id}_noun`),
            C.noun_case !== null && Z.push(`${C.id}_noun_case`),
            C.correct_sentence !== void 0 &&
              C.correct_sentence !== null &&
              Z.push(`${C.id}_correct_sentence`),
            C.person !== void 0 &&
              C.person !== null &&
              Z.push(`${C.id}_person`),
            C.number !== void 0 &&
              C.number !== null &&
              Z.push(`${C.id}_number`),
            C.gender !== void 0 &&
              C.gender !== null &&
              Z.push(`${C.id}_gender`),
            Z.every((W) => b[W])
          );
        }),
        Q = () => {
          (w({}), U(!1), T(0));
        },
        j = (C, Z) =>
          _
            ? C?.trim().toLowerCase() === Z?.trim().toLowerCase()
              ? "border-[var(--theme-success-border)] text-[var(--theme-success)] font-bold"
              : "border-[var(--theme-error-border)] text-[var(--theme-error)] font-bold"
            : "border-[var(--theme-muted)] focus:border-[var(--theme-color-active)]",
        J = (C, Z) =>
          !_ || C?.trim().toLowerCase() === Z?.trim().toLowerCase()
            ? null
            : f.jsx(rn, { answer: Z, visible: !0 });
      return f.jsxs("div", {
        className: "h-screen flex flex-col bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif] overflow-hidden",
        children: [
          f.jsx("div", {
            className: "flex-1 px-4 md:px-16 pt-6 flex justify-center min-h-0",
            children: f.jsxs("div", {
              className: "w-full max-w-4xl flex flex-col min-h-0",
              children: [
                f.jsx(TemplateHeader, {
                  titlePrefix: d || g?.titlePrefix,
                  title: p,
                }),
                f.jsx("div", {
                  ref: z,
                  className: "flex-1 min-h-0 overflow-hidden",
                  children: f.jsx("div", {
                    className: "space-y-6",
                    children: H.map((C, Z) => {
                      const W = `${C.id}_incorrect`,
                        ae = `${C.id}_correct`,
                        re = `${C.id}_noun`,
                        xe = `${C.id}_noun_case`,
                        de = `${C.id}_correct_sentence`,
                        Ae = `${C.id}_person`,
                        Le = `${C.id}_number`,
                        oe = `${C.id}_gender`,
                        ie = C.incorrect !== null || C.correct !== null,
                        De =
                          (C.person !== void 0 && C.person !== null) ||
                          (C.number !== void 0 && C.number !== null) ||
                          (C.gender !== void 0 && C.gender !== null);
                      return f.jsxs(
                        "div",
                        {
                          ref: Z === 0 ? N : null,
                          className: "text-[18px] space-y-4",
                          children: [
                            f.jsxs("p", {
                              className: "font-medium",
                              children: [C.id, ". ", C.sentence],
                            }),
                            ie &&
                              f.jsxs("div", {
                                className:
                                  "flex flex-wrap items-center gap-x-10 gap-y-3",
                                children: [
                                  C.incorrect !== null &&
                                    f.jsxs("div", {
                                      className: "flex items-center gap-3",
                                      children: [
                                        f.jsx("span", {
                                          className: "font-semibold",
                                          children: "Incorrect word:",
                                        }),
                                        f.jsxs("div", {
                                          className: "inline-flex items-center",
                                          children: [
                                            f.jsx("input", {
                                              type: "text",
                                              value: b[W] || "",
                                              onChange: (_e) =>
                                                w((V) => ({
                                                  ...V,
                                                  [W]: _e.target.value,
                                                })),
                                              disabled: _,
                                              className: `min-w-[160px] text-center border-b-2 border-dotted outline-none bg-transparent ${j(b[W], C.incorrect)}`,
                                            }),
                                            J(b[W], C.incorrect),
                                          ],
                                        }),
                                      ],
                                    }),
                                  C.correct !== null &&
                                    f.jsxs("div", {
                                      className: "flex items-center gap-3",
                                      children: [
                                        f.jsx("span", {
                                          className: "font-semibold",
                                          children: "Correct word:",
                                        }),
                                        f.jsxs("div", {
                                          className: "inline-flex items-center",
                                          children: [
                                            f.jsx("input", {
                                              type: "text",
                                              value: b[ae] || "",
                                              onChange: (_e) =>
                                                w((V) => ({
                                                  ...V,
                                                  [ae]: _e.target.value,
                                                })),
                                              disabled: _,
                                              className: `min-w-[160px] text-center border-b-2 border-dotted outline-none bg-transparent ${j(b[ae], C.correct)}`,
                                            }),
                                            J(b[ae], C.correct),
                                          ],
                                        }),
                                      ],
                                    }),
                                ],
                              }),
                            C.noun !== null &&
                              f.jsxs("div", {
                                className: "flex items-center gap-3",
                                children: [
                                  f.jsx("span", {
                                    className: "font-semibold",
                                    children: "→ Noun:",
                                  }),
                                  f.jsxs("div", {
                                    className: "inline-flex items-center",
                                    children: [
                                      f.jsx("input", {
                                        type: "text",
                                        value: b[re] || "",
                                        onChange: (_e) =>
                                          w((V) => ({
                                            ...V,
                                            [re]: _e.target.value,
                                          })),
                                        disabled: _,
                                        className: `min-w-[180px] text-center border-b-2 border-dotted outline-none bg-transparent ${j(b[re], C.noun)}`,
                                      }),
                                      J(b[re], C.noun),
                                    ],
                                  }),
                                ],
                              }),
                            C.noun_case !== null &&
                              f.jsxs("div", {
                                className: "flex items-center gap-3",
                                children: [
                                  f.jsx("span", {
                                    className: "font-semibold",
                                    children: "→ Noun Case:",
                                  }),
                                  f.jsxs("div", {
                                    className: "inline-flex items-center",
                                    children: [
                                      f.jsx("input", {
                                        type: "text",
                                        value: b[xe] || "",
                                        onChange: (_e) =>
                                          w((V) => ({
                                            ...V,
                                            [xe]: _e.target.value,
                                          })),
                                        disabled: _,
                                        className: `min-w-[180px] text-center border-b-2 border-dotted outline-none bg-transparent ${j(b[xe], C.noun_case)}`,
                                      }),
                                      J(b[xe], C.noun_case),
                                    ],
                                  }),
                                ],
                              }),
                            C.correct_sentence !== void 0 &&
                              C.correct_sentence !== null &&
                              f.jsxs("div", {
                                className: "flex items-center gap-3",
                                children: [
                                  f.jsx("span", {
                                    className:
                                      "font-semibold whitespace-nowrap",
                                    children: "Correct sentence:",
                                  }),
                                  f.jsxs("div", {
                                    className: "flex-1 flex items-center",
                                    children: [
                                      f.jsx("input", {
                                        type: "text",
                                        value: b[de] || "",
                                        onChange: (_e) =>
                                          w((V) => ({
                                            ...V,
                                            [de]: _e.target.value,
                                          })),
                                        disabled: _,
                                        className: `flex-1 text-center border-b-2 border-dotted outline-none bg-transparent ${j(b[de], C.correct_sentence)}`,
                                      }),
                                      J(b[de], C.correct_sentence),
                                    ],
                                  }),
                                ],
                              }),
                            De &&
                              f.jsxs("div", {
                                className:
                                  "flex flex-wrap items-center gap-x-6 gap-y-3",
                                children: [
                                  C.person !== void 0 &&
                                    C.person !== null &&
                                    f.jsxs("div", {
                                      className: "flex items-center gap-3",
                                      children: [
                                        f.jsx("span", {
                                          className: "font-semibold",
                                          children: "Person:",
                                        }),
                                        f.jsxs("div", {
                                          className: "inline-flex items-center",
                                          children: [
                                            f.jsx("input", {
                                              type: "text",
                                              value: b[Ae] || "",
                                              onChange: (_e) =>
                                                w((V) => ({
                                                  ...V,
                                                  [Ae]: _e.target.value,
                                                })),
                                              disabled: _,
                                              className: `min-w-[140px] text-center border-b-2 border-dotted outline-none bg-transparent ${j(b[Ae], C.person)}`,
                                            }),
                                            J(b[Ae], C.person),
                                          ],
                                        }),
                                      ],
                                    }),
                                  C.person !== void 0 &&
                                    C.person !== null &&
                                    C.number !== void 0 &&
                                    C.number !== null &&
                                    f.jsx("span", {
                                      className:
                                        "text-[var(--theme-muted-light)] font-light text-xl",
                                      children: "|",
                                    }),
                                  C.number !== void 0 &&
                                    C.number !== null &&
                                    f.jsxs("div", {
                                      className: "flex items-center gap-3",
                                      children: [
                                        f.jsx("span", {
                                          className: "font-semibold",
                                          children: "Number:",
                                        }),
                                        f.jsxs("div", {
                                          className: "inline-flex items-center",
                                          children: [
                                            f.jsx("input", {
                                              type: "text",
                                              value: b[Le] || "",
                                              onChange: (_e) =>
                                                w((V) => ({
                                                  ...V,
                                                  [Le]: _e.target.value,
                                                })),
                                              disabled: _,
                                              className: `min-w-[140px] text-center border-b-2 border-dotted outline-none bg-transparent ${j(b[Le], C.number)}`,
                                            }),
                                            J(b[Le], C.number),
                                          ],
                                        }),
                                      ],
                                    }),
                                  C.number !== void 0 &&
                                    C.number !== null &&
                                    C.gender !== void 0 &&
                                    C.gender !== null &&
                                    f.jsx("span", {
                                      className:
                                        "text-[var(--theme-muted-light)] font-light text-xl",
                                      children: "|",
                                    }),
                                  C.gender !== void 0 &&
                                    C.gender !== null &&
                                    f.jsxs("div", {
                                      className: "flex items-center gap-3",
                                      children: [
                                        f.jsx("span", {
                                          className: "font-semibold",
                                          children: "Gender:",
                                        }),
                                        f.jsxs("div", {
                                          className: "inline-flex items-center",
                                          children: [
                                            f.jsx("input", {
                                              type: "text",
                                              value: b[oe] || "",
                                              onChange: (_e) =>
                                                w((V) => ({
                                                  ...V,
                                                  [oe]: _e.target.value,
                                                })),
                                              disabled: _,
                                              className: `min-w-[140px] text-center border-b-2 border-dotted outline-none bg-transparent ${j(b[oe], C.gender)}`,
                                            }),
                                            J(b[oe], C.gender),
                                          ],
                                        }),
                                      ],
                                    }),
                                ],
                              }),
                          ],
                        },
                        C.id,
                      );
                    }),
                  }),
                }),
              ],
            }),
          }),
          f.jsx(it, {
            score: L,
            totalQuestions: v.length,
            submitted: _,
            currentPage: A,
            totalPages: K,
            isFirstPage: A === 0,
            isLastPage: A === K - 1,
            onPrevPage: () => T((C) => Math.max(0, C - 1)),
            onNextPage: () => T((C) => Math.min(K - 1, C + 1)),
            onCheck: () => U(!0),
            checkDisabled: !M || _,
            onReset: Q,
            idPrefix: "fib-correct-incorrect",
          }),
        ],
      });
    },
    GS = 90,
    UN = 64,
    HN = 1;

export default zN;
