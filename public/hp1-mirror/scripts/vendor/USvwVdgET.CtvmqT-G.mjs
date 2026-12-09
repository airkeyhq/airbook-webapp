import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  D as t,
  E as n,
  L as r,
  N as i,
  P as a,
  c as o,
  m as s,
  s as c,
  x as l,
} from "./react.ciJ6zqF6.mjs";
import { D as u, i as d, o as f, t as p } from "./motion.Cm8W7Vqs.mjs";
import {
  Et as m,
  Ft as h,
  J as g,
  M as _,
  N as v,
  O as y,
  Pt as b,
  R as x,
  c as S,
  tt as C,
  vt as w,
  y as T,
} from "./framer.BcVUB2lh.mjs";
import { i as E, n as D, r as O, t as k } from "./eHjgERxAq.Do8e4Up3.mjs";
function A(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H = e(() => {
    (o(),
      C(),
      p(),
      t(),
      E(),
      (j = {
        bikJJ40pQ: { pressed: !0 },
        BLQ0TxGcs: { hover: !0, pressed: !0 },
        mG0YFRGjN: { pressed: !0 },
        qVQlAtURE: { hover: !0, pressed: !0 },
      }),
      (M = [`qVQlAtURE`, `mG0YFRGjN`, `BLQ0TxGcs`, `bikJJ40pQ`]),
      (N = `framer-YBHJC`),
      (P = {
        bikJJ40pQ: `framer-v-p8biz9`,
        BLQ0TxGcs: `framer-v-1kv9mrd`,
        mG0YFRGjN: `framer-v-1erw6r9`,
        qVQlAtURE: `framer-v-1px1jwd`,
      }),
      (F = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (I = ({ value: e, children: t }) => {
        let n = i(f),
          r = e ?? n.transition,
          o = a(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return c(f.Provider, { value: o, children: t });
      }),
      (L = {
        "Desktop-green": `BLQ0TxGcs`,
        "Mobile-green": `bikJJ40pQ`,
        Desktop: `qVQlAtURE`,
        Mobile: `mG0YFRGjN`,
      }),
      (R = u.create(r)),
      (z = ({ height: e, id: t, link: n, text: r, width: i, ...a }) => ({
        ...a,
        hfJRqzVxJ: r ?? a.hfJRqzVxJ ?? `Contact us`,
        variant: L[a.variant] ?? a.variant ?? `qVQlAtURE`,
        vrkpDJ8eH: n ?? a.vrkpDJ8eH,
      })),
      (B = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (V = h(
        s(function (e, t) {
          let i = l(null),
            a = t ?? i,
            o = n(),
            { activeLocale: s, setLocale: f } = m();
          w();
          let {
              style: p,
              className: h,
              layoutId: g,
              variant: _,
              hfJRqzVxJ: v,
              vrkpDJ8eH: S,
              ...C
            } = z(e),
            {
              baseVariant: E,
              classNames: D,
              clearLoadingGesture: O,
              gestureHandlers: L,
              gestureVariant: V,
              isLoading: H,
              setGestureState: U,
              setVariant: W,
              variants: G,
            } = b({
              cycleOrder: M,
              defaultVariant: `qVQlAtURE`,
              enabledGestures: j,
              ref: a,
              variant: _,
              variantClassNames: P,
            }),
            K = B(e, G),
            q = x(N, k);
          return c(d, {
            id: g ?? o,
            children: c(R, {
              animate: G,
              initial: !1,
              children: c(I, {
                value: F,
                children: c(T, {
                  href: S,
                  motionChild: !0,
                  nodeId: `qVQlAtURE`,
                  openInNewTab: !1,
                  scopeId: `USvwVdgET`,
                  children: c(u.a, {
                    ...C,
                    ...L,
                    className: `${x(q, `framer-1px1jwd`, h, D)} framer-1r46wg1`,
                    "data-border": !0,
                    "data-framer-name": `Desktop`,
                    layoutDependency: K,
                    layoutId: `qVQlAtURE`,
                    ref: a,
                    style: {
                      "--border-bottom-width": `1px`,
                      "--border-color": `var(--token-ed5ebfb6-7f47-4372-91e8-0203d7e64a8f, rgb(214, 211, 209))`,
                      "--border-left-width": `1px`,
                      "--border-right-width": `1px`,
                      "--border-style": `solid`,
                      "--border-top-width": `1px`,
                      backgroundColor: `var(--token-a2246bd5-6af2-43c4-8b7f-51ca9bceb289, rgb(231, 229, 228))`,
                      borderBottomLeftRadius: 24,
                      borderBottomRightRadius: 24,
                      borderTopLeftRadius: 24,
                      borderTopRightRadius: 24,
                      ...p,
                    },
                    variants: {
                      "bikJJ40pQ-pressed": {
                        backgroundColor: `var(--token-17c59e63-aa7a-4c49-b988-f0be93fa4901, rgb(204, 240, 98))`,
                      },
                      "BLQ0TxGcs-hover": {
                        backgroundColor: `var(--token-a2246bd5-6af2-43c4-8b7f-51ca9bceb289, rgb(240, 238, 235))`,
                      },
                      "BLQ0TxGcs-pressed": {
                        backgroundColor: `var(--token-17c59e63-aa7a-4c49-b988-f0be93fa4901, rgb(204, 240, 98))`,
                      },
                      "mG0YFRGjN-pressed": {
                        "--border-color": `var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26))`,
                        backgroundColor: `rgba(240, 238, 235, 0)`,
                      },
                      "qVQlAtURE-hover": {
                        "--border-color": `var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26))`,
                        backgroundColor: `rgba(238, 235, 231, 0)`,
                      },
                      "qVQlAtURE-pressed": {
                        "--border-color": `var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26))`,
                        backgroundColor: `var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26))`,
                      },
                      bikJJ40pQ: {
                        "--border-color": `var(--token-69d545bf-0704-4fd5-a147-0183d12a6f9e, rgb(219, 252, 116))`,
                        backgroundColor: `var(--token-69d545bf-0704-4fd5-a147-0183d12a6f9e, rgb(219, 252, 116))`,
                      },
                      BLQ0TxGcs: {
                        "--border-color": `var(--token-69d545bf-0704-4fd5-a147-0183d12a6f9e, rgb(219, 252, 116))`,
                        backgroundColor: `var(--token-69d545bf-0704-4fd5-a147-0183d12a6f9e, rgb(219, 252, 116))`,
                      },
                    },
                    ...A(
                      {
                        "bikJJ40pQ-pressed": { "data-framer-name": void 0 },
                        "BLQ0TxGcs-hover": { "data-framer-name": void 0 },
                        "BLQ0TxGcs-pressed": { "data-framer-name": void 0 },
                        "mG0YFRGjN-pressed": { "data-framer-name": void 0 },
                        "qVQlAtURE-hover": { "data-framer-name": void 0 },
                        "qVQlAtURE-pressed": { "data-framer-name": void 0 },
                        bikJJ40pQ: { "data-framer-name": `Mobile-green` },
                        BLQ0TxGcs: { "data-framer-name": `Desktop-green` },
                        mG0YFRGjN: { "data-framer-name": `Mobile` },
                      },
                      E,
                      V
                    ),
                    children: c(y, {
                      __fromCanvasComponent: !0,
                      children: c(r, {
                        children: c(u.p, {
                          className: `framer-styles-preset-10zfb4e`,
                          "data-styles-preset": `eHjgERxAq`,
                          dir: `auto`,
                          style: { "--framer-text-alignment": `center` },
                          children: `Contact us`,
                        }),
                      }),
                      className: `framer-6uj1d7`,
                      "data-framer-name": `Try for free`,
                      fonts: [`Inter`],
                      layoutDependency: K,
                      layoutId: `U720YtlYI`,
                      style: { "--framer-paragraph-spacing": `0px` },
                      text: v,
                      variants: {
                        "qVQlAtURE-pressed": {
                          "--extracted-r6o4lv": `var(--token-ad953c19-bbb4-40a5-8aed-b2cd2e6b2fff, rgb(250, 250, 250))`,
                        },
                      },
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                      ...A(
                        {
                          "qVQlAtURE-pressed": {
                            children: c(r, {
                              children: c(u.p, {
                                className: `framer-styles-preset-10zfb4e`,
                                "data-styles-preset": `eHjgERxAq`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-alignment": `center`,
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-ad953c19-bbb4-40a5-8aed-b2cd2e6b2fff, rgb(250, 250, 250)))`,
                                },
                                children: `Contact us`,
                              }),
                            }),
                          },
                        },
                        E,
                        V
                      ),
                    }),
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-YBHJC.framer-1r46wg1, .framer-YBHJC .framer-1r46wg1 { display: block; }`,
          `.framer-YBHJC.framer-1px1jwd { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: center; overflow: visible; padding: 12px 24px 12px 24px; position: relative; text-decoration: none; width: min-content; }`,
          `.framer-YBHJC .framer-6uj1d7 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          ...D,
          `.framer-YBHJC[data-border="true"]::after, .framer-YBHJC [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-YBHJC`
      )),
      (V.displayName = `Secondary Button`),
      (V.defaultProps = { height: 46, width: 122 }),
      v(V, {
        variant: {
          options: [`qVQlAtURE`, `mG0YFRGjN`, `BLQ0TxGcs`, `bikJJ40pQ`],
          optionTitles: [`Desktop`, `Mobile`, `Desktop-green`, `Mobile-green`],
          title: `Variant`,
          type: S.Enum,
        },
        hfJRqzVxJ: {
          defaultValue: `Contact us`,
          displayTextArea: !1,
          title: `text`,
          type: S.String,
        },
        onhfJRqzVxJChange: { changes: `hfJRqzVxJ`, type: S.ChangeHandler },
        vrkpDJ8eH: { title: `Link`, type: S.Link },
      }),
      _(
        V,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...g(O),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
export { H as n, V as t };
//# sourceMappingURL=USvwVdgET.CtvmqT-G.mjs.map
