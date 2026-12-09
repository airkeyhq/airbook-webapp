import { n as e, t } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  D as n,
  E as r,
  L as i,
  N as a,
  P as o,
  c as s,
  m as c,
  s as l,
  x as u,
} from "./react.ciJ6zqF6.mjs";
import { D as d, i as f, o as p, t as m } from "./motion.Cm8W7Vqs.mjs";
import {
  Et as h,
  Ft as g,
  M as _,
  N as v,
  Pt as y,
  R as b,
  _ as x,
  c as S,
  tt as C,
  vt as w,
  y as T,
} from "./framer.BcVUB2lh.mjs";
var E,
  D,
  O,
  k,
  A = t(() => {
    (s(),
      C(),
      n(),
      (E = `var(--framer-icon-mask)`),
      (D = c((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n ? l(d.img, { ...a, layoutId: r, ref: t }) : l(`img`, { ...a, ref: t });
      })),
      (O = ({ color: e, height: t, id: n, width: r, ...i }) => ({
        ...i,
        Hln7OcF2l: e ?? i.Hln7OcF2l ?? `rgb(20, 27, 52)`,
      })),
      (k = g(
        c(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, Hln7OcF2l: o, ...s } = O(e);
          return l(D, {
            ...s,
            alt: ``,
            className: b(`framer-jART8`, r),
            layoutId: i,
            ref: t,
            src: `data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 7.207 12.209 L 7.207 21 L 3.271 21 L 3.271 12.209 L 0 12.209 L 0 8.644 L 3.271 8.644 L 3.271 7.347 C 3.271 2.532 5.231 0 9.38 0 C 10.652 0 10.97 0.21 11.667 0.381 L 11.667 3.906 C 10.887 3.767 10.667 3.689 9.857 3.689 C 8.896 3.689 8.381 3.969 7.912 4.52 C 7.442 5.071 7.207 6.027 7.207 7.394 L 7.207 8.652 L 11.667 8.652 L 10.47 12.216 L 7.207 12.216 Z" fill="rgb(83, 83, 83)" height="21px" id="aE25rWru5" transform="translate(6.02 1.01)" width="11.666710897329551px"/></svg>`,
            style: { ...n },
          });
        }),
        [
          `.framer-jART8 { -webkit-mask: ${E}; aspect-ratio: 1; display: block; mask: ${E}; user-select: none; width: 24px; }`,
        ],
        `framer-jART8`
      )),
      (k.displayName = `Facebook`),
      v(k, {
        Hln7OcF2l: { defaultValue: `rgb(20, 27, 52)`, hidden: !0, title: `Color`, type: S.Color },
      }));
  }),
  j = e({ __FramerMetadata__: () => U, default: () => H });
