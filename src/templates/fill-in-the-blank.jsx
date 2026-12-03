import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import TemplateHeader from "../components/TemplateHeader.tsx";
import WordBank from "../components/WordBank.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const rn = ({ answer: g, visible: d }) =>
      !d || !g
        ? null
        : f.jsx("span", {
            className: `
                inline-flex items-center px-2.5 py-0.5
                bg-[var(--theme-primary)] text-[var(--theme-on-primary)] text-[12px] font-bold
                rounded-[4px] shrink-0 text-center
                shadow-sm select-none
            `,
            title: `Correct answer: ${g}`,
            children: g,
          }),
    UA = () => {
      const d = window.QUIZ_DATA?.fib_with_img,
        p = d?.questions || [],
        v = d?.chips || [],
        b = 6,
        w = p.length,
        _ = Math.ceil(w / b),
        U = () => p.map((W) => new Array((W.blanks || "").length).fill("")),
        [A, T] = k.useState(U),
        [X, Y] = k.useState(!1),
        [z, N] = k.useState(0),
        G = z * b,
        K = p.slice(G, G + b),
        F = (W, ae, re, xe) => {
          const de = A.map((Le) => [...Le]),
            Ae = W.slice(-1).toLowerCase();
          if (((de[ae][re] = Ae), T(de), Ae && re < xe - 1)) {
            const Le = document.getElementById(`inp-${ae}-${re + 1}`);
            Le && Le.focus();
          }
        },
        H = (W, ae, re) => {
          if (W.key === "Backspace") {
            const xe = A.map((de) => [...de]);
            if (xe[ae][re] !== "") ((xe[ae][re] = ""), T(xe));
            else if (re > 0) {
              const de = document.getElementById(`inp-${ae}-${re - 1}`);
              de && de.focus();
            }
          }
        },
        L = (W) => (A[W] || []).join("").toLowerCase(),
        M = p.reduce(
          (W, ae, re) =>
            L(re) === (ae.blanks || "").toLowerCase() ? W + 1 : W,
          0,
        ),
        Q = () => Y(!0),
        j = () => {
          (T(U()), Y(!1));
        },
        J = () => {
          z < _ - 1 && N((W) => W + 1);
        },
        C = () => {
          z > 0 && N((W) => W - 1);
        },
        Z = X || A.every((W) => W.every((ae) => ae.trim() === ""));
      return f.jsxs("div", {
        className: "w-full h-screen flex flex-col overflow-hidden items-center bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif]",
        children: [
          f.jsx("div", {
            className: "w-[80%] max-w-5xl pt-5 flex-shrink-0",
            children: f.jsx(TemplateHeader, {
              titlePrefix: d?.titlePrefix || window.QUIZ_DATA?.titlePrefix || "I",
              title: d?.title,
              fallbackTitle: "Insert any of these vowel pairs to make meaningful words.",
            }),
          }),
          v.length > 0 &&
            f.jsx("div", {
              className: "w-[80%] max-w-5xl mb-3 flex-shrink-0",
              children: f.jsx(WordBank, {
                words: v,
                disabled: X,
                onWordClick: (W) => {
                  if (X) return;
                  let ae = K.findIndex((_, xe) => (A[G + xe] || []).some((de) => !de.trim()));
                  let re = ae !== -1 ? G + ae : A.findIndex((xe) => xe.some((de) => !de.trim()));
                  if (re === -1) return;
                  const xe = A.map((de) => [...de]);
                  const de = W.slice(0, xe[re].length).split("");
                  xe[re] = xe[re].map((_, Le) => de[Le] || "");
                  T(xe);
                },
              }),
            }),
          f.jsx("div", {
            className: "flex-1 overflow-y-auto px-4 py-4",
            children: f.jsx("div", {
              className:
                "grid grid-cols-2 md:grid-cols-3 gap-5 max-w-5xl mx-auto",
              children: K.map((W, ae) => {
                const re = G + ae,
                  xe = L(re),
                  de = W.blanks?.toLowerCase() || "",
                  Ae = X && xe !== de,
                  Le = (W.blanks || "").split("");
                return f.jsxs(
                  "div",
                  {
                    className: `relative bg-[var(--theme-bgcolor)] rounded-xl shadow-sm border border-[var(--theme-border-subtle)]\r
                              flex flex-col items-center justify-center py-7 px-5`,
                    children: [
                      f.jsx("div", {
                        className: `absolute -top-3 -left-3\r
                                w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)]\r
                                flex items-center justify-center\r
                                font-extrabold text-xs shadow`,
                        children: W.id,
                      }),
                      W.image
                        ? f.jsx("img", {
                            src: W.image,
                            alt: `q${W.id}`,
                            className: "h-24 w-24 object-contain mb-4 rounded",
                          })
                        : null,
                      f.jsxs("div", {
                        className:
                          "flex items-center gap-1 text-lg font-bold text-[var(--theme-color)] flex-wrap justify-center",
                        children: [
                          W.prefix &&
                            f.jsx("span", {
                              className: "tracking-wide",
                              children: W.prefix,
                            }),
                          Le.map((oe, ie) => {
                            const De = A[re]?.[ie] || "",
                              _e = X && De.toLowerCase() === oe.toLowerCase();
                            return (
                              X && (De.toLowerCase(), oe.toLowerCase()),
                              f.jsx(
                                "div",
                                {
                                  className: "flex flex-col items-center",
                                  children: f.jsx("input", {
                                    id: `inp-${re}-${ie}`,
                                    type: "text",
                                    value: De,
                                    onChange: (V) =>
                                      F(V.target.value, re, ie, Le.length),
                                    onKeyDown: (V) => H(V, re, ie),
                                    disabled: X,
                                    maxLength: 2,
                                    className:
                                      "text-center text-base font-bold outline-none bg-transparent",
                                    style: {
                                      width: "22px",
                                      borderBottom: `2px solid ${X ? (_e ? "var(--theme-success)" : "var(--theme-error)") : "var(--theme-color)"}`,
                                      color: X
                                        ? _e
                                          ? "var(--theme-success)"
                                          : "var(--theme-error)"
                                        : "var(--theme-color)",
                                      cursor: X ? "not-allowed" : "text",
                                    },
                                  }),
                                },
                                ie,
                              )
                            );
                          }),
                          W.suffix &&
                            f.jsx("span", {
                              className: "tracking-wide",
                              children: W.suffix,
                            }),
                          f.jsx(rn, { answer: W.blanks, visible: Ae }),
                        ],
                      }),
                    ],
                  },
                  re,
                );
              }),
            }),
          }),
          f.jsx(it, {
            score: M,
            totalQuestions: w,
            submitted: X,
            currentPage: z,
            totalPages: _,
            isFirstPage: z === 0,
            isLastPage: z === _ - 1,
            onPrevPage: C,
            onNextPage: J,
            onCheck: Q,
            checkDisabled: Z,
            checkLabel: "Check",
            onReset: j,
            idPrefix: "fib-with-image",
          }),
        ],
      });
    };

export default UA;
