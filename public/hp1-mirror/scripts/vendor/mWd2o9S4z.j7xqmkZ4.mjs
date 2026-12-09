import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  D as t,
  E as n,
  L as r,
  N as i,
  P as a,
  c as o,
  l as s,
  m as c,
  s as l,
  u,
  v as d,
  x as f,
} from "./react.ciJ6zqF6.mjs";
import { D as p, i as m, n as ee, o as h, t as g } from "./motion.Cm8W7Vqs.mjs";
import {
  A as _,
  B as v,
  D as y,
  Et as te,
  Ft as b,
  J as x,
  K as S,
  M as C,
  Mt as ne,
  N as w,
  O as T,
  Pt as re,
  R as E,
  Rt as D,
  _ as O,
  c as k,
  d as ie,
  gt as ae,
  kt as A,
  o as j,
  tt as M,
  ut as N,
  vt as oe,
  y as P,
} from "./framer.BcVUB2lh.mjs";
import { i as F, n as I, r as L, t as se } from "./eHjgERxAq.Do8e4Up3.mjs";
import { i as R, n as ce, r as z, t as le } from "./k_uJmxIDA.BRrgbuvW.mjs";
import {
  a as B,
  c as ue,
  d as de,
  f as fe,
  l as pe,
  m as me,
  o as V,
  p as he,
  s as ge,
  u as _e,
} from "./VQqSUvkbn.BroT2U1x.mjs";
import { d as H, f as U, l as ve, u as ye } from "./shared-lib.EFDsbu4T.mjs";
import { n as W, t as be } from "./qhwEaax45.D3NeTjar.mjs";
import { n as xe, t as Se } from "./USvwVdgET.CtvmqT-G.mjs";
function Ce(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var G,
  we,
  Te,
  K,
  Ee,
  De,
  Oe,
  ke,
  Ae,
  q,
  je = e(() => {
    (o(),
      M(),
      g(),
      t(),
      F(),
      (G = [`jAxMhTUdC`, `hQi75Fhr7`]),
      (we = `framer-QMLgV`),
      (Te = { hQi75Fhr7: `framer-v-kkmy6l`, jAxMhTUdC: `framer-v-usdhn8` }),
      (K = { damping: 40, delay: 0, mass: 1, stiffness: 600, type: `spring` }),
      (Ee = ({ value: e, children: t }) => {
        let n = i(h),
          r = e ?? n.transition,
          o = a(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return l(h.Provider, { value: o, children: t });
      }),
      (De = { Closed: `jAxMhTUdC`, Open: `hQi75Fhr7` }),
      (Oe = p.create(r)),
      (ke = ({ click: e, height: t, hover: n, hover2: r, id: i, title: a, width: o, ...s }) => ({
        ...s,
        DApvjrdfG: a ?? s.DApvjrdfG ?? `Product`,
        PWSlWeqS6: n ?? s.PWSlWeqS6,
        queDvVeIM: e ?? s.queDvVeIM,
        v7OUvVVDW: r ?? s.v7OUvVVDW,
        variant: De[s.variant] ?? s.variant ?? `jAxMhTUdC`,
      })),
      (Ae = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (q = b(
        c(function (e, t) {
          let i = f(null),
            a = t ?? i,
            o = n(),
            { activeLocale: s, setLocale: c } = te();
          oe();
          let {
              style: u,
              className: d,
              layoutId: ee,
              variant: h,
              PWSlWeqS6: g,
              DApvjrdfG: _,
              v7OUvVVDW: v,
              queDvVeIM: y,
              ...b
            } = ke(e),
            {
              baseVariant: x,
              classNames: S,
              clearLoadingGesture: C,
              gestureHandlers: ne,
              gestureVariant: w,
              isLoading: D,
              setGestureState: O,
              setVariant: k,
              variants: ie,
            } = re({
              cycleOrder: G,
              defaultVariant: `jAxMhTUdC`,
              ref: a,
              variant: h,
              variantClassNames: Te,
            }),
            A = Ae(e, ie),
            { activeVariantCallback: j, delay: M } = ae(x),
            N = j(async (...e) => {
              if ((O({ isPressed: !1 }), y && (await y(...e)) === !1)) return !1;
            }),
            P = j(async (...e) => {
              if (
                (O({ isHovered: !0 }),
                (g && (await g(...e)) === !1) || (v && (await v(...e)) === !1))
              )
                return !1;
            }),
            F = E(we, se);
          return l(m, {
            id: ee ?? o,
            children: l(Oe, {
              animate: ie,
              initial: !1,
              children: l(Ee, {
                value: K,
                children: l(p.div, {
                  ...b,
                  ...ne,
                  className: E(F, `framer-usdhn8`, d, S),
                  "data-framer-name": `Closed`,
                  "data-highlight": !0,
                  layoutDependency: A,
                  layoutId: `jAxMhTUdC`,
                  onMouseEnter: P,
                  onTap: N,
                  ref: a,
                  style: { ...u },
                  ...Ce({ hQi75Fhr7: { "data-framer-name": `Open` } }, x, w),
                  children: l(T, {
                    __fromCanvasComponent: !0,
                    children: l(r, {
                      children: l(p.p, {
                        className: `framer-styles-preset-10zfb4e`,
                        "data-styles-preset": `eHjgERxAq`,
                        dir: `auto`,
                        style: {
                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26)))`,
                        },
                        children: `Product`,
                      }),
                    }),
                    className: `framer-omo806`,
                    fonts: [`Inter`],
                    layoutDependency: A,
                    layoutId: `sJeVm9Kxv`,
                    style: {
                      "--extracted-r6o4lv": `var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26))`,
                      "--framer-paragraph-spacing": `0px`,
                    },
                    text: _,
                    variants: {
                      hQi75Fhr7: {
                        "--extracted-r6o4lv": `var(--token-7329cd47-228f-47a9-904f-9c1e6d550df6, rgb(161, 161, 170))`,
                      },
                    },
                    verticalAlignment: `top`,
                    withExternalLayout: !0,
                    ...Ce(
                      {
                        hQi75Fhr7: {
                          children: l(r, {
                            children: l(p.p, {
                              className: `framer-styles-preset-10zfb4e`,
                              "data-styles-preset": `eHjgERxAq`,
                              dir: `auto`,
                              style: {
                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-7329cd47-228f-47a9-904f-9c1e6d550df6, rgb(161, 161, 170)))`,
                              },
                              children: `Product`,
                            }),
                          }),
                        },
                      },
                      x,
                      w
                    ),
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-QMLgV.framer-jbw4a9, .framer-QMLgV .framer-jbw4a9 { display: block; }`,
          `.framer-QMLgV.framer-usdhn8 { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 5px; height: min-content; justify-content: center; overflow: hidden; padding: 5px 0px 5px 0px; position: relative; width: min-content; }`,
          `.framer-QMLgV .framer-omo806 { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,
          ...I,
        ],
        `framer-QMLgV`
      )),
      (q.displayName = `Trigger`),
      (q.defaultProps = { height: 32, width: 54 }),
      w(q, {
        variant: {
          options: [`jAxMhTUdC`, `hQi75Fhr7`],
          optionTitles: [`Closed`, `Open`],
          title: `Variant`,
          type: k.Enum,
        },
        PWSlWeqS6: { title: `Hover`, type: k.EventHandler },
        DApvjrdfG: { defaultValue: `Product`, displayTextArea: !1, title: `Title`, type: k.String },
        onDApvjrdfGChange: { changes: `DApvjrdfG`, type: k.ChangeHandler },
        v7OUvVVDW: { title: `Hover 2`, type: k.EventHandler },
        queDvVeIM: { title: `Click`, type: k.EventHandler },
      }),
      C(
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
          ...x(L),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function Me(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Ne,
  Pe,
  Fe,
  Ie,
  Le,
  Re,
  ze,
  Be,
  Ve,
  J,
  He = e(() => {
    (o(),
      M(),
      g(),
      t(),
      V(),
      (Ne = [`vqAsGqKoj`, `hD_8MAuaA`]),
      (Pe = `framer-TeDbv`),
      (Fe = { hD_8MAuaA: `framer-v-1elpf7q`, vqAsGqKoj: `framer-v-1v7oq4p` }),
      (Ie = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Le = ({ value: e, children: t }) => {
        let n = i(h),
          r = e ?? n.transition,
          o = a(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return l(h.Provider, { value: o, children: t });
      }),
      (Re = { active: `hD_8MAuaA`, inactive: `vqAsGqKoj` }),
      (ze = p.create(r)),
      (Be = ({ color: e, height: t, icon: n, id: r, width: i, ...a }) => ({
        ...a,
        fCH8JfXAK:
          e ?? a.fCH8JfXAK ?? `var(--token-491f4310-062b-41ce-950d-fd518484500e, rgb(82, 82, 91))`,
        variant: Re[a.variant] ?? a.variant ?? `vqAsGqKoj`,
        xGJpJW4KS: n ?? a.xGJpJW4KS ?? B,
      })),
      (Ve = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (J = b(
        c(function (e, t) {
          let r = f(null),
            i = t ?? r,
            a = n(),
            { activeLocale: o, setLocale: s } = te();
          oe();
          let {
              style: c,
              className: u,
              layoutId: d,
              variant: ee,
              xGJpJW4KS: h,
              fCH8JfXAK: g,
              ..._
            } = Be(e),
            {
              baseVariant: v,
              classNames: y,
              clearLoadingGesture: b,
              gestureHandlers: x,
              gestureVariant: S,
              isLoading: C,
              setGestureState: ne,
              setVariant: w,
              variants: T,
            } = re({
              cycleOrder: Ne,
              defaultVariant: `vqAsGqKoj`,
              ref: i,
              variant: ee,
              variantClassNames: Fe,
            }),
            D = Ve(e, T),
            k = E(Pe);
          return l(m, {
            id: d ?? a,
            children: l(ze, {
              animate: T,
              initial: !1,
              children: l(Le, {
                value: Ie,
                children: l(p.div, {
                  ..._,
                  ...x,
                  className: E(k, `framer-1v7oq4p`, u, y),
                  "data-framer-name": `inactive`,
                  layoutDependency: D,
                  layoutId: `vqAsGqKoj`,
                  ref: i,
                  style: {
                    backgroundColor: `rgba(238, 235, 231, 0)`,
                    borderBottomLeftRadius: 8,
                    borderBottomRightRadius: 8,
                    borderTopLeftRadius: 8,
                    borderTopRightRadius: 8,
                    ...c,
                  },
                  variants: {
                    hD_8MAuaA: {
                      backgroundColor: `var(--token-a2246bd5-6af2-43c4-8b7f-51ca9bceb289, rgb(238, 235, 231))`,
                    },
                  },
                  ...Me({ hD_8MAuaA: { "data-framer-name": `active` } }, v, S),
                  children: l(O, {
                    animated: !0,
                    className: `framer-eoeehh`,
                    Component: h,
                    layoutDependency: D,
                    layoutId: `kfBS0FpIX`,
                    style: { "--90zfp4": g },
                    variants: {
                      hD_8MAuaA: {
                        "--90zfp4": `var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26))`,
                      },
                    },
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-TeDbv.framer-hqsnor, .framer-TeDbv .framer-hqsnor { display: block; }`,
          `.framer-TeDbv.framer-1v7oq4p { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 32px; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 32px; }`,
          `.framer-TeDbv .framer-eoeehh { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 16px); position: relative; width: 16px; }`,
        ],
        `framer-TeDbv`
      )),
      (J.displayName = `Navigation/icons`),
      (J.defaultProps = { height: 32, width: 32 }),
      w(J, {
        variant: {
          options: [`vqAsGqKoj`, `hD_8MAuaA`],
          optionTitles: [`inactive`, `active`],
          title: `Variant`,
          type: k.Enum,
        },
        xGJpJW4KS: {
          defaultValue: {
            identifier: `local-module:vector/ZV1W2L6jy:default`,
            moduleId: `0EKv4hiG4qVSUw10wRWp`,
          },
          setModuleId: `lgC0qSHHHk79eGCik8IU`,
          title: `Icon`,
          type: k.VectorSetItem,
        },
        fCH8JfXAK: {
          defaultValue: `var(--token-491f4310-062b-41ce-950d-fd518484500e, rgb(82, 82, 91)) /* {"name":"zinc-600"} */`,
          title: `Color`,
          type: k.Color,
        },
      }),
      C(J, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  });
function Ue(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var We,
  Ge,
  Ke,
  qe,
  Je,
  Ye,
  Xe,
  Ze,
  Qe,
  $e,
  Y,
  et = e(() => {
    (o(),
      M(),
      g(),
      t(),
      U(),
      V(),
      He(),
      (We = S(J)),
      (Ge = { uhLHNTrNj: { hover: !0 } }),
      (Ke = `framer-2G97H`),
      (qe = { uhLHNTrNj: `framer-v-1pbyfv2` }),
      (Je = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Ye = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Xe = ({ value: e, children: t }) => {
        let n = i(h),
          r = e ?? n.transition,
          o = a(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return l(h.Provider, { value: o, children: t });
      }),
      (Ze = p.create(r)),
      (Qe = ({
        click: e,
        color: t,
        height: n,
        icon: r,
        id: i,
        link: a,
        newTab: o,
        title: s,
        width: c,
        ...l
      }) => ({
        ...l,
        C7x2oQcQV:
          t ?? l.C7x2oQcQV ?? `var(--token-491f4310-062b-41ce-950d-fd518484500e, rgb(82, 82, 91))`,
        ja8hRzwft: s ?? l.ja8hRzwft ?? `CRM`,
        msd0XFg1X: o ?? l.msd0XFg1X,
        rtjIZHOTU: a ?? l.rtjIZHOTU,
        wLG8HKCKW: e ?? l.wLG8HKCKW,
        ZiTIkqPmf: r ?? l.ZiTIkqPmf ?? B,
      })),
      ($e = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Y = b(
        c(function (e, t) {
          let i = f(null),
            a = t ?? i,
            o = n(),
            { activeLocale: s, setLocale: c } = te(),
            d = oe(),
            {
              style: ee,
              className: h,
              layoutId: g,
              variant: v,
              rtjIZHOTU: y,
              wLG8HKCKW: b,
              ja8hRzwft: x,
              ZiTIkqPmf: S,
              C7x2oQcQV: C,
              msd0XFg1X: ne,
              ...w
            } = Qe(e),
            {
              baseVariant: D,
              classNames: O,
              clearLoadingGesture: k,
              gestureHandlers: ie,
              gestureVariant: A,
              isLoading: M,
              setGestureState: N,
              setVariant: F,
              variants: I,
            } = re({
              defaultVariant: `uhLHNTrNj`,
              enabledGestures: Ge,
              ref: a,
              variant: v,
              variantClassNames: qe,
            }),
            L = $e(e, I),
            { activeVariantCallback: se, delay: R } = ae(D),
            ce = se(async (...e) => {
              if ((N({ isPressed: !1 }), b && (await b(...e)) === !1)) return !1;
            }),
            z = E(Ke, ve);
          return l(m, {
            id: g ?? o,
            children: l(Ze, {
              animate: I,
              initial: !1,
              children: l(Xe, {
                value: Je,
                children: l(P, {
                  href: y,
                  motionChild: !0,
                  nodeId: `uhLHNTrNj`,
                  openInNewTab: ne,
                  scopeId: `WEDkdU8ty`,
                  children: u(p.a, {
                    ...w,
                    ...ie,
                    className: `${E(z, `framer-1pbyfv2`, h, O)} framer-jnolc8`,
                    "data-framer-name": `item `,
                    "data-highlight": !0,
                    layoutDependency: L,
                    layoutId: `uhLHNTrNj`,
                    onTap: ce,
                    ref: a,
                    style: { ...ee },
                    children: [
                      l(j, {
                        height: 32,
                        width: `32px`,
                        y: (d?.y || 0) + (0 + ((d?.height || 200) - 0 - 32) / 2),
                        children: l(_, {
                          className: `framer-10ykkif-container`,
                          layoutDependency: L,
                          layoutId: `tnYfX29_X-container`,
                          nodeId: `tnYfX29_X`,
                          rendersWithMotion: !0,
                          scopeId: `WEDkdU8ty`,
                          children: l(J, {
                            fCH8JfXAK: C,
                            height: `100%`,
                            id: `tnYfX29_X`,
                            layoutId: `tnYfX29_X`,
                            style: { height: `100%`, width: `100%` },
                            variant: Ye(`vqAsGqKoj`),
                            width: `100%`,
                            xGJpJW4KS: S,
                            ...Ue({ "uhLHNTrNj-hover": { variant: Ye(`hD_8MAuaA`) } }, D, A),
                          }),
                        }),
                      }),
                      l(T, {
                        __fromCanvasComponent: !0,
                        children: l(r, {
                          children: l(p.p, {
                            className: `framer-styles-preset-1yy8wm7`,
                            "data-styles-preset": `o0w54Lb0Q`,
                            dir: `auto`,
                            children: `CRM`,
                          }),
                        }),
                        className: `framer-499q6`,
                        fonts: [`Inter`],
                        layoutDependency: L,
                        layoutId: `iFxsGVCi7`,
                        style: { "--framer-paragraph-spacing": `0px` },
                        text: x,
                        variants: {
                          "uhLHNTrNj-hover": {
                            "--extracted-r6o4lv": `var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26))`,
                          },
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...Ue(
                          {
                            "uhLHNTrNj-hover": {
                              children: l(r, {
                                children: l(p.p, {
                                  className: `framer-styles-preset-1yy8wm7`,
                                  "data-styles-preset": `o0w54Lb0Q`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26)))`,
                                  },
                                  children: `CRM`,
                                }),
                              }),
                            },
                          },
                          D,
                          A
                        ),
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
          `.framer-2G97H.framer-jnolc8, .framer-2G97H .framer-jnolc8 { display: block; }`,
          `.framer-2G97H.framer-1pbyfv2 { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; text-decoration: none; width: 120px; }`,
          `.framer-2G97H .framer-10ykkif-container { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 32px); position: relative; width: 32px; }`,
          `.framer-2G97H .framer-499q6 { -webkit-user-select: none; flex: 1 0 0px; height: auto; position: relative; user-select: none; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
          ...ye,
        ],
        `framer-2G97H`
      )),
      (Y.displayName = `Navigation/Item`),
      (Y.defaultProps = { height: 32, width: 120 }),
      w(Y, {
        rtjIZHOTU: { title: `Link`, type: k.Link },
        wLG8HKCKW: { title: `Click`, type: k.EventHandler },
        ja8hRzwft: { defaultValue: `CRM`, displayTextArea: !1, title: `Title`, type: k.String },
        onja8hRzwftChange: { changes: `ja8hRzwft`, type: k.ChangeHandler },
        ZiTIkqPmf: {
          defaultValue: {
            identifier: `local-module:vector/ZV1W2L6jy:default`,
            moduleId: `0EKv4hiG4qVSUw10wRWp`,
          },
          setModuleId: `lgC0qSHHHk79eGCik8IU`,
          title: `Icon`,
          type: k.VectorSetItem,
        },
        C7x2oQcQV: {
          defaultValue: `var(--token-491f4310-062b-41ce-950d-fd518484500e, rgb(82, 82, 91)) /* {"name":"zinc-600"} */`,
          title: `Color`,
          type: k.Color,
        },
        msd0XFg1X: { defaultValue: !1, title: `New Tab`, type: k.Boolean },
        onmsd0XFg1XChange: { changes: `msd0XFg1X`, type: k.ChangeHandler },
      }),
      C(
        Y,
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
          ...We,
          ...x(H),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Y.loader = { load: (e, t) => (t.locale, Promise.allSettled([v(J, {}, t)])) }));
  });
function tt(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var nt,
  rt,
  it,
  at,
  ot,
  st,
  ct,
  lt,
  ut,
  dt,
  ft,
  pt,
  X,
  mt = e(() => {
    (o(),
      M(),
      g(),
      t(),
      F(),
      V(),
      et(),
      (nt = S(Y)),
      (rt = [`Bj_d6wnCV`, `owG2WX2LN`]),
      (it = `framer-2OGd9`),
      (at = { Bj_d6wnCV: `framer-v-1ucyv55`, owG2WX2LN: `framer-v-adgc9` }),
      (ot = { damping: 60, delay: 0, mass: 1, stiffness: 500, type: `spring` }),
      (st = (e) => (Array.isArray(e) ? e.length > 0 : e != null && e !== ``)),
      (ct = ({ value: e, children: t }) => {
        let n = i(h),
          r = e ?? n.transition,
          o = a(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return l(h.Provider, { value: o, children: t });
      }),
      (lt = { Desktop: `Bj_d6wnCV`, Phone: `owG2WX2LN` }),
      (ut = p.create(r)),
      (dt = (e, t) => {
        let [n, r] = d(e),
          [i, a] = d(e);
        return t ? [e, t] : (e !== i && (r(e), a(e)), [n, r]);
      }),
      (ft = ({
        close: e,
        height: t,
        icon: n,
        icon2: r,
        icon3: i,
        icon4: a,
        icon5: o,
        id: s,
        link: c,
        link2: l,
        link3: u,
        link4: d,
        link5: f,
        title: p,
        title2: m,
        title3: ee,
        title4: h,
        title5: g,
        width: _,
        ...v
      }) => ({
        ...v,
        CbW7G7lFc: m ?? v.CbW7G7lFc ?? `CRM`,
        dp26znI78: ee ?? v.dp26znI78 ?? `CRM`,
        EMbcPR0sj: i ?? v.EMbcPR0sj ?? B,
        gZ_c0p_3c: o ?? v.gZ_c0p_3c ?? B,
        GZTxZE1ie: d ?? v.GZTxZE1ie,
        iULcTCUwO: u ?? v.iULcTCUwO,
        iW8OQTaOq: h ?? v.iW8OQTaOq ?? `CRM`,
        KigNusuhf: g ?? v.KigNusuhf ?? `CRM`,
        n6L66p9pE: f ?? v.n6L66p9pE,
        om0kElXEC: l ?? v.om0kElXEC,
        rE5hIVIjm: n ?? v.rE5hIVIjm ?? B,
        TpdxNhgAa: p ?? v.TpdxNhgAa ?? `CRM`,
        uKcS2dQzj: a ?? v.uKcS2dQzj ?? B,
        variant: lt[v.variant] ?? v.variant ?? `Bj_d6wnCV`,
        VzqtGA71s: e ?? v.VzqtGA71s,
        WcD0r8mm1: r ?? v.WcD0r8mm1 ?? B,
        XtJSvd3t0: c ?? v.XtJSvd3t0,
      })),
      (pt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (X = b(
        c(function (e, t) {
          let i = f(null),
            a = t ?? i,
            o = n(),
            { activeLocale: s, setLocale: c } = te(),
            d = oe(),
            {
              style: ee,
              className: h,
              layoutId: g,
              variant: v,
              VzqtGA71s: y,
              TpdxNhgAa: b,
              onTpdxNhgAaChange: x,
              XtJSvd3t0: S,
              CbW7G7lFc: C,
              onCbW7G7lFcChange: ne,
              om0kElXEC: w,
              dp26znI78: D,
              ondp26znI78Change: O,
              iULcTCUwO: k,
              iW8OQTaOq: ie,
              oniW8OQTaOqChange: A,
              GZTxZE1ie: M,
              KigNusuhf: N,
              onKigNusuhfChange: P,
              n6L66p9pE: F,
              rE5hIVIjm: I,
              WcD0r8mm1: L,
              EMbcPR0sj: R,
              uKcS2dQzj: ce,
              gZ_c0p_3c: z,
              ...le
            } = ft(e),
            [B, ue] = dt(b, x),
            [de, fe] = dt(C, ne),
            [pe, me] = dt(D, O),
            [V, he] = dt(ie, A),
            [ge, _e] = dt(N, P),
            {
              baseVariant: H,
              classNames: U,
              clearLoadingGesture: ve,
              gestureHandlers: ye,
              gestureVariant: W,
              isLoading: be,
              setGestureState: xe,
              setVariant: Se,
              variants: Ce,
            } = re({
              cycleOrder: rt,
              defaultVariant: `Bj_d6wnCV`,
              ref: a,
              variant: v,
              variantClassNames: at,
            }),
            G = pt(e, Ce),
            { activeVariantCallback: we, delay: Te } = ae(H),
            K = we(async (...e) => {
              if (y && (await y(...e)) === !1) return !1;
            }),
            Ee = E(it, se),
            De = () => H === `owG2WX2LN`,
            Oe = st(B),
            ke = st(de),
            Ae = st(pe),
            q = st(V),
            je = st(ge);
          return l(m, {
            id: g ?? o,
            children: l(ut, {
              animate: Ce,
              initial: !1,
              children: l(ct, {
                value: ot,
                children: u(p.div, {
                  ...le,
                  ...ye,
                  className: E(Ee, `framer-1ucyv55`, h, U),
                  "data-border": !0,
                  "data-framer-name": `Desktop`,
                  layoutDependency: G,
                  layoutId: `Bj_d6wnCV`,
                  ref: a,
                  style: {
                    "--border-bottom-width": `1px`,
                    "--border-color": `var(--token-a2246bd5-6af2-43c4-8b7f-51ca9bceb289, rgb(238, 235, 231))`,
                    "--border-left-width": `1px`,
                    "--border-right-width": `1px`,
                    "--border-style": `solid`,
                    "--border-top-width": `1px`,
                    backgroundColor: `var(--token-ad953c19-bbb4-40a5-8aed-b2cd2e6b2fff, rgb(250, 250, 250))`,
                    borderBottomLeftRadius: 15,
                    borderBottomRightRadius: 15,
                    borderTopLeftRadius: 15,
                    borderTopRightRadius: 15,
                    boxShadow: `0px 0.6021873017743928px 0.6021873017743928px -1.25px rgba(0, 0, 0, 0.11), 0px 2.288533303243457px 2.288533303243457px -2.5px rgba(0, 0, 0, 0.1), 0px 10px 10px -3.75px rgba(0, 0, 0, 0.04)`,
                    ...ee,
                  },
                  variants: {
                    owG2WX2LN: {
                      "--border-bottom-width": `0px`,
                      "--border-left-width": `0px`,
                      "--border-right-width": `0px`,
                      "--border-top-width": `0px`,
                      backgroundColor: `rgba(0, 0, 0, 0)`,
                      borderBottomLeftRadius: 0,
                      borderBottomRightRadius: 0,
                      borderTopLeftRadius: 0,
                      borderTopRightRadius: 0,
                      boxShadow: `none`,
                    },
                  },
                  ...tt({ owG2WX2LN: { "data-framer-name": `Phone` } }, H, W),
                  children: [
                    De() &&
                      l(T, {
                        __fromCanvasComponent: !0,
                        children: l(r, {
                          children: l(p.p, {
                            className: `framer-styles-preset-10zfb4e`,
                            "data-styles-preset": `eHjgERxAq`,
                            dir: `auto`,
                            children: `Products`,
                          }),
                        }),
                        className: `framer-vvgv4c`,
                        fonts: [`Inter`],
                        layoutDependency: G,
                        layoutId: `hdtdnoLA9`,
                        style: { "--framer-paragraph-spacing": `0px` },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                    Oe !== !1 &&
                      l(j, {
                        height: 32,
                        width: `calc(${d?.width || `100vw`} - 30px)`,
                        y: (d?.y || 0) + 15 + 0,
                        ...tt(
                          { owG2WX2LN: { width: d?.width || `100vw`, y: (d?.y || 0) + 16 + 26.4 } },
                          H,
                          W
                        ),
                        children: l(_, {
                          className: `framer-1ug9qmo-container`,
                          layoutDependency: G,
                          layoutId: `pXkw9gzoX-container`,
                          nodeId: `pXkw9gzoX`,
                          rendersWithMotion: !0,
                          scopeId: `Mdo90COYt`,
                          children: l(Y, {
                            C7x2oQcQV: `var(--token-491f4310-062b-41ce-950d-fd518484500e, rgb(82, 82, 91))`,
                            height: `100%`,
                            id: `pXkw9gzoX`,
                            ja8hRzwft: B,
                            layoutId: `pXkw9gzoX`,
                            msd0XFg1X: !1,
                            onja8hRzwftChange: ue,
                            rtjIZHOTU: S,
                            style: { width: `100%` },
                            width: `100%`,
                            wLG8HKCKW: K,
                            ZiTIkqPmf: I,
                          }),
                        }),
                      }),
                    ke !== !1 &&
                      l(j, {
                        height: 32,
                        width: `calc(${d?.width || `100vw`} - 30px)`,
                        y: (d?.y || 0) + 15 + 0,
                        ...tt(
                          { owG2WX2LN: { width: d?.width || `100vw`, y: (d?.y || 0) + 16 + 26.4 } },
                          H,
                          W
                        ),
                        children: l(_, {
                          className: `framer-1sq343d-container`,
                          layoutDependency: G,
                          layoutId: `MdrKI0z70-container`,
                          nodeId: `MdrKI0z70`,
                          rendersWithMotion: !0,
                          scopeId: `Mdo90COYt`,
                          children: l(Y, {
                            C7x2oQcQV: `var(--token-491f4310-062b-41ce-950d-fd518484500e, rgb(82, 82, 91))`,
                            height: `100%`,
                            id: `MdrKI0z70`,
                            ja8hRzwft: de,
                            layoutId: `MdrKI0z70`,
                            msd0XFg1X: !1,
                            onja8hRzwftChange: fe,
                            rtjIZHOTU: w,
                            style: { width: `100%` },
                            width: `100%`,
                            wLG8HKCKW: K,
                            ZiTIkqPmf: L,
                          }),
                        }),
                      }),
                    Ae !== !1 &&
                      l(j, {
                        height: 32,
                        width: `calc(${d?.width || `100vw`} - 30px)`,
                        y: (d?.y || 0) + 15 + 0,
                        ...tt(
                          { owG2WX2LN: { width: d?.width || `100vw`, y: (d?.y || 0) + 16 + 26.4 } },
                          H,
                          W
                        ),
                        children: l(_, {
                          className: `framer-629v9d-container`,
                          layoutDependency: G,
                          layoutId: `x8pLY13Qa-container`,
                          nodeId: `x8pLY13Qa`,
                          rendersWithMotion: !0,
                          scopeId: `Mdo90COYt`,
                          children: l(Y, {
                            C7x2oQcQV: `var(--token-491f4310-062b-41ce-950d-fd518484500e, rgb(82, 82, 91))`,
                            height: `100%`,
                            id: `x8pLY13Qa`,
                            ja8hRzwft: pe,
                            layoutId: `x8pLY13Qa`,
                            msd0XFg1X: !1,
                            onja8hRzwftChange: me,
                            rtjIZHOTU: k,
                            style: { width: `100%` },
                            width: `100%`,
                            wLG8HKCKW: K,
                            ZiTIkqPmf: R,
                          }),
                        }),
                      }),
                    q !== !1 &&
                      l(j, {
                        height: 32,
                        width: `calc(${d?.width || `100vw`} - 30px)`,
                        y: (d?.y || 0) + 15 + 0,
                        ...tt(
                          { owG2WX2LN: { width: d?.width || `100vw`, y: (d?.y || 0) + 16 + 26.4 } },
                          H,
                          W
                        ),
                        children: l(_, {
                          className: `framer-cwqiuj-container`,
                          layoutDependency: G,
                          layoutId: `fVSsCsYHt-container`,
                          nodeId: `fVSsCsYHt`,
                          rendersWithMotion: !0,
                          scopeId: `Mdo90COYt`,
                          children: l(Y, {
                            C7x2oQcQV: `var(--token-491f4310-062b-41ce-950d-fd518484500e, rgb(82, 82, 91))`,
                            height: `100%`,
                            id: `fVSsCsYHt`,
                            ja8hRzwft: V,
                            layoutId: `fVSsCsYHt`,
                            msd0XFg1X: !1,
                            onja8hRzwftChange: he,
                            rtjIZHOTU: M,
                            style: { width: `100%` },
                            width: `100%`,
                            wLG8HKCKW: K,
                            ZiTIkqPmf: ce,
                          }),
                        }),
                      }),
                    je !== !1 &&
                      l(j, {
                        height: 32,
                        width: `calc(${d?.width || `100vw`} - 30px)`,
                        y: (d?.y || 0) + 15 + 0,
                        ...tt(
                          { owG2WX2LN: { width: d?.width || `100vw`, y: (d?.y || 0) + 16 + 26.4 } },
                          H,
                          W
                        ),
                        children: l(_, {
                          className: `framer-p9oomt-container`,
                          layoutDependency: G,
                          layoutId: `jH8lwNzXK-container`,
                          nodeId: `jH8lwNzXK`,
                          rendersWithMotion: !0,
                          scopeId: `Mdo90COYt`,
                          children: l(Y, {
                            C7x2oQcQV: `var(--token-491f4310-062b-41ce-950d-fd518484500e, rgb(82, 82, 91))`,
                            height: `100%`,
                            id: `jH8lwNzXK`,
                            ja8hRzwft: ge,
                            layoutId: `jH8lwNzXK`,
                            msd0XFg1X: !1,
                            onja8hRzwftChange: _e,
                            rtjIZHOTU: F,
                            style: { width: `100%` },
                            width: `100%`,
                            wLG8HKCKW: K,
                            ZiTIkqPmf: z,
                          }),
                        }),
                      }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`,
          `.framer-2OGd9.framer-uq6lfc, .framer-2OGd9 .framer-uq6lfc { display: block; }`,
          `.framer-2OGd9.framer-1ucyv55 { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: flex-start; padding: 15px; position: relative; width: 150px; }`,
          `.framer-2OGd9 .framer-vvgv4c { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,
          `.framer-2OGd9 .framer-1ug9qmo-container, .framer-2OGd9 .framer-1sq343d-container, .framer-2OGd9 .framer-629v9d-container, .framer-2OGd9 .framer-cwqiuj-container, .framer-2OGd9 .framer-p9oomt-container { flex: none; height: auto; position: relative; width: 100%; }`,
          `.framer-2OGd9.framer-v-adgc9.framer-1ucyv55 { padding: 16px 0px 0px 0px; }`,
          `.framer-2OGd9.framer-v-adgc9 .framer-vvgv4c { order: 0; }`,
          `.framer-2OGd9.framer-v-adgc9 .framer-1ug9qmo-container { order: 1; }`,
          `.framer-2OGd9.framer-v-adgc9 .framer-1sq343d-container { order: 2; }`,
          `.framer-2OGd9.framer-v-adgc9 .framer-629v9d-container { order: 3; }`,
          `.framer-2OGd9.framer-v-adgc9 .framer-cwqiuj-container { order: 4; }`,
          `.framer-2OGd9.framer-v-adgc9 .framer-p9oomt-container { order: 5; }`,
          ...I,
          `.framer-2OGd9[data-border="true"]::after, .framer-2OGd9 [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-2OGd9`
      )),
      (X.displayName = `Links: Product`),
      (X.defaultProps = { height: 206, width: 150 }),
      w(X, {
        variant: {
          options: [`Bj_d6wnCV`, `owG2WX2LN`],
          optionTitles: [`Desktop`, `Phone`],
          title: `Variant`,
          type: k.Enum,
        },
        VzqtGA71s: { title: `Close`, type: k.EventHandler },
        TpdxNhgAa: { defaultValue: `CRM`, displayTextArea: !1, title: `Title`, type: k.String },
        onTpdxNhgAaChange: { changes: `TpdxNhgAa`, type: k.ChangeHandler },
        XtJSvd3t0: { title: `Link`, type: k.Link },
        CbW7G7lFc: { defaultValue: `CRM`, displayTextArea: !1, title: `Title 2`, type: k.String },
        onCbW7G7lFcChange: { changes: `CbW7G7lFc`, type: k.ChangeHandler },
        om0kElXEC: { title: `Link 2`, type: k.Link },
        dp26znI78: { defaultValue: `CRM`, displayTextArea: !1, title: `Title 3`, type: k.String },
        ondp26znI78Change: { changes: `dp26znI78`, type: k.ChangeHandler },
        iULcTCUwO: { title: `Link 3`, type: k.Link },
        iW8OQTaOq: { defaultValue: `CRM`, displayTextArea: !1, title: `Title 4`, type: k.String },
        oniW8OQTaOqChange: { changes: `iW8OQTaOq`, type: k.ChangeHandler },
        GZTxZE1ie: { title: `Link 4`, type: k.Link },
        KigNusuhf: { defaultValue: `CRM`, displayTextArea: !1, title: `Title 5`, type: k.String },
        onKigNusuhfChange: { changes: `KigNusuhf`, type: k.ChangeHandler },
        n6L66p9pE: { title: `Link 5`, type: k.Link },
        rE5hIVIjm: {
          defaultValue: {
            identifier: `local-module:vector/ZV1W2L6jy:default`,
            moduleId: `0EKv4hiG4qVSUw10wRWp`,
          },
          setModuleId: `lgC0qSHHHk79eGCik8IU`,
          title: `Icon`,
          type: k.VectorSetItem,
        },
        WcD0r8mm1: {
          defaultValue: {
            identifier: `local-module:vector/ZV1W2L6jy:default`,
            moduleId: `0EKv4hiG4qVSUw10wRWp`,
          },
          setModuleId: `lgC0qSHHHk79eGCik8IU`,
          title: `Icon 2`,
          type: k.VectorSetItem,
        },
        EMbcPR0sj: {
          defaultValue: {
            identifier: `local-module:vector/ZV1W2L6jy:default`,
            moduleId: `0EKv4hiG4qVSUw10wRWp`,
          },
          setModuleId: `lgC0qSHHHk79eGCik8IU`,
          title: `Icon 3`,
          type: k.VectorSetItem,
        },
        uKcS2dQzj: {
          defaultValue: {
            identifier: `local-module:vector/ZV1W2L6jy:default`,
            moduleId: `0EKv4hiG4qVSUw10wRWp`,
          },
          setModuleId: `lgC0qSHHHk79eGCik8IU`,
          title: `Icon 4`,
          type: k.VectorSetItem,
        },
        gZ_c0p_3c: {
          defaultValue: {
            identifier: `local-module:vector/ZV1W2L6jy:default`,
            moduleId: `0EKv4hiG4qVSUw10wRWp`,
          },
          setModuleId: `lgC0qSHHHk79eGCik8IU`,
          title: `Icon 5`,
          type: k.VectorSetItem,
        },
      }),
      C(
        X,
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
          ...nt,
          ...x(L),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (X.loader = { load: (e, t) => (t.locale, Promise.allSettled([v(Y, {}, t)])) }));
  });
function Z(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var ht,
  gt,
  _t,
  vt,
  yt,
  bt,
  xt,
  St,
  Ct,
  wt,
  Tt,
  Q,
  Et,
  Dt,
  Ot,
  kt,
  At,
  jt,
  Mt,
  Nt,
  Pt,
  Ft,
  $,
  It = e(() => {
    (o(),
      M(),
      g(),
      t(),
      F(),
      R(),
      me(),
      fe(),
      _e(),
      ue(),
      V(),
      je(),
      mt(),
      W(),
      xe(),
      et(),
      (ht = S(q)),
      (gt = S(Y)),
      (_t = D(p.div)),
      (vt = S(X)),
      (yt = S(Se)),
      (bt = S(be)),
      (xt = [`bgqeIAinJ`, `FaYE3hdxU`, `MImaRTwun`]),
      (St = `framer-Lfugz`),
      (Ct = {
        bgqeIAinJ: `framer-v-10olmty`,
        FaYE3hdxU: `framer-v-xoh5cm`,
        MImaRTwun: `framer-v-70ycnn`,
      }),
      (wt = { damping: 40, delay: 0, mass: 1, stiffness: 400, type: `spring` }),
      (Tt = { damping: 40, delay: 0, mass: 1, stiffness: 600, type: `spring` }),
      (Q = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Et = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Dt = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transformPerspective: 1200,
        transition: Et,
        x: 0,
        y: 0,
      }),
      (Ot = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transformPerspective: 1200,
        transition: Et,
        x: 0,
        y: 0,
      }),
      (kt = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transformPerspective: 1200,
        x: 0,
        y: 0,
      }),
      (At = ({ children: e, blockDocumentScrolling: t, dismissWithEsc: n, enabled: r = !0 }) => {
        let [i, a] = A({ blockDocumentScrolling: t, dismissWithEsc: r && n });
        return e({ hide: () => a(!1), show: () => a(!0), toggle: () => a(!i), visible: r && i });
      }),
      (jt = ({ value: e, children: t }) => {
        let n = i(h),
          r = e ?? n.transition,
          o = a(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return l(h.Provider, { value: o, children: t });
      }),
      (Mt = { "Phone Open": `MImaRTwun`, Desktop: `bgqeIAinJ`, Phone: `FaYE3hdxU` }),
      (Nt = p.create(r)),
      (Pt = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Mt[r.variant] ?? r.variant ?? `bgqeIAinJ`,
      })),
      (Ft = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      ($ = b(
        c(function (e, t) {
          let i = f(null),
            a = t ?? i,
            o = n(),
            { activeLocale: c, setLocale: d } = te(),
            h = oe(),
            { style: g, className: v, layoutId: b, variant: x, ...S } = Pt(e),
            {
              baseVariant: C,
              classNames: w,
              clearLoadingGesture: D,
              gestureHandlers: O,
              gestureVariant: k,
              isLoading: A,
              setGestureState: M,
              setVariant: N,
              variants: F,
            } = re({
              cycleOrder: xt,
              defaultVariant: `bgqeIAinJ`,
              ref: a,
              variant: x,
              variantClassNames: Ct,
            }),
            I = Ft(e, F),
            L = E(St, se, le),
            { activeVariantCallback: R, delay: ce } = ae(C),
            z = R(async (...e) => {
              N(`FaYE3hdxU`);
            }),
            ue = () => !![`FaYE3hdxU`, `MImaRTwun`].includes(C),
            fe = R(async (...e) => {
              N(`MImaRTwun`);
            }),
            me = () => ![`FaYE3hdxU`, `MImaRTwun`].includes(C),
            V = ({ overlay: e }) =>
              R(async (...t) => {
                e.show();
              }),
            _e = f(null),
            H = f(null);
          ne();
          let U = ({ overlay: e }) =>
            R(async (...t) => {
              e.hide();
            });
          return l(m, {
            id: b ?? o,
            children: l(Nt, {
              animate: F,
              initial: !1,
              children: l(jt, {
                value: wt,
                children: l(p.nav, {
                  ...S,
                  ...O,
                  className: E(L, `framer-10olmty`, v, w),
                  "data-framer-name": `Desktop`,
                  "data-hide-scrollbars": !0,
                  layoutDependency: I,
                  layoutId: `bgqeIAinJ`,
                  ref: a,
                  style: {
                    backdropFilter: `blur(30px)`,
                    backgroundColor: `rgba(250, 250, 250, 0.8)`,
                    WebkitBackdropFilter: `blur(30px)`,
                    ...g,
                  },
                  variants: {
                    FaYE3hdxU: {
                      backgroundColor: `var(--token-ad953c19-bbb4-40a5-8aed-b2cd2e6b2fff, rgb(250, 250, 250))`,
                    },
                    MImaRTwun: {
                      backgroundColor: `var(--token-ad953c19-bbb4-40a5-8aed-b2cd2e6b2fff, rgb(250, 250, 250))`,
                    },
                  },
                  ...Z(
                    {
                      FaYE3hdxU: { "data-framer-name": `Phone` },
                      MImaRTwun: { "data-framer-name": `Phone Open` },
                    },
                    C,
                    k
                  ),
                  children: l(jt, {
                    value: wt,
                    children: u(p.div, {
                      className: `framer-ajch6t`,
                      "data-framer-name": `Container`,
                      "data-hide-scrollbars": !0,
                      layoutDependency: I,
                      layoutId: `W32IrVV_b`,
                      children: [
                        u(p.div, {
                          className: `framer-1xkffac`,
                          "data-framer-name": `Name`,
                          layoutDependency: I,
                          layoutId: `eKe5OBRfE`,
                          ...Z({ MImaRTwun: { "data-highlight": !0, onTap: z } }, C, k),
                          children: [
                            ue() &&
                              u(p.div, {
                                className: `framer-1ovr9lv`,
                                "data-framer-name": `Icon`,
                                layoutDependency: I,
                                layoutId: `mRVEGTiDs`,
                                ...Z(
                                  {
                                    FaYE3hdxU: { "data-highlight": !0, onTap: fe },
                                    MImaRTwun: { "data-highlight": !0, onTap: z },
                                  },
                                  C,
                                  k
                                ),
                                children: [
                                  l(p.div, {
                                    className: `framer-k629ym`,
                                    "data-framer-name": `Bottom`,
                                    layoutDependency: I,
                                    layoutId: `HEeajpwjr`,
                                    style: {
                                      backgroundColor: `rgb(153, 153, 153)`,
                                      borderBottomLeftRadius: 10,
                                      borderBottomRightRadius: 10,
                                      borderTopLeftRadius: 10,
                                      borderTopRightRadius: 10,
                                      rotate: 0,
                                    },
                                    variants: {
                                      FaYE3hdxU: {
                                        backgroundColor: `var(--token-b406dd8e-a57f-44f4-9309-050aaf32a059, rgb(28, 25, 23))`,
                                      },
                                      MImaRTwun: {
                                        backgroundColor: `var(--token-b406dd8e-a57f-44f4-9309-050aaf32a059, rgb(28, 25, 23))`,
                                        rotate: -45,
                                      },
                                    },
                                  }),
                                  l(p.div, {
                                    className: `framer-cwlngb`,
                                    "data-framer-name": `Top`,
                                    layoutDependency: I,
                                    layoutId: `e4gUIMM6k`,
                                    style: {
                                      backgroundColor: `rgb(153, 153, 153)`,
                                      borderBottomLeftRadius: 10,
                                      borderBottomRightRadius: 10,
                                      borderTopLeftRadius: 10,
                                      borderTopRightRadius: 10,
                                      rotate: 0,
                                    },
                                    variants: {
                                      FaYE3hdxU: {
                                        backgroundColor: `var(--token-b406dd8e-a57f-44f4-9309-050aaf32a059, rgb(28, 25, 23))`,
                                      },
                                      MImaRTwun: {
                                        backgroundColor: `var(--token-b406dd8e-a57f-44f4-9309-050aaf32a059, rgb(28, 25, 23))`,
                                        rotate: 45,
                                      },
                                    },
                                  }),
                                ],
                              }),
                            l(P, {
                              href: { webPageId: `augiA20Il` },
                              motionChild: !0,
                              nodeId: `JBYUD2PEF`,
                              openInNewTab: !1,
                              scopeId: `ETDtSKssJ`,
                              children: l(p.a, {
                                className: `framer-b9swjz framer-11o8f83`,
                                "data-framer-name": `logo`,
                                layoutDependency: I,
                                layoutId: `JBYUD2PEF`,
                                children: l(T, {
                                  __fromCanvasComponent: !0,
                                  children: l(r, {
                                    children: l(p.p, {
                                      dir: `auto`,
                                      style: {
                                        "--font-selector": `RlM7VXJiYW5pc3QtZXh0cmFib2xk`,
                                        "--framer-font-family": `"Urbanist", "Urbanist Placeholder", sans-serif`,
                                        "--framer-font-size": `26px`,
                                        "--framer-font-weight": `800`,
                                        "--framer-letter-spacing": `-0.03em`,
                                        "--framer-line-height": `1em`,
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-5338dd7f-5820-494b-bf20-db32752d405b))`,
                                      },
                                      children: `Sunbeam`,
                                    }),
                                  }),
                                  className: `framer-12y0y0m`,
                                  fonts: [`FS;Urbanist-extrabold`],
                                  layoutDependency: I,
                                  layoutId: `FSiVavbrS`,
                                  style: {
                                    "--extracted-r6o4lv": `var(--token-5338dd7f-5820-494b-bf20-db32752d405b)`,
                                  },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              }),
                            }),
                          ],
                        }),
                        l(jt, {
                          ...Z({ FaYE3hdxU: { value: Tt }, MImaRTwun: { value: Tt } }, C, k),
                          children: u(p.div, {
                            className: `framer-tdq5t3`,
                            "data-framer-name": `Links`,
                            layoutDependency: I,
                            layoutId: `yOm3AF0gX`,
                            style: { opacity: 1 },
                            variants: { FaYE3hdxU: { opacity: 0 }, MImaRTwun: { opacity: 1 } },
                            children: [
                              me() &&
                                l(At, {
                                  blockDocumentScrolling: !1,
                                  dismissWithEsc: !1,
                                  children: (e) =>
                                    l(s, {
                                      children: l(j, {
                                        height: 32,
                                        y:
                                          (h?.y || 0) +
                                          (20 + ((h?.height || 80) - 40 - 80) / 2) +
                                          24 +
                                          0,
                                        children: u(_, {
                                          className: `framer-hg5ci6-container`,
                                          "data-framer-name": `Trigger`,
                                          id: `${b}-hg5ci6`,
                                          layoutDependency: I,
                                          layoutId: `CnEttkuSR-container`,
                                          name: `Trigger`,
                                          nodeId: `CnEttkuSR`,
                                          ref: _e,
                                          rendersWithMotion: !0,
                                          scopeId: `ETDtSKssJ`,
                                          children: [
                                            l(q, {
                                              DApvjrdfG: `Product`,
                                              height: `100%`,
                                              id: `CnEttkuSR`,
                                              layoutId: `CnEttkuSR`,
                                              name: `Trigger`,
                                              PWSlWeqS6: V({ overlay: e }),
                                              variant: Q(
                                                e.visible && `hQi75Fhr7`,
                                                e.visible ? `hQi75Fhr7` : `jAxMhTUdC`
                                              ),
                                              width: `100%`,
                                            }),
                                            l(ee, {
                                              children:
                                                e.visible &&
                                                l(ie, {
                                                  alignment: `center`,
                                                  anchorRef: _e,
                                                  className: E(L, w),
                                                  collisionDetection: !1,
                                                  "data-framer-portal-id": `${b}-hg5ci6`,
                                                  offsetX: 38,
                                                  offsetY: 13,
                                                  onDismiss: e.hide,
                                                  placement: `bottom`,
                                                  safeArea: !0,
                                                  zIndex: 11,
                                                  children: u(_t, {
                                                    __perspectiveFX: !1,
                                                    __smartComponentFX: !0,
                                                    __targetOpacity: 1,
                                                    animate: Ot,
                                                    className: `framer-k91k7l`,
                                                    "data-border": !0,
                                                    "data-framer-name": `Links: Product`,
                                                    exit: Dt,
                                                    initial: kt,
                                                    layoutDependency: I,
                                                    layoutId: `ayt26tKHN`,
                                                    ref: H,
                                                    role: `dialog`,
                                                    style: {
                                                      "--border-bottom-width": `1px`,
                                                      "--border-color": `var(--token-a2246bd5-6af2-43c4-8b7f-51ca9bceb289, rgb(238, 235, 231))`,
                                                      "--border-left-width": `1px`,
                                                      "--border-right-width": `1px`,
                                                      "--border-style": `solid`,
                                                      "--border-top-width": `1px`,
                                                      backgroundColor: `var(--token-ad953c19-bbb4-40a5-8aed-b2cd2e6b2fff, rgb(250, 250, 250))`,
                                                      borderBottomLeftRadius: 15,
                                                      borderBottomRightRadius: 15,
                                                      borderTopLeftRadius: 15,
                                                      borderTopRightRadius: 15,
                                                      boxShadow: `0px 0.6021873017743928px 0.6021873017743928px -1.25px rgba(0, 0, 0, 0.11), 0px 2.288533303243457px 2.288533303243457px -2.5px rgba(0, 0, 0, 0.1), 0px 10px 10px -3.75px rgba(0, 0, 0, 0.04)`,
                                                      transformPerspective: 1200,
                                                    },
                                                    children: [
                                                      l(y, {
                                                        links: [
                                                          {
                                                            href: { webPageId: `Hq7QJKDtW` },
                                                            implicitPathVariables: void 0,
                                                          },
                                                        ],
                                                        children: (t) =>
                                                          l(j, {
                                                            width: `120px`,
                                                            children: l(_, {
                                                              className: `framer-u4l93s-container`,
                                                              inComponentSlot: !0,
                                                              layoutDependency: I,
                                                              layoutId: `hm8PtyAXi-container`,
                                                              nodeId: `hm8PtyAXi`,
                                                              rendersWithMotion: !0,
                                                              scopeId: `ETDtSKssJ`,
                                                              children: l(Y, {
                                                                C7x2oQcQV: `var(--token-491f4310-062b-41ce-950d-fd518484500e, rgb(82, 82, 91))`,
                                                                height: `100%`,
                                                                id: `hm8PtyAXi`,
                                                                ja8hRzwft: `CRM`,
                                                                layoutId: `hm8PtyAXi`,
                                                                msd0XFg1X: !1,
                                                                rtjIZHOTU: t[0],
                                                                style: { width: `100%` },
                                                                width: `100%`,
                                                                wLG8HKCKW: U({ overlay: e }),
                                                                ZiTIkqPmf: B,
                                                              }),
                                                            }),
                                                          }),
                                                      }),
                                                      l(y, {
                                                        links: [
                                                          {
                                                            href: { webPageId: `U1S4SuXRY` },
                                                            implicitPathVariables: void 0,
                                                          },
                                                        ],
                                                        children: (t) =>
                                                          l(j, {
                                                            width: `120px`,
                                                            children: l(_, {
                                                              className: `framer-1t6r5na-container`,
                                                              inComponentSlot: !0,
                                                              layoutDependency: I,
                                                              layoutId: `gVtrZa_Aa-container`,
                                                              nodeId: `gVtrZa_Aa`,
                                                              rendersWithMotion: !0,
                                                              scopeId: `ETDtSKssJ`,
                                                              children: l(Y, {
                                                                C7x2oQcQV: `var(--token-491f4310-062b-41ce-950d-fd518484500e, rgb(82, 82, 91))`,
                                                                height: `100%`,
                                                                id: `gVtrZa_Aa`,
                                                                ja8hRzwft: `Invoicing`,
                                                                layoutId: `gVtrZa_Aa`,
                                                                msd0XFg1X: !1,
                                                                rtjIZHOTU: t[0],
                                                                style: { width: `100%` },
                                                                width: `100%`,
                                                                wLG8HKCKW: U({ overlay: e }),
                                                                ZiTIkqPmf: ge,
                                                              }),
                                                            }),
                                                          }),
                                                      }),
                                                      l(y, {
                                                        links: [
                                                          {
                                                            href: { webPageId: `jVmrxFOsH` },
                                                            implicitPathVariables: void 0,
                                                          },
                                                        ],
                                                        children: (t) =>
                                                          l(j, {
                                                            width: `120px`,
                                                            children: l(_, {
                                                              className: `framer-peb27y-container`,
                                                              inComponentSlot: !0,
                                                              layoutDependency: I,
                                                              layoutId: `l_aY_dRO0-container`,
                                                              nodeId: `l_aY_dRO0`,
                                                              rendersWithMotion: !0,
                                                              scopeId: `ETDtSKssJ`,
                                                              children: l(Y, {
                                                                C7x2oQcQV: `var(--token-491f4310-062b-41ce-950d-fd518484500e, rgb(82, 82, 91))`,
                                                                height: `100%`,
                                                                id: `l_aY_dRO0`,
                                                                ja8hRzwft: `Scheduling`,
                                                                layoutId: `l_aY_dRO0`,
                                                                msd0XFg1X: !1,
                                                                rtjIZHOTU: t[0],
                                                                style: { width: `100%` },
                                                                width: `100%`,
                                                                wLG8HKCKW: U({ overlay: e }),
                                                                ZiTIkqPmf: he,
                                                              }),
                                                            }),
                                                          }),
                                                      }),
                                                      l(y, {
                                                        links: [
                                                          {
                                                            href: { webPageId: `o6bjedwqm` },
                                                            implicitPathVariables: void 0,
                                                          },
                                                        ],
                                                        children: (t) =>
                                                          l(j, {
                                                            width: `120px`,
                                                            children: l(_, {
                                                              className: `framer-y4ypva-container`,
                                                              inComponentSlot: !0,
                                                              layoutDependency: I,
                                                              layoutId: `L_TmyaoyB-container`,
                                                              nodeId: `L_TmyaoyB`,
                                                              rendersWithMotion: !0,
                                                              scopeId: `ETDtSKssJ`,
                                                              children: l(Y, {
                                                                C7x2oQcQV: `var(--token-491f4310-062b-41ce-950d-fd518484500e, rgb(82, 82, 91))`,
                                                                height: `100%`,
                                                                id: `L_TmyaoyB`,
                                                                ja8hRzwft: `Proposals`,
                                                                layoutId: `L_TmyaoyB`,
                                                                msd0XFg1X: !1,
                                                                rtjIZHOTU: t[0],
                                                                style: { width: `100%` },
                                                                width: `100%`,
                                                                wLG8HKCKW: U({ overlay: e }),
                                                                ZiTIkqPmf: de,
                                                              }),
                                                            }),
                                                          }),
                                                      }),
                                                      l(y, {
                                                        links: [
                                                          {
                                                            href: { webPageId: `l4RPhYBld` },
                                                            implicitPathVariables: void 0,
                                                          },
                                                        ],
                                                        children: (t) =>
                                                          l(j, {
                                                            width: `120px`,
                                                            children: l(_, {
                                                              className: `framer-gu39xe-container`,
                                                              inComponentSlot: !0,
                                                              layoutDependency: I,
                                                              layoutId: `hsOZiCdvB-container`,
                                                              nodeId: `hsOZiCdvB`,
                                                              rendersWithMotion: !0,
                                                              scopeId: `ETDtSKssJ`,
                                                              children: l(Y, {
                                                                C7x2oQcQV: `var(--token-491f4310-062b-41ce-950d-fd518484500e, rgb(82, 82, 91))`,
                                                                height: `100%`,
                                                                id: `hsOZiCdvB`,
                                                                ja8hRzwft: `Tasks`,
                                                                layoutId: `hsOZiCdvB`,
                                                                msd0XFg1X: !1,
                                                                rtjIZHOTU: t[0],
                                                                style: { width: `100%` },
                                                                width: `100%`,
                                                                wLG8HKCKW: U({ overlay: e }),
                                                                ZiTIkqPmf: pe,
                                                              }),
                                                            }),
                                                          }),
                                                      }),
                                                    ],
                                                  }),
                                                }),
                                            }),
                                          ],
                                        }),
                                      }),
                                    }),
                                }),
                              l(p.div, {
                                className: `framer-9cc2zp`,
                                "data-framer-name": `Inline Link`,
                                layoutDependency: I,
                                layoutId: `i4CaaNeIP`,
                                style: {
                                  "--border-bottom-width": `0px`,
                                  "--border-color": `rgba(0, 0, 0, 0)`,
                                  "--border-left-width": `0px`,
                                  "--border-right-width": `0px`,
                                  "--border-style": `solid`,
                                  "--border-top-width": `0px`,
                                },
                                variants: {
                                  FaYE3hdxU: {
                                    "--border-bottom-width": `1px`,
                                    "--border-color": `var(--token-a2246bd5-6af2-43c4-8b7f-51ca9bceb289, rgb(240, 238, 235))`,
                                    "--border-left-width": `0px`,
                                    "--border-right-width": `0px`,
                                    "--border-style": `solid`,
                                    "--border-top-width": `0px`,
                                  },
                                  MImaRTwun: {
                                    "--border-bottom-width": `0px`,
                                    "--border-left-width": `0px`,
                                    "--border-right-width": `0px`,
                                    "--border-top-width": `0px`,
                                  },
                                },
                                ...Z(
                                  {
                                    FaYE3hdxU: { "data-border": !0 },
                                    MImaRTwun: { "data-highlight": !0, onTap: z },
                                  },
                                  C,
                                  k
                                ),
                                children: l(T, {
                                  __fromCanvasComponent: !0,
                                  children: l(r, {
                                    children: l(p.p, {
                                      className: `framer-styles-preset-10zfb4e`,
                                      "data-styles-preset": `eHjgERxAq`,
                                      dir: `auto`,
                                      children: l(P, {
                                        href: { webPageId: `JL52P3UOr` },
                                        motionChild: !0,
                                        nodeId: `WOnEBV2xp`,
                                        openInNewTab: !1,
                                        relValues: [],
                                        scopeId: `ETDtSKssJ`,
                                        smoothScroll: !1,
                                        children: l(p.a, {
                                          className: `framer-styles-preset-5ymluw`,
                                          "data-styles-preset": `k_uJmxIDA`,
                                          children: `Case studies`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  className: `framer-1nbb5dv`,
                                  fonts: [`Inter`],
                                  layoutDependency: I,
                                  layoutId: `WOnEBV2xp`,
                                  style: { "--framer-paragraph-spacing": `0px` },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                  ...Z(
                                    {
                                      FaYE3hdxU: { verticalAlignment: `center` },
                                      MImaRTwun: { verticalAlignment: `center` },
                                    },
                                    C,
                                    k
                                  ),
                                }),
                              }),
                              l(p.div, {
                                className: `framer-9xping`,
                                "data-framer-name": `Inline Link`,
                                layoutDependency: I,
                                layoutId: `JroOV742W`,
                                style: {
                                  "--border-bottom-width": `0px`,
                                  "--border-color": `rgba(0, 0, 0, 0)`,
                                  "--border-left-width": `0px`,
                                  "--border-right-width": `0px`,
                                  "--border-style": `solid`,
                                  "--border-top-width": `0px`,
                                },
                                variants: {
                                  FaYE3hdxU: {
                                    "--border-bottom-width": `1px`,
                                    "--border-color": `var(--token-a2246bd5-6af2-43c4-8b7f-51ca9bceb289, rgb(240, 238, 235))`,
                                    "--border-left-width": `0px`,
                                    "--border-right-width": `0px`,
                                    "--border-style": `solid`,
                                    "--border-top-width": `0px`,
                                  },
                                  MImaRTwun: {
                                    "--border-bottom-width": `0px`,
                                    "--border-left-width": `0px`,
                                    "--border-right-width": `0px`,
                                    "--border-top-width": `0px`,
                                  },
                                },
                                ...Z(
                                  {
                                    FaYE3hdxU: { "data-border": !0 },
                                    MImaRTwun: { "data-highlight": !0, onTap: z },
                                  },
                                  C,
                                  k
                                ),
                                children: l(T, {
                                  __fromCanvasComponent: !0,
                                  children: l(r, {
                                    children: l(p.p, {
                                      className: `framer-styles-preset-10zfb4e`,
                                      "data-styles-preset": `eHjgERxAq`,
                                      dir: `auto`,
                                      children: l(P, {
                                        href: { webPageId: `DS9q6l1vj` },
                                        motionChild: !0,
                                        nodeId: `ETnRFDDow`,
                                        openInNewTab: !1,
                                        relValues: [],
                                        scopeId: `ETDtSKssJ`,
                                        smoothScroll: !1,
                                        children: l(p.a, {
                                          className: `framer-styles-preset-5ymluw`,
                                          "data-styles-preset": `k_uJmxIDA`,
                                          children: `Pricing`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  className: `framer-17qjx6j`,
                                  fonts: [`Inter`],
                                  layoutDependency: I,
                                  layoutId: `ETnRFDDow`,
                                  style: { "--framer-paragraph-spacing": `0px` },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                  ...Z(
                                    {
                                      FaYE3hdxU: { verticalAlignment: `center` },
                                      MImaRTwun: { verticalAlignment: `center` },
                                    },
                                    C,
                                    k
                                  ),
                                }),
                              }),
                              l(p.div, {
                                className: `framer-ekpdt6`,
                                "data-framer-name": `Inline Link`,
                                layoutDependency: I,
                                layoutId: `nQX9ijclK`,
                                style: {
                                  "--border-bottom-width": `0px`,
                                  "--border-color": `rgba(0, 0, 0, 0)`,
                                  "--border-left-width": `0px`,
                                  "--border-right-width": `0px`,
                                  "--border-style": `solid`,
                                  "--border-top-width": `0px`,
                                },
                                variants: {
                                  FaYE3hdxU: {
                                    "--border-bottom-width": `1px`,
                                    "--border-color": `var(--token-a2246bd5-6af2-43c4-8b7f-51ca9bceb289, rgb(240, 238, 235))`,
                                    "--border-left-width": `0px`,
                                    "--border-right-width": `0px`,
                                    "--border-style": `solid`,
                                    "--border-top-width": `0px`,
                                  },
                                  MImaRTwun: {
                                    "--border-bottom-width": `0px`,
                                    "--border-left-width": `0px`,
                                    "--border-right-width": `0px`,
                                    "--border-top-width": `0px`,
                                  },
                                },
                                ...Z(
                                  {
                                    FaYE3hdxU: { "data-border": !0 },
                                    MImaRTwun: { "data-highlight": !0, onTap: z },
                                  },
                                  C,
                                  k
                                ),
                                children: l(T, {
                                  __fromCanvasComponent: !0,
                                  children: l(r, {
                                    children: l(p.p, {
                                      className: `framer-styles-preset-10zfb4e`,
                                      "data-styles-preset": `eHjgERxAq`,
                                      dir: `auto`,
                                      children: l(P, {
                                        href: { webPageId: `tZFIJK7jE` },
                                        motionChild: !0,
                                        nodeId: `OjeTwyTBV`,
                                        openInNewTab: !1,
                                        relValues: [],
                                        scopeId: `ETDtSKssJ`,
                                        smoothScroll: !1,
                                        children: l(p.a, {
                                          className: `framer-styles-preset-5ymluw`,
                                          "data-styles-preset": `k_uJmxIDA`,
                                          children: `Blog`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  className: `framer-1x1x83t`,
                                  fonts: [`Inter`],
                                  layoutDependency: I,
                                  layoutId: `OjeTwyTBV`,
                                  style: { "--framer-paragraph-spacing": `0px` },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                  ...Z(
                                    {
                                      FaYE3hdxU: { verticalAlignment: `center` },
                                      MImaRTwun: { verticalAlignment: `center` },
                                    },
                                    C,
                                    k
                                  ),
                                }),
                              }),
                              l(p.div, {
                                className: `framer-13o25av`,
                                "data-framer-name": `Inline Link`,
                                layoutDependency: I,
                                layoutId: `gNsmRxe0U`,
                                style: {
                                  "--border-bottom-width": `0px`,
                                  "--border-color": `rgba(0, 0, 0, 0)`,
                                  "--border-left-width": `0px`,
                                  "--border-right-width": `0px`,
                                  "--border-style": `solid`,
                                  "--border-top-width": `0px`,
                                },
                                variants: {
                                  FaYE3hdxU: {
                                    "--border-bottom-width": `1px`,
                                    "--border-color": `var(--token-a2246bd5-6af2-43c4-8b7f-51ca9bceb289, rgb(240, 238, 235))`,
                                    "--border-left-width": `0px`,
                                    "--border-right-width": `0px`,
                                    "--border-style": `solid`,
                                    "--border-top-width": `0px`,
                                  },
                                  MImaRTwun: {
                                    "--border-bottom-width": `0px`,
                                    "--border-left-width": `0px`,
                                    "--border-right-width": `0px`,
                                    "--border-top-width": `0px`,
                                  },
                                },
                                ...Z(
                                  {
                                    FaYE3hdxU: { "data-border": !0 },
                                    MImaRTwun: { "data-highlight": !0, onTap: z },
                                  },
                                  C,
                                  k
                                ),
                                children: l(T, {
                                  __fromCanvasComponent: !0,
                                  children: l(r, {
                                    children: l(p.p, {
                                      className: `framer-styles-preset-10zfb4e`,
                                      "data-styles-preset": `eHjgERxAq`,
                                      dir: `auto`,
                                      children: l(P, {
                                        href: { webPageId: `GihOxexHA` },
                                        motionChild: !0,
                                        nodeId: `Hvj9iPGwI`,
                                        openInNewTab: !1,
                                        relValues: [],
                                        scopeId: `ETDtSKssJ`,
                                        smoothScroll: !1,
                                        children: l(p.a, {
                                          className: `framer-styles-preset-5ymluw`,
                                          "data-styles-preset": `k_uJmxIDA`,
                                          children: `About`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  className: `framer-1ygjuvk`,
                                  fonts: [`Inter`],
                                  layoutDependency: I,
                                  layoutId: `Hvj9iPGwI`,
                                  style: { "--framer-paragraph-spacing": `0px` },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                  ...Z(
                                    {
                                      FaYE3hdxU: { verticalAlignment: `center` },
                                      MImaRTwun: { verticalAlignment: `center` },
                                    },
                                    C,
                                    k
                                  ),
                                }),
                              }),
                              l(p.div, {
                                className: `framer-28ukns`,
                                "data-framer-name": `Inline Link`,
                                layoutDependency: I,
                                layoutId: `c50hsYgOl`,
                                ...Z({ MImaRTwun: { "data-highlight": !0, onTap: z } }, C, k),
                                children: l(T, {
                                  __fromCanvasComponent: !0,
                                  children: l(r, {
                                    children: l(p.p, {
                                      className: `framer-styles-preset-10zfb4e`,
                                      "data-styles-preset": `eHjgERxAq`,
                                      dir: `auto`,
                                      children: l(P, {
                                        href: { webPageId: `vitX62XJz` },
                                        motionChild: !0,
                                        nodeId: `ZlPo83ERw`,
                                        openInNewTab: !1,
                                        relValues: [],
                                        scopeId: `ETDtSKssJ`,
                                        smoothScroll: !1,
                                        children: l(p.a, {
                                          className: `framer-styles-preset-5ymluw`,
                                          "data-styles-preset": `k_uJmxIDA`,
                                          children: `Contact`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  className: `framer-110o0eb`,
                                  fonts: [`Inter`],
                                  layoutDependency: I,
                                  layoutId: `ZlPo83ERw`,
                                  style: { "--framer-paragraph-spacing": `0px` },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                  ...Z(
                                    {
                                      FaYE3hdxU: { verticalAlignment: `center` },
                                      MImaRTwun: { verticalAlignment: `center` },
                                    },
                                    C,
                                    k
                                  ),
                                }),
                              }),
                              ue() &&
                                l(y, {
                                  links: [
                                    {
                                      href: { webPageId: `Hq7QJKDtW` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `U1S4SuXRY` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `jVmrxFOsH` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `o6bjedwqm` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `l4RPhYBld` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `Hq7QJKDtW` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `U1S4SuXRY` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `jVmrxFOsH` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `o6bjedwqm` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `l4RPhYBld` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    l(j, {
                                      ...Z(
                                        {
                                          FaYE3hdxU: {
                                            height: 206,
                                            width: `calc(min(${h?.width || `100vw`}, 1200px) - 40px)`,
                                            y: (h?.y || 0) + 0 + 0 + 0 + 96 + 0 + 0,
                                          },
                                          MImaRTwun: {
                                            height: 206,
                                            width: `calc(min(${h?.width || `100vw`}, 1200px) - 40px)`,
                                            y:
                                              (h?.y || 0) +
                                              0 +
                                              (((h?.height || 200) - 0 - 694) / 2 + 0 + 0) +
                                              0 +
                                              96 +
                                              0 +
                                              0,
                                          },
                                        },
                                        C,
                                        k
                                      ),
                                      children: l(_, {
                                        className: `framer-1guhena-container`,
                                        layoutDependency: I,
                                        layoutId: `uypAab3QR-container`,
                                        nodeId: `uypAab3QR`,
                                        rendersWithMotion: !0,
                                        scopeId: `ETDtSKssJ`,
                                        children: l(X, {
                                          CbW7G7lFc: `CRM`,
                                          dp26znI78: `CRM`,
                                          EMbcPR0sj: B,
                                          gZ_c0p_3c: B,
                                          height: `100%`,
                                          id: `uypAab3QR`,
                                          iW8OQTaOq: `CRM`,
                                          KigNusuhf: `CRM`,
                                          layoutId: `uypAab3QR`,
                                          rE5hIVIjm: B,
                                          style: { width: `100%` },
                                          TpdxNhgAa: `CRM`,
                                          uKcS2dQzj: B,
                                          variant: Q(`Bj_d6wnCV`),
                                          WcD0r8mm1: B,
                                          width: `100%`,
                                          ...Z(
                                            {
                                              FaYE3hdxU: {
                                                CbW7G7lFc: `Invoicing`,
                                                dp26znI78: `Scheduling`,
                                                EMbcPR0sj: he,
                                                gZ_c0p_3c: pe,
                                                GZTxZE1ie: e[3],
                                                iULcTCUwO: e[2],
                                                iW8OQTaOq: `Proposals`,
                                                KigNusuhf: `Tasks`,
                                                n6L66p9pE: e[4],
                                                om0kElXEC: e[1],
                                                uKcS2dQzj: de,
                                                variant: Q(`owG2WX2LN`),
                                                WcD0r8mm1: ge,
                                                XtJSvd3t0: e[0],
                                              },
                                              MImaRTwun: {
                                                CbW7G7lFc: `Invoicing`,
                                                dp26znI78: `Scheduling`,
                                                EMbcPR0sj: he,
                                                gZ_c0p_3c: pe,
                                                GZTxZE1ie: e[8],
                                                iULcTCUwO: e[7],
                                                iW8OQTaOq: `Proposals`,
                                                KigNusuhf: `Tasks`,
                                                n6L66p9pE: e[9],
                                                om0kElXEC: e[6],
                                                uKcS2dQzj: de,
                                                variant: Q(`owG2WX2LN`),
                                                VzqtGA71s: z,
                                                WcD0r8mm1: ge,
                                                XtJSvd3t0: e[5],
                                              },
                                            },
                                            C,
                                            k
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                            ],
                          }),
                        }),
                        u(p.div, {
                          className: `framer-1ouvqdc`,
                          "data-framer-name": `Buttons`,
                          layoutDependency: I,
                          layoutId: `yQ40vd6lP`,
                          style: { opacity: 1 },
                          variants: { FaYE3hdxU: { opacity: 0 }, MImaRTwun: { opacity: 1 } },
                          children: [
                            l(j, {
                              height: 40,
                              y: (h?.y || 0) + (20 + ((h?.height || 80) - 40 - 80) / 2) + 20 + 0,
                              ...Z(
                                {
                                  FaYE3hdxU: { y: (h?.y || 0) + 0 + 0 + 0 + 518 + 0 + 0 },
                                  MImaRTwun: {
                                    y:
                                      (h?.y || 0) +
                                      0 +
                                      (((h?.height || 200) - 0 - 694) / 2 + 0 + 0) +
                                      0 +
                                      518 +
                                      0 +
                                      0,
                                  },
                                },
                                C,
                                k
                              ),
                              children: l(_, {
                                className: `framer-19jjcka-container`,
                                layoutDependency: I,
                                layoutId: `feOCBPGv7-container`,
                                nodeId: `feOCBPGv7`,
                                rendersWithMotion: !0,
                                scopeId: `ETDtSKssJ`,
                                children: l(Se, {
                                  height: `100%`,
                                  hfJRqzVxJ: `Login`,
                                  id: `feOCBPGv7`,
                                  layoutId: `feOCBPGv7`,
                                  style: { height: `100%` },
                                  variant: Q(`qVQlAtURE`),
                                  vrkpDJ8eH: `https://buy.polar.sh/polar_cl_W1eJc149XD8aDBcd9NYt41qBjPNYlUmk19dcb0WyZvt?product_id=31ff61a4-894d-44a2-b5f5-7abb5bc903bc`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                            l(j, {
                              height: 40,
                              y: (h?.y || 0) + (20 + ((h?.height || 80) - 40 - 80) / 2) + 20 + 0,
                              ...Z(
                                {
                                  FaYE3hdxU: { y: (h?.y || 0) + 0 + 0 + 0 + 518 + 0 + 56 },
                                  MImaRTwun: {
                                    y:
                                      (h?.y || 0) +
                                      0 +
                                      (((h?.height || 200) - 0 - 694) / 2 + 0 + 0) +
                                      0 +
                                      518 +
                                      0 +
                                      56,
                                  },
                                },
                                C,
                                k
                              ),
                              children: l(_, {
                                className: `framer-1jd2iw0-container`,
                                layoutDependency: I,
                                layoutId: `zkj1J21WF-container`,
                                nodeId: `zkj1J21WF`,
                                rendersWithMotion: !0,
                                scopeId: `ETDtSKssJ`,
                                children: l(be, {
                                  height: `100%`,
                                  id: `zkj1J21WF`,
                                  ksPpwxafP: ` Try for free`,
                                  layoutId: `zkj1J21WF`,
                                  style: { height: `100%` },
                                  variant: Q(`Ms4ZO64O7`),
                                  width: `100%`,
                                  x3EUmzi84: `https://buy.polar.sh/polar_cl_W1eJc149XD8aDBcd9NYt41qBjPNYlUmk19dcb0WyZvt?product_id=31ff61a4-894d-44a2-b5f5-7abb5bc903bc`,
                                }),
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `.framer-Lfugz.framer-11o8f83, .framer-Lfugz .framer-11o8f83 { display: block; }`,
          `.framer-Lfugz.framer-10olmty { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: 80px; justify-content: center; overflow: visible; padding: 20px; position: relative; width: 1200px; }`,
          `.framer-Lfugz .framer-ajch6t { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; max-width: 1200px; overflow: visible; padding: 20px; position: relative; width: 1px; }`,
          `.framer-Lfugz .framer-1xkffac { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; min-width: 240px; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
          `.framer-Lfugz .framer-1ovr9lv { flex: none; height: 40px; overflow: hidden; position: relative; width: 40px; }`,
          `.framer-Lfugz .framer-k629ym { flex: none; height: 2px; left: calc(50.00000000000002% - 20px / 2); overflow: hidden; position: absolute; top: calc(62.50000000000002% - 2px / 2); width: 20px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-Lfugz .framer-cwlngb { flex: none; height: 2px; left: calc(50.00000000000002% - 20px / 2); overflow: hidden; position: absolute; top: calc(37.50000000000002% - 2px / 2); width: 20px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-Lfugz .framer-b9swjz { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 5.481552600860596px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
          `.framer-Lfugz .framer-12y0y0m { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-Lfugz .framer-tdq5t3 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 1px; }`,
          `.framer-Lfugz .framer-hg5ci6-container { flex: none; height: auto; position: relative; width: auto; }`,
          `.framer-Lfugz .framer-k91k7l { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: flex-start; padding: 15px; position: relative; width: 150px; }`,
          `.framer-Lfugz .framer-u4l93s-container, .framer-Lfugz .framer-1t6r5na-container, .framer-Lfugz .framer-peb27y-container, .framer-Lfugz .framer-y4ypva-container, .framer-Lfugz .framer-gu39xe-container { flex: none; height: auto; position: relative; width: 100%; }`,
          `.framer-Lfugz .framer-9cc2zp, .framer-Lfugz .framer-9xping, .framer-Lfugz .framer-ekpdt6, .framer-Lfugz .framer-13o25av, .framer-Lfugz .framer-28ukns { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
          `.framer-Lfugz .framer-1nbb5dv, .framer-Lfugz .framer-17qjx6j, .framer-Lfugz .framer-1x1x83t, .framer-Lfugz .framer-1ygjuvk, .framer-Lfugz .framer-110o0eb { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,
          `.framer-Lfugz .framer-1guhena-container { flex: 1 0 0px; height: auto; position: relative; width: 1px; }`,
          `.framer-Lfugz .framer-1ouvqdc { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-end; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
          `.framer-Lfugz .framer-19jjcka-container, .framer-Lfugz .framer-1jd2iw0-container { flex: none; height: 40px; position: relative; width: auto; }`,
          `.framer-Lfugz.framer-v-xoh5cm.framer-10olmty { flex-direction: column; gap: 16px; justify-content: flex-start; overflow: hidden; padding: 0px; width: 390px; }`,
          `.framer-Lfugz.framer-v-xoh5cm .framer-ajch6t { flex: none; flex-direction: column; gap: 16px; order: 0; overflow: hidden; padding: 0px; width: 100%; }`,
          `.framer-Lfugz.framer-v-xoh5cm .framer-1xkffac { gap: unset; height: 80px; justify-content: space-between; padding: 0px 10px 0px 20px; width: 100%; z-index: 2; }`,
          `.framer-Lfugz.framer-v-xoh5cm .framer-1ovr9lv, .framer-Lfugz.framer-v-70ycnn .framer-1ovr9lv { cursor: pointer; height: 44px; order: 1; width: 44px; }`,
          `.framer-Lfugz.framer-v-xoh5cm .framer-b9swjz, .framer-Lfugz.framer-v-70ycnn .framer-b9swjz { order: 0; }`,
          `.framer-Lfugz.framer-v-xoh5cm .framer-tdq5t3, .framer-Lfugz.framer-v-70ycnn .framer-tdq5t3 { align-content: flex-start; align-items: flex-start; flex: none; flex-direction: column; gap: 8px; justify-content: flex-start; padding: 0px 20px 0px 20px; width: 100%; z-index: 2; }`,
          `.framer-Lfugz.framer-v-xoh5cm .framer-9cc2zp { gap: 15px; height: 32px; justify-content: flex-start; order: 2; overflow: hidden; width: 100%; }`,
          `.framer-Lfugz.framer-v-xoh5cm .framer-9xping { gap: 15px; height: 32px; justify-content: flex-start; order: 3; overflow: hidden; width: 100%; }`,
          `.framer-Lfugz.framer-v-xoh5cm .framer-ekpdt6 { gap: 15px; height: 32px; justify-content: flex-start; order: 4; overflow: hidden; width: 100%; }`,
          `.framer-Lfugz.framer-v-xoh5cm .framer-13o25av { gap: 15px; height: 32px; justify-content: flex-start; order: 5; overflow: hidden; width: 100%; }`,
          `.framer-Lfugz.framer-v-xoh5cm .framer-28ukns { gap: 15px; height: 32px; justify-content: flex-start; order: 6; overflow: hidden; width: 100%; }`,
          `.framer-Lfugz.framer-v-xoh5cm .framer-1guhena-container, .framer-Lfugz.framer-v-70ycnn .framer-1guhena-container { flex: none; order: 1; width: 100%; }`,
          `.framer-Lfugz.framer-v-xoh5cm .framer-1ouvqdc { align-content: flex-start; align-items: flex-start; flex-direction: column; padding: 0px 0px 0px 20px; }`,
          `.framer-Lfugz.framer-v-70ycnn.framer-10olmty { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 16px; height: min-content; max-height: calc(var(--framer-viewport-height, 100vh) * 1); overflow: auto; overscroll-behavior: contain; padding: 0px; width: 390px; }`,
          `.framer-Lfugz.framer-v-70ycnn .framer-ajch6t { align-content: flex-start; align-items: flex-start; flex: none; flex-direction: column; gap: 16px; order: 0; overflow: auto; overscroll-behavior: contain; padding: 0px 0px 80px 0px; width: 100%; }`,
          `.framer-Lfugz.framer-v-70ycnn .framer-1xkffac { cursor: pointer; gap: unset; height: 80px; justify-content: space-between; padding: 0px 10px 0px 20px; width: 100%; z-index: 2; }`,
          `.framer-Lfugz.framer-v-70ycnn .framer-k629ym, .framer-Lfugz.framer-v-70ycnn .framer-cwlngb { top: calc(50.00000000000002% - 2px / 2); }`,
          `.framer-Lfugz.framer-v-70ycnn .framer-9cc2zp { cursor: pointer; gap: 15px; height: 32px; justify-content: flex-start; order: 2; overflow: hidden; width: 100%; }`,
          `.framer-Lfugz.framer-v-70ycnn .framer-9xping { cursor: pointer; gap: 15px; height: 32px; justify-content: flex-start; order: 3; overflow: hidden; width: 100%; }`,
          `.framer-Lfugz.framer-v-70ycnn .framer-ekpdt6 { cursor: pointer; gap: 15px; height: 32px; justify-content: flex-start; order: 4; overflow: hidden; width: 100%; }`,
          `.framer-Lfugz.framer-v-70ycnn .framer-13o25av { cursor: pointer; gap: 15px; height: 32px; justify-content: flex-start; order: 5; overflow: hidden; width: 100%; }`,
          `.framer-Lfugz.framer-v-70ycnn .framer-28ukns { cursor: pointer; gap: 15px; height: 32px; justify-content: flex-start; order: 6; overflow: hidden; width: 100%; }`,
          `.framer-Lfugz.framer-v-70ycnn .framer-1ouvqdc { align-content: flex-start; align-items: flex-start; flex-direction: column; justify-content: flex-start; padding: 0px 0px 0px 20px; }`,
          ...I,
          ...ce,
          `.framer-Lfugz[data-hide-scrollbars="true"]::-webkit-scrollbar, .framer-Lfugz [data-hide-scrollbars="true"]::-webkit-scrollbar { width: 0px; height: 0px; }`,
          `.framer-Lfugz[data-hide-scrollbars="true"]::-webkit-scrollbar-thumb, .framer-Lfugz [data-hide-scrollbars="true"]::-webkit-scrollbar-thumb { background: transparent; }`,
          `.framer-Lfugz[data-hide-scrollbars="true"], .framer-Lfugz [data-hide-scrollbars="true"] { scrollbar-width: none; }`,
          `.framer-Lfugz[data-border="true"]::after, .framer-Lfugz [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-Lfugz`
      )),
      ($.displayName = `Topbar+menu`),
      ($.defaultProps = { height: 80, width: 1200 }),
      w($, {
        variant: {
          options: [`bgqeIAinJ`, `FaYE3hdxU`, `MImaRTwun`],
          optionTitles: [`Desktop`, `Phone`, `Phone Open`],
          title: `Variant`,
          type: k.Enum,
        },
      }),
      C(
        $,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Urbanist`,
                source: `fontshare`,
                style: `normal`,
                uiFamilyName: `Urbanist`,
                url: `../../assets/misc/KLRDOLQ6M3NGIVUXIPD2JTSGXGYHVYYN.woff2`,
                weight: `800`,
              },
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
          ...ht,
          ...gt,
          ...vt,
          ...yt,
          ...bt,
          ...x(L),
          ...x(z),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = {
        load: (e, t) =>
          N(
            [
              () => v(q, {}, t),
              () => v(Y, {}, t),
              () => v(X, {}, t),
              () => v(Se, {}, t),
              () => v(be, {}, t),
            ],
            t
          ),
      }));
  }),
  Lt,
  Rt,
  zt,
  Bt,
  Vt = e(() => {
    (o(),
      M(),
      t(),
      (Lt = `var(--framer-icon-mask)`),
      (Rt = c((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n ? l(p.img, { ...a, layoutId: r, ref: t }) : l(`img`, { ...a, ref: t });
      })),
      (zt = ({ color: e, height: t, id: n, width: r, ...i }) => ({
        ...i,
        Hln7OcF2l: e ?? i.Hln7OcF2l ?? `rgb(20, 27, 52)`,
      })),
      (Bt = b(
        c(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, Hln7OcF2l: o, ...s } = zt(e);
          return l(Rt, {
            ...s,
            alt: ``,
            className: E(`framer-m1n9g`, r),
            layoutId: i,
            ref: t,
            src: `data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 16.657 20 L 3.343 20 C 1.503 20 0 18.497 0 16.657 L 0 3.343 C 0 1.503 1.503 0 3.343 0 L 16.657 0 C 18.497 0 20 1.503 20 3.343 L 20 16.657 C 20 18.505 18.505 20 16.657 20 Z" fill="rgb(83, 83, 83)" height="20px" id="mY8bsdW7q" transform="translate(1.46 1.46)" width="20px"/><path d="M 5.884 11.769 C 4.312 11.769 2.834 11.157 1.723 10.046 C 0.612 8.935 0 7.457 0 5.884 C 0 4.312 0.612 2.834 1.723 1.723 C 2.834 0.612 4.312 0 5.884 0 C 7.457 0 8.935 0.612 10.046 1.723 C 11.157 2.834 11.769 4.312 11.769 5.884 C 11.769 7.457 11.157 8.935 10.046 10.046 C 8.925 11.157 7.457 11.769 5.884 11.769 Z M 5.884 1.252 C 3.333 1.252 1.252 3.323 1.252 5.884 C 1.252 8.436 3.323 10.516 5.884 10.516 C 8.436 10.516 10.516 8.445 10.516 5.884 C 10.507 3.333 8.436 1.252 5.884 1.252 Z" fill="rgb(255, 255, 255)" height="11.768586666666664px" id="vy2c1uGTI" transform="translate(5.583 5.583)" width="11.768586666666653px"/><path d="M 1.13 2.26 C 1.754 2.26 2.26 1.754 2.26 1.13 C 2.26 0.506 1.754 0 1.13 0 C 0.506 0 0 0.506 0 1.13 C 0 1.754 0.506 2.26 1.13 2.26 Z" fill="rgb(255, 255, 255)" height="2.2596266666666667px" id="l0euCxOnC" transform="translate(17.369 3.13)" width="2.2596000000000167px"/></svg>`,
            style: { ...n },
          });
        }),
        [
          `.framer-m1n9g { -webkit-mask: ${Lt}; aspect-ratio: 1; display: block; mask: ${Lt}; user-select: none; width: 24px; }`,
        ],
        `framer-m1n9g`
      )),
      (Bt.displayName = `Instagram`),
      w(Bt, {
        Hln7OcF2l: { defaultValue: `rgb(20, 27, 52)`, hidden: !0, title: `Color`, type: k.Color },
      }));
  });
export { It as i, Vt as n, $ as r, Bt as t };
//# sourceMappingURL=mWd2o9S4z.j7xqmkZ4.mjs.map