function M(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W = t(() => {
    (s(),
      C(),
      m(),
      n(),
      A(),
      (N = { tP1cMiEeL: { hover: !0 } }),
      (P = `framer-f1gsE`),
      (F = { tP1cMiEeL: `framer-v-131g5c6` }),
      (I = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (L = (e, t) => `translate(-50%, -50%) ${t}`),
      (R = ({ value: e, children: t }) => {
        let n = a(p),
          r = e ?? n.transition,
          i = o(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return l(p.Provider, { value: i, children: t });
      }),
      (z = d.create(i)),
      (B = ({ fill: e, height: t, icon: n, id: r, link: i, width: a, ...o }) => ({
        ...o,
        AUAI6AvMu: n ?? o.AUAI6AvMu ?? k,
        cCS_58cKa:
          e ??
          o.cCS_58cKa ??
          `var(--token-5c4fd260-69af-4371-a75d-0d529cdebf78, rgb(250, 250, 249))`,
        PJrnIq9fo: i ?? o.PJrnIq9fo,
      })),
      (V = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (H = g(
        c(function (e, t) {
          let n = u(null),
            i = t ?? n,
            a = r(),
            { activeLocale: o, setLocale: s } = h();
          w();
          let {
              style: c,
              className: p,
              layoutId: m,
              variant: g,
              AUAI6AvMu: _,
              cCS_58cKa: v,
              PJrnIq9fo: S,
              ...C
            } = B(e),
            {
              baseVariant: E,
              classNames: D,
              clearLoadingGesture: O,
              gestureHandlers: k,
              gestureVariant: A,
              isLoading: j,
              setGestureState: H,
              setVariant: U,
              variants: W,
            } = y({
              defaultVariant: `tP1cMiEeL`,
              enabledGestures: N,
              ref: i,
              variant: g,
              variantClassNames: F,
            }),
            G = V(e, W),
            K = b(P);
          return l(f, {
            id: m ?? a,
            children: l(z, {
              animate: W,
              initial: !1,
              children: l(R, {
                value: I,
                children: l(T, {
                  href: S,
                  motionChild: !0,
                  nodeId: `tP1cMiEeL`,
                  openInNewTab: !0,
                  scopeId: `fNxDKRQKw`,
                  children: l(d.a, {
                    ...C,
                    ...k,
                    className: `${b(K, `framer-131g5c6`, p, D)} framer-prg5dr`,
                    "data-framer-name": `Variant 1`,
                    layoutDependency: G,
                    layoutId: `tP1cMiEeL`,
                    ref: i,
                    style: {
                      backgroundColor: v,
                      borderBottomLeftRadius: 8,
                      borderBottomRightRadius: 8,
                      borderTopLeftRadius: 8,
                      borderTopRightRadius: 8,
                      ...c,
                    },
                    variants: {
                      "tP1cMiEeL-hover": {
                        backgroundColor: `var(--token-f645fe78-f0b0-4661-94d7-4ebd1b62acfe, rgb(248, 246, 244))`,
                      },
                    },
                    ...M({ "tP1cMiEeL-hover": { "data-framer-name": void 0 } }, E, A),
                    children: l(x, {
                      animated: !0,
                      className: `framer-y7b7lf`,
                      Component: _,
                      layoutDependency: G,
                      layoutId: `M6cLIj8xk`,
                      style: { "--90zfp4": `rgb(20, 27, 52)` },
                      transformTemplate: L,
                    }),
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-f1gsE.framer-prg5dr, .framer-f1gsE .framer-prg5dr { display: block; }`,
          `.framer-f1gsE.framer-131g5c6 { cursor: pointer; height: 44px; overflow: var(--overflow-clip-fallback, clip); position: relative; text-decoration: none; width: 44px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-f1gsE .framer-y7b7lf { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 20px); left: 50%; position: absolute; top: 50%; width: 20px; }`,
        ],
        `framer-f1gsE`
      )),
      (H.displayName = `Social button`),
      (H.defaultProps = { height: 44, width: 44 }),
      v(H, {
        AUAI6AvMu: {
          defaultValue: {
            identifier: `local-module:vector/hgxqp8fg1:default`,
            moduleId: `dXlpC2uDaujHY0t2qgqH`,
          },
          setModuleId: `lgC0qSHHHk79eGCik8IU`,
          title: `Icon`,
          type: S.VectorSetItem,
        },
        cCS_58cKa: {
          defaultValue: `var(--token-5c4fd260-69af-4371-a75d-0d529cdebf78, rgb(250, 250, 249)) /* {"name":"stone-50"} */`,
          title: `Fill`,
          type: S.Color,
        },
        PJrnIq9fo: { title: `Link`, type: S.Link },
      }),
      _(H, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }),
      (U = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramerfNxDKRQKw`,
            slots: [],
            annotations: {
              framerVariables: `{"AUAI6AvMu":"icon","cCS_58cKa":"fill","PJrnIq9fo":"link"}`,
              framerVectorSets: `["lgC0qSHHHk79eGCik8IU"]`,
              framerIntrinsicHeight: `44`,
              framerColorSyntax: `true`,
              framerIntrinsicWidth: `44`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","fixed"]},"kxolf_8BL":{"layout":["fixed","fixed"]}}}`,
              framerDisplayContentsDiv: `false`,
              framerContractVersion: `1`,
              framerAutoSizeImages: `true`,
              framerComponentViewportWidth: `true`,
              framerImmutableVariables: `true`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }),
  G,
  K,
  q,
  J,
  Y = t(() => {
    (s(),
      C(),
      n(),
      (G = `var(--framer-icon-mask)`),
      (K = c((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n ? l(d.img, { ...a, layoutId: r, ref: t }) : l(`img`, { ...a, ref: t });
      })),
      (q = ({ color: e, height: t, id: n, width: r, ...i }) => ({
        ...i,
        Hln7OcF2l: e ?? i.Hln7OcF2l ?? `rgb(20, 27, 52)`,
      })),
      (J = g(
        c(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, Hln7OcF2l: o, ...s } = q(e);
          return l(K, {
            ...s,
            alt: ``,
            className: b(`framer-ZjRom`, r),
            layoutId: i,
            ref: t,
            src: `data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 4.79 0 L 0 0 L 0 15.276 L 4.79 15.276 Z" fill="rgb(83, 83, 83)" height="15.27606666666667px" id="Mxk6Ub6Mo" transform="translate(0.386 7.539)" width="4.790326666666639px"/><path d="M 10.066 0.05 C 9.89 0.028 9.702 0.017 9.514 0.005 C 6.832 -0.105 5.32 1.485 4.79 2.169 C 4.647 2.356 4.581 2.467 4.581 2.467 L 4.581 0.425 L 0 0.425 L 0 15.701 L 4.581 15.701 L 4.79 15.701 C 4.79 14.145 4.79 12.599 4.79 11.043 C 4.79 10.204 4.79 9.365 4.79 8.527 C 4.79 7.489 4.713 6.385 5.232 5.436 C 5.673 4.641 6.468 4.244 7.362 4.244 C 10.011 4.244 10.066 6.639 10.066 6.86 C 10.066 6.871 10.066 6.882 10.066 6.882 L 10.066 15.767 L 14.857 15.767 L 14.857 5.8 C 14.857 2.39 13.124 0.381 10.066 0.05 Z" fill="rgb(83, 83, 83)" height="15.767187855553347px" id="rDScQOEBh" transform="translate(8.069 7.158)" width="14.85668000000002px"/><path d="M 2.781 5.563 C 4.318 5.563 5.563 4.318 5.563 2.781 C 5.563 1.245 4.318 0 2.781 0 C 1.245 0 0 1.245 0 2.781 C 0 4.318 1.245 5.563 2.781 5.563 Z" fill="rgb(83, 83, 83)" height="5.562959999999999px" id="TT9KpTsO5" width="5.5629599999999755px"/></svg>`,
            style: { ...n },
          });
        }),
        [
          `.framer-ZjRom { -webkit-mask: ${G}; aspect-ratio: 1; display: block; mask: ${G}; user-select: none; width: 24px; }`,
        ],
        `framer-ZjRom`
      )),
      (J.displayName = `LinkedIn`),
      v(J, {
        Hln7OcF2l: { defaultValue: `rgb(20, 27, 52)`, hidden: !0, title: `Color`, type: S.Color },
      }));
  }),
  X,
  Z,
  Q,
  $,
  ee = t(() => {
    (s(),
      C(),
      n(),
      (X = `var(--framer-icon-mask)`),
      (Z = c((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n ? l(d.img, { ...a, layoutId: r, ref: t }) : l(`img`, { ...a, ref: t });
      })),
      (Q = ({ color: e, height: t, id: n, width: r, ...i }) => ({
        ...i,
        Hln7OcF2l: e ?? i.Hln7OcF2l ?? `rgb(20, 27, 52)`,
      })),
      ($ = g(
        c(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, Hln7OcF2l: o, ...s } = Q(e);
          return l(Z, {
            ...s,
            alt: ``,
            className: b(`framer-d4MRR`, r),
            layoutId: i,
            ref: t,
            src: `data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 9.717 6.541 L 14.142 0.127 L 17.05 0.127 L 11.092 8.764 L 11.079 8.744 L 18 19.937 L 12.328 19.937 L 8.1 13.099 L 3.339 20 L 0.43 20 L 6.725 10.876 L 0 0 L 5.672 0 Z M 13.103 18.032 L 14.869 18.032 L 4.897 1.905 L 3.131 1.905 Z" fill="rgb(83, 83, 83)" height="20.000028433930208px" id="C8QbQu0ua" transform="translate(2.3 1.72)" width="18px"/></svg>`,
            style: { ...n },
          });
        }),
        [
          `.framer-d4MRR { -webkit-mask: ${X}; aspect-ratio: 1; display: block; mask: ${X}; user-select: none; width: 24px; }`,
        ],
        `framer-d4MRR`
      )),
      ($.displayName = `X Logo`),
      v($, {
        Hln7OcF2l: { defaultValue: `rgb(20, 27, 52)`, hidden: !0, title: `Color`, type: S.Color },
      }));
  });
export { H as a, k as c, Y as i, A as l, ee as n, j as o, J as r, W as s, $ as t };
//# sourceMappingURL=tyiM7mkGy.DiBojT9h.mjs.map
