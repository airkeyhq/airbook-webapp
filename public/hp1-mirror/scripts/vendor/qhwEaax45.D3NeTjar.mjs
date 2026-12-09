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
  u as l,
  x as u,
} from "./react.ciJ6zqF6.mjs";
import { D as d, i as f, o as p, t as m } from "./motion.Cm8W7Vqs.mjs";
import {
  Et as h,
  Ft as g,
  J as _,
  K as v,
  M as y,
  N as b,
  O as x,
  Pt as S,
  R as C,
  c as w,
  tt as T,
  vt as E,
  y as D,
} from "./framer.BcVUB2lh.mjs";
import { i as O, n as k, r as A, t as j } from "./eHjgERxAq.Do8e4Up3.mjs";
import { n as M, t as N } from "./zzSgZ7R0H.D1GeU1WT.mjs";
function P(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q = e(() => {
    (o(),
      T(),
      m(),
      t(),
      O(),
      M(),
      (F = v(N)),
      (I = { Ms4ZO64O7: { hover: !0, pressed: !0 }, YdqGT82gG: { pressed: !0 } }),
      (L = [`Ms4ZO64O7`, `YdqGT82gG`]),
      (R = `framer-lgeDc`),
      (z = { Ms4ZO64O7: `framer-v-jdipaa`, YdqGT82gG: `framer-v-8qv1b` }),
      (B = { delay: 0, duration: 0.4, ease: [0.44, 0, 0.56, 1], type: `tween` }),
      (V = ({ value: e, children: t }) => {
        let n = i(p),
          r = e ?? n.transition,
          o = a(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return c(p.Provider, { value: o, children: t });
      }),
      (H = { Desktop: `Ms4ZO64O7`, Mobile: `YdqGT82gG` }),
      (U = d.create(r)),
      (W = ({ buttonText: e, height: t, id: n, link: r, width: i, ...a }) => ({
        ...a,
        ksPpwxafP: e ?? a.ksPpwxafP ?? ` Try for free`,
        variant: H[a.variant] ?? a.variant ?? `Ms4ZO64O7`,
        x3EUmzi84: r ?? a.x3EUmzi84,
      })),
      (G = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (K = g(
        s(function (e, t) {
          let i = u(null),
            a = t ?? i,
            o = n(),
            { activeLocale: s, setLocale: p } = h();
          E();
          let {
              style: m,
              className: g,
              layoutId: _,
              variant: v,
              ksPpwxafP: y,
              x3EUmzi84: b,
              ...w
            } = W(e),
            {
              baseVariant: T,
              classNames: O,
              clearLoadingGesture: k,
              gestureHandlers: A,
              gestureVariant: M,
              isLoading: F,
              setGestureState: H,
              setVariant: K,
              variants: q,
            } = S({
              cycleOrder: L,
              defaultVariant: `Ms4ZO64O7`,
              enabledGestures: I,
              ref: a,
              variant: v,
              variantClassNames: z,
            }),
            J = G(e, q),
            Y = C(R, j);
          return c(f, {
            id: _ ?? o,
            children: c(U, {
              animate: q,
              initial: !1,
              children: c(V, {
                value: B,
                children: c(D, {
                  href: b,
                  motionChild: !0,
                  nodeId: `Ms4ZO64O7`,
                  scopeId: `qhwEaax45`,
                  children: l(d.a, {
                    ...w,
                    ...A,
                    className: `${C(Y, `framer-jdipaa`, g, O)} framer-jxoau3`,
                    "data-framer-name": `Desktop`,
                    layoutDependency: J,
                    layoutId: `Ms4ZO64O7`,
                    ref: a,
                    style: {
                      backgroundColor: `rgba(0, 0, 0, 0)`,
                      borderBottomLeftRadius: 24,
                      borderBottomRightRadius: 24,
                      borderTopLeftRadius: 24,
                      borderTopRightRadius: 24,
                      ...m,
                    },
                    variants: {
                      "YdqGT82gG-pressed": {
                        backgroundColor: `var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26))`,
                      },
                    },
                    ...P(
                      {
                        "Ms4ZO64O7-hover": { "data-framer-name": void 0 },
                        "Ms4ZO64O7-pressed": { "data-framer-name": void 0 },
                        "YdqGT82gG-pressed": { "data-framer-name": void 0 },
                        YdqGT82gG: { "data-framer-name": `Mobile` },
                      },
                      T,
                      M
                    ),
                    children: [
                      c(d.div, {
                        className: `framer-18fjggz`,
                        "data-framer-name": `icon`,
                        layoutDependency: J,
                        layoutId: `UCGf8OI9C`,
                        style: {
                          backgroundColor: `var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26))`,
                          borderBottomLeftRadius: 999,
                          borderBottomRightRadius: 999,
                          borderTopLeftRadius: 999,
                          borderTopRightRadius: 999,
                        },
                        variants: {
                          "Ms4ZO64O7-pressed": {
                            backgroundColor: `var(--token-7a894120-df8c-426a-bb35-9e9a21f2ad10, rgb(39, 39, 42))`,
                          },
                        },
                        children: c(N, {
                          animated: !0,
                          className: `framer-gx4mrn`,
                          layoutDependency: J,
                          layoutId: `p6WZ5Gyb5`,
                          style: {
                            "--90zfp4": `var(--token-f645fe78-f0b0-4661-94d7-4ebd1b62acfe, rgb(245, 245, 244))`,
                          },
                        }),
                      }),
                      c(x, {
                        __fromCanvasComponent: !0,
                        children: c(r, {
                          children: c(d.p, {
                            className: `framer-styles-preset-10zfb4e`,
                            "data-styles-preset": `eHjgERxAq`,
                            dir: `auto`,
                            children: ` Try for free`,
                          }),
                        }),
                        className: `framer-1qrj9i0`,
                        "data-framer-name": `Try for free`,
                        fonts: [`Inter`],
                        layoutDependency: J,
                        layoutId: `cMoer_uZG`,
                        style: { "--framer-paragraph-spacing": `0px` },
                        text: y,
                        variants: {
                          "Ms4ZO64O7-hover": {
                            "--extracted-r6o4lv": `var(--token-f645fe78-f0b0-4661-94d7-4ebd1b62acfe, rgb(245, 245, 244))`,
                          },
                          "Ms4ZO64O7-pressed": {
                            "--extracted-r6o4lv": `var(--token-f645fe78-f0b0-4661-94d7-4ebd1b62acfe, rgb(245, 245, 244))`,
                          },
                          "YdqGT82gG-pressed": {
                            "--extracted-r6o4lv": `var(--token-5c4fd260-69af-4371-a75d-0d529cdebf78, rgb(250, 250, 249))`,
                          },
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...P(
                          {
                            "Ms4ZO64O7-hover": {
                              children: c(r, {
                                children: c(d.p, {
                                  className: `framer-styles-preset-10zfb4e`,
                                  "data-styles-preset": `eHjgERxAq`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-f645fe78-f0b0-4661-94d7-4ebd1b62acfe, rgb(245, 245, 244)))`,
                                  },
                                  children: ` Try for free`,
                                }),
                              }),
                            },
                            "Ms4ZO64O7-pressed": {
                              children: c(r, {
                                children: c(d.p, {
                                  className: `framer-styles-preset-10zfb4e`,
                                  "data-styles-preset": `eHjgERxAq`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-f645fe78-f0b0-4661-94d7-4ebd1b62acfe, rgb(245, 245, 244)))`,
                                  },
                                  children: ` Try for free`,
                                }),
                              }),
                            },
                            "YdqGT82gG-pressed": {
                              children: c(r, {
                                children: c(d.p, {
                                  className: `framer-styles-preset-10zfb4e`,
                                  "data-styles-preset": `eHjgERxAq`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-5c4fd260-69af-4371-a75d-0d529cdebf78, rgb(250, 250, 249)))`,
                                  },
                                  children: ` Try for free`,
                                }),
                              }),
                            },
                          },
                          T,
                          M
                        ),
                      }),
                      c(d.div, {
                        className: `framer-q0lp9k`,
                        "data-framer-name": `icon`,
                        layoutDependency: J,
                        layoutId: `EHtNs0nO2`,
                        style: {
                          backgroundColor: `var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26))`,
                          borderBottomLeftRadius: 200,
                          borderBottomRightRadius: 200,
                          borderTopLeftRadius: 200,
                          borderTopRightRadius: 200,
                        },
                        variants: {
                          "Ms4ZO64O7-pressed": {
                            backgroundColor: `var(--token-7a894120-df8c-426a-bb35-9e9a21f2ad10, rgb(39, 39, 42))`,
                          },
                        },
                      }),
                    ],
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-lgeDc.framer-jxoau3, .framer-lgeDc .framer-jxoau3 { display: block; }`,
          `.framer-lgeDc.framer-jdipaa { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 4px; height: 40px; justify-content: flex-start; overflow: visible; padding: 6px 12px 6px 4px; position: relative; text-decoration: none; width: min-content; }`,
          `.framer-lgeDc .framer-18fjggz { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 4px; position: relative; width: min-content; z-index: 1; }`,
          `.framer-lgeDc .framer-gx4mrn { flex: none; height: var(--framer-aspect-ratio-supported, 24px); position: relative; width: 24px; }`,
          `.framer-lgeDc .framer-1qrj9i0 { flex: none; height: auto; position: relative; white-space: pre; width: auto; z-index: 1; }`,
          `.framer-lgeDc .framer-q0lp9k { flex: none; height: 32px; left: 4px; overflow: visible; position: absolute; top: calc(50.00000000000002% - 32px / 2); width: 32px; z-index: 0; }`,
          `.framer-lgeDc.framer-v-jdipaa.hover .framer-18fjggz, .framer-lgeDc.framer-v-jdipaa.pressed .framer-18fjggz { order: 0; }`,
          `.framer-lgeDc.framer-v-jdipaa.hover .framer-1qrj9i0, .framer-lgeDc.framer-v-jdipaa.pressed .framer-1qrj9i0 { order: 1; }`,
          `.framer-lgeDc.framer-v-jdipaa.hover .framer-q0lp9k, .framer-lgeDc.framer-v-jdipaa.pressed .framer-q0lp9k { bottom: 0px; height: unset; left: 0px; order: 2; right: 0px; top: 0px; width: unset; }`,
          ...k,
        ],
        `framer-lgeDc`
      )),
      (K.displayName = `Primary Button`),
      (K.defaultProps = { height: 40, width: 135 }),
      b(K, {
        variant: {
          options: [`Ms4ZO64O7`, `YdqGT82gG`],
          optionTitles: [`Desktop`, `Mobile`],
          title: `Variant`,
          type: w.Enum,
        },
        ksPpwxafP: {
          defaultValue: ` Try for free`,
          displayTextArea: !1,
          title: `button text`,
          type: w.String,
        },
        onksPpwxafPChange: { changes: `ksPpwxafP`, type: w.ChangeHandler },
        x3EUmzi84: { title: `Link`, type: w.Link },
      }),
      y(
        K,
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
          ...F,
          ..._(A),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
export { q as n, K as t };
//# sourceMappingURL=qhwEaax45.D3NeTjar.mjs.map
