import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const NS = 165;

function eN() {
    const d = window.QUIZ_DATA?.word_formation || { questions: [] },
      p = d.questions,
      [v, b] = k.useState({}),
      [w, _] = k.useState(!1),
      [U, A] = k.useState(0),
      [T, X] = k.useState(WA),
      Y = k.useRef(null),
      z = k.useCallback(() => {
        if (!Y.current) return;
        const ae = Y.current.clientHeight,
          re = 20,
          de = Math.max(FA, Math.floor((ae - 24 * 2 + re) / (NS + re)));
        X(de);
      }, []);
    k.useEffect(() => {
      (z(), window.addEventListener("resize", z));
      const ae = Y.current;
      if (!ae) return;
      const re = new ResizeObserver(() => z());
      return (
        re.observe(ae),
        () => {
          (window.removeEventListener("resize", z), re.disconnect());
        }
      );
    }, [z]);
    const N = Math.max(1, Math.ceil(p.length / T));
    k.useEffect(() => {
      U >= N && A(Math.max(0, N - 1));
    }, [N, U]);
    const G = U * T,
      K = p.slice(G, G + T),
      F = (ae, re, xe) => {
        w || b((de) => ({ ...de, [`${ae}_${re}`]: xe }));
      },
      H = (ae, re) => {
        const xe = ae[re];
        if (!xe.isBlank) return !0;
        const de = (v[`${ae.id}_${re}`] ?? "").trim().toLowerCase(),
          Ae = (xe.answer ?? "").trim().toLowerCase();
        return de === Ae;
      },
      L = (ae) => H(ae, "part1") && H(ae, "part2") && H(ae, "result"),
      M = k.useMemo(
        () => Object.values(v).some((ae) => ae.trim().length > 0),
        [v],
      ),
      Q = k.useMemo(() => {
        let ae = 0;
        return (
          p.forEach((re) => {
            L(re) && ae++;
          }),
          ae
        );
      }, [v, p]),
      j = () => _(!0),
      J = () => {
        (b({}), _(!1), A(0));
      },
      C = () => {
        U < N - 1 && A((ae) => ae + 1);
      },
      Z = () => {
        U > 0 && A((ae) => ae - 1);
      },
      W = (ae, re, xe) => {
        const de = ae[re],
          Ae = `${ae.id}_${re}`,
          Le = v[Ae] || "",
          oe = H(ae, re);
        return de.isBlank
          ? f.jsxs("div", {
              className: "flex flex-col items-center gap-1 min-w-[80px]",
              children: [
                f.jsx("input", {
                  type: "text",
                  value: Le,
                  onChange: (ie) => F(ae.id, re, ie.target.value),
                  disabled: w,
                  placeholder: xe,
                  className: `
            w-full border-b-2 text-center py-1 text-sm md:text-base outline-none transition-all font-semibold
            ${w ? (oe ? "border-[var(--theme-success-border)] text-[var(--theme-success)] bg-[var(--theme-success-soft)]" : "border-[var(--theme-error-border)] text-[var(--theme-error)] bg-[var(--theme-error-soft)]") : "border-[var(--theme-border-strong)] focus:border-[var(--theme-color)]"}
          `,
                }),
                w &&
                  !oe &&
                  f.jsx("span", {
                    className:
                      "text-[10px] md:text-xs text-[var(--theme-success)] font-bold animate-pulse whitespace-nowrap",
                    children: de.answer,
                  }),
              ],
            })
          : f.jsx("span", {
              className:
                "text-sm sm:text-base md:text-lg font-bold text-[var(--theme-text)] px-2 py-1",
              children: de.text,
            });
      };
    return f.jsxs("div", {
      className:
        "w-full h-screen flex flex-col overflow-hidden bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif]",
      children: [
        f.jsxs("div", {
          className:
            "shrink-0 text-center py-4 px-6 border-b border-[var(--theme-on-primary)] bg-[var(--theme-bgcolor)]/50 backdrop-blur-md",
          children: [
            f.jsx("h1", {
              className:
                "text-xl sm:text-2xl font-bold text-[var(--theme-color)] tracking-tight",
              children: f.jsxs(f.Fragment, { children: [(window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA.titlePrefix }), d.title || "Word Formation"] }),
            }),
            d.description &&
              f.jsx("p", {
                className: "text-sm text-[var(--theme-muted)] mt-1 font-medium italic",
                children: d.description,
              }),
          ],
        }),
        f.jsxs("div", {
          className:
            "flex-1 flex flex-col md:flex-row min-h-0 w-full overflow-hidden",
          children: [
            d.image &&
              f.jsx("div", {
                className:
                  "w-full md:w-1/2 h-1/4 md:h-full p-6 flex items-center justify-center bg-[var(--theme-bgcolor)] border-r border-[var(--theme-border-subtle)] overflow-hidden",
                children: f.jsx("div", {
                  className:
                    "w-full h-full rounded-3xl overflow-hidden shadow-sm border-4 border-[var(--theme-on-primary)] flex items-center justify-center bg-[var(--theme-bgcolor)] transition-all hover:shadow-xl group",
                  children: f.jsx("img", {
                    src: d.image,
                    alt: "Word formation illustration",
                    className:
                      "max-w-[90%] max-h-[90%] object-contain group-hover:scale-105 transition-transform duration-500",
                  }),
                }),
              }),
            f.jsx("div", {
              ref: Y,
              className: `h-full flex flex-col p-6 overflow-hidden ${d.image ? "md:w-1/2 w-full" : "w-full max-w-4xl mx-auto"}`,
              children: f.jsx("div", {
                className: "flex flex-col gap-5 overflow-hidden",
                children: K.map((ae, re) => {
                  const xe = G + re + 1,
                    de = w && L(ae);
                  return f.jsx(
                    "div",
                    {
                      className: `
                    p-6 rounded-2xl border-2 transition-all duration-300 shrink-0 bg-[var(--theme-bgcolor)]
                    ${w ? (de ? "border-[var(--theme-success-border)] shadow-[var(--theme-success-soft)] shadow-lg" : "border-[var(--theme-error-border)] shadow-[var(--theme-error-soft)] shadow-lg") : "border-[var(--theme-border-subtle)] shadow-sm hover:border-[var(--theme-primary-border)] hover:shadow-md"}
                  `,
                      style: { height: `${NS - 20}px` },
                      children: f.jsxs("div", {
                        className: "flex items-center gap-4 h-full",
                        children: [
                          f.jsx("div", {
                            className:
                              "w-8 h-8 rounded-full bg-[var(--theme-primary-soft)] text-[var(--theme-color)] flex items-center justify-center font-bold text-sm shrink-0 shadow-inner",
                            children: xe,
                          }),
                          f.jsxs("div", {
                            className:
                              "flex-1 flex items-center justify-center gap-2 md:gap-4 flex-wrap",
                            children: [
                              W(ae, "part1", "Prefix..."),
                              f.jsx("span", {
                                className:
                                  "text-xl font-black text-[var(--theme-muted-light)] select-none",
                                children: "+",
                              }),
                              W(ae, "part2", "Suffix..."),
                              f.jsx("span", {
                                className:
                                  "text-xl font-black text-[var(--theme-muted-light)] select-none",
                                children: "=",
                              }),
                              W(ae, "result", "Result..."),
                            ],
                          }),
                        ],
                      }),
                    },
                    ae.id,
                  );
                }),
              }),
            }),
          ],
        }),
        f.jsx(it, {
          score: Q,
          totalQuestions: p.length,
          submitted: w,
          currentPage: U,
          totalPages: N,
          isFirstPage: U === 0,
          isLastPage: U === N - 1,
          onPrevPage: Z,
          onNextPage: C,
          onCheck: j,
          checkDisabled: w || !M,
          onReset: J,
          idPrefix: "word-formation",
        }),
      ],
    });
  };

export default eN;
