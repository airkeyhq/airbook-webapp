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
  M as v,
  N as y,
  O as b,
  Pt as x,
  R as S,
  Y as C,
  c as w,
  g as T,
  k as E,
  tt as D,
  vt as O,
  y as k,
} from "./framer.BcVUB2lh.mjs";
import { a as A, c as j, o as M, s as N } from "./shared-lib.EFDsbu4T.mjs";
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
  q,
  J = e(() => {
    (o(),
      D(),
      m(),
      t(),
      j(),
      (F = { ajQNkQEXt: { hover: !0 } }),
      (I = [`ajQNkQEXt`, `iBr7o3wFr`]),
      (L = `framer-dNufg`),
      (R = { ajQNkQEXt: `framer-v-yj4z5j`, iBr7o3wFr: `framer-v-1rm9tcj` }),
      (z = { delay: 0, duration: 0.3, ease: [0.2, 0.8, 0.2, 1], type: `tween` }),
      (B = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (V = (e, t) => `translateY(-50%) ${t}`),
      (H = ({ value: e, children: t }) => {
        let n = i(p),
          r = e ?? n.transition,
          o = a(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return c(p.Provider, { value: o, children: t });
      }),
      (U = { "Desktop-case card": `ajQNkQEXt`, "Mobile-case card": `iBr7o3wFr` }),
      (W = d.create(r)),
      (G = ({ bGImage: e, height: t, id: n, link: r, logo: i, title: a, width: o, ...s }) => ({
        ...s,
        dfEeu06yr:
          a ??
          s.dfEeu06yr ??
          `Spectrum Doubled online orders within six months of launching on the platform`,
        iXROczru2: r ?? s.iXROczru2,
        JGDcKvi21: e ?? s.JGDcKvi21,
        tBM8wqVL1: i ??
          s.tBM8wqVL1 ?? {
            pixelHeight: 30,
            pixelWidth: 142,
            src: `../../assets/images/yTwZr8iXmDRZLuLNWzKkcy4Q.svg`,
          },
        variant: U[s.variant] ?? s.variant ?? `ajQNkQEXt`,
      })),
      (K = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (q = g(
        s(function (e, t) {
          let i = u(null),
            a = t ?? i,
            o = n(),
            { activeLocale: s, setLocale: p } = h(),
            m = O(),
            {
              style: g,
              className: _,
              layoutId: v,
              variant: y,
              iXROczru2: w,
              dfEeu06yr: D,
              JGDcKvi21: j,
              tBM8wqVL1: M,
              ...N
            } = G(e),
            {
              baseVariant: U,
              classNames: q,
              clearLoadingGesture: J,
              gestureHandlers: Y,
              gestureVariant: X,
              isLoading: ee,
              setGestureState: te,
              setVariant: ne,
              variants: Z,
            } = x({
              cycleOrder: I,
              defaultVariant: `ajQNkQEXt`,
              enabledGestures: F,
              ref: a,
              variant: y,
              variantClassNames: R,
            }),
            Q = K(e, Z),
            $ = S(L, A);
          return c(f, {
            id: v ?? o,
            children: c(W, {
              animate: Z,
              initial: !1,
              children: c(H, {
                value: z,
                children: c(k, {
                  href: w,
                  motionChild: !0,
                  nodeId: `ajQNkQEXt`,
                  scopeId: `xvhn6Y6bs`,
                  children: l(d.a, {
                    ...N,
                    ...Y,
                    className: `${S($, `framer-yj4z5j`, _, q)} framer-1eudil1`,
                    "data-framer-name": `Desktop-case card`,
                    layoutDependency: Q,
                    layoutId: `ajQNkQEXt`,
                    ref: a,
                    style: {
                      backgroundColor: `var(--token-5c4fd260-69af-4371-a75d-0d529cdebf78, rgb(250, 250, 249))`,
                      borderBottomLeftRadius: 24,
                      borderBottomRightRadius: 24,
                      borderTopLeftRadius: 24,
                      borderTopRightRadius: 24,
                      ...g,
                    },
                    ...P(
                      {
                        "ajQNkQEXt-hover": { "data-framer-name": void 0 },
                        iBr7o3wFr: { "data-framer-name": `Mobile-case card` },
                      },
                      U,
                      X
                    ),
                    children: [
                      l(d.div, {
                        className: `framer-ur9sur`,
                        "data-framer-name": `Container`,
                        layoutDependency: Q,
                        layoutId: `yPVGIefNE`,
                        children: [
                          c(T, {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: C(
                                (m?.y || 0) +
                                  24 +
                                  (0 + (((m?.height || 430) - 48 - 99.4) / 1) * 0) +
                                  20
                              ),
                              pixelHeight: 30,
                              pixelWidth: 142,
                              sizes: `142px`,
                              ...B(M),
                            },
                            className: `framer-1kwsk69`,
                            fitImageDimension: `width`,
                            layoutDependency: Q,
                            layoutId: `PilZr203U`,
                            style: { opacity: 0.8 },
                          }),
                          c(d.div, {
                            className: `framer-j9hmqi`,
                            "data-framer-name": `arrow`,
                            layoutDependency: Q,
                            layoutId: `DlZSzYqBM`,
                            style: {
                              backgroundColor: `var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26))`,
                              borderBottomLeftRadius: 999,
                              borderBottomRightRadius: 999,
                              borderTopLeftRadius: 999,
                              borderTopRightRadius: 999,
                              opacity: 0,
                            },
                            transformTemplate: V,
                            variants: { "ajQNkQEXt-hover": { opacity: 1 } },
                            children: c(d.div, {
                              className: `framer-1oip8w1`,
                              "data-framer-name": `arrows`,
                              layoutDependency: Q,
                              layoutId: `XMn3wocmP`,
                              children: c(E, {
                                className: `framer-nn33u8`,
                                "data-framer-name": `Vector`,
                                fill: `var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26)) /* {"name":"zinc-900"} */`,
                                intrinsicHeight: 11,
                                intrinsicWidth: 13,
                                layoutDependency: Q,
                                layoutId: `hwqfMNks5`,
                                svg: `<svg width="13" height="11" viewBox="-1 -1 13 11" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.5 3.99974C9.77614 3.99974 10 4.2236 10 4.49974C10 4.77588 9.77614 4.99974 9.5 4.99974H0.5C0.223858 4.99974 0 4.77588 0 4.49974C0 4.2236 0.223858 3.99974 0.5 3.99974H9.5Z" fill="#FAFAFA"/>
<path d="M9.33335 4.49974C9.33335 4.50722 9.32897 4.44267 9.23309 4.2836C9.14543 4.13817 9.01061 3.96142 8.83335 3.76081C8.47988 3.36081 7.99885 2.91074 7.50523 2.48216C7.01412 2.05577 6.52182 1.66017 6.15106 1.37084C5.96592 1.22635 5.81138 1.10834 5.7038 1.02709C5.65011 0.986535 5.60791 0.955197 5.57945 0.933986C5.56522 0.923382 5.55408 0.915219 5.5469 0.909898C5.54343 0.907333 5.54078 0.905291 5.53908 0.904038C5.53826 0.903434 5.53751 0.903015 5.53713 0.902736C5.3148 0.738997 5.26731 0.425864 5.43101 0.203518C5.59475 -0.0188131 5.90723 -0.0663048 6.12958 0.0973978L6.13088 0.0980489C6.13145 0.0984682 6.13249 0.0992671 6.13348 0.100002C6.13558 0.101549 6.13879 0.103693 6.1426 0.106512C6.15052 0.112384 6.16219 0.120787 6.1771 0.131903C6.2072 0.154335 6.25106 0.187568 6.30666 0.229559C6.41779 0.313496 6.57593 0.434373 6.76565 0.582424C7.14483 0.878338 7.65274 1.28525 8.16148 1.72695C8.66766 2.16645 9.18691 2.65001 9.58335 3.0987C9.7811 3.3225 9.95878 3.54987 10.0899 3.76732C10.2126 3.97101 10.3334 4.22885 10.3334 4.49974C10.3334 4.77064 10.2126 5.02848 10.0899 5.23216C9.95878 5.4496 9.7811 5.67698 9.58335 5.90078C9.1869 6.34947 8.66766 6.83303 8.16148 7.27253C7.65274 7.71423 7.14483 8.12114 6.76565 8.41706C6.57593 8.56511 6.41779 8.68599 6.30666 8.76992C6.25106 8.81192 6.2072 8.84515 6.1771 8.86758C6.16219 8.8787 6.15052 8.8871 6.1426 8.89297C6.13879 8.89579 6.13558 8.89793 6.13348 8.89948C6.13249 8.90022 6.13145 8.90101 6.13088 8.90143L6.13023 8.90209C5.90788 9.06579 5.59475 9.01829 5.43101 8.79597C5.26731 8.57362 5.3148 8.26114 5.53713 8.0974C5.53751 8.09712 5.53826 8.09605 5.53908 8.09544C5.54078 8.09419 5.54343 8.09215 5.5469 8.08959C5.55408 8.08426 5.56522 8.0761 5.57945 8.0655C5.60791 8.04428 5.6501 8.01295 5.7038 7.9724C5.81138 7.89114 5.96592 7.77313 6.15106 7.62865C6.52182 7.33931 7.01412 6.94372 7.50523 6.51732C7.99884 6.08874 8.47988 5.63866 8.83335 5.23867C9.01061 5.03806 9.14543 4.86131 9.23309 4.71589C9.32899 4.5568 9.33335 4.49225 9.33335 4.49974Z" fill="#FAFAFA"/>
</svg>
`,
                                withExternalLayout: !0,
                              }),
                            }),
                          }),
                        ],
                      }),
                      c(b, {
                        __fromCanvasComponent: !0,
                        children: c(r, {
                          children: c(d.h6, {
                            className: `framer-styles-preset-1hssvo3`,
                            "data-styles-preset": `sOQnSB7a4`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-1w1cjl5, var(--token-7329cd47-228f-47a9-904f-9c1e6d550df6, rgb(161, 161, 170)))`,
                            },
                            children: `Spectrum Doubled online orders within six months of launching on the platform`,
                          }),
                        }),
                        className: `framer-1xcm0bv`,
                        "data-framer-name": `Title`,
                        fonts: [`Inter`],
                        layoutDependency: Q,
                        layoutId: `bW8glZ4SS`,
                        style: {
                          "--extracted-1w1cjl5": `var(--token-7329cd47-228f-47a9-904f-9c1e6d550df6, rgb(161, 161, 170))`,
                        },
                        text: D,
                        variants: {
                          "ajQNkQEXt-hover": {
                            "--extracted-1w1cjl5": `var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26))`,
                          },
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...P(
                          {
                            "ajQNkQEXt-hover": {
                              children: c(r, {
                                children: c(d.h6, {
                                  className: `framer-styles-preset-1hssvo3`,
                                  "data-styles-preset": `sOQnSB7a4`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-1w1cjl5, var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26)))`,
                                  },
                                  children: `Spectrum Doubled online orders within six months of launching on the platform`,
                                }),
                              }),
                            },
                          },
                          U,
                          X
                        ),
                      }),
                      c(T, {
                        background: {
                          alt: ``,
                          fit: `fill`,
                          loading: C((m?.y || 0) + 0),
                          sizes: m?.width || `100vw`,
                          ...B(j),
                        },
                        className: `framer-mtzixg`,
                        layoutDependency: Q,
                        layoutId: `VZxQPJNj_`,
                        style: { opacity: 0 },
                        variants: { "ajQNkQEXt-hover": { opacity: 1 } },
                      }),
                    ],
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `.framer-dNufg.framer-1eudil1, .framer-dNufg .framer-1eudil1 { display: block; }`,
          `.framer-dNufg.framer-yj4z5j { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; height: 430px; justify-content: space-between; overflow: hidden; padding: 24px; position: relative; text-decoration: none; width: 395px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-dNufg .framer-ur9sur { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: visible; padding: 20px 0px 20px 0px; position: relative; width: 100%; z-index: 2; }`,
          `.framer-dNufg .framer-1kwsk69 { flex: none; height: 30px; position: relative; width: auto; }`,
          `.framer-dNufg .framer-j9hmqi { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 4px; position: absolute; right: 20px; top: 50%; width: min-content; z-index: 1; }`,
          `.framer-dNufg .framer-1oip8w1 { aspect-ratio: 1 / 1; flex: none; gap: 0px; height: auto; overflow: visible; position: relative; width: 16px; }`,
          `.framer-dNufg .framer-nn33u8 { flex: none; height: 11px; left: calc(50.00000000000002% - 13px / 2); position: absolute; top: calc(50.00000000000002% - 11px / 2); width: 13px; }`,
          `.framer-dNufg .framer-1xcm0bv { --text-truncation-display-inline-for-safari-16: inline; --text-truncation-display-none-for-safari-16: none; --text-truncation-line-break-for-safari-16: "\\A"; -webkit-box-orient: vertical; -webkit-line-clamp: 2; display: -webkit-box; flex: none; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; white-space: pre-line; width: 100%; word-break: break-word; word-wrap: break-word; z-index: 2; }`,
          `.framer-dNufg .framer-mtzixg { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 1; }`,
          `.framer-dNufg.framer-v-1rm9tcj.framer-yj4z5j { cursor: unset; }`,
          `.framer-dNufg.framer-v-yj4z5j.hover .framer-j9hmqi { right: 0px; }`,
          ...M,
        ],
        `framer-dNufg`
      )),
      (q.displayName = `Case card`),
      (q.defaultProps = { height: 430, width: 395 }),
      y(q, {
        variant: {
          options: [`ajQNkQEXt`, `iBr7o3wFr`],
          optionTitles: [`Desktop-case card`, `Mobile-case card`],
          title: `Variant`,
          type: w.Enum,
        },
        iXROczru2: { title: `Link`, type: w.Link },
        dfEeu06yr: {
          defaultValue: `Spectrum Doubled online orders within six months of launching on the platform`,
          title: `Title`,
          type: w.String,
        },
        ondfEeu06yrChange: { changes: `dfEeu06yr`, type: w.ChangeHandler },
        JGDcKvi21: { title: `BG Image`, type: w.ResponsiveImage },
        tBM8wqVL1: {
          __defaultAssetReference: `data:framer/asset-reference,yTwZr8iXmDRZLuLNWzKkcy4Q.svg?originalFilename=Logo.svg&width=142&height=30`,
          title: `Logo`,
          type: w.ResponsiveImage,
        },
      }),
      v(
        q,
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
          ..._(N),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
export { J as n, q as t };
//# sourceMappingURL=xvhn6Y6bs.DZo0tX3K.mjs.map
