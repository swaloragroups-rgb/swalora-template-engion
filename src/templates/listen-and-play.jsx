import React from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import EA from "canvas-confetti";
import { useDrag as Fm, useDrop as Wm } from "react-dnd";
import it from "../components/ActivityFooter.tsx";

const k = React;
const xi = React;
const f = { jsx, jsxs, Fragment };

var US = {
      color: void 0,
      size: void 0,
      className: void 0,
      style: void 0,
      attr: void 0,
    },
    HS = xi.createContext && xi.createContext(US),
    SN = ["attr", "size", "title"];
  function EN(g, d) {
    if (g == null) return {};
    var p = wN(g, d),
      v,
      b;
    if (Object.getOwnPropertySymbols) {
      var w = Object.getOwnPropertySymbols(g);
      for (b = 0; b < w.length; b++)
        ((v = w[b]),
          !(d.indexOf(v) >= 0) &&
            Object.prototype.propertyIsEnumerable.call(g, v) &&
            (p[v] = g[v]));
    }
    return p;
  }
  function wN(g, d) {
    if (g == null) return {};
    var p = {};
    for (var v in g)
      if (Object.prototype.hasOwnProperty.call(g, v)) {
        if (d.indexOf(v) >= 0) continue;
        p[v] = g[v];
      }
    return p;
  }
  function iy() {
    return (
      (iy = Object.assign
        ? Object.assign.bind()
        : function (g) {
            for (var d = 1; d < arguments.length; d++) {
              var p = arguments[d];
              for (var v in p)
                Object.prototype.hasOwnProperty.call(p, v) && (g[v] = p[v]);
            }
            return g;
          }),
      iy.apply(this, arguments)
    );
  }
  function LS(g, d) {
    var p = Object.keys(g);
    if (Object.getOwnPropertySymbols) {
      var v = Object.getOwnPropertySymbols(g);
      (d &&
        (v = v.filter(function (b) {
          return Object.getOwnPropertyDescriptor(g, b).enumerable;
        })),
        p.push.apply(p, v));
    }
    return p;
  }
  function uy(g) {
    for (var d = 1; d < arguments.length; d++) {
      var p = arguments[d] != null ? arguments[d] : {};
      d % 2
        ? LS(Object(p), !0).forEach(function (v) {
            TN(g, v, p[v]);
          })
        : Object.getOwnPropertyDescriptors
          ? Object.defineProperties(g, Object.getOwnPropertyDescriptors(p))
          : LS(Object(p)).forEach(function (v) {
              Object.defineProperty(
                g,
                v,
                Object.getOwnPropertyDescriptor(p, v),
              );
            });
    }
    return g;
  }
  function TN(g, d, p) {
    return (
      (d = DN(d)),
      d in g
        ? Object.defineProperty(g, d, {
            value: p,
            enumerable: !0,
            configurable: !0,
            writable: !0,
          })
        : (g[d] = p),
      g
    );
  }
  function DN(g) {
    var d = AN(g, "string");
    return typeof d == "symbol" ? d : d + "";
  }
  function AN(g, d) {
    if (typeof g != "object" || !g) return g;
    var p = g[Symbol.toPrimitive];
    if (p !== void 0) {
      var v = p.call(g, d);
      if (typeof v != "object") return v;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (d === "string" ? String : Number)(g);
  }
  function BS(g) {
    return (
      g &&
      g.map((d, p) =>
        xi.createElement(d.tag, uy({ key: p }, d.attr), BS(d.child)),
      )
    );
  }
  function YS(g) {
    return (d) =>
      xi.createElement(NN, iy({ attr: uy({}, g.attr) }, d), BS(g.child));
  }
  function NN(g) {
    var d = (p) => {
      var { attr: v, size: b, title: w } = g,
        _ = EN(g, SN),
        U = b || p.size || "1em",
        A;
      return (
        p.className && (A = p.className),
        g.className && (A = (A ? A + " " : "") + g.className),
        xi.createElement(
          "svg",
          iy(
            { stroke: "currentColor", fill: "currentColor", strokeWidth: "0" },
            p.attr,
            v,
            _,
            {
              className: A,
              style: uy(uy({ color: g.color || p.color }, p.style), g.style),
              height: U,
              width: U,
              xmlns: "http://www.w3.org/2000/svg",
            },
          ),
          w && xi.createElement("title", null, w),
          g.children,
        )
      );
    };
    return HS !== void 0
      ? xi.createElement(HS.Consumer, null, (p) => d(p))
      : d(US);
  }
  function _N(g) {
    return YS({
      attr: { viewBox: "0 0 448 512" },
      child: [
        {
          tag: "path",
          attr: {
            d: "M144 479H48c-26.5 0-48-21.5-48-48V79c0-26.5 21.5-48 48-48h96c26.5 0 48 21.5 48 48v352c0 26.5-21.5 48-48 48zm304-48V79c0-26.5-21.5-48-48-48h-96c-26.5 0-48 21.5-48 48v352c0 26.5 21.5 48 48 48h96c26.5 0 48-21.5 48-48z",
          },
          child: [],
        },
      ],
    })(g);
  }
  function CN(g) {
    return YS({
      attr: { viewBox: "0 0 448 512" },
      child: [
        {
          tag: "path",
          attr: {
            d: "M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z",
          },
          child: [],
        },
      ],
    })(g);
  }
  function ON({ data: g }) {
    const [d, p] = k.useState(!1),
      [v, b] = k.useState(null),
      [w, _] = k.useState(null),
      U = (T) => {
        if (v === T.id) {
          (w?.pause(),
            w && (w.currentTime = 0),
            window.speechSynthesis.cancel(),
            _(null),
            b(null));
          return;
        }
        if (
          (w && (w.pause(), (w.currentTime = 0)),
          window.speechSynthesis.cancel(),
          T.audio && T.audio.trim() !== "")
        ) {
          const X = new Audio(T.audio);
          (_(X),
            b(T.id),
            X.play().catch((Y) => {
              (console.error("Audio play failed:", Y), b(null), _(null));
            }),
            (X.onended = () => {
              (b(null), _(null));
            }));
        } else {
          const X = new SpeechSynthesisUtterance(T.word);
          ((X.lang = "en-US"),
            (X.rate = 0.9),
            _(null),
            b(T.id),
            (X.onend = () => {
              b(null);
            }),
            (X.onerror = () => {
              b(null);
            }),
            window.speechSynthesis.speak(X));
        }
      },
      A = g?.listen_and_play?.words || g?.words || [];
    return f.jsxs("div", {
      className:
        "w-full h-screen bg-[var(--theme-bgcolor)] flex flex-col overflow-hidden font-sans",
      children: [
        f.jsx("div", {
          className:
            "h-10 bg-[var(--theme-color-active)] text-[var(--theme-on-primary)] flex items-center px-8 shrink-0",
          children: f.jsx("h1", {
            className: "text-[15px] font-bold",
            children: f.jsxs(f.Fragment, { children: [((g?.titlePrefix || window.QUIZ_DATA?.titlePrefix) && f.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--theme-color)] text-[var(--theme-on-primary)] text-xs font-bold mr-2 align-middle", children: g?.titlePrefix || window.QUIZ_DATA?.titlePrefix })), g?.title || "Word List"] }),
          }),
        }),
        f.jsx("div", {
          className: "flex-1 p-4 overflow-hidden",
          children: f.jsxs("div", {
            className:
              "w-full h-full bg-[var(--theme-bgcolor)] border border-[var(--theme-border)] rounded-sm shadow-sm flex flex-col overflow-hidden",
            children: [
              f.jsx("div", {
                className: "flex-1 overflow-y-auto",
                children: A.map((T, X) =>
                  f.jsxs(
                    "div",
                    {
                      className: `flex items-center gap-4 px-5 py-4 min-h-[56px] border-b border-[var(--theme-border)]
                  ${X % 2 === 0 ? "bg-[var(--theme-primary-soft)]" : "bg-[var(--theme-bgcolor)]"}
                  ${v === T.id ? "bg-[var(--theme-primary-light)]" : ""}
                `,
                      children: [
                        f.jsx("button", {
                          onClick: () => U(T),
                          className:
                            "w-8 h-8 rounded-full bg-[var(--theme-color-active)] text-[var(--theme-on-primary)] flex items-center justify-center shadow hover:bg-[var(--theme-color-active)] transition shrink-0",
                          children:
                            v === T.id
                              ? f.jsx(_N, { size: 10 })
                              : f.jsx(CN, { size: 10, className: "ml-[1px]" }),
                        }),
                        f.jsx("span", {
                          className: `text-[16px] font-semibold text-[var(--theme-text)] tracking-wide transition-all duration-300 ${d ? "opacity-0 invisible" : "opacity-100 visible"}`,
                          children: T.word,
                        }),
                      ],
                    },
                    T.id,
                  ),
                ),
              }),
              f.jsxs("div", {
                className:
                  "h-16 bg-[var(--theme-bgcolor)] border-t border-[var(--theme-border)] flex items-center justify-between px-4 shrink-0",
                children: [
                  f.jsx("button", {
                    onClick: () => p(!d),
                    className:
                      "px-5 py-2 bg-[var(--theme-color-active)] text-[var(--theme-on-primary)] text-sm font-semibold rounded-md shadow hover:bg-[var(--theme-color-active)] transition",
                    children: d ? "Show English" : "Hide English",
                  }),
                  f.jsx("button", {
                    onClick: () => {
                      (p(!1),
                        w?.pause(),
                        w && (w.currentTime = 0),
                        window.speechSynthesis.cancel(),
                        _(null),
                        b(null));
                    },
                    className:
                      "px-5 py-2 bg-[var(--theme-bgcolor)] text-[var(--theme-muted)] text-sm font-semibold rounded-md hover:bg-[var(--theme-surface-muted)] transition",
                    children: "Reset",
                  }),
                ],
              }),
            ],
          }),
        }),
      ],
    });
  };

export default ON;
