import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const Qb = 6;

const RA = ({ active: g }) =>
      f.jsxs("svg", {
        width: "20",
        height: "20",
        viewBox: "0 0 24 24",
        fill: g ? "var(--theme-warning)" : "none",
        stroke: g ? "var(--theme-warning)" : "var(--theme-muted)",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
          f.jsx("path", {
            d: "M15.09 2.91l6 6-9.17 9.17a2 2 0 01-1.42.59H6v-4.5a2 2 0 01.59-1.42l9.17-9.17a1 1 0 011.33.33z",
          }),
          f.jsx("path", { d: "M6 18.5H2v4h4v-4z" }),
          f.jsx("line", { x1: "14", y1: "4", x2: "20", y2: "10" }),
        ],
      }),
    MA = ({ active: g }) =>
      f.jsxs("svg", {
        width: "20",
        height: "20",
        viewBox: "0 0 24 24",
        fill: g ? "var(--theme-error-soft)" : "none",
        stroke: g ? "var(--theme-warning)" : "var(--theme-muted)",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
          f.jsx("path", {
            d: "M20 20H7.5l-4.21-4.3a1 1 0 010-1.41L15.59 2.59a2 2 0 012.83 0L22 6.17a2 2 0 010 2.83L12.5 18.5",
          }),
          f.jsx("path", { d: "M6 12l6 6" }),
          f.jsx("line", { x1: "2", y1: "20", x2: "22", y2: "20" }),
        ],
      }),
    zA = () => {
      const g = window.QUIZ_DATA,
        d = g.highlight_and_erase,
        p = d.questions,
        v = d.image,
        b = p.length,
        [w, _] = k.useState(() => p.map(() => new Set())),
        [U, A] = k.useState("highlighter"),
        [T, X] = k.useState(!1),
        [Y, z] = k.useState(0),
        [N, G] = k.useState(new Set()),
        K = k.useRef(!1),
        F = Math.ceil(b / Qb),
        H = Y * Qb,
        L = p.slice(H, H + Qb),
        M = Y === 0,
        Q = Y === F - 1;
      k.useEffect(() => {
        const de = () => {
          K.current = !1;
        };
        return (
          window.addEventListener("mouseup", de),
          () => window.removeEventListener("mouseup", de)
        );
      }, []);
      const j = p.reduce((de, Ae, Le) => {
          const oe = w[Le],
            ie = Ae.correctIndices.every((_e) => oe.has(_e)),
            De = [...oe].every((_e) => Ae.correctIndices.includes(_e));
          return de + (ie && De ? 1 : 0);
        }, 0),
        J = p.every((de, Ae) => w[Ae].size > 0),
        C = k.useCallback((de) => {
          (G((Ae) => new Set(Ae).add(de)),
            setTimeout(() => {
              G((Ae) => {
                const Le = new Set(Ae);
                return (Le.delete(de), Le);
              });
            }, 300));
        }, []),
        Z = k.useCallback(
          (de, Ae) => {
            if (T) return;
            const Le = `${de}-${Ae}`;
            _((oe) => {
              const ie = oe.map((De) => new Set(De));
              return (
                U === "highlighter"
                  ? ie[de].has(Ae) || (ie[de].add(Ae), C(Le))
                  : ie[de].has(Ae) && (ie[de].delete(Ae), C(Le)),
                ie
              );
            });
          },
          [T, U, C],
        ),
        W = k.useCallback(
          (de, Ae) => {
            ((K.current = !0), Z(de, Ae));
          },
          [Z],
        ),
        ae = k.useCallback(
          (de, Ae) => {
            K.current && !T && Z(de, Ae);
          },
          [T, Z],
        ),
        re = () => {
          (_(p.map(() => new Set())), X(!1), z(0), A("highlighter"));
        },
        xe = (de, Ae) => {
          const Le = w[de].has(Ae),
            oe = p[de].correctIndices.includes(Ae),
            ie = N.has(`${de}-${Ae}`),
            De = ["hl-word", `tool-${U}`];
          return (
            Le && De.push("highlighted"),
            ie && De.push("pop"),
            T &&
              (De.push("submitted"),
              Le && oe && De.push("correct-highlighted"),
              Le && !oe && De.push("wrong-highlighted"),
              !Le && oe && De.push("missed")),
            De.join(" ")
          );
        };
      return f.jsxs("div", {
        id: "highlight-root",
        className: `w-full h-screen overflow-hidden flex flex-col bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif] ${U === "highlighter" ? "hl-cursor-highlighter" : "hl-cursor-eraser"}`,
        children: [
          f.jsxs("div", {
            className: "flex-1 flex flex-col min-h-0 px-4 py-4",
            children: [
              f.jsxs("div", {
                className:
                  "flex items-center gap-1.5 mb-3 bg-[var(--theme-bgcolor)] py-1.5 px-2.5 rounded-[10px] shadow-sm w-fit",
                children: [
                  f.jsx("button", {
                    id: "hl-tool-highlighter",
                    className: `hl-tool-btn ${U === "highlighter" ? "active" : ""}`,
                    onClick: () => A("highlighter"),
                    title: "Highlighter — click or drag across words",
                    children: f.jsx(RA, { active: U === "highlighter" }),
                  }),
                  f.jsx("div", { className: "w-px h-6 bg-[var(--theme-surface-muted)]" }),
                  f.jsx("button", {
                    id: "hl-tool-eraser",
                    className: `hl-tool-btn ${U === "eraser" ? "active" : ""}`,
                    onClick: () => A("eraser"),
                    title: "Eraser — click or drag to erase",
                    children: f.jsx(MA, { active: U === "eraser" }),
                  }),
                ],
              }),
              f.jsx("p", {
                className:
                  "text-[var(--theme-color)] font-semibold text-[15px] mb-3",
                children: f.jsxs(f.Fragment, { children: [(window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA.titlePrefix }), d.title ?? g.title] }),
              }),
              f.jsxs("div", {
                className: "flex flex-col md:flex-row gap-4 flex-1 min-h-0",
                children: [
                  v &&
                    f.jsx("div", {
                      className: `\r
                            flex-shrink-0\r
                            w-full md:w-[55%]\r
                            bg-[var(--theme-bgcolor)] rounded-[12px] shadow-sm\r
                            flex items-center justify-center\r
                            overflow-hidden\r
                            p-3\r
                            min-h-[220px]\r
                        `,
                      children: f.jsx("img", {
                        src: v,
                        alt: "Activity reference",
                        className:
                          "max-w-full max-h-full object-contain rounded-lg",
                        draggable: !1,
                      }),
                    }),
                  f.jsx("div", {
                    className: `flex-1 flex flex-col min-h-0 ${v ? "" : "w-full"}`,
                    children: f.jsx("div", {
                      className:
                        "bg-[var(--theme-bgcolor)] rounded-[10px] shadow-sm overflow-auto flex-1",
                      children: L.map((de, Ae) => {
                        const Le = H + Ae;
                        return f.jsxs(
                          "div",
                          {
                            className: `flex items-baseline gap-2 px-5 py-3.5 transition-colors duration-200
                                            hover:bg-[var(--theme-surface)]
                                            ${Ae < L.length - 1 ? "border-b border-[var(--theme-border)]" : ""}
                                        `,
                            children: [
                              f.jsxs("span", {
                                className:
                                  "text-[var(--theme-muted-light)] text-sm font-bold shrink-0 min-w-[26px]",
                                children: [Le + 1, "."],
                              }),
                              f.jsx("div", {
                                className:
                                  "flex flex-wrap gap-x-1 gap-y-0.5 text-sm text-[var(--theme-color)]",
                                children: de.words.map((oe, ie) =>
                                  f.jsx(
                                    "span",
                                    {
                                      className: xe(Le, ie),
                                      onMouseDown: (De) => {
                                        (De.preventDefault(), W(Le, ie));
                                      },
                                      onMouseEnter: () => ae(Le, ie),
                                      children: oe,
                                    },
                                    ie,
                                  ),
                                ),
                              }),
                            ],
                          },
                          Le,
                        );
                      }),
                    }),
                  }),
                ],
              }),
            ],
          }),
          f.jsx(it, {
            score: j,
            totalQuestions: b,
            submitted: T,
            currentPage: Y,
            totalPages: F,
            isFirstPage: M,
            isLastPage: Q,
            onPrevPage: () => z((de) => de - 1),
            onNextPage: () => z((de) => de + 1),
            onCheck: () => X(!0),
            checkDisabled: !J || T,
            onReset: re,
            idPrefix: "hl",
          }),
        ],
      });
    };

export default zA;
