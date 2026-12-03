import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";

const f = { jsx, jsxs, Fragment };

export interface ActivityFooterProps {
  score: number;
  totalQuestions: number;
  submitted: boolean;
  currentPage: number;
  totalPages: number;
  isFirstPage: boolean;
  isLastPage: boolean;
  onPrevPage: () => void;
  onNextPage: () => void;
  onCheck: () => void;
  checkDisabled?: boolean;
  checkLabel?: string;
  onReset: () => void;
  idPrefix?: string;
}

const it = ({
      score: g,
      totalQuestions: d,
      submitted: p,
      currentPage: v,
      totalPages: b,
      isFirstPage: w,
      isLastPage: _,
      onPrevPage: U,
      onNextPage: A,
      onCheck: T,
      checkDisabled: X,
      checkLabel: Y = "Check",
      onReset: z,
      idPrefix: N = "af",
    }: ActivityFooterProps) =>
      f.jsxs(f.Fragment, {
        children: [
          f.jsx("div", {
            className:
              "h-[72px] shrink-0 w-full hidden sm:block pointer-events-none",
            "aria-hidden": "true",
          }),
          f.jsx("div", {
            className:
              "h-[100px] shrink-0 w-full sm:hidden pointer-events-none",
            "aria-hidden": "true",
          }),
          f.jsxs("div", {
            className: `fixed bottom-0 left-0 z-[100] flex flex-wrap items-center justify-between gap-3 w-full\r
                            px-4 py-3 bg-white border-t border-gray-200 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]\r
                            sm:flex-nowrap`,
            children: [
              f.jsxs("div", {
                className: `px-3 py-1 rounded text-white text-sm font-bold order-1
                    ${p ? "bg-[var(--theme-color-active)]" : "bg-[var(--theme-color-active)]"}`,
                children: [p ? g : 0, " / ", d],
              }),
              f.jsxs("div", {
                className: `flex items-center gap-2 sm:gap-3 order-3 sm:order-2\r
                            w-full sm:w-auto justify-center`,
                children: [
                  f.jsx("button", {
                    id: `${N}-prev-page`,
                    onClick: U,
                    disabled: w,
                    className: `px-3 sm:px-4 py-1.5 text-[13px] font-semibold rounded border
                                bg-transparent transition-all duration-200
                        ${w ? "text-gray-300 border-gray-200 cursor-not-allowed" : "text-[var(--theme-color-active)] border-[var(--theme-color-active)] cursor-pointer hover:bg-[var(--theme-primary-soft)]"}`,
                    children: "← Prev",
                  }),
                  f.jsxs("span", {
                    className:
                      "text-[13px] font-semibold text-slate-500 whitespace-nowrap",
                    children: [v + 1, " / ", b],
                  }),
                  f.jsx("button", {
                    id: `${N}-next-page`,
                    onClick: A,
                    disabled: _,
                    className: `px-3 sm:px-4 py-1.5 text-[13px] font-semibold rounded border
                                bg-transparent transition-all duration-200
                        ${_ ? "text-gray-300 border-gray-200 cursor-not-allowed" : "text-[var(--theme-color-active)] border-[var(--theme-color-active)] cursor-pointer hover:bg-[var(--theme-primary-soft)]"}`,
                    children: "Next →",
                  }),
                ],
              }),
              f.jsxs("div", {
                className:
                  "flex items-center gap-2 order-2 sm:order-3 ml-auto sm:ml-0",
                children: [
                  f.jsx("button", {
                    id: `${N}-check-btn`,
                    onClick: T,
                    disabled: X,
                    className: `px-4 sm:px-6 py-2 text-[13px] font-semibold text-white rounded
                                border-none transition-all duration-200
                        ${X ? "bg-gray-300 cursor-not-allowed opacity-60" : "bg-[var(--theme-color-active)] cursor-pointer hover:brightness-90 active:scale-95"}`,
                    children: Y,
                  }),
                  f.jsx("button", {
                    id: `${N}-reset-btn`,
                    onClick: z,
                    className: `px-4 sm:px-6 py-2 text-[13px] font-semibold text-white\r
                               bg-[var(--theme-color-active)] rounded border-none cursor-pointer\r
                               hover:brightness-90 active:scale-95 transition-all duration-200`,
                    children: "Reset",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    Yb = 3;

export default it;
