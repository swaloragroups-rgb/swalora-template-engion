import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm, DndProvider as Ed } from "react-dnd";
import { HTML5Backend as Td } from "react-dnd-html5-backend";
import it from "../components/ActivityFooter.tsx";
import rn from "../components/AnswerBadge.tsx";

const k = React;
const f = { jsx, jsxs, Fragment };

const _S = "WORD",
    tN = () => {
      const g = window.QUIZ_DATA?.dnd_with_img,
        d = window.QUIZ_DATA?.title || "";
      if (!g) return null;
      const { questions: p = [], words: v = [] } = g,
        b = (ae) => {
          const re = [...ae];
          for (let xe = re.length - 1; xe > 0; xe--) {
            const de = Math.floor(Math.random() * (xe + 1));
            [re[xe], re[de]] = [re[de], re[xe]];
          }
          return re;
        },
        [w, _] = k.useState(0),
        [U, A] = k.useState({}),
        [T, X] = k.useState(!1),
        [Y, z] = k.useState(0),
        G = k
          .useMemo(
            () => b(v).map((re, xe) => ({ id: `${re}-${xe}-${w}`, text: re })),
            [v, w],
          )
          .filter((ae) => !Object.values(U).some((re) => re?.id === ae.id)),
        [K, F] = k.useState(4);
      k.useEffect(() => {
        const ae = () => {
          const re = window.innerWidth;
          re < 640 ? F(1) : re < 850 ? F(2) : re < 1150 ? F(3) : F(4);
        };
        return (
          ae(),
          window.addEventListener("resize", ae),
          () => window.removeEventListener("resize", ae)
        );
      }, []);
      const H = Math.ceil(p.length / Math.max(1, K)),
        L = Math.min(Y, Math.max(0, H - 1));
      k.useEffect(() => {
        Y !== L && z(L);
      }, [Y, L]);
      const M = L * K,
        Q = p.slice(M, M + K),
        j = T
          ? p.reduce(
              (ae, re, xe) => ae + (U[xe]?.text === re.answer ? 1 : 0),
              0,
            )
          : 0,
        J = ({ word: ae }) => {
          const [{ isDragging: re }, xe] = Fm(() => ({
              type: _S,
              item: { word: ae },
              canDrag: !T,
              collect: (Ae) => ({ isDragging: !!Ae.isDragging() }),
            })),
            de = Object.values(U).some((Ae) => Ae?.id === ae.id);
          return f.jsx("div", {
            ref: xe,
            className: `px-5 py-2 rounded-full font-semibold text-[15px] transition-all duration-200
          ${T || de ? "bg-[var(--theme-bgcolor)] text-[var(--theme-muted)] border-2 border-[var(--theme-primary-border)] cursor-not-allowed" : "bg-[var(--theme-bgcolor)] text-[var(--theme-text)] border-2 border-[var(--theme-primary)] hover:bg-[var(--theme-bgcolor)] cursor-move hover:scale-105"}
          ${re ? "opacity-40" : "opacity-100"}`,
            children: ae.text,
          });
        },
        C = ({ index: ae, correctAnswer: re }) => {
          const [{ isOver: xe }, de] = Wm(() => ({
              accept: _S,
              drop: (Le) => {
                T || A((oe) => ({ ...oe, [ae]: Le.word }));
              },
              collect: (Le) => ({ isOver: !!Le.isOver() }),
            })),
            Ae = U[ae]?.text === re;
          return f.jsxs("div", {
            className: "flex flex-row items-center justify-center w-full gap-2",
            children: [
              f.jsx("div", {
                ref: de,
                className: `border rounded-md p-2 min-h-[40px] md:min-h-[48px] text-lg font-bold flex-1 flex items-center justify-center w-full
          ${T ? (Ae ? "border-[var(--theme-success-border)] bg-[var(--theme-success-soft)] text-[var(--theme-success)]" : "border-[var(--theme-error-border)] bg-[var(--theme-error-soft)] text-[var(--theme-error)]") : xe ? "bg-[var(--theme-bgcolor)] border-[var(--theme-primary)]" : "bg-[var(--theme-bgcolor)] border-[var(--theme-border-strong)] shadow-inner"}`,
                children:
                  U[ae]?.text ||
                  f.jsx("span", {
                    className: "text-[var(--theme-muted-light)] text-[22px]",
                    children: "Drop here",
                  }),
              }),
              f.jsx(rn, { answer: re, visible: T && !Ae }),
            ],
          });
        },
        Z = () => {
          (A({}), X(!1), z(0), _((ae) => ae + 1));
        },
        W = Object.keys(U).length === p.length;
      return f.jsx(Ed, {
        backend: Td,
        children: f.jsxs("div", {
          className: "max-w-7xl mx-auto p-4 md:p-6",
          children: [
            d &&
              f.jsx("h1", {
                className:
                  "text-lg md:text-xl text-center font-semibold mb-4 md:mb-6 text-[var(--theme-text)]",
                children: f.jsxs(f.Fragment, { children: [((window.QUIZ_DATA?.dnd_with_img?.titlePrefix || window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: window.QUIZ_DATA?.dnd_with_img?.titlePrefix || window.QUIZ_DATA?.titlePrefix })), d] }),
              }),
            f.jsx("div", {
              className:
                "flex flex-wrap justify-center gap-2 md:gap-3 mb-6 md:mb-10 bg-[var(--theme-bgcolor)] rounded-xl px-6 py-5",
              children: G.map((ae) => f.jsx(J, { word: ae }, ae.id)),
            }),
            f.jsx("div", {
              className:
                "flex justify-center gap-4 sm:gap-6 md:gap-8 mt-6 md:mt-10 flex-wrap",
              children: Q.map((ae, re) => {
                const xe = M + re;
                return f.jsxs(
                  "div",
                  {
                    className:
                      "w-[90%] max-w-[300px] sm:w-64 bg-[var(--theme-bgcolor)] rounded-xl shadow-md p-3 md:p-4 text-center relative",
                    children: [
                      f.jsxs("div", {
                        className:
                          "absolute -top-3 -left-3 bg-[var(--theme-primary)] text-[var(--theme-on-primary)] text-sm px-3 py-1 rounded-full shadow flex items-center gap-1",
                        children: [xe + 1, f.jsx("span", { children: "▷" })],
                      }),
                      ae.image &&
                        f.jsx("img", {
                          src: ae.image,
                          alt: "quiz",
                          className:
                            "w-full h-32 md:h-40 object-contain rounded-lg",
                        }),
                      f.jsx("div", {
                        className: "mt-4",
                        children: f.jsx(C, {
                          index: xe,
                          correctAnswer: ae.answer,
                        }),
                      }),
                    ],
                  },
                  xe,
                );
              }),
            }),
            f.jsx(it, {
              score: j,
              totalQuestions: p.length,
              submitted: T,
              currentPage: L,
              totalPages: H,
              isFirstPage: L === 0,
              isLastPage: L === H - 1,
              onPrevPage: () => z((ae) => Math.max(ae - 1, 0)),
              onNextPage: () => z((ae) => Math.min(ae + 1, H - 1)),
              onCheck: () => X(!0),
              checkDisabled: !W || T,
              onReset: Z,
              idPrefix: "dnd",
            }),
          ],
        }),
      });
    },
    CS = "WORD";

export default tN;
