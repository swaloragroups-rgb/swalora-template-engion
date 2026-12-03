import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const AS = 135;

function KA() {
    const g = window.QUIZ_DATA,
      d = g.img_fillin_blanks.question,
      [p, v] = k.useState({}),
      [b, w] = k.useState(!1),
      [_, U] = k.useState(0),
      [A, T] = k.useState($A),
      X = k.useRef(null),
      Y = k.useCallback(() => {
        if (!X.current) return;
        const Z = X.current.clientHeight,
          W = 16,
          re = Math.max(JA, Math.floor((Z - 24 * 2 + W) / (AS + W)));
        T(re);
      }, []);
    k.useEffect(() => {
      (Y(), window.addEventListener("resize", Y));
      const Z = X.current;
      if (!Z) return;
      const W = new ResizeObserver(() => Y());
      return (
        W.observe(Z),
        () => {
          (window.removeEventListener("resize", Y), W.disconnect());
        }
      );
    }, [Y]);
    const z = Math.max(1, Math.ceil(d.length / A));
    k.useEffect(() => {
      _ >= z && U(Math.max(0, z - 1));
    }, [z, _]);
    const N = _ * A,
      G = d.slice(N, N + A),
      K = k.useMemo(
        () => d.some((Z) => (p[Z.id] ?? "").trim().length > 0),
        [p, d],
      ),
      F = (Z, W) => {
        b || v((ae) => ({ ...ae, [Z]: W }));
      },
      H = () => {
        w(!0);
      },
      L = () => {
        (v({}), w(!1), U(0));
      },
      M = k.useMemo(() => {
        let Z = 0;
        return (
          d.forEach((W) => {
            p[W.id]?.trim().toLowerCase() === W.answer.trim().toLowerCase() &&
              Z++;
          }),
          Z
        );
      }, [p, d]),
      Q = _ === 0,
      j = _ === z - 1,
      J = () => {
        _ < z - 1 && U((Z) => Z + 1);
      },
      C = () => {
        _ > 0 && U((Z) => Z - 1);
      };
    return f.jsxs("div", {
      className:
        "w-full h-screen flex flex-col overflow-hidden bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif]",
      children: [
        f.jsxs("div", {
          className:
            "shrink-0 text-center py-4 px-6 border-b border-[var(--theme-border-subtle)] bg-[var(--theme-bgcolor)]",
          children: [
            f.jsx("h1", {
              className:
                "text-xl sm:text-2xl font-bold text-[var(--theme-color)] leading-tight",
              children: f.jsxs(f.Fragment, { children: [(window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA.titlePrefix }), g.title || "Fill in the Blanks"] }),
            }),
            g.description &&
              f.jsx("p", {
                className: "text-sm text-[var(--theme-muted)] mt-1",
                children: g.description,
              }),
          ],
        }),
        f.jsxs("div", {
          className:
            "flex-1 flex flex-col md:flex-row min-h-0 w-full overflow-hidden",
          children: [
            f.jsx("div", {
              className:
                "w-full md:w-1/2 h-1/3 md:h-full p-6 flex items-center justify-center bg-[var(--theme-bgcolor)] border-r border-[var(--theme-border-subtle)] overflow-hidden",
              children: f.jsx("div", {
                className:
                  "w-full h-full rounded-2xl overflow-hidden shadow-sm border border-[var(--theme-border-subtle)] flex items-center justify-center bg-[var(--theme-bgcolor)]",
                children: f.jsx("img", {
                  src: g.img_fillin_blanks.backgroundImage,
                  alt: "Quiz illustration",
                  className:
                    "max-w-full max-h-full object-contain transition-transform hover:scale-105 duration-300",
                }),
              }),
            }),
            f.jsx("div", {
              ref: X,
              className:
                "w-full md:w-1/2 h-2/3 md:h-full flex flex-col p-6 overflow-hidden bg-[var(--theme-bgcolor)]",
              children: f.jsx("div", {
                className: "flex flex-col gap-4 overflow-hidden",
                children: G.map((Z, W) => {
                  const ae = (p[Z.id] ?? "").trim().toLowerCase(),
                    re = Z.answer.trim().toLowerCase(),
                    xe = ae === re,
                    de = N + W + 1;
                  return f.jsx(
                    "div",
                    {
                      className: `
                    p-4 rounded-xl border-2 transition-all duration-300 shrink-0
                    ${b ? (xe ? "border-[var(--theme-success-border)] bg-[var(--theme-success-soft)] shadow-sm" : "border-[var(--theme-error-border)] bg-[var(--theme-error-soft)] shadow-sm") : "border-[var(--theme-border-subtle)] bg-[var(--theme-bgcolor)] hover:border-[var(--theme-primary-border)] hover:shadow-md"}
                  `,
                      style: { height: `${AS - 10}px` },
                      children: f.jsxs("div", {
                        className: "flex flex-col h-full justify-between",
                        children: [
                          f.jsxs("p", {
                            className:
                              "text-sm sm:text-base font-semibold text-[var(--theme-text)] line-clamp-1",
                            children: [de, ". ", Z.text],
                          }),
                          f.jsxs("div", {
                            className: "flex items-center gap-3",
                            children: [
                              f.jsx("input", {
                                type: "text",
                                value: p[Z.id] || "",
                                onChange: (Ae) => F(Z.id, Ae.target.value),
                                disabled: b,
                                className: `
                          flex-1 border-b-2 px-1 py-1 text-sm sm:text-base outline-none transition-all
                          disabled:bg-transparent
                          ${b ? (xe ? "border-[var(--theme-success-border)] text-[var(--theme-success)] font-bold" : "border-[var(--theme-error-border)] text-[var(--theme-error)] font-bold") : "border-[var(--theme-border-strong)] focus:border-[var(--theme-color)]"}
                        `,
                                placeholder: "Type answer here...",
                              }),
                              b &&
                                !xe &&
                                f.jsxs("div", {
                                  className:
                                    "shrink-0 flex items-center gap-1 bg-[var(--theme-success-soft)] px-2 py-0.5 rounded text-[10px] sm:text-xs text-[var(--theme-success)] font-bold animate-pulse",
                                  children: [
                                    f.jsx("span", { children: "✓" }),
                                    f.jsx("span", { children: Z.answer }),
                                  ],
                                }),
                            ],
                          }),
                        ],
                      }),
                    },
                    Z.id,
                  );
                }),
              }),
            }),
          ],
        }),
        f.jsx(it, {
          score: M,
          totalQuestions: d.length,
          submitted: b,
          currentPage: _,
          totalPages: z,
          isFirstPage: Q,
          isLastPage: j,
          onPrevPage: C,
          onNextPage: J,
          onCheck: H,
          checkDisabled: b || !K,
          onReset: L,
          idPrefix: "img-fib",
        }),
      ],
    });
  };

export default KA;
