import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";
import TemplateHeader from "../components/TemplateHeader.tsx";
import WordBank from "../components/WordBank.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };
const Zb = 5;

const XA = () => {
      const g = window.QUIZ_DATA,
        {
          titlePrefix: d,
          title: p,
          questions: v = [],
          wordBox: b = [],
          image: w = "",
        } = g?.fib_sentence_blanks || {},
        [_, U] = k.useState({}),
        [A, T] = k.useState(!1),
        [X, Y] = k.useState(0);
      if (!v.length) return null;
      const z = v.length,
        N = Math.max(1, Math.ceil(z / Zb)),
        G = X * Zb,
        K = v.slice(G, G + Zb),
        F = (j) => {
          const J = [];
          if (j.sentence) {
            const C = /_{3,}|\.{3,}/g,
              Z = j.sentence.split(C),
              W = j.answers || [];
            for (let ae = 0; ae < Z.length - 1; ae++)
              J.push({ key: `${j.id}_b_${ae}`, answer: W[ae] || "" });
            return J;
          }
          return (
            j.answer &&
              J.push({
                key: `${j.id}_1`,
                answer: j.answer,
                textBefore: j.textBefore,
                textAfter: j.textAfter,
              }),
            j.answer2 &&
              J.push({
                key: `${j.id}_2`,
                answer: j.answer2,
                textBefore: j.textAfter,
                textAfter: j.textAfter2,
              }),
            j.answer3 &&
              J.push({
                key: `${j.id}_3`,
                answer: j.answer3,
                textBefore: j.textAfter2,
                textAfter: j.textAfter3,
              }),
            j.answer4 &&
              J.push({
                key: `${j.id}_4`,
                answer: j.answer4,
                textBefore: j.textAfter3,
                textAfter: j.textAfter4,
              }),
            J
          );
        },
        H = v.reduce(
          (j, J) => (
            F(J).forEach((Z) => {
              _[Z.key]?.toLowerCase().trim() ===
                Z.answer.toLowerCase().trim() && j++;
            }),
            j
          ),
          0,
        ),
        L = v.reduce((j, J) => j + F(J).length, 0),
        M = v.every((j) => F(j).every((J) => _[J.key])),
        Q = () => {
          (U({}), T(!1), Y(0));
        };
      return f.jsxs("div", {
        className: "min-h-screen flex flex-col bg-[var(--theme-bgcolor)] font-['Poppins',sans-serif]",
        children: [
          f.jsx("div", {
            className: "flex-1 px-4 md:px-8 lg:px-12 pt-6 overflow-y-auto",
            children: f.jsxs("div", {
              className: "max-w-7xl mx-auto",
              children: [
                f.jsx(TemplateHeader, {
                  titlePrefix: d || g?.titlePrefix,
                  title: p,
                }),
                f.jsxs("div", {
                  className: "flex flex-col lg:flex-row gap-6 items-start",
                  children: [
                    f.jsxs("div", {
                      className: "w-full lg:flex-1 min-w-0",
                      children: [
                        b.length > 0 &&
                          f.jsx(WordBank, {
                            words: b,
                            allowHtml: !0,
                            className: "mb-6",
                            disabled: A,
                            usedWords: Object.values(_).filter(Boolean),
                            onWordClick: (j) => {
                              if (A) return;
                              const J = K.flatMap((C) => F(C)).find((C) => !_[C.key]?.trim()) ||
                                v.flatMap((C) => F(C)).find((C) => !_[C.key]?.trim());
                              J && U((C) => ({ ...C, [J.key]: j }));
                            },
                          }),
                        f.jsx("div", {
                          className: "space-y-6 pb-20",
                          children: K.map((j, J) => {
                            let C = [];
                            if (j.sentence) {
                              const Z = /_{3,}|\.{3,}/g,
                                W = j.sentence.split(Z),
                                ae = j.answers || [];
                              W.forEach((re, xe) => {
                                (re &&
                                  C.push({
                                    type: "text",
                                    content: re,
                                    key: `${j.id}_t_${xe}`,
                                  }),
                                  xe < W.length - 1 &&
                                    C.push({
                                      type: "blank",
                                      content: "",
                                      key: `${j.id}_b_${xe}`,
                                      answer: ae[xe] || "",
                                    }));
                              });
                            } else
                              (j.textBefore !== void 0 &&
                                C.push({
                                  type: "text",
                                  content: j.textBefore,
                                  key: `${j.id}_t_0`,
                                }),
                                j.answer &&
                                  C.push({
                                    type: "blank",
                                    content: "",
                                    key: `${j.id}_1`,
                                    answer: j.answer,
                                  }),
                                j.textAfter !== void 0 &&
                                  (C.push({
                                    type: "text",
                                    content: j.textAfter,
                                    key: `${j.id}_t_1`,
                                  }),
                                  j.answer2 &&
                                    (C.push({
                                      type: "blank",
                                      content: "",
                                      key: `${j.id}_2`,
                                      answer: j.answer2,
                                    }),
                                    j.textAfter2 &&
                                      (C.push({
                                        type: "text",
                                        content: j.textAfter2,
                                        key: `${j.id}_t_2`,
                                      }),
                                      j.answer3 &&
                                        (C.push({
                                          type: "blank",
                                          content: "",
                                          key: `${j.id}_3`,
                                          answer: j.answer3,
                                        }),
                                        j.textAfter3 &&
                                          C.push({
                                            type: "text",
                                            content: j.textAfter3,
                                            key: `${j.id}_t_3`,
                                          }))))));
                            return f.jsxs(
                              "div",
                              {
                                className: "text-[18px] leading-[2.2] block",
                                children: [
                                  f.jsxs("span", {
                                    className: "mr-2 font-bold text-[var(--theme-color)]",
                                    children: [G + J + 1, "."],
                                  }),
                                  C.map((Z) => {
                                    if (Z.type === "text")
                                      return f.jsx(
                                        "span",
                                        {
                                          dangerouslySetInnerHTML: {
                                            __html: Z.content.replace(
                                              /\n/g,
                                              "<br />",
                                            ),
                                          },
                                        },
                                        Z.key,
                                      );
                                    const W =
                                        _[Z.key]?.toLowerCase().trim() ===
                                        Z.answer?.toLowerCase().trim(),
                                      ae = _[Z.key] || "";
                                    return f.jsxs(
                                      "div",
                                      {
                                        className:
                                          "inline-flex items-center mx-1 align-middle min-h-[40px]",
                                        children: [
                                          f.jsx("input", {
                                            type: "text",
                                            value: ae,
                                            onChange: (re) =>
                                              U((xe) => ({
                                                ...xe,
                                                [Z.key]: re.target.value,
                                              })),
                                            disabled: A,
                                            autoComplete: "off",
                                            className: `
                                min-w-[120px] max-w-full text-center bg-transparent outline-none border-b-2 border-dotted text-[18px] h-[34px] px-2 leading-none
                                ${A ? (W ? "border-[var(--theme-success-border)] text-[var(--theme-success)] font-bold" : "border-[var(--theme-error-border)] text-[var(--theme-error)] font-bold") : "border-[var(--theme-color)]/60 focus:border-[var(--theme-color-active)]"}
                              `,
                                          }),
                                          f.jsx(rn, {
                                            answer: Z.answer || "",
                                            visible: A && !W,
                                          }),
                                        ],
                                      },
                                      Z.key,
                                    );
                                  }),
                                ],
                              },
                              `${j.id}_${J}`,
                            );
                          }),
                        }),
                      ],
                    }),
                    w &&
                      f.jsx("div", {
                        className: "w-full lg:w-[360px] xl:w-[420px] shrink-0",
                        children: f.jsx("div", {
                          className:
                            "w-full rounded-2xl bg-[var(--theme-bgcolor)] border border-[var(--theme-border)] shadow-sm p-3 flex items-center justify-center",
                          children: f.jsx("img", {
                            src: w,
                            alt: "Quiz visual",
                            className:
                              "w-full h-auto max-h-[70vh] object-contain rounded-xl",
                          }),
                        }),
                      }),
                  ],
                }),
              ],
            }),
          }),
          f.jsx(it, {
            score: H,
            totalQuestions: L,
            submitted: A,
            currentPage: X,
            totalPages: N,
            isFirstPage: X === 0,
            isLastPage: X === N - 1,
            onPrevPage: () => Y((j) => Math.max(0, j - 1)),
            onNextPage: () => Y((j) => Math.min(N - 1, j + 1)),
            onCheck: () => T(!0),
            checkDisabled: !M || A,
            onReset: Q,
            idPrefix: "fib-sentence",
          }),
        ],
      });
    },
    qb = 5;

export default XA;
