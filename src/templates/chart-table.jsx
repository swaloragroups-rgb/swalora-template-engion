import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const GS = 90;
const UN = 64;

const ex = (g) => g.trim().toLowerCase(),
    LN = ({
      title: g,
      wordBank: d = [],
      categories: p = [],
      correctAnswers: v = {},
      currentPage: b,
      totalPages: w,
      setCurrentPage: _,
      handleReset: U = () => {},
    }) => {
      const A = k.useRef(null),
        T = k.useMemo(
          () =>
            p.length ? Math.max(...p.map((V) => V.answers?.length || 0)) : 0,
          [p],
        ),
        [X, Y] = k.useState(0),
        [z, N] = k.useState(5),
        G = b ?? X,
        K = _ ?? Y,
        F = k.useCallback(() => {
          if (!A.current) return;
          const V = A.current.clientHeight,
            E = Math.max(HN, Math.floor((V - UN - 80) / GS));
          N(E);
        }, []);
      k.useEffect(() => {
        F();
        const V = A.current;
        if (!V) return;
        const E = new ResizeObserver(() => F());
        return (
          E.observe(V),
          window.addEventListener("resize", F),
          () => {
            (E.disconnect(), window.removeEventListener("resize", F));
          }
        );
      }, [F]);
      const H = w ?? Math.max(1, Math.ceil(T / z)),
        L = G * z,
        M = k.useMemo(() => {
          const V = [];
          for (let E = L; E < Math.min(L + z, T); E++) V.push(E);
          return V;
        }, [L, z, T]),
        Q = k.useMemo(() => {
          const V = new Set();
          return d.filter((E) => {
            const B = E.trim().toLowerCase();
            return V.has(B) ? !1 : (V.add(B), !0);
          });
        }, [d]),
        j = k.useMemo(
          () =>
            p.map((V) =>
              Array.from({ length: T }, (E, B) => V.answers?.[B] == null),
            ),
          [p, T],
        ),
        J = k.useMemo(() => j.flat().filter(Boolean).length, [j]),
        C = k.useCallback(
          () =>
            p.map((V) =>
              Array.from({ length: T }, (E, B) =>
                V.answers?.[B] == null ? "" : V.answers[B],
              ),
            ),
          [p, T],
        ),
        [Z, W] = k.useState(C),
        [ae, re] = k.useState(!1),
        [xe, de] = k.useState(0),
        [Ae, Le] = k.useState(null);
      k.useEffect(() => {
        W(C());
      }, [C]);
      const oe = k.useMemo(() => {
          for (let V = 0; V < p.length; V++)
            for (let E = 0; E < T; E++)
              if (j[V]?.[E] && !ex(Z[V]?.[E] ?? "")) return !1;
          return !0;
        }, [Z, p, T, j]),
        ie = (V, E, B) => {
          ae ||
            W((ce) => {
              const ye = ce.map((Se) => [...Se]);
              return ((ye[V][E] = B), ye);
            });
        },
        De = () => {
          let V = 0;
          const E = p.map((B, ce) => {
            const ye = v?.[B.title] ?? [];
            return Array.from({ length: T }, (Se, je) => {
              if (!j[ce]?.[je]) return "prefilled";
              const Me = ex(Z[ce]?.[je] ?? ""),
                Ue = ex(ye[je] ?? "");
              return Me === Ue ? (V++, "correct") : "wrong";
            });
          });
          (de(V), Le(E), re(!0));
        },
        _e = () => {
          (W(C()), re(!1), de(0), Le(null), Y(0), U());
        };
      return p.length
        ? f.jsxs("div", {
            className:
              "w-full h-screen flex flex-col bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif] overflow-hidden",
            children: [
              g &&
                f.jsx("div", {
                  className:
                    "shrink-0 bg-white border-b border-slate-100 py-4 px-6 text-center shadow-sm",
                  children: f.jsx("h1", {
                    className:
                      "text-xl md:text-2xl font-bold text-gray-800 tracking-tight",
                    children: g,
                  }),
                }),
              f.jsxs("div", {
                className:
                  "flex-1 flex flex-col md:flex-row min-h-0 w-full overflow-hidden p-6 gap-8",
                children: [
                  Q.length > 0 &&
                    f.jsxs("div", {
                      className:
                        "w-full md:w-80 shrink-0 h-max max-h-full overflow-y-auto bg-white rounded-2xl border border-slate-200 p-5 shadow-sm",
                      children: [
                        f.jsx("h3", {
                          className:
                            "text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4 text-center",
                          children: "Word Bank",
                        }),
                        f.jsx("div", {
                          className: "flex flex-wrap justify-center gap-2",
                          children: Q.map((V, E) =>
                            f.jsx(
                              "div",
                              {
                                className: `
                                        px-4 py-1.5 text-sm font-bold text-[var(--theme-color)] bg-white 
                                        rounded-full border-2 border-[var(--theme-color)] shadow-sm
                                        hover:bg-[var(--theme-primary-soft)] transition-all duration-200
                                        whitespace-nowrap
                                    `,
                                children: V,
                              },
                              E,
                            ),
                          ),
                        }),
                      ],
                    }),
                  f.jsx("div", {
                    ref: A,
                    className:
                      "flex-1 min-w-0 overflow-hidden bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col",
                    children: f.jsx("div", {
                      className: "flex-1 overflow-auto custom-scrollbar",
                      children: f.jsxs("table", {
                        className: "w-full border-collapse border-hidden",
                        children: [
                          f.jsx("thead", {
                            children: f.jsxs("tr", {
                              className: "sticky top-0 z-10 shadow-sm",
                              children: [
                                f.jsx("th", {
                                  className:
                                    "bg-[var(--theme-color-active)] p-4 border-r border-[var(--theme-primary-border)] w-12 first:rounded-tl-xl last:rounded-tr-xl",
                                }),
                                p.map((V, E) =>
                                  f.jsx(
                                    "th",
                                    {
                                      className:
                                        "bg-[var(--theme-color-active)] p-4 text-sm md:text-base font-black text-white uppercase tracking-wider border-r border-[var(--theme-primary-border)] last:border-r-0 last:rounded-tr-xl",
                                      children: f.jsxs(f.Fragment, { children: [(window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-white text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA.titlePrefix }), V.title] }),
                                    },
                                    E,
                                  ),
                                ),
                              ],
                            }),
                          }),
                          f.jsx("tbody", {
                            children: M.map((V) =>
                              f.jsxs(
                                "tr",
                                {
                                  className: `
                                            group transition-colors duration-200 
                                            ${V % 2 === 0 ? "bg-white" : "bg-[var(--theme-primary-soft)]/30"}
                                            hover:bg-[var(--theme-bgcolor)]
                                        `,
                                  style: { height: `${GS}px` },
                                  children: [
                                    f.jsx("td", {
                                      className:
                                        "p-3 border border-slate-100 text-sm font-black text-[var(--theme-primary)]/60 text-center select-none",
                                      children: V + 1,
                                    }),
                                    p.map((E, B) => {
                                      const ce = j[B]?.[V],
                                        ye = Z[B]?.[V] || "",
                                        Se = Ae?.[B]?.[V],
                                        je = v?.[p[B].title]?.[V] ?? "";
                                      let Me =
                                        "border border-slate-100 p-2 text-center";
                                      ae &&
                                        ce &&
                                        (Me +=
                                          Se === "correct"
                                            ? " bg-[var(--theme-success)]"
                                            : " bg-[var(--theme-error)]");
                                      let Ue =
                                        "w-full text-center bg-transparent outline-none py-2 text-sm md:text-base font-bold transition-all border-b-2 border-dotted";
                                      return (
                                        ae && ce
                                          ? (Ue +=
                                              Se === "correct"
                                                ? " text-[var(--theme-success)] border-[var(--theme-success-border)]/50"
                                                : " text-[var(--theme-error)] border-[var(--theme-error-border)]/50")
                                          : (Ue +=
                                              " text-slate-700 border-slate-200 focus:border-[var(--theme-primary-border)] focus:text-[var(--theme-color)]"),
                                        f.jsx(
                                          "td",
                                          {
                                            className: Me,
                                            children: ce
                                              ? f.jsxs("div", {
                                                  className:
                                                    "flex flex-row items-center justify-center min-h-[48px] px-2 gap-1",
                                                  children: [
                                                    f.jsx("input", {
                                                      type: "text",
                                                      value: ye,
                                                      onChange: (qe) =>
                                                        ie(
                                                          B,
                                                          V,
                                                          qe.target.value,
                                                        ),
                                                      disabled: ae,
                                                      placeholder: "......",
                                                      className: Ue,
                                                    }),
                                                    f.jsx(rn, {
                                                      answer: je,
                                                      visible:
                                                        ae && Se === "wrong",
                                                    }),
                                                  ],
                                                })
                                              : f.jsx("span", {
                                                  className:
                                                    "block py-2 text-sm md:text-base font-black text-slate-500 tracking-wide select-none",
                                                  children: ye,
                                                }),
                                          },
                                          B,
                                        )
                                      );
                                    }),
                                  ],
                                },
                                V,
                              ),
                            ),
                          }),
                        ],
                      }),
                    }),
                  }),
                ],
              }),
              f.jsx(it, {
                score: xe,
                totalQuestions: J,
                submitted: ae,
                currentPage: G,
                totalPages: H,
                isFirstPage: G === 0,
                isLastPage: G === H - 1,
                onPrevPage: () => K(Math.max(0, G - 1)),
                onNextPage: () => K(Math.min(H - 1, G + 1)),
                onCheck: De,
                checkDisabled: ae || !oe,
                onReset: _e,
                idPrefix: "chart-table",
              }),
              f.jsx("style", {
                children: `
                .custom-scrollbar::-webkit-scrollbar {
                    width: 10px;
                    height: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: var(--theme-border);
                    border-radius: 10px;
                    border: 3px solid transparent;
                    background-clip: padding-box;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: var(--theme-border); background-clip: padding-box; }
            `,
              }),
            ],
          })
        : f.jsx("div", {
            className:
              "w-full h-screen flex items-center justify-center text-gray-500",
            children: "No Chart Table data available",
          });
    };

export default LN;
