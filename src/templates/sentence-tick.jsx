import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import TemplateHeader from "../components/TemplateHeader.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const jA = ({ data: g }) => {
      const { title: d, questions: p, format: v } = g,
        [b, w] = k.useState(p.map(() => null)),
        [_, U] = k.useState(!1),
        A = (z, N) => {
          if (_) return;
          const G = [...b];
          ((G[z] = N), w(G));
        },
        T = (z, N) =>
          v === "single"
            ? z.isSentence === b[N]
            : v === "options"
              ? z.correct === b[N]
              : !1,
        X = p.reduce((z, N, G) => z + (T(N, G) ? 1 : 0), 0),
        Y = () => {
          (w(p.map(() => null)), U(!1));
        };
      return f.jsxs("div", {
        className: "min-h-screen flex flex-col bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif]",
        children: [
          f.jsx("div", {
            className: "flex-1 flex flex-col items-center px-4 py-10",
            children: f.jsxs("div", {
              className: "w-full max-w-[820px]",
              children: [
                f.jsx(TemplateHeader, {
                  titlePrefix: g?.titlePrefix || window.QUIZ_DATA?.titlePrefix,
                  title: d,
                }),
                f.jsx("div", {
                  className:
                    "bg-[var(--theme-bgcolor)] rounded-2xl shadow-md border border-[var(--theme-border-subtle)] overflow-hidden",
                  children: p.map((z, N) => {
                    const G = T(z, N);
                    return f.jsxs(
                      "div",
                      {
                        className: `px-5 py-4 border-b last:border-none transition-all
                  ${_ ? (G ? "bg-[var(--theme-success-soft)]" : "bg-[var(--theme-error-soft)]") : "hover:bg-[var(--theme-primary-soft)]"}`,
                        children: [
                          v === "single" &&
                            f.jsxs("div", {
                              className: "flex items-center justify-between",
                              children: [
                                f.jsxs("span", {
                                  className: "text-[20px] text-[var(--theme-text)]",
                                  children: [z.id, ". ", z.text],
                                }),
                                f.jsx("button", {
                                  onClick: () => A(N, !0),
                                  className: `w-7 h-7 rounded border-2 flex items-center justify-center text-lg font-bold transition-all
                        ${b[N] ? "bg-[var(--theme-color)] border-[var(--theme-color)] text-[var(--theme-on-primary)]" : "border-[var(--theme-border-strong)] text-transparent"}
                        ${_ ? (G ? "bg-[var(--theme-success)] border-[var(--theme-success-border)]" : b[N] ? "bg-[var(--theme-error)] border-[var(--theme-error-border)]" : "") : ""}`,
                                  children: "✓",
                                }),
                              ],
                            }),
                          v === "options" &&
                            f.jsxs("div", {
                              className: "flex flex-col gap-3",
                              children: [
                                f.jsxs("div", {
                                  className:
                                    "flex items-center justify-between",
                                  children: [
                                    f.jsxs("span", {
                                      className: "text-[18px] text-[var(--theme-text)]",
                                      children: [z.id, ". a. ", z.options.a],
                                    }),
                                    f.jsx("button", {
                                      onClick: () => A(N, "a"),
                                      className: `w-7 h-7 rounded border-2 flex items-center justify-center text-lg font-bold transition-all
                          ${b[N] === "a" ? "bg-[var(--theme-color)] border-[var(--theme-color)] text-[var(--theme-on-primary)]" : "border-[var(--theme-border-strong)] text-transparent"}
                          ${_ ? (z.correct === "a" ? "bg-[var(--theme-success)] border-[var(--theme-success-border)] text-[var(--theme-on-primary)]" : b[N] === "a" ? "bg-[var(--theme-error)] border-[var(--theme-error-border)] text-[var(--theme-on-primary)]" : "") : ""}`,
                                      children: "✓",
                                    }),
                                  ],
                                }),
                                f.jsxs("div", {
                                  className:
                                    "flex items-center justify-between",
                                  children: [
                                    f.jsxs("span", {
                                      className: "text-[18px] text-[var(--theme-text)]",
                                      children: ["b. ", z.options.b],
                                    }),
                                    f.jsx("button", {
                                      onClick: () => A(N, "b"),
                                      className: `w-7 h-7 rounded border-2 flex items-center justify-center text-lg font-bold transition-all
                          ${b[N] === "b" ? "bg-[var(--theme-color)] border-[var(--theme-color)] text-[var(--theme-on-primary)]" : "border-[var(--theme-border-strong)] text-transparent"}
                          ${_ ? (z.correct === "b" ? "bg-[var(--theme-success)] border-[var(--theme-success-border)] text-[var(--theme-on-primary)]" : b[N] === "b" ? "bg-[var(--theme-error)] border-[var(--theme-error-border)] text-[var(--theme-on-primary)]" : "") : ""}`,
                                      children: "✓",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                        ],
                      },
                      z.id,
                    );
                  }),
                }),
              ],
            }),
          }),
          f.jsx(it, {
            score: X,
            totalQuestions: p.length,
            submitted: _,
            currentPage: 0,
            totalPages: 1,
            isFirstPage: !0,
            isLastPage: !0,
            onPrevPage: () => {},
            onNextPage: () => {},
            onCheck: () => U(!0),
            checkDisabled: _,
            onReset: Y,
            idPrefix: "tick-template",
          }),
        ],
      });
    },
    Qb = 6;

export default jA;
