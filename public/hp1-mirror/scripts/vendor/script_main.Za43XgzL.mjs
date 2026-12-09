import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  C as t,
  D as n,
  E as r,
  H as i,
  I as a,
  L as o,
  N as s,
  P as c,
  U as l,
  V as u,
  _ as d,
  a as f,
  b as p,
  c as m,
  f as h,
  g,
  j as _,
  k as v,
  m as y,
  n as b,
  o as ee,
  r as te,
  s as x,
  t as ne,
  u as S,
  v as re,
  x as C,
} from "./react.ciJ6zqF6.mjs";
import { D as w, i as ie, o as T, t as E } from "./motion.Cm8W7Vqs.mjs";
import {
  $ as ae,
  B as D,
  Ct as oe,
  E as O,
  Et as se,
  Ft as ce,
  J as k,
  K as A,
  M as le,
  Mt as ue,
  N as j,
  Nt as de,
  O as M,
  Pt as fe,
  R as N,
  S as pe,
  St as me,
  Ut as he,
  Vt as ge,
  bt as _e,
  c as P,
  et as ve,
  ft as ye,
  g as be,
  h as xe,
  ht as Se,
  it as Ce,
  lt as we,
  m as Te,
  nt as F,
  o as I,
  pt as Ee,
  s as L,
  st as De,
  tt as R,
  u as Oe,
  ut as ke,
  v as Ae,
  vt as je,
  w as Me,
  x as Ne,
  xt as Pe,
  y as z,
} from "./framer.BcVUB2lh.mjs";
import { n as Fe, t as Ie } from "./Lottie.CP-NreqP.mjs";
import { i as Le, n as Re, r as ze, t as Be } from "./eHjgERxAq.Do8e4Up3.mjs";
import { i as Ve, n as He, r as Ue, t as We } from "./k_uJmxIDA.BRrgbuvW.mjs";
import { i as Ge, n as Ke, r as qe, t as Je } from "./VQqSUvkbn.BroT2U1x.mjs";
import { i as Ye, n as Xe, r as Ze, t as Qe } from "./mWd2o9S4z.j7xqmkZ4.mjs";
import {
  a as $e,
  c as et,
  i as tt,
  n as nt,
  o as rt,
  r as it,
  s as at,
  t as ot,
} from "./shared-lib.EFDsbu4T.mjs";
import { n as st, t as ct } from "./qhwEaax45.D3NeTjar.mjs";
import {
  a as B,
  c as lt,
  i as ut,
  l as dt,
  n as ft,
  r as pt,
  s as mt,
  t as ht,
} from "./tyiM7mkGy.DiBojT9h.mjs";
var gt,
  _t,
  vt,
  V,
  yt,
  bt,
  xt,
  St,
  Ct,
  wt,
  Tt,
  Et,
  H,
  Dt = e(() => {
    (m(),
      R(),
      E(),
      n(),
      (gt = {
        nU60Ne5AM: `(min-width: 1200px)`,
        sBUI7EMee: `(min-width: 810px) and (max-width: 1199.98px)`,
        zbFILLC6h: `(max-width: 809.98px)`,
      }),
      (_t = `framer-Sh5PK`),
      (vt = {
        nU60Ne5AM: `framer-v-5zw3oc`,
        sBUI7EMee: `framer-v-18buc25`,
        zbFILLC6h: `framer-v-1abg1fg`,
      }),
      (V = {}),
      (yt = Object.keys(V)),
      (bt = [
        `.framer-Sh5PK.framer-bwz0qu, .framer-Sh5PK .framer-bwz0qu { display: block; }`,
        `.framer-Sh5PK.framer-5zw3oc { align-content: center; align-items: center; background-color: var(--token-5c4fd260-69af-4371-a75d-0d529cdebf78); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-Sh5PK .framer-1ma20d4 { background: transparent; flex-grow: 1; height: 0px; margin: 0px; margin-bottom: -0px; position: relative; width: 0px; }`,
        `[data-layout-template="true"] > #overlay { margin-bottom: -0px; }`,
      ]),
      (xt = {
        nU60Ne5AM: `(min-width: 1200px)`,
        sBUI7EMee: `(min-width: 810px) and (max-width: 1199.98px)`,
        zbFILLC6h: `(max-width: 809.98px)`,
      }),
      (St = { Desktop: `nU60Ne5AM`, Phone: `zbFILLC6h`, Tablet: `sBUI7EMee` }),
      (Ct = ({ value: e }) =>
        oe()
          ? null
          : x(`style`, { dangerouslySetInnerHTML: { __html: e }, "data-framer-html-style": `` })),
      (wt = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: St[r.variant] ?? r.variant ?? `nU60Ne5AM`,
      })),
      (Tt = y(function (e, t) {
        let n = C(null),
          i = t ?? n,
          a = r(),
          { activeLocale: o, setLocale: s } = se(),
          { style: c, className: l, layoutId: u, variant: d, children: f, ...p } = wt(e),
          [m, h] = me(d, gt, !1),
          g = N(_t);
        return (
          Pe({}),
          x(Te.Provider, {
            value: {
              activeVariantId: m,
              humanReadableVariantMap: St,
              isLayoutTemplate: !0,
              primaryVariantId: `nU60Ne5AM`,
              variantClassNames: vt,
            },
            children: S(ie, {
              id: u ?? a,
              children: [
                x(Ct, {
                  value: `:root body { background: var(--token-5c4fd260-69af-4371-a75d-0d529cdebf78); }`,
                }),
                S(w.div, {
                  ...p,
                  className: N(g, `framer-5zw3oc`, l),
                  "data-layout-template": !0,
                  ref: i,
                  style: { ...c },
                  children: [f, x(`div`, { className: `framer-1ma20d4` })],
                }),
                x(`div`, { id: `template-overlay` }),
              ],
            }),
          })
        );
      })),
      (Et = (e) =>
        e === O.canvas || e === O.export
          ? [
              ...bt,
              ...yt.flatMap((e) => {
                let t = V[e];
                return V[e].map((e) => `${t} {${e}}`);
              }),
            ]
          : [...bt, ...yt.map((e) => `@media ${xt[e]} { ${V[e].join(` `)} }`)]),
      (H = ce(Tt, Et, `framer-Sh5PK`)),
      (H.displayName = `Blank`),
      (H.defaultProps = { height: 1e3, width: 1200 }),
      le(H, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  }),
  Ot,
  kt,
  At,
  jt,
  Mt,
  Nt,
  U,
  Pt = e(() => {
    (m(),
      R(),
      n(),
      (Ot = `var(--framer-icon-mask)`),
      (kt = y(function (e, t) {
        return x(`svg`, { ...e, ref: t, children: e.children });
      })),
      (At = w.create(kt)),
      (jt = y((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? x(At, { ...a, layoutId: r, ref: t, children: i })
          : x(`svg`, { ...a, ref: t, children: i });
      })),
      (Mt = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 0 L 10 0 L 10 10" fill="transparent" height="10px" id="eMA3WLRa2" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(7 7)" width="10px"/><path d="M 0 10 L 10 0" fill="transparent" height="10px" id="GBl_xBBAR" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(7 7)" width="10px"/></svg>`),
      (Nt = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        JEeZYcamG: i ?? a.JEeZYcamG ?? 2,
        P_DcoRcrY: e ?? a.P_DcoRcrY ?? `rgb(0, 0, 0)`,
      })),
      (U = ce(
        y(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              P_DcoRcrY: o,
              JEeZYcamG: s,
              ...c
            } = Nt(e),
            l = de(`1475982494`, Mt);
          return x(jt, {
            ...c,
            className: N(`framer-HfmfX`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m973uw": o, "--js9iwy": s, ...n },
            viewBox: `0 0 24 24`,
            children: x(`use`, { href: l }),
          });
        }),
        [
          `.framer-HfmfX { -webkit-mask: ${Ot}; aspect-ratio: 1; display: block; mask: ${Ot}; width: 24px; }`,
        ],
        `framer-HfmfX`
      )),
      (U.displayName = `Arrow Up Right`),
      j(U, {
        P_DcoRcrY: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: P.Color },
        JEeZYcamG: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 16,
          min: 1,
          title: `Width`,
          type: P.Number,
        },
      }));
  });
function Ft(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var It,
  Lt,
  Rt,
  zt,
  W,
  G,
  Bt,
  Vt,
  Ht,
  K,
  Ut = e(() => {
    (m(),
      R(),
      E(),
      n(),
      Pt(),
      (It = A(U)),
      (Lt = { sy8SUGhYk: { hover: !0 } }),
      (Rt = `framer-sLdSi`),
      (zt = { sy8SUGhYk: `framer-v-18dsohr` }),
      (W = { delay: 0, duration: 0.16, ease: [0.77, 0, 0.175, 1], type: `tween` }),
      (G = ({ value: e, children: t }) => {
        let n = s(T),
          r = e ?? n.transition,
          i = c(() => ({ ...n, transition: r }), [JSON.stringify(r)]);
        return x(T.Provider, { value: i, children: t });
      }),
      (Bt = w.create(o)),
      (Vt = ({ height: e, id: t, label: n, link: r, width: i, ...a }) => ({
        ...a,
        oWIFJrf9V: n ?? a.oWIFJrf9V ?? `Get Sunbeam`,
        XyehgnAmE: r ?? a.XyehgnAmE,
      })),
      (Ht = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (K = ce(
        y(function (e, t) {
          let n = C(null),
            i = t ?? n,
            a = r(),
            { activeLocale: s, setLocale: c } = se();
          je();
          let {
              style: l,
              className: u,
              layoutId: d,
              variant: f,
              oWIFJrf9V: p,
              XyehgnAmE: m,
              ...h
            } = Vt(e),
            {
              baseVariant: g,
              classNames: _,
              clearLoadingGesture: v,
              gestureHandlers: y,
              gestureVariant: b,
              isLoading: ee,
              setGestureState: te,
              setVariant: ne,
              variants: re,
            } = fe({
              defaultVariant: `sy8SUGhYk`,
              enabledGestures: Lt,
              ref: i,
              variant: f,
              variantClassNames: zt,
            }),
            T = Ht(e, re),
            E = N(Rt);
          return x(ie, {
            id: d ?? a,
            children: x(Bt, {
              animate: re,
              initial: !1,
              children: x(G, {
                value: W,
                children: x(z, {
                  href: m,
                  motionChild: !0,
                  nodeId: `sy8SUGhYk`,
                  openInNewTab: !0,
                  scopeId: `jAupaVqTh`,
                  children: S(w.a, {
                    ...h,
                    ...y,
                    className: `${N(E, `framer-18dsohr`, u, _)} framer-14cxnfs`,
                    "data-framer-name": `Default`,
                    layoutDependency: T,
                    layoutId: `sy8SUGhYk`,
                    ref: i,
                    style: {
                      backgroundColor: `var(--token-5338dd7f-5820-494b-bf20-db32752d405b)`,
                      borderBottomLeftRadius: 19,
                      borderBottomRightRadius: 19,
                      borderTopLeftRadius: 19,
                      borderTopRightRadius: 19,
                      ...l,
                    },
                    ...Ft({ "sy8SUGhYk-hover": { "data-framer-name": `Hover` } }, g, b),
                    children: [
                      x(M, {
                        __fromCanvasComponent: !0,
                        children: x(o, {
                          children: x(w.p, {
                            dir: `auto`,
                            style: {
                              "--font-selector": `R0Y7Sm9zdC01MDA=`,
                              "--framer-font-family": `"Jost", "Jost Placeholder", sans-serif`,
                              "--framer-font-size": `14px`,
                              "--framer-font-weight": `500`,
                              "--framer-line-height": `1em`,
                              "--framer-text-alignment": `left`,
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-f645fe78-f0b0-4661-94d7-4ebd1b62acfe))`,
                            },
                            children: `Label`,
                          }),
                        }),
                        className: `framer-1s7iczn`,
                        "data-framer-name": `Label`,
                        fonts: [`GF;Jost-500`],
                        layoutDependency: T,
                        layoutId: `raDgEVR9f`,
                        style: {
                          "--extracted-r6o4lv": `var(--token-f645fe78-f0b0-4661-94d7-4ebd1b62acfe)`,
                        },
                        text: p,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                      S(w.div, {
                        className: `framer-dr3ga1`,
                        "data-framer-name": `Arrow Mask`,
                        layoutDependency: T,
                        layoutId: `nir1CeHbg`,
                        style: {
                          backgroundColor: `var(--token-69d545bf-0704-4fd5-a147-0183d12a6f9e)`,
                          borderBottomLeftRadius: 15,
                          borderBottomRightRadius: 15,
                          borderTopLeftRadius: 15,
                          borderTopRightRadius: 15,
                        },
                        children: [
                          x(G, {
                            value: W,
                            children: x(U, {
                              animated: !0,
                              className: `framer-1u7vbw`,
                              "data-framer-name": `Arrow Out`,
                              layoutDependency: T,
                              layoutId: `rb_mDyTJl`,
                              style: {
                                "--1m973uw": `var(--token-5338dd7f-5820-494b-bf20-db32752d405b)`,
                                "--js9iwy": 1.75,
                                opacity: 1,
                              },
                              variants: { "sy8SUGhYk-hover": { opacity: 0 } },
                            }),
                          }),
                          x(G, {
                            value: W,
                            children: x(U, {
                              animated: !0,
                              className: `framer-bnvzmk`,
                              "data-framer-name": `Arrow In`,
                              layoutDependency: T,
                              layoutId: `l0wf6LULx`,
                              style: {
                                "--1m973uw": `var(--token-5338dd7f-5820-494b-bf20-db32752d405b)`,
                                "--js9iwy": 1.75,
                                opacity: 0,
                              },
                              variants: { "sy8SUGhYk-hover": { opacity: 1 } },
                            }),
                          }),
                        ],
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
          `.framer-sLdSi.framer-14cxnfs, .framer-sLdSi .framer-14cxnfs { display: block; }`,
          `.framer-sLdSi.framer-18dsohr { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; height: 38px; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 4px 4px 4px 12px; position: relative; text-decoration: none; width: 140px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-sLdSi .framer-1s7iczn { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-sLdSi .framer-dr3ga1 { flex: none; height: 30px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 30px; will-change: var(--framer-will-change-override, transform); }`,
          `.framer-sLdSi .framer-1u7vbw { flex: none; height: var(--framer-aspect-ratio-supported, 14px); left: 8px; position: absolute; top: 8px; width: 14px; }`,
          `.framer-sLdSi .framer-bnvzmk { flex: none; height: var(--framer-aspect-ratio-supported, 14px); left: 2px; position: absolute; top: 14px; width: 14px; }`,
          `.framer-sLdSi.framer-v-18dsohr.hover .framer-1u7vbw { left: 14px; top: 2px; }`,
          `.framer-sLdSi.framer-v-18dsohr.hover .framer-bnvzmk { left: 8px; top: 8px; }`,
        ],
        `framer-sLdSi`
      )),
      (K.displayName = `Template Store Badge`),
      (K.defaultProps = { height: 38, width: 140 }),
      j(K, {
        oWIFJrf9V: { defaultValue: `Get Sunbeam`, title: `Label`, type: P.String },
        onoWIFJrf9VChange: { changes: `oWIFJrf9V`, type: P.ChangeHandler },
        XyehgnAmE: { title: `Link`, type: P.Link },
      }),
      le(
        K,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Jost`,
                source: `google`,
                style: `normal`,
                uiFamilyName: `Jost`,
                url: `../../assets/fonts/92zPtBhPNqw79Ij1E865zBUv7myRJQVDPokMmuHL.woff2`,
                weight: `500`,
              },
            ],
          },
          ...It,
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function Wt(e) {
  let { brand: t = `Sunbeam`, lang: n = `en` } = e;
  return (
    p(() => {
      if (O.current() === O.canvas || l === void 0) return;
      document.documentElement.lang = n;
      let e = l.location.pathname,
        r = l.location.origin,
        i = r + e,
        a = document.title,
        o = document.querySelector(`h1`),
        s = o ? o.textContent?.trim() : a,
        c = document.querySelector(`meta[name="description"]`)?.getAttribute(`content`) || ``,
        u = document.querySelector(`meta[property="og:image"]`)?.getAttribute(`content`) || void 0,
        d = r + `/#organization`,
        f = { "@id": d },
        p = [
          {
            "@type": `Organization`,
            "@id": d,
            name: t,
            url: r + `/`,
            logo: u ? { "@type": `ImageObject`, url: u } : void 0,
          },
          { "@type": `WebSite`, "@id": r + `/#website`, name: t, url: r + `/`, publisher: f },
        ];
      e.startsWith(`/blog/`) && e.length > 6
        ? p.push({
            "@type": `BlogPosting`,
            headline: s,
            description: c,
            image: u,
            url: i,
            publisher: f,
            mainEntityOfPage: i,
          })
        : e.startsWith(`/case-studies/`) && e.length > 14
          ? p.push({
              "@type": `Article`,
              headline: s,
              description: c,
              image: u,
              url: i,
              publisher: f,
              mainEntityOfPage: i,
            })
          : e === `/`
            ? p.push({
                "@type": `SoftwareApplication`,
                name: t,
                description: c,
                url: i,
                applicationCategory: `BusinessApplication`,
                operatingSystem: `Web`,
                image: u,
              })
            : e === `/about`
              ? p.push({ "@type": `AboutPage`, name: a, description: c, url: i })
              : e === `/contact` &&
                p.push({ "@type": `ContactPage`, name: a, description: c, url: i });
      let m = document.createElement(`script`);
      return (
        (m.type = `application/ld+json`),
        m.setAttribute(`data-seo-schema`, `site`),
        (m.textContent = JSON.stringify({ "@context": `https://schema.org`, "@graph": p })),
        document.head.appendChild(m),
        () => m.remove()
      );
    }, [t, n]),
    O.current() === O.canvas
      ? S(`div`, {
          style: {
            display: `flex`,
            alignItems: `center`,
            justifyContent: `center`,
            width: `100%`,
            height: `100%`,
            minWidth: 150,
            minHeight: 24,
            borderRadius: 6,
            background: `rgba(26,26,26,0.06)`,
            color: `rgba(26,26,26,0.6)`,
            fontSize: 11,
            fontFamily: `Inter, sans-serif`,
            whiteSpace: `nowrap`,
            padding: `2px 10px`,
          },
          children: [`SEO schema · `, t, ` · `, n],
        })
      : null
  );
}
var Gt = e(() => {
  (u(),
    m(),
    n(),
    R(),
    j(Wt, {
      brand: {
        type: P.String,
        title: `Brand`,
        defaultValue: `Sunbeam`,
        description: `Your product or company name, used in the structured data search engines read.`,
      },
      lang: {
        type: P.String,
        title: `Language`,
        defaultValue: `en`,
        description: `Two-letter language code for the html lang attribute.`,
      },
    }));
});
function Kt(e, t, n) {
  return Math.max(e, Math.min(t, n));
}
function qt(e, t, n) {
  return (1 - n) * e + n * t;
}
function Jt(e, t, n, r) {
  return qt(e, t, 1 - Math.exp(-n * r));
}
function Yt(e, t) {
  return ((e % t) + t) % t;
}
function Xt(e, t) {
  let n;
  return function (...r) {
    let i = this;
    (clearTimeout(n),
      (n = setTimeout(() => {
        ((n = void 0), e.apply(i, r));
      }, t)));
  };
}
var Zt,
  Qt,
  $t,
  en,
  tn,
  q,
  nn,
  rn,
  an,
  on = e(() => {
    (u(),
      (Zt = `1.3.11`),
      (Qt = class {
        isRunning = !1;
        value = 0;
        from = 0;
        to = 0;
        currentTime = 0;
        lerp;
        duration;
        easing;
        onUpdate;
        advance(e) {
          if (!this.isRunning) return;
          let t = !1;
          if (this.duration && this.easing) {
            this.currentTime += e;
            let n = Kt(0, this.currentTime / this.duration, 1);
            t = n >= 1;
            let r = t ? 1 : this.easing(n);
            this.value = this.from + (this.to - this.from) * r;
          } else
            this.lerp
              ? ((this.value = Jt(this.value, this.to, this.lerp * 60, e)),
                Math.round(this.value) === this.to && ((this.value = this.to), (t = !0)))
              : ((this.value = this.to), (t = !0));
          (t && this.stop(), this.onUpdate?.(this.value, t));
        }
        stop() {
          this.isRunning = !1;
        }
        fromTo(e, t, { lerp: n, duration: r, easing: i, onStart: a, onUpdate: o }) {
          ((this.from = this.value = e),
            (this.to = t),
            (this.lerp = n),
            (this.duration = r),
            (this.easing = i),
            (this.currentTime = 0),
            (this.isRunning = !0),
            a?.(),
            (this.onUpdate = o));
        }
      }),
      ($t = class {
        constructor(e, t, { autoResize: n = !0, debounce: r = 250 } = {}) {
          ((this.wrapper = e),
            (this.content = t),
            n &&
              ((this.debouncedResize = Xt(this.resize, r)),
              this.wrapper instanceof Window
                ? l.addEventListener(`resize`, this.debouncedResize, !1)
                : ((this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize)),
                  this.wrapperResizeObserver.observe(this.wrapper)),
              (this.contentResizeObserver = new ResizeObserver(this.debouncedResize)),
              this.contentResizeObserver.observe(this.content)),
            this.resize());
        }
        width = 0;
        height = 0;
        scrollHeight = 0;
        scrollWidth = 0;
        debouncedResize;
        wrapperResizeObserver;
        contentResizeObserver;
        destroy() {
          (this.wrapperResizeObserver?.disconnect(),
            this.contentResizeObserver?.disconnect(),
            this.wrapper === l &&
              this.debouncedResize &&
              l.removeEventListener(`resize`, this.debouncedResize, !1));
        }
        resize = () => {
          (this.onWrapperResize(), this.onContentResize());
        };
        onWrapperResize = () => {
          this.wrapper instanceof Window
            ? ((this.width = l.innerWidth), (this.height = l.innerHeight))
            : ((this.width = this.wrapper.clientWidth), (this.height = this.wrapper.clientHeight));
        };
        onContentResize = () => {
          this.wrapper instanceof Window
            ? ((this.scrollHeight = this.content.scrollHeight),
              (this.scrollWidth = this.content.scrollWidth))
            : ((this.scrollHeight = this.wrapper.scrollHeight),
              (this.scrollWidth = this.wrapper.scrollWidth));
        };
        get limit() {
          return { x: this.scrollWidth - this.width, y: this.scrollHeight - this.height };
        }
      }),
      (en = class {
        events = {};
        emit(e, ...t) {
          let n = this.events[e] || [];
          for (let e = 0, r = n.length; e < r; e++) n[e]?.(...t);
        }
        on(e, t) {
          return (
            this.events[e]?.push(t) || (this.events[e] = [t]),
            () => {
              this.events[e] = this.events[e]?.filter((e) => t !== e);
            }
          );
        }
        off(e, t) {
          this.events[e] = this.events[e]?.filter((e) => t !== e);
        }
        destroy() {
          this.events = {};
        }
      }),
      (tn = 100 / 6),
      (q = { passive: !1 }),
      (nn = class {
        constructor(e, t = { wheelMultiplier: 1, touchMultiplier: 1 }) {
          ((this.element = e),
            (this.options = t),
            l.addEventListener(`resize`, this.onWindowResize, !1),
            this.onWindowResize(),
            this.element.addEventListener(`wheel`, this.onWheel, q),
            this.element.addEventListener(`touchstart`, this.onTouchStart, q),
            this.element.addEventListener(`touchmove`, this.onTouchMove, q),
            this.element.addEventListener(`touchend`, this.onTouchEnd, q));
        }
        touchStart = { x: 0, y: 0 };
        lastDelta = { x: 0, y: 0 };
        window = { width: 0, height: 0 };
        emitter = new en();
        on(e, t) {
          return this.emitter.on(e, t);
        }
        destroy() {
          (this.emitter.destroy(),
            l.removeEventListener(`resize`, this.onWindowResize, !1),
            this.element.removeEventListener(`wheel`, this.onWheel, q),
            this.element.removeEventListener(`touchstart`, this.onTouchStart, q),
            this.element.removeEventListener(`touchmove`, this.onTouchMove, q),
            this.element.removeEventListener(`touchend`, this.onTouchEnd, q));
        }
        onTouchStart = (e) => {
          let { clientX: t, clientY: n } = e.targetTouches ? e.targetTouches[0] : e;
          ((this.touchStart.x = t),
            (this.touchStart.y = n),
            (this.lastDelta = { x: 0, y: 0 }),
            this.emitter.emit(`scroll`, { deltaX: 0, deltaY: 0, event: e }));
        };
        onTouchMove = (e) => {
          let { clientX: t, clientY: n } = e.targetTouches ? e.targetTouches[0] : e,
            r = -(t - this.touchStart.x) * this.options.touchMultiplier,
            i = -(n - this.touchStart.y) * this.options.touchMultiplier;
          ((this.touchStart.x = t),
            (this.touchStart.y = n),
            (this.lastDelta = { x: r, y: i }),
            this.emitter.emit(`scroll`, { deltaX: r, deltaY: i, event: e }));
        };
        onTouchEnd = (e) => {
          this.emitter.emit(`scroll`, {
            deltaX: this.lastDelta.x,
            deltaY: this.lastDelta.y,
            event: e,
          });
        };
        onWheel = (e) => {
          let { deltaX: t, deltaY: n, deltaMode: r } = e,
            i = r === 1 ? tn : r === 2 ? this.window.width : 1,
            a = r === 1 ? tn : r === 2 ? this.window.height : 1;
          ((t *= i),
            (n *= a),
            (t *= this.options.wheelMultiplier),
            (n *= this.options.wheelMultiplier),
            this.emitter.emit(`scroll`, { deltaX: t, deltaY: n, event: e }));
        };
        onWindowResize = () => {
          this.window = { width: l.innerWidth, height: l.innerHeight };
        };
      }),
      (rn = (e) => Math.min(1, 1.001 - 2 ** (-10 * e))),
      (an = class {
        _isScrolling = !1;
        _isStopped = !1;
        _isLocked = !1;
        _preventNextNativeScrollEvent = !1;
        _resetVelocityTimeout = null;
        __rafID = null;
        isTouching;
        time = 0;
        userData = {};
        lastVelocity = 0;
        velocity = 0;
        direction = 0;
        options;
        targetScroll;
        animatedScroll;
        animate = new Qt();
        emitter = new en();
        dimensions;
        virtualScroll;
        constructor({
          wrapper: e = l,
          content: t = document.documentElement,
          eventsTarget: n = e,
          smoothWheel: r = !0,
          syncTouch: i = !1,
          syncTouchLerp: a = 0.075,
          touchInertiaExponent: o = 1.7,
          duration: s,
          easing: c,
          lerp: u = 0.1,
          infinite: d = !1,
          orientation: f = `vertical`,
          gestureOrientation: p = f === `horizontal` ? `both` : `vertical`,
          touchMultiplier: m = 1,
          wheelMultiplier: h = 1,
          autoResize: g = !0,
          prevent: _,
          virtualScroll: v,
          overscroll: y = !0,
          autoRaf: b = !1,
          anchors: ee = !1,
          autoToggle: te = !1,
          allowNestedScroll: x = !1,
          __experimental__naiveDimensions: ne = !1,
        } = {}) {
          ((l.lenisVersion = Zt),
            (!e || e === document.documentElement) && (e = l),
            typeof s == `number` && typeof c != `function`
              ? (c = rn)
              : typeof c == `function` && typeof s != `number` && (s = 1),
            (this.options = {
              wrapper: e,
              content: t,
              eventsTarget: n,
              smoothWheel: r,
              syncTouch: i,
              syncTouchLerp: a,
              touchInertiaExponent: o,
              duration: s,
              easing: c,
              lerp: u,
              infinite: d,
              gestureOrientation: p,
              orientation: f,
              touchMultiplier: m,
              wheelMultiplier: h,
              autoResize: g,
              prevent: _,
              virtualScroll: v,
              overscroll: y,
              autoRaf: b,
              anchors: ee,
              autoToggle: te,
              allowNestedScroll: x,
              __experimental__naiveDimensions: ne,
            }),
            (this.dimensions = new $t(e, t, { autoResize: g })),
            this.updateClassName(),
            (this.targetScroll = this.animatedScroll = this.actualScroll),
            this.options.wrapper.addEventListener(`scroll`, this.onNativeScroll, !1),
            this.options.wrapper.addEventListener(`scrollend`, this.onScrollEnd, { capture: !0 }),
            this.options.anchors &&
              this.options.wrapper === l &&
              this.options.wrapper.addEventListener(`click`, this.onClick, !1),
            this.options.wrapper.addEventListener(`pointerdown`, this.onPointerDown, !1),
            (this.virtualScroll = new nn(n, { touchMultiplier: m, wheelMultiplier: h })),
            this.virtualScroll.on(`scroll`, this.onVirtualScroll),
            this.options.autoToggle &&
              this.rootElement.addEventListener(`transitionend`, this.onTransitionEnd, {
                passive: !0,
              }),
            this.options.autoRaf && (this.__rafID = requestAnimationFrame(this.raf)));
        }
        destroy() {
          (this.emitter.destroy(),
            this.options.wrapper.removeEventListener(`scroll`, this.onNativeScroll, !1),
            this.options.wrapper.removeEventListener(`scrollend`, this.onScrollEnd, {
              capture: !0,
            }),
            this.options.wrapper.removeEventListener(`pointerdown`, this.onPointerDown, !1),
            this.options.anchors &&
              this.options.wrapper === l &&
              this.options.wrapper.removeEventListener(`click`, this.onClick, !1),
            this.virtualScroll.destroy(),
            this.dimensions.destroy(),
            this.cleanUpClassName(),
            this.__rafID && cancelAnimationFrame(this.__rafID));
        }
        on(e, t) {
          return this.emitter.on(e, t);
        }
        off(e, t) {
          return this.emitter.off(e, t);
        }
        onScrollEnd = (e) => {
          e instanceof CustomEvent ||
            ((this.isScrolling === `smooth` || this.isScrolling === !1) && e.stopPropagation());
        };
        dispatchScrollendEvent = () => {
          this.options.wrapper.dispatchEvent(
            new CustomEvent(`scrollend`, {
              bubbles: this.options.wrapper === l,
              detail: { lenisScrollEnd: !0 },
            })
          );
        };
        onTransitionEnd = (e) => {
          if (e.propertyName.includes(`overflow`)) {
            let e = this.isHorizontal ? `overflow-x` : `overflow-y`,
              t = getComputedStyle(this.rootElement)[e];
            [`hidden`, `clip`].includes(t) ? this.internalStop() : this.internalStart();
          }
        };
        setScroll(e) {
          this.isHorizontal
            ? this.options.wrapper.scrollTo({ left: e, behavior: `instant` })
            : this.options.wrapper.scrollTo({ top: e, behavior: `instant` });
        }
        onClick = (e) => {
          let t = e
            .composedPath()
            .find(
              (e) =>
                e instanceof HTMLAnchorElement &&
                (e.getAttribute(`href`)?.startsWith(`#`) ||
                  e.getAttribute(`href`)?.startsWith(`/#`) ||
                  e.getAttribute(`href`)?.startsWith(`./#`))
            );
          if (t) {
            let e = t.getAttribute(`href`);
            if (e) {
              let t =
                  typeof this.options.anchors == `object` && this.options.anchors
                    ? this.options.anchors
                    : void 0,
                n = `#${e.split(`#`)[1]}`;
              ([`#`, `/#`, `./#`, `#top`, `/#top`, `./#top`].includes(e) && (n = 0),
                this.scrollTo(n, t));
            }
          }
        };
        onPointerDown = (e) => {
          e.button === 1 && this.reset();
        };
        onVirtualScroll = (e) => {
          if (
            typeof this.options.virtualScroll == `function` &&
            this.options.virtualScroll(e) === !1
          )
            return;
          let { deltaX: t, deltaY: n, event: r } = e;
          if (
            (this.emitter.emit(`virtual-scroll`, { deltaX: t, deltaY: n, event: r }),
            r.ctrlKey || r.lenisStopPropagation)
          )
            return;
          let i = r.type.includes(`touch`),
            a = r.type.includes(`wheel`);
          this.isTouching = r.type === `touchstart` || r.type === `touchmove`;
          let o = t === 0 && n === 0;
          if (
            this.options.syncTouch &&
            i &&
            r.type === `touchstart` &&
            o &&
            !this.isStopped &&
            !this.isLocked
          ) {
            this.reset();
            return;
          }
          let s =
            (this.options.gestureOrientation === `vertical` && n === 0) ||
            (this.options.gestureOrientation === `horizontal` && t === 0);
          if (o || s) return;
          let c = r.composedPath();
          c = c.slice(0, c.indexOf(this.rootElement));
          let u = this.options.prevent;
          if (
            c.find(
              (e) =>
                e instanceof HTMLElement &&
                ((typeof u == `function` && u?.(e)) ||
                  e.hasAttribute?.(`data-lenis-prevent`) ||
                  (i && e.hasAttribute?.(`data-lenis-prevent-touch`)) ||
                  (a && e.hasAttribute?.(`data-lenis-prevent-wheel`)) ||
                  (this.options.allowNestedScroll &&
                    this.checkNestedScroll(e, { deltaX: t, deltaY: n })))
            )
          )
            return;
          if (this.isStopped || this.isLocked) {
            r.cancelable && r.preventDefault();
            return;
          }
          if (!((this.options.syncTouch && i) || (this.options.smoothWheel && a))) {
            ((this.isScrolling = `native`), this.animate.stop(), (r.lenisStopPropagation = !0));
            return;
          }
          let d = n;
          (this.options.gestureOrientation === `both`
            ? (d = Math.abs(n) > Math.abs(t) ? n : t)
            : this.options.gestureOrientation === `horizontal` && (d = t),
            (!this.options.overscroll ||
              this.options.infinite ||
              (this.options.wrapper !== l &&
                this.limit > 0 &&
                ((this.animatedScroll > 0 && this.animatedScroll < this.limit) ||
                  (this.animatedScroll === 0 && n > 0) ||
                  (this.animatedScroll === this.limit && n < 0)))) &&
              (r.lenisStopPropagation = !0),
            r.cancelable && r.preventDefault());
          let f = i && this.options.syncTouch,
            p = i && r.type === `touchend`;
          (p &&
            (d =
              Math.sign(this.velocity) *
              Math.abs(this.velocity) ** +this.options.touchInertiaExponent),
            this.scrollTo(this.targetScroll + d, {
              programmatic: !1,
              ...(f
                ? { lerp: p ? this.options.syncTouchLerp : 1 }
                : {
                    lerp: this.options.lerp,
                    duration: this.options.duration,
                    easing: this.options.easing,
                  }),
            }));
        };
        resize() {
          (this.dimensions.resize(),
            (this.animatedScroll = this.targetScroll = this.actualScroll),
            this.emit());
        }
        emit() {
          this.emitter.emit(`scroll`, this);
        }
        onNativeScroll = () => {
          if (
            (this._resetVelocityTimeout !== null &&
              (clearTimeout(this._resetVelocityTimeout), (this._resetVelocityTimeout = null)),
            this._preventNextNativeScrollEvent)
          ) {
            this._preventNextNativeScrollEvent = !1;
            return;
          }
          if (this.isScrolling === !1 || this.isScrolling === `native`) {
            let e = this.animatedScroll;
            ((this.animatedScroll = this.targetScroll = this.actualScroll),
              (this.lastVelocity = this.velocity),
              (this.velocity = this.animatedScroll - e),
              (this.direction = Math.sign(this.animatedScroll - e)),
              this.isStopped || (this.isScrolling = `native`),
              this.emit(),
              this.velocity !== 0 &&
                (this._resetVelocityTimeout = setTimeout(() => {
                  ((this.lastVelocity = this.velocity),
                    (this.velocity = 0),
                    (this.isScrolling = !1),
                    this.emit());
                }, 400)));
          }
        };
        reset() {
          ((this.isLocked = !1),
            (this.isScrolling = !1),
            (this.animatedScroll = this.targetScroll = this.actualScroll),
            (this.lastVelocity = this.velocity = 0),
            this.animate.stop());
        }
        start() {
          if (this.isStopped) {
            if (this.options.autoToggle) {
              this.rootElement.style.removeProperty(`overflow`);
              return;
            }
            this.internalStart();
          }
        }
        internalStart() {
          this.isStopped && (this.reset(), (this.isStopped = !1), this.emit());
        }
        stop() {
          if (!this.isStopped) {
            if (this.options.autoToggle) {
              this.rootElement.style.setProperty(`overflow`, `clip`);
              return;
            }
            this.internalStop();
          }
        }
        internalStop() {
          this.isStopped || (this.reset(), (this.isStopped = !0), this.emit());
        }
        raf = (e) => {
          let t = e - (this.time || e);
          ((this.time = e),
            this.animate.advance(t * 0.001),
            this.options.autoRaf && (this.__rafID = requestAnimationFrame(this.raf)));
        };
        scrollTo(
          e,
          {
            offset: t = 0,
            immediate: n = !1,
            lock: r = !1,
            duration: i = this.options.duration,
            easing: a = this.options.easing,
            lerp: o = this.options.lerp,
            onStart: s,
            onComplete: c,
            force: u = !1,
            programmatic: d = !0,
            userData: f,
          } = {}
        ) {
          if (!((this.isStopped || this.isLocked) && !u)) {
            if (typeof e == `string` && [`top`, `left`, `start`].includes(e)) e = 0;
            else if (typeof e == `string` && [`bottom`, `right`, `end`].includes(e)) e = this.limit;
            else {
              let n;
              if (
                (typeof e == `string`
                  ? (n = document.querySelector(e))
                  : e instanceof HTMLElement && e?.nodeType && (n = e),
                n)
              ) {
                if (this.options.wrapper !== l) {
                  let e = this.rootElement.getBoundingClientRect();
                  t -= this.isHorizontal ? e.left : e.top;
                }
                let r = n.getBoundingClientRect();
                e = (this.isHorizontal ? r.left : r.top) + this.animatedScroll;
              }
            }
            if (typeof e == `number`) {
              if (((e += t), (e = Math.round(e)), this.options.infinite)) {
                if (d) {
                  this.targetScroll = this.animatedScroll = this.scroll;
                  let t = e - this.animatedScroll;
                  t > this.limit / 2 ? (e -= this.limit) : t < -this.limit / 2 && (e += this.limit);
                }
              } else e = Kt(0, e, this.limit);
              if (e === this.targetScroll) {
                (s?.(this), c?.(this));
                return;
              }
              if (((this.userData = f ?? {}), n)) {
                ((this.animatedScroll = this.targetScroll = e),
                  this.setScroll(this.scroll),
                  this.reset(),
                  this.preventNextNativeScrollEvent(),
                  this.emit(),
                  c?.(this),
                  (this.userData = {}),
                  requestAnimationFrame(() => {
                    this.dispatchScrollendEvent();
                  }));
                return;
              }
              (d || (this.targetScroll = e),
                typeof i == `number` && typeof a != `function`
                  ? (a = rn)
                  : typeof a == `function` && typeof i != `number` && (i = 1),
                this.animate.fromTo(this.animatedScroll, e, {
                  duration: i,
                  easing: a,
                  lerp: o,
                  onStart: () => {
                    (r && (this.isLocked = !0), (this.isScrolling = `smooth`), s?.(this));
                  },
                  onUpdate: (e, t) => {
                    ((this.isScrolling = `smooth`),
                      (this.lastVelocity = this.velocity),
                      (this.velocity = e - this.animatedScroll),
                      (this.direction = Math.sign(this.velocity)),
                      (this.animatedScroll = e),
                      this.setScroll(this.scroll),
                      d && (this.targetScroll = e),
                      t || this.emit(),
                      t &&
                        (this.reset(),
                        this.emit(),
                        c?.(this),
                        (this.userData = {}),
                        requestAnimationFrame(() => {
                          this.dispatchScrollendEvent();
                        }),
                        this.preventNextNativeScrollEvent()));
                  },
                }));
            }
          }
        }
        preventNextNativeScrollEvent() {
          ((this._preventNextNativeScrollEvent = !0),
            requestAnimationFrame(() => {
              this._preventNextNativeScrollEvent = !1;
            }));
        }
        checkNestedScroll(e, { deltaX: t, deltaY: n }) {
          let r = Date.now(),
            i = (e._lenis ??= {}),
            a,
            o,
            s,
            c,
            u,
            d,
            f,
            p,
            m = this.options.gestureOrientation;
          if (r - (i.time ?? 0) > 2e3) {
            i.time = Date.now();
            let t = l.getComputedStyle(e);
            i.computedStyle = t;
            let n = t.overflowX,
              r = t.overflowY;
            if (
              ((a = [`auto`, `overlay`, `scroll`].includes(n)),
              (o = [`auto`, `overlay`, `scroll`].includes(r)),
              (i.hasOverflowX = a),
              (i.hasOverflowY = o),
              (!a && !o) || (m === `vertical` && !o) || (m === `horizontal` && !a))
            )
              return !1;
            ((u = e.scrollWidth),
              (d = e.scrollHeight),
              (f = e.clientWidth),
              (p = e.clientHeight),
              (s = u > f),
              (c = d > p),
              (i.isScrollableX = s),
              (i.isScrollableY = c),
              (i.scrollWidth = u),
              (i.scrollHeight = d),
              (i.clientWidth = f),
              (i.clientHeight = p));
          } else
            ((s = i.isScrollableX),
              (c = i.isScrollableY),
              (a = i.hasOverflowX),
              (o = i.hasOverflowY),
              (u = i.scrollWidth),
              (d = i.scrollHeight),
              (f = i.clientWidth),
              (p = i.clientHeight));
          if (
            (!a && !o) ||
            (!s && !c) ||
            (m === `vertical` && (!o || !c)) ||
            (m === `horizontal` && (!a || !s))
          )
            return !1;
          let h;
          if (m === `horizontal`) h = `x`;
          else if (m === `vertical`) h = `y`;
          else {
            let e = t !== 0,
              r = n !== 0;
            (e && a && s && (h = `x`), r && o && c && (h = `y`));
          }
          if (!h) return !1;
          let g, _, v, y, b;
          if (h === `x`) ((g = e.scrollLeft), (_ = u - f), (v = t), (y = a), (b = s));
          else if (h === `y`) ((g = e.scrollTop), (_ = d - p), (v = n), (y = o), (b = c));
          else return !1;
          return (v > 0 ? g < _ : g > 0) && y && b;
        }
        get rootElement() {
          return this.options.wrapper === l ? document.documentElement : this.options.wrapper;
        }
        get limit() {
          return this.options.__experimental__naiveDimensions
            ? this.isHorizontal
              ? this.rootElement.scrollWidth - this.rootElement.clientWidth
              : this.rootElement.scrollHeight - this.rootElement.clientHeight
            : this.dimensions.limit[this.isHorizontal ? `x` : `y`];
        }
        get isHorizontal() {
          return this.options.orientation === `horizontal`;
        }
        get actualScroll() {
          let e = this.options.wrapper;
          return this.isHorizontal ? (e.scrollX ?? e.scrollLeft) : (e.scrollY ?? e.scrollTop);
        }
        get scroll() {
          return this.options.infinite ? Yt(this.animatedScroll, this.limit) : this.animatedScroll;
        }
        get progress() {
          return this.limit === 0 ? 1 : this.scroll / this.limit;
        }
        get isScrolling() {
          return this._isScrolling;
        }
        set isScrolling(e) {
          this._isScrolling !== e && ((this._isScrolling = e), this.updateClassName());
        }
        get isStopped() {
          return this._isStopped;
        }
        set isStopped(e) {
          this._isStopped !== e && ((this._isStopped = e), this.updateClassName());
        }
        get isLocked() {
          return this._isLocked;
        }
        set isLocked(e) {
          this._isLocked !== e && ((this._isLocked = e), this.updateClassName());
        }
        get isSmooth() {
          return this.isScrolling === `smooth`;
        }
        get className() {
          let e = `lenis`;
          return (
            this.options.autoToggle && (e += ` lenis-autoToggle`),
            this.isStopped && (e += ` lenis-stopped`),
            this.isLocked && (e += ` lenis-locked`),
            this.isScrolling && (e += ` lenis-scrolling`),
            this.isScrolling === `smooth` && (e += ` lenis-smooth`),
            e
          );
        }
        updateClassName() {
          (this.cleanUpClassName(),
            (this.rootElement.className =
              `${this.rootElement.className} ${this.className}`.trim()));
        }
        cleanUpClassName() {
          this.rootElement.className = this.rootElement.className
            .replace(/lenis(-\w+)?/g, ``)
            .trim();
        }
      }));
  }),
  sn = e(() => {
    (on(), on());
  });
function cn(e) {
  let {
    enabled: t = !0,
    smoothness: n = 1.1,
    speed: r = 1,
    easing: i = `gentle`,
    smoothTouch: a = !1,
  } = e;
  return (
    p(() => {
      if (
        !t ||
        O.current() === O.canvas ||
        l === void 0 ||
        l.matchMedia(`(prefers-reduced-motion: reduce)`).matches
      )
        return;
      let e = new an({
          duration: n,
          easing: ln[i] ?? ln.gentle,
          wheelMultiplier: r,
          smoothWheel: !0,
          syncTouch: a,
        }),
        o = 0,
        s = (t) => {
          (e.raf(t), (o = requestAnimationFrame(s)));
        };
      return (
        (o = requestAnimationFrame(s)),
        () => {
          (cancelAnimationFrame(o), e.destroy());
        }
      );
    }, [t, n, r, i, a]),
    O.current() === O.canvas
      ? x(`div`, {
          style: {
            display: `flex`,
            alignItems: `center`,
            justifyContent: `center`,
            width: `100%`,
            height: `100%`,
            minWidth: 150,
            minHeight: 24,
            borderRadius: 6,
            background: `rgba(26, 26, 26, 0.06)`,
            color: `rgba(26, 26, 26, 0.6)`,
            fontSize: 11,
            fontFamily: `Inter, sans-serif`,
            whiteSpace: `nowrap`,
            padding: `2px 10px`,
            gap: 4,
          },
          children: t ? `Smooth scroll \xb7 ${n.toFixed(1)}s \xb7 ${i}` : `Smooth scroll off`,
        })
      : null
  );
}
var ln,
  un = e(() => {
    (u(),
      m(),
      n(),
      sn(),
      R(),
      (ln = {
        gentle: (e) => Math.min(1, 1.001 - 2 ** (-10 * e)),
        balanced: (e) => 1 - (1 - e) ** 3,
        snappy: (e) => 1 - (1 - e) ** 2,
      }),
      j(cn, {
        enabled: { type: P.Boolean, title: `Enabled`, defaultValue: !0 },
        smoothness: {
          type: P.Number,
          title: `Smoothness`,
          min: 0.5,
          max: 2.5,
          step: 0.1,
          defaultValue: 1.1,
          description: `Scroll settle time in seconds. Higher = floatier.`,
        },
        speed: {
          type: P.Number,
          title: `Speed`,
          min: 0.5,
          max: 2,
          step: 0.1,
          defaultValue: 1,
          description: `Wheel speed multiplier. 1 = natural distance.`,
        },
        easing: {
          type: P.Enum,
          title: `Easing`,
          options: [`gentle`, `balanced`, `snappy`],
          optionTitles: [`Gentle`, `Balanced`, `Snappy`],
          defaultValue: `gentle`,
          description: `Gentle drifts to a stop, Snappy settles quickly. Balanced sits in between.`,
        },
        smoothTouch: {
          type: P.Boolean,
          title: `Touch`,
          enabledTitle: `Smooth`,
          disabledTitle: `Native`,
          defaultValue: !1,
          description: `Keep Native unless you have a strong reason: phones expect native scrolling.`,
        },
      }));
  }),
  dn,
  fn,
  pn,
  mn,
  hn,
  gn,
  _n,
  vn,
  yn,
  bn,
  J,
  xn,
  Sn,
  Cn,
  wn,
  Tn,
  En,
  Dn,
  On,
  kn,
  An,
  jn,
  Y,
  Mn = e(() => {
    (m(),
      R(),
      E(),
      n(),
      Fe(),
      Ye(),
      mt(),
      Ut(),
      st(),
      Gt(),
      un(),
      Le(),
      Ve(),
      et(),
      Ge(),
      tt(),
      dt(),
      ut(),
      Xe(),
      ft(),
      (dn = A(cn)),
      (fn = A(Wt)),
      (pn = A(Ze)),
      (mn = A(ct)),
      (hn = A(Ie)),
      (gn = A(B)),
      (_n = A(K)),
      (vn = {
        gVbhGnfCS: `(min-width: 1200px)`,
        TUuISfGO3: `(max-width: 809.98px)`,
        XAnxuXDKT: `(min-width: 810px) and (max-width: 1199.98px)`,
      }),
      (yn = `framer-o5Pgu`),
      (bn = {
        gVbhGnfCS: `framer-v-mbqfzt`,
        TUuISfGO3: `framer-v-1nmsezv`,
        XAnxuXDKT: `framer-v-rt2ggb`,
      }),
      (J = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (xn = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0.98,
        skewX: 0,
        skewY: 0,
        transition: { delay: 0, duration: 0.12, ease: [0.77, 0, 0.175, 1], type: `tween` },
      }),
      (Sn = {
        TUuISfGO3: [
          `.framer-o5Pgu .framer-1x7jrt7-container { height: auto; left: 50%; transform: translateX(-50%); z-index: 10; }`,
          `.framer-o5Pgu .framer-wfby3i { padding: 0px 20px 40px 20px; }`,
          `.framer-o5Pgu .framer-bsewug { padding: 80px 20px 40px 20px; }`,
          `.framer-o5Pgu .framer-be8c8e { left: calc(-25.14285714285712% - 40px / 2); top: calc(9.8199672667758% - 40px / 2); }`,
          `.framer-o5Pgu .framer-10e5qqy { left: calc(122.00000000000001% - 35px / 2); right: unset; top: calc(56.95581014729954% - 35px / 2); }`,
          `.framer-o5Pgu .framer-4c36q8-container { bottom: 284px; height: 112px; left: unset; right: 118px; top: unset; width: 112px; }`,
          `.framer-o5Pgu .framer-3rsc3v { left: calc(12.571428571428594% - 108px / 2); top: calc(107.69230769230771% - 191px / 2); }`,
          `.framer-o5Pgu .framer-1vlvxam { left: calc(149.14285714285717% - 480px / 2); top: calc(28.47790507364978% - 241px / 2); }`,
          `.framer-o5Pgu .framer-1vbucwe { left: calc(151.14285714285717% - 169px / 2); top: calc(88.70703764320787% - 169px / 2); }`,
          `.framer-o5Pgu .framer-3cqk87 { padding: 40px 0px 40px 0px; }`,
          `.framer-o5Pgu .framer-wfmb3u { gap: 40px 91px; }`,
          `.framer-o5Pgu .framer-h8m1d7 { gap: 8px; min-width: 600px; }`,
        ],
        XAnxuXDKT: [
          `.framer-o5Pgu .framer-1x7jrt7-container { height: auto; left: 50%; transform: translateX(-50%); }`,
          `.framer-o5Pgu .framer-be8c8e { left: calc(10.649350649350671% - 40px / 2); top: calc(28.57142857142859% - 40px / 2); }`,
          `.framer-o5Pgu .framer-10e5qqy { left: calc(78.70129870129873% - 35px / 2); right: unset; top: calc(39.408866995073915% - 35px / 2); }`,
          `.framer-o5Pgu .framer-4c36q8-container { height: 110px; left: calc(52.467532467532486% - 108px / 2); top: calc(20.492610837438445% - 110px / 2); }`,
          `.framer-o5Pgu .framer-3rsc3v { left: calc(21.29870129870132% - 108px / 2); top: calc(103.05418719211825% - 191px / 2); }`,
          `.framer-o5Pgu .framer-1vlvxam { left: calc(97.92207792207795% - 480px / 2); }`,
          `.framer-o5Pgu .framer-1vbucwe { left: calc(102.987012987013% - 169px / 2); top: calc(85.51724137931038% - 169px / 2); }`,
          `.framer-o5Pgu .framer-wfmb3u { gap: 88px 48px; }`,
        ],
      }),
      (Cn = Object.keys(Sn)),
      (wn = { TUuISfGO3: `.framer-1nmsezv-override`, XAnxuXDKT: `.framer-rt2ggb-override` }),
      (Tn = [
        `.framer-o5Pgu.framer-gokjzw, .framer-o5Pgu .framer-gokjzw { display: block; }`,
        `.framer-o5Pgu.framer-mbqfzt { align-content: center; align-items: center; background-color: var(--token-ad953c19-bbb4-40a5-8aed-b2cd2e6b2fff, #fafafa); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-o5Pgu .framer-thqd4t-container { flex: none; height: 24px; left: 0px; order: -1000; position: absolute; top: 0px; width: 150px; z-index: 0; }`,
        `.framer-o5Pgu .framer-1agmv5w-container { flex: none; height: 24px; left: 0px; order: -999; position: absolute; top: 30px; width: 150px; z-index: 0; }`,
        `.framer-o5Pgu .framer-1fd03jg { flex: none; height: 80px; order: -998; position: relative; width: 100%; }`,
        `.framer-o5Pgu .framer-1x7jrt7-container { flex: none; height: 80px; left: 0px; order: -997; position: var(--framer-canvas-fixed-position, fixed); top: 0px; width: 100%; z-index: 4; }`,
        `.framer-o5Pgu .framer-1v21nn6 { background: transparent; flex-grow: 1; height: 0px; margin: 0px; margin-bottom: -0px; position: relative; width: 0px; }`,
        `.framer-o5Pgu .framer-wfby3i { align-content: center; align-items: center; background-color: var(--token-5c4fd260-69af-4371-a75d-0d529cdebf78, #fafaf9); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; order: 1005; overflow: visible; padding: 0px 20px 60px 20px; position: relative; width: 100%; }`,
        `.framer-o5Pgu .framer-bsewug { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1200px; overflow: visible; padding: 256px 20px 80px 20px; position: relative; width: 100%; }`,
        `.framer-o5Pgu .framer-v0kfti { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; max-width: 780px; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-o5Pgu .framer-xpgonk { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-o5Pgu .framer-h5qq3n, .framer-o5Pgu .framer-1mansfg { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-o5Pgu .framer-1ll4tkn-container { flex: none; height: 40px; position: relative; width: auto; }`,
        `.framer-o5Pgu .framer-be8c8e { -webkit-filter: blur(5px); background-color: var(--token-be006a78-5632-45ea-87d3-299703b9bf1a); filter: blur(5px); flex: none; height: 40px; left: calc(14.31034482758623% - 40px / 2); overflow: visible; position: absolute; top: calc(32.432432432432456% - 40px / 2); width: 40px; z-index: 1; }`,
        `.framer-o5Pgu .framer-10e5qqy { -webkit-filter: blur(4px); background-color: var(--token-69d545bf-0704-4fd5-a147-0183d12a6f9e); border-bottom-left-radius: 100px; border-bottom-right-radius: 100px; border-top-left-radius: 100px; border-top-right-radius: 100px; filter: blur(4px); flex: none; height: 35px; overflow: visible; position: absolute; right: 364px; top: 174px; width: 35px; z-index: 1; }`,
        `.framer-o5Pgu .framer-4c36q8-container { flex: none; height: 108px; left: calc(49.05172413793106% - 108px / 2); position: absolute; top: calc(20.077220077220097% - 108px / 2); width: 108px; z-index: 1; }`,
        `.framer-o5Pgu .framer-3rsc3v { flex: none; height: 191px; left: calc(14.137931034482781% - 108px / 2); overflow: visible; position: absolute; top: calc(101.73745173745176% - 191px / 2); width: 108px; z-index: 1; }`,
        `.framer-o5Pgu .framer-1vlvxam { flex: none; height: 241px; left: calc(88.79310344827589% - 480px / 2); position: absolute; top: calc(28.57142857142859% - 241px / 2); width: 480px; z-index: 1; }`,
        `.framer-o5Pgu .framer-1vbucwe { flex: none; height: 169px; left: calc(93.96551724137933% - 169px / 2); position: absolute; top: calc(85.52123552123554% - 169px / 2); width: 169px; z-index: 1; }`,
        `.framer-o5Pgu .framer-3cqk87 { --border-bottom-width: 1px; --border-color: #eeebe7; --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; -webkit-backdrop-filter: blur(20px); align-content: flex-start; align-items: flex-start; backdrop-filter: blur(20px); background-color: var(--token-8a0a33e4-6377-48d9-a62d-3f5c565da111); border-bottom-left-radius: 24px; border-bottom-right-radius: 24px; border-top-left-radius: 24px; border-top-right-radius: 24px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; max-width: 1200px; overflow: visible; padding: 40px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-o5Pgu .framer-1lo7qgk { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: center; max-width: 1240px; overflow: visible; padding: 0px 20px 0px 20px; position: relative; width: 100%; }`,
        `.framer-o5Pgu .framer-wfmb3u { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: wrap; gap: 91px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-o5Pgu .framer-h8m1d7 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-o5Pgu .framer-1jan1sj { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
        `.framer-o5Pgu .framer-1hhifmf { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 5.481552600860596px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-o5Pgu .framer-jr78zu { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-o5Pgu .framer-vzkls0 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-o5Pgu .framer-1xp3ryk { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 5.481552600860596px; height: min-content; justify-content: flex-start; min-height: 21px; min-width: 9px; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-o5Pgu .framer-u0j8f { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-o5Pgu .framer-y3u708-container, .framer-o5Pgu .framer-862dum-container, .framer-o5Pgu .framer-gaidr3-container, .framer-o5Pgu .framer-11is194-container { flex: none; height: 44px; position: relative; width: 44px; }`,
        `.framer-o5Pgu .framer-fkh1zs, .framer-o5Pgu .framer-njlwpi, .framer-o5Pgu .framer-15vkrvk { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-o5Pgu .framer-1mt8x2l, .framer-o5Pgu .framer-19e8u99, .framer-o5Pgu .framer-318oz4, .framer-o5Pgu .framer-2lelxh, .framer-o5Pgu .framer-fikqx6, .framer-o5Pgu .framer-1q10eqk, .framer-o5Pgu .framer-3p4me, .framer-o5Pgu .framer-1fchhzc, .framer-o5Pgu .framer-1bui4fp, .framer-o5Pgu .framer-1p10fjj, .framer-o5Pgu .framer-omgpzt, .framer-o5Pgu .framer-1fc7nbo, .framer-o5Pgu .framer-7seicq, .framer-o5Pgu .framer-20c03l, .framer-o5Pgu .framer-1jihaew, .framer-o5Pgu .framer-dotaj7, .framer-o5Pgu .framer-1wswu3z { --framer-paragraph-spacing: 0px; flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-o5Pgu .framer-raz75f { flex: none; height: 234px; left: calc(15.583333333333355% - 480px / 2); position: absolute; top: calc(90.25423728813561% - 234px / 2); width: 480px; z-index: 0; }`,
        `.framer-o5Pgu .framer-9qbdup-container { bottom: calc(calc(100% - min(var(--framer-viewport-height, 100%), 100%)) + 66px); flex: none; height: 38px; order: 1006; position: var(--framer-canvas-fixed-position, fixed); right: 20px; width: 140px; will-change: var(--framer-will-change-effect-override, transform); z-index: 10; }`,
        `[data-layout-template="true"] > #overlay { margin-bottom: -0px; }`,
        ...nt,
        ...rt,
        ...Re,
        ...He,
        ...Ke,
        `.framer-o5Pgu[data-border="true"]::after, .framer-o5Pgu [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (En = {
        gVbhGnfCS: `(min-width: 1200px)`,
        TUuISfGO3: `(max-width: 809.98px)`,
        XAnxuXDKT: `(min-width: 810px) and (max-width: 1199.98px)`,
      }),
      (Dn = { Desktop: `gVbhGnfCS`, Phone: `TUuISfGO3`, Tablet: `XAnxuXDKT` }),
      (On = ({ value: e }) =>
        oe()
          ? null
          : x(`style`, { dangerouslySetInnerHTML: { __html: e }, "data-framer-html-style": `` })),
      (kn = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Dn[r.variant] ?? r.variant ?? `gVbhGnfCS`,
      })),
      (An = y(function (e, t) {
        let n = C(null),
          i = t ?? n,
          a = r(),
          { activeLocale: s, setLocale: c } = se(),
          { style: l, className: u, layoutId: d, variant: f, children: p, ...m } = kn(e),
          [h, g] = me(f, vn, !1),
          _ = N(yn, ot, $e, Be, We, Je);
        return (
          Pe({}),
          x(Te.Provider, {
            value: {
              activeVariantId: h,
              humanReadableVariantMap: Dn,
              isLayoutTemplate: !0,
              primaryVariantId: `gVbhGnfCS`,
              variantClassNames: bn,
            },
            children: S(ie, {
              id: d ?? a,
              children: [
                x(On, {
                  value: `:root body { background: var(--token-ad953c19-bbb4-40a5-8aed-b2cd2e6b2fff, rgb(250, 250, 250)); }`,
                }),
                S(w.div, {
                  ...m,
                  className: N(_, `framer-mbqfzt`, u),
                  "data-layout-template": !0,
                  ref: i,
                  style: { ...l },
                  children: [
                    x(I, {
                      children: x(L, {
                        className: `framer-thqd4t-container`,
                        "data-code-component-plugin-id": `api`,
                        "data-framer-name": `Smooth Scroll`,
                        isAuthoredByUser: !0,
                        name: `Smooth Scroll`,
                        nodeId: `mK1TjFcm6`,
                        scopeId: `wKEDe1y3z`,
                        children: x(cn, {
                          easing: `gentle`,
                          enabled: !0,
                          height: `100%`,
                          id: `mK1TjFcm6`,
                          layoutId: `mK1TjFcm6`,
                          name: `Smooth Scroll`,
                          smoothness: 1.4,
                          smoothTouch: !1,
                          speed: 1,
                          style: { height: `100%`, width: `100%` },
                          width: `100%`,
                        }),
                      }),
                    }),
                    x(I, {
                      children: x(L, {
                        className: `framer-1agmv5w-container`,
                        "data-code-component-plugin-id": `api`,
                        "data-framer-name": `SEO Schema`,
                        isAuthoredByUser: !0,
                        name: `SEO Schema`,
                        nodeId: `qtSybP_cg`,
                        scopeId: `wKEDe1y3z`,
                        children: x(Wt, {
                          brand: `Sunbeam`,
                          height: `100%`,
                          id: `qtSybP_cg`,
                          lang: `en`,
                          layoutId: `qtSybP_cg`,
                          name: `SEO Schema`,
                          style: { height: `100%`, width: `100%` },
                          width: `100%`,
                        }),
                      }),
                    }),
                    x(w.div, { className: `framer-1fd03jg`, "data-framer-name": `nav spacer` }),
                    x(I, {
                      height: 80,
                      width: `100vw`,
                      y: 0,
                      children: x(Me, {
                        breakpoint: h,
                        overrides: {
                          TUuISfGO3: { "data-framer-layout-hint-center-x": !0 },
                          XAnxuXDKT: { "data-framer-layout-hint-center-x": !0 },
                        },
                        children: x(L, {
                          className: `framer-1x7jrt7-container`,
                          layoutScroll: !0,
                          nodeId: `LVkOfA_LA`,
                          scopeId: `wKEDe1y3z`,
                          children: x(Me, {
                            breakpoint: h,
                            overrides: {
                              TUuISfGO3: { style: { width: `100%` }, variant: J(`FaYE3hdxU`) },
                              XAnxuXDKT: { style: { width: `100%` }, variant: J(`FaYE3hdxU`) },
                            },
                            children: x(Ze, {
                              height: `100%`,
                              id: `LVkOfA_LA`,
                              layoutId: `LVkOfA_LA`,
                              style: { height: `100%`, width: `100%` },
                              variant: J(`bgqeIAinJ`),
                              width: `100%`,
                            }),
                          }),
                        }),
                      }),
                    }),
                    p,
                    x(`div`, { className: `framer-1v21nn6` }),
                    S(w.footer, {
                      className: `framer-wfby3i`,
                      "data-framer-name": `Footer`,
                      children: [
                        S(`div`, {
                          className: `framer-bsewug`,
                          "data-framer-name": `CTA`,
                          children: [
                            S(`div`, {
                              className: `framer-v0kfti`,
                              "data-framer-name": `cta`,
                              children: [
                                S(`div`, {
                                  className: `framer-xpgonk`,
                                  "data-framer-name": `title`,
                                  children: [
                                    x(M, {
                                      __fromCanvasComponent: !0,
                                      children: x(o, {
                                        children: x(`p`, {
                                          className: `framer-styles-preset-g7mdxu`,
                                          "data-styles-preset": `WVI04QE1j`,
                                          dir: `auto`,
                                          style: { "--framer-text-alignment": `start` },
                                          children: `Streamline your business`,
                                        }),
                                      }),
                                      className: `framer-h5qq3n`,
                                      "data-framer-name": `Main title`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    x(M, {
                                      __fromCanvasComponent: !0,
                                      children: x(o, {
                                        children: x(`p`, {
                                          className: `framer-styles-preset-1hssvo3`,
                                          "data-styles-preset": `sOQnSB7a4`,
                                          dir: `auto`,
                                          style: { "--framer-text-alignment": `center` },
                                          children: `Start using Sunbeam today and take your business to the next level.`,
                                        }),
                                      }),
                                      className: `framer-1mansfg`,
                                      "data-framer-name": `Subtitle`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                x(I, {
                                  height: 40,
                                  children: x(L, {
                                    className: `framer-1ll4tkn-container`,
                                    nodeId: `eNUMdJrk_`,
                                    scopeId: `wKEDe1y3z`,
                                    children: x(Me, {
                                      breakpoint: h,
                                      overrides: {
                                        TUuISfGO3: { variant: J(`YdqGT82gG`) },
                                        XAnxuXDKT: { variant: J(`YdqGT82gG`) },
                                      },
                                      children: x(ct, {
                                        height: `100%`,
                                        id: `eNUMdJrk_`,
                                        ksPpwxafP: `Let’s get started`,
                                        layoutId: `eNUMdJrk_`,
                                        style: { height: `100%` },
                                        variant: J(`Ms4ZO64O7`),
                                        width: `100%`,
                                        x3EUmzi84: `https://buy.polar.sh/polar_cl_W1eJc149XD8aDBcd9NYt41qBjPNYlUmk19dcb0WyZvt?product_id=31ff61a4-894d-44a2-b5f5-7abb5bc903bc`,
                                      }),
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            x(w.div, {
                              className: `framer-be8c8e`,
                              "data-framer-name": `pink dot`,
                              style: { rotate: 45 },
                            }),
                            x(`div`, {
                              className: `framer-10e5qqy`,
                              "data-framer-name": `green dot`,
                            }),
                            x(I, {
                              children: x(L, {
                                className: `framer-4c36q8-container`,
                                "data-framer-name": `mr. Green`,
                                isAuthoredByUser: !0,
                                isModuleExternal: !0,
                                name: `mr. Green`,
                                nodeId: `mzUoj1LRq`,
                                scopeId: `wKEDe1y3z`,
                                children: x(Ie, {
                                  height: `100%`,
                                  id: `mzUoj1LRq`,
                                  isForwardsDirection: !0,
                                  layoutId: `mzUoj1LRq`,
                                  loop: !0,
                                  name: `mr. Green`,
                                  pauseOnCanvas: !1,
                                  playing: !0,
                                  poster: `Auto`,
                                  posterProgress: 0,
                                  progress: 0,
                                  speed: 0.5,
                                  srcFile: `../../assets/misc/SbAeiOaPJfsvLwcP6GHKd6AtYIE.json`,
                                  srcType: `Upload`,
                                  srcUrl: `https://misc.framerstatic.com/lottie/logo.json`,
                                  style: { height: `100%`, width: `100%` },
                                  width: `100%`,
                                }),
                              }),
                            }),
                            x(be, {
                              background: {
                                alt: `Violet smiley mascot illustration`,
                                fit: `fill`,
                                intrinsicHeight: 190.5,
                                intrinsicWidth: 107.5,
                                pixelHeight: 381,
                                pixelWidth: 215,
                                sizes: `108px`,
                                src: `../../assets/images/QD2NkGq2ReBFZuKx3auIinfobU.png`,
                              },
                              className: `framer-3rsc3v`,
                              "data-framer-name": `mr. Violet`,
                            }),
                            x(be, {
                              background: {
                                alt: `Soft cloud illustration`,
                                fit: `fit`,
                                pixelHeight: 953,
                                pixelWidth: 1915,
                                positionX: `center`,
                                positionY: `center`,
                                sizes: `480px`,
                                src: `../../assets/images/ai0VvHqHujcuSlk64cKXqCk9oIU.png?width=1915&height=953`,
                                srcSet: `../../assets/images/ai0VvHqHujcuSlk64cKXqCk9oIU.png 512w,../../assets/images/ai0VvHqHujcuSlk64cKXqCk9oIU.png?scale-down-to=1024&width=1915&height=953 1024w,../../assets/images/ai0VvHqHujcuSlk64cKXqCk9oIU.png?width=1915&height=953 1915w`,
                              },
                              className: `framer-1vlvxam`,
                              "data-framer-name": `cloud`,
                              style: { rotate: 1 },
                            }),
                            x(be, {
                              background: {
                                alt: `Blue smiley mascot illustration`,
                                fit: `fit`,
                                pixelHeight: 674,
                                pixelWidth: 674,
                                positionX: `center`,
                                positionY: `center`,
                                sizes: `169px`,
                                src: `../../assets/images/h3gaVIQqIusArb6rhZf5RhcLaRc.png?width=674&height=674`,
                                srcSet: `../../assets/images/h3gaVIQqIusArb6rhZf5RhcLaRc.png 512w,../../assets/images/h3gaVIQqIusArb6rhZf5RhcLaRc.png?width=674&height=674 674w`,
                              },
                              className: `framer-1vbucwe`,
                              "data-framer-name": `mr. Blue`,
                            }),
                          ],
                        }),
                        x(`div`, {
                          className: `framer-3cqk87`,
                          "data-border": !0,
                          "data-framer-name": `footer`,
                          children: S(`div`, {
                            className: `framer-1lo7qgk`,
                            "data-framer-name": `wrapper`,
                            children: [
                              S(`div`, {
                                className: `framer-wfmb3u`,
                                "data-framer-name": `container`,
                                children: [
                                  S(`div`, {
                                    className: `framer-h8m1d7`,
                                    "data-framer-name": `clolumn1`,
                                    children: [
                                      x(z, {
                                        href: { webPageId: `augiA20Il` },
                                        motionChild: !0,
                                        nodeId: `ggIMNXBXh`,
                                        openInNewTab: !1,
                                        scopeId: `wKEDe1y3z`,
                                        children: x(w.a, {
                                          className: `framer-1jan1sj framer-gokjzw`,
                                          "data-framer-name": `Name`,
                                          children: x(`div`, {
                                            className: `framer-1hhifmf`,
                                            "data-framer-name": `logo`,
                                            children: x(M, {
                                              __fromCanvasComponent: !0,
                                              children: x(o, {
                                                children: x(`p`, {
                                                  dir: `auto`,
                                                  style: {
                                                    "--font-selector": `RlM7VXJiYW5pc3QtZXh0cmFib2xk`,
                                                    "--framer-font-family": `"Urbanist", "Urbanist Placeholder", sans-serif`,
                                                    "--framer-font-size": `26px`,
                                                    "--framer-font-weight": `800`,
                                                    "--framer-letter-spacing": `-0.03em`,
                                                    "--framer-line-height": `1em`,
                                                    "--framer-text-color": `var(--token-5338dd7f-5820-494b-bf20-db32752d405b)`,
                                                  },
                                                  children: `Sunbeam`,
                                                }),
                                              }),
                                              className: `framer-jr78zu`,
                                              fonts: [`FS;Urbanist-extrabold`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      }),
                                      x(`div`, {
                                        className: `framer-vzkls0`,
                                        "data-framer-name": `logo`,
                                        children: x(`div`, {
                                          className: `framer-1xp3ryk`,
                                          "data-framer-name": `logo`,
                                        }),
                                      }),
                                      S(`div`, {
                                        className: `framer-u0j8f`,
                                        children: [
                                          x(I, {
                                            height: 44,
                                            width: `44px`,
                                            children: x(L, {
                                              className: `framer-y3u708-container`,
                                              nodeId: `L1jqxdPzM`,
                                              scopeId: `wKEDe1y3z`,
                                              children: x(B, {
                                                AUAI6AvMu: lt,
                                                cCS_58cKa: `var(--token-5c4fd260-69af-4371-a75d-0d529cdebf78, rgb(250, 250, 249))`,
                                                height: `100%`,
                                                id: `L1jqxdPzM`,
                                                layoutId: `L1jqxdPzM`,
                                                PJrnIq9fo: `https://apollostudio.design/`,
                                                style: { height: `100%`, width: `100%` },
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                          x(I, {
                                            height: 44,
                                            width: `44px`,
                                            children: x(L, {
                                              className: `framer-862dum-container`,
                                              nodeId: `FNGQhOXSn`,
                                              scopeId: `wKEDe1y3z`,
                                              children: x(B, {
                                                AUAI6AvMu: Qe,
                                                cCS_58cKa: `var(--token-5c4fd260-69af-4371-a75d-0d529cdebf78, rgb(250, 250, 249))`,
                                                height: `100%`,
                                                id: `FNGQhOXSn`,
                                                layoutId: `FNGQhOXSn`,
                                                PJrnIq9fo: `https://apollostudio.design/`,
                                                style: { height: `100%`, width: `100%` },
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                          x(I, {
                                            height: 44,
                                            width: `44px`,
                                            children: x(L, {
                                              className: `framer-gaidr3-container`,
                                              nodeId: `XnUGdDmYH`,
                                              scopeId: `wKEDe1y3z`,
                                              children: x(B, {
                                                AUAI6AvMu: ht,
                                                cCS_58cKa: `var(--token-5c4fd260-69af-4371-a75d-0d529cdebf78, rgb(250, 250, 249))`,
                                                height: `100%`,
                                                id: `XnUGdDmYH`,
                                                layoutId: `XnUGdDmYH`,
                                                PJrnIq9fo: `https://x.com/alexprokhorov`,
                                                style: { height: `100%`, width: `100%` },
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                          x(I, {
                                            height: 44,
                                            width: `44px`,
                                            children: x(L, {
                                              className: `framer-11is194-container`,
                                              nodeId: `kANfLYOaT`,
                                              scopeId: `wKEDe1y3z`,
                                              children: x(B, {
                                                AUAI6AvMu: pt,
                                                cCS_58cKa: `var(--token-5c4fd260-69af-4371-a75d-0d529cdebf78, rgb(250, 250, 249))`,
                                                height: `100%`,
                                                id: `kANfLYOaT`,
                                                layoutId: `kANfLYOaT`,
                                                PJrnIq9fo: `https://www.linkedin.com/in/alexprokhorov/`,
                                                style: { height: `100%`, width: `100%` },
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  S(`div`, {
                                    className: `framer-fkh1zs`,
                                    "data-framer-name": `column2`,
                                    children: [
                                      x(M, {
                                        __fromCanvasComponent: !0,
                                        children: x(o, {
                                          children: x(`p`, {
                                            className: `framer-styles-preset-10zfb4e`,
                                            "data-styles-preset": `eHjgERxAq`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-772868e0-0080-4be7-9fbe-78bfd5e4c3b9, rgb(83, 83, 83))`,
                                            },
                                            children: `Products`,
                                          }),
                                        }),
                                        className: `framer-1mt8x2l`,
                                        "data-framer-name": `Header`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      x(M, {
                                        __fromCanvasComponent: !0,
                                        children: x(o, {
                                          children: x(`p`, {
                                            className: `framer-styles-preset-10zfb4e`,
                                            "data-styles-preset": `eHjgERxAq`,
                                            dir: `auto`,
                                            children: x(z, {
                                              href: { webPageId: `Hq7QJKDtW` },
                                              motionChild: !0,
                                              nodeId: `ltibnjWmP`,
                                              openInNewTab: !1,
                                              relValues: [],
                                              scopeId: `wKEDe1y3z`,
                                              smoothScroll: !1,
                                              children: x(w.a, {
                                                className: `framer-styles-preset-5ymluw`,
                                                "data-styles-preset": `k_uJmxIDA`,
                                                children: `CRM`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-19e8u99`,
                                        "data-framer-name": `Link`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      x(M, {
                                        __fromCanvasComponent: !0,
                                        children: x(o, {
                                          children: x(`p`, {
                                            className: `framer-styles-preset-10zfb4e`,
                                            "data-styles-preset": `eHjgERxAq`,
                                            dir: `auto`,
                                            children: x(z, {
                                              href: { webPageId: `U1S4SuXRY` },
                                              motionChild: !0,
                                              nodeId: `n1hUVs4q3`,
                                              openInNewTab: !1,
                                              relValues: [],
                                              scopeId: `wKEDe1y3z`,
                                              smoothScroll: !1,
                                              children: x(w.a, {
                                                className: `framer-styles-preset-5ymluw`,
                                                "data-styles-preset": `k_uJmxIDA`,
                                                children: `Invoicing`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-318oz4`,
                                        "data-framer-name": `Link`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      x(M, {
                                        __fromCanvasComponent: !0,
                                        children: x(o, {
                                          children: x(`p`, {
                                            className: `framer-styles-preset-10zfb4e`,
                                            "data-styles-preset": `eHjgERxAq`,
                                            dir: `auto`,
                                            children: x(z, {
                                              href: { webPageId: `jVmrxFOsH` },
                                              motionChild: !0,
                                              nodeId: `RPETxB8h2`,
                                              openInNewTab: !1,
                                              relValues: [],
                                              scopeId: `wKEDe1y3z`,
                                              smoothScroll: !1,
                                              children: x(w.a, {
                                                className: `framer-styles-preset-5ymluw`,
                                                "data-styles-preset": `k_uJmxIDA`,
                                                children: `Scheduling`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-2lelxh`,
                                        "data-framer-name": `Link`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      x(M, {
                                        __fromCanvasComponent: !0,
                                        children: x(o, {
                                          children: x(`p`, {
                                            className: `framer-styles-preset-10zfb4e`,
                                            "data-styles-preset": `eHjgERxAq`,
                                            dir: `auto`,
                                            children: x(z, {
                                              href: { webPageId: `o6bjedwqm` },
                                              motionChild: !0,
                                              nodeId: `EIc6lx0Z2`,
                                              openInNewTab: !1,
                                              relValues: [],
                                              scopeId: `wKEDe1y3z`,
                                              smoothScroll: !1,
                                              children: x(w.a, {
                                                className: `framer-styles-preset-5ymluw`,
                                                "data-styles-preset": `k_uJmxIDA`,
                                                children: `Proposals`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-fikqx6`,
                                        "data-framer-name": `Link`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      x(M, {
                                        __fromCanvasComponent: !0,
                                        children: x(o, {
                                          children: x(`p`, {
                                            className: `framer-styles-preset-10zfb4e`,
                                            "data-styles-preset": `eHjgERxAq`,
                                            dir: `auto`,
                                            children: x(z, {
                                              href: { webPageId: `l4RPhYBld` },
                                              motionChild: !0,
                                              nodeId: `WXiM2I5fM`,
                                              openInNewTab: !1,
                                              relValues: [],
                                              scopeId: `wKEDe1y3z`,
                                              smoothScroll: !1,
                                              children: x(w.a, {
                                                className: `framer-styles-preset-5ymluw`,
                                                "data-styles-preset": `k_uJmxIDA`,
                                                children: `Tasks`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-1q10eqk`,
                                        "data-framer-name": `Link`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  S(`div`, {
                                    className: `framer-njlwpi`,
                                    "data-framer-name": `column3`,
                                    children: [
                                      x(M, {
                                        __fromCanvasComponent: !0,
                                        children: x(o, {
                                          children: x(`p`, {
                                            className: `framer-styles-preset-10zfb4e`,
                                            "data-styles-preset": `eHjgERxAq`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-772868e0-0080-4be7-9fbe-78bfd5e4c3b9, rgb(83, 83, 83))`,
                                            },
                                            children: `Company`,
                                          }),
                                        }),
                                        className: `framer-3p4me`,
                                        "data-framer-name": `Header`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      x(M, {
                                        __fromCanvasComponent: !0,
                                        children: x(o, {
                                          children: x(`p`, {
                                            className: `framer-styles-preset-10zfb4e`,
                                            "data-styles-preset": `eHjgERxAq`,
                                            dir: `auto`,
                                            style: { "--framer-text-alignment": `start` },
                                            children: x(z, {
                                              href: { webPageId: `JL52P3UOr` },
                                              motionChild: !0,
                                              nodeId: `qz1Am86LI`,
                                              openInNewTab: !1,
                                              relValues: [],
                                              scopeId: `wKEDe1y3z`,
                                              smoothScroll: !1,
                                              children: x(w.a, {
                                                className: `framer-styles-preset-5ymluw`,
                                                "data-styles-preset": `k_uJmxIDA`,
                                                children: `Case Studies`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-1fchhzc`,
                                        "data-framer-name": `Link`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      x(M, {
                                        __fromCanvasComponent: !0,
                                        children: x(o, {
                                          children: x(`p`, {
                                            className: `framer-styles-preset-10zfb4e`,
                                            "data-styles-preset": `eHjgERxAq`,
                                            dir: `auto`,
                                            children: x(z, {
                                              href: { webPageId: `DS9q6l1vj` },
                                              motionChild: !0,
                                              nodeId: `O0N8CqeFe`,
                                              openInNewTab: !1,
                                              relValues: [],
                                              scopeId: `wKEDe1y3z`,
                                              smoothScroll: !1,
                                              children: x(w.a, {
                                                className: `framer-styles-preset-5ymluw`,
                                                "data-styles-preset": `k_uJmxIDA`,
                                                children: `Pricing`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-1bui4fp`,
                                        "data-framer-name": `Link`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      x(M, {
                                        __fromCanvasComponent: !0,
                                        children: x(o, {
                                          children: x(`p`, {
                                            className: `framer-styles-preset-10zfb4e`,
                                            "data-styles-preset": `eHjgERxAq`,
                                            dir: `auto`,
                                            children: x(z, {
                                              href: { webPageId: `tZFIJK7jE` },
                                              motionChild: !0,
                                              nodeId: `AUnrRYb3h`,
                                              openInNewTab: !1,
                                              relValues: [],
                                              scopeId: `wKEDe1y3z`,
                                              smoothScroll: !1,
                                              children: x(w.a, {
                                                className: `framer-styles-preset-5ymluw`,
                                                "data-styles-preset": `k_uJmxIDA`,
                                                children: `Blog`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-1p10fjj`,
                                        "data-framer-name": `Link`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      x(M, {
                                        __fromCanvasComponent: !0,
                                        children: x(o, {
                                          children: x(`p`, {
                                            className: `framer-styles-preset-10zfb4e`,
                                            "data-styles-preset": `eHjgERxAq`,
                                            dir: `auto`,
                                            children: x(z, {
                                              href: { webPageId: `GihOxexHA` },
                                              motionChild: !0,
                                              nodeId: `eGYc9ROpv`,
                                              openInNewTab: !1,
                                              relValues: [],
                                              scopeId: `wKEDe1y3z`,
                                              smoothScroll: !1,
                                              children: x(w.a, {
                                                className: `framer-styles-preset-5ymluw`,
                                                "data-styles-preset": `k_uJmxIDA`,
                                                children: `About`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-omgpzt`,
                                        "data-framer-name": `Link`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      x(M, {
                                        __fromCanvasComponent: !0,
                                        children: x(o, {
                                          children: x(`p`, {
                                            className: `framer-styles-preset-10zfb4e`,
                                            "data-styles-preset": `eHjgERxAq`,
                                            dir: `auto`,
                                            children: x(z, {
                                              href: { webPageId: `vitX62XJz` },
                                              motionChild: !0,
                                              nodeId: `HLPcj6TVn`,
                                              openInNewTab: !1,
                                              relValues: [],
                                              scopeId: `wKEDe1y3z`,
                                              smoothScroll: !1,
                                              children: x(w.a, {
                                                className: `framer-styles-preset-5ymluw`,
                                                "data-styles-preset": `k_uJmxIDA`,
                                                children: `Contact`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-1fc7nbo`,
                                        "data-framer-name": `Link`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  S(`div`, {
                                    className: `framer-15vkrvk`,
                                    "data-framer-name": `column4`,
                                    children: [
                                      x(M, {
                                        __fromCanvasComponent: !0,
                                        children: x(o, {
                                          children: x(`p`, {
                                            className: `framer-styles-preset-10zfb4e`,
                                            "data-styles-preset": `eHjgERxAq`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-772868e0-0080-4be7-9fbe-78bfd5e4c3b9, rgb(83, 83, 83))`,
                                            },
                                            children: `Resources`,
                                          }),
                                        }),
                                        className: `framer-7seicq`,
                                        "data-framer-name": `Header`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      x(M, {
                                        __fromCanvasComponent: !0,
                                        children: x(o, {
                                          children: x(`p`, {
                                            className: `framer-styles-preset-10zfb4e`,
                                            "data-styles-preset": `eHjgERxAq`,
                                            dir: `auto`,
                                            children: x(z, {
                                              href: { webPageId: `jZLfzmQ_W` },
                                              motionChild: !0,
                                              nodeId: `U5vPxb7Xk`,
                                              openInNewTab: !1,
                                              relValues: [],
                                              scopeId: `wKEDe1y3z`,
                                              smoothScroll: !1,
                                              children: x(w.a, {
                                                className: `framer-styles-preset-5ymluw`,
                                                "data-styles-preset": `k_uJmxIDA`,
                                                children: `Terms of services`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-20c03l`,
                                        "data-framer-name": `Link`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      x(M, {
                                        __fromCanvasComponent: !0,
                                        children: x(o, {
                                          children: x(`p`, {
                                            className: `framer-styles-preset-10zfb4e`,
                                            "data-styles-preset": `eHjgERxAq`,
                                            dir: `auto`,
                                            children: x(z, {
                                              href: { webPageId: `jZLfzmQ_W` },
                                              motionChild: !0,
                                              nodeId: `mtgLDMiSK`,
                                              openInNewTab: !1,
                                              relValues: [],
                                              scopeId: `wKEDe1y3z`,
                                              smoothScroll: !1,
                                              children: x(w.a, {
                                                className: `framer-styles-preset-5ymluw`,
                                                "data-styles-preset": `k_uJmxIDA`,
                                                children: `Privacy policy`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-1jihaew`,
                                        "data-framer-name": `Link`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      x(M, {
                                        __fromCanvasComponent: !0,
                                        children: x(o, {
                                          children: x(`p`, {
                                            className: `framer-styles-preset-10zfb4e`,
                                            "data-styles-preset": `eHjgERxAq`,
                                            dir: `auto`,
                                            children: x(z, {
                                              href: { webPageId: `LjQYDxJwx` },
                                              motionChild: !0,
                                              nodeId: `mauHbeHJB`,
                                              openInNewTab: !1,
                                              relValues: [],
                                              scopeId: `wKEDe1y3z`,
                                              smoothScroll: !1,
                                              children: x(w.a, {
                                                className: `framer-styles-preset-5ymluw`,
                                                "data-styles-preset": `k_uJmxIDA`,
                                                children: `404`,
                                              }),
                                            }),
                                          }),
                                        }),
                                        className: `framer-dotaj7`,
                                        "data-framer-name": `Link`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              x(M, {
                                __fromCanvasComponent: !0,
                                children: x(o, {
                                  children: S(`p`, {
                                    className: `framer-styles-preset-ks3flg`,
                                    "data-styles-preset": `VQqSUvkbn`,
                                    dir: `auto`,
                                    style: { "--framer-text-alignment": `start` },
                                    children: [
                                      `© 2026 Sunbeam. The fun template. Designed by `,
                                      x(z, {
                                        href: `https://apollostudio.design/`,
                                        motionChild: !0,
                                        nodeId: `YpzNZxGJ1`,
                                        openInNewTab: !0,
                                        relValues: [],
                                        scopeId: `wKEDe1y3z`,
                                        smoothScroll: !1,
                                        children: x(w.a, {
                                          className: `framer-styles-preset-5ymluw`,
                                          "data-styles-preset": `k_uJmxIDA`,
                                          children: `Apollo Studio`,
                                        }),
                                      }),
                                    ],
                                  }),
                                }),
                                className: `framer-1wswu3z`,
                                "data-framer-name": `copyright`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                        }),
                        x(be, {
                          background: {
                            alt: `Soft cloud illustration`,
                            fit: `fit`,
                            pixelHeight: 948,
                            pixelWidth: 1925,
                            positionX: `center`,
                            positionY: `center`,
                            sizes: `480px`,
                            src: `../../assets/images/KT6DMEdx3GX9DMKyuciPrJEdIc.png?width=1925&height=948`,
                            srcSet: `../../assets/images/KT6DMEdx3GX9DMKyuciPrJEdIc.png 512w,../../assets/images/KT6DMEdx3GX9DMKyuciPrJEdIc.png?scale-down-to=1024&width=1925&height=948 1024w,../../assets/images/KT6DMEdx3GX9DMKyuciPrJEdIc.png?width=1925&height=948 1925w`,
                          },
                          className: `framer-raz75f`,
                          "data-framer-name": `cloud`,
                        }),
                      ],
                    }),
                    x(I, {
                      height: 38,
                      width: `140px`,
                      y: 896,
                      children: x(L, {
                        className: `framer-9qbdup-container`,
                        "data-framer-name": `Get Sunbeam`,
                        layoutScroll: !0,
                        name: `Get Sunbeam`,
                        nodeId: `Ka2Q3DPKN`,
                        rendersWithMotion: !0,
                        scopeId: `wKEDe1y3z`,
                        whileTap: xn,
                        children: x(K, {
                          height: `100%`,
                          id: `Ka2Q3DPKN`,
                          layoutId: `Ka2Q3DPKN`,
                          name: `Get Sunbeam`,
                          oWIFJrf9V: `Get Sunbeam`,
                          style: { height: `100%`, width: `100%` },
                          width: `100%`,
                          XyehgnAmE: `https://buy.polar.sh/polar_cl_W1eJc149XD8aDBcd9NYt41qBjPNYlUmk19dcb0WyZvt?product_id=31ff61a4-894d-44a2-b5f5-7abb5bc903bc`,
                        }),
                      }),
                    }),
                  ],
                }),
                x(`div`, { id: `template-overlay` }),
              ],
            }),
          })
        );
      })),
      (jn = (e) =>
        e === O.canvas || e === O.export
          ? [
              ...Tn,
              ...Cn.flatMap((e) => {
                let t = wn[e];
                return Sn[e].map((e) => `${t} {${e}}`);
              }),
            ]
          : [...Tn, ...Cn.map((e) => `@media ${En[e]} { ${Sn[e].join(` `)} }`)]),
      (Y = ce(An, jn, `framer-o5Pgu`)),
      (Y.displayName = `Template`),
      (Y.defaultProps = { height: 1237, width: 1200 }),
      le(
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
              {
                cssFamilyName: `Urbanist`,
                source: `fontshare`,
                style: `normal`,
                uiFamilyName: `Urbanist`,
                url: `../../assets/misc/KLRDOLQ6M3NGIVUXIPD2JTSGXGYHVYYN.woff2`,
                weight: `800`,
              },
            ],
          },
          ...dn,
          ...fn,
          ...pn,
          ...mn,
          ...hn,
          ...gn,
          ..._n,
          ...k(it),
          ...k(at),
          ...k(ze),
          ...k(Ue),
          ...k(qe),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Y.loader = {
        load: (e, t) =>
          ke([() => D(Ze, {}, t), () => D(ct, {}, t), () => D(B, {}, t), () => D(K, {}, t)], t),
      }));
  });
function Nn({ webPageId: e, children: t, style: n, ...r }) {
  let i = {}[e] ?? {};
  switch (e) {
    case `augiA20Il`:
    case `DS9q6l1vj`:
    case `tZFIJK7jE`:
    case `GihOxexHA`:
    case `jZLfzmQ_W`:
    case `Hq7QJKDtW`:
    case `jVmrxFOsH`:
    case `l4RPhYBld`:
    case `U1S4SuXRY`:
    case `o6bjedwqm`:
    case `vitX62XJz`:
    case `JL52P3UOr`:
    case `HVwZRlj6F`:
    case `RZEUfNNev`:
    case `aWUcNuVxS`:
      return h(Y, { ...i, key: `Template1`, style: n }, t(!0));
    case `LjQYDxJwx`:
      return h(H, { ...i, key: `Blank`, style: n }, t(!0));
    default:
      return t(!1);
  }
}
function Pn(e) {
  switch (e) {
    case `augiA20Il`:
    case `DS9q6l1vj`:
    case `tZFIJK7jE`:
    case `GihOxexHA`:
    case `jZLfzmQ_W`:
    case `Hq7QJKDtW`:
    case `jVmrxFOsH`:
    case `l4RPhYBld`:
    case `U1S4SuXRY`:
    case `o6bjedwqm`:
    case `vitX62XJz`:
    case `JL52P3UOr`:
    case `HVwZRlj6F`:
    case `RZEUfNNev`:
    case `aWUcNuVxS`:
      return [
        { hash: `1nmsezv`, mediaQuery: `(max-width: 809.98px)` },
        { hash: `rt2ggb`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
        { hash: `mbqfzt`, mediaQuery: `(min-width: 1200px)` },
      ];
    case `LjQYDxJwx`:
      return [
        { hash: `5zw3oc`, mediaQuery: `(min-width: 1200px)` },
        { hash: `18buc25`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
        { hash: `1abg1fg`, mediaQuery: `(max-width: 809.98px)` },
      ];
    default:
      return;
  }
}
async function Fn({
  routeId: e,
  pathVariables: n,
  canonicalPathVariables: r,
  localeId: i,
  collectionItemId: a,
  contentLocaleId: s,
  shouldResolveInitialRouteContentState: c = !1,
}) {
  let u = X[e].page.preload();
  (Ee({
    checkServerSideRouter: !0,
    disableCustomCode: !1,
    disableHoverOnMobile: !1,
    editorBarDisableFrameAncestorsSecurity: !1,
    motionDivToDiv: !1,
    onPageRichTextBlockSelection: !0,
    scrollRestoration: !0,
    synchronousNavigationOnDesktop: !1,
    yieldOnTap: !1,
  }),
    ye(Q));
  let d = h(Ne, {
    children: h(xe, {
      children: h(pe, {
        isWebsite: !0,
        environment: `site`,
        routeId: e,
        pathVariables: n,
        canonicalPathVariables: r,
        routes: X,
        collectionUtils: Z,
        serverDatabaseClient: zn,
        framerSiteId: Q,
        notFoundPage: F(() => import(`./G8GW1kcRG3--YPlxBGZGY-0hirGAvcolmRTQEESK_8w.B88t0Keb.mjs`)),
        isReducedMotion: !0,
        localeId: i,
        locales: Rn,
        preserveQueryParams: void 0,
        siteCanonicalURL: `https://sunbeam.framer.media`,
        EditorBar:
          l === void 0
            ? void 0
            : (() => {
                if (Bn) {
                  console.log(`[Framer On-Page Editing] Unavailable because navigator is bot`);
                  return;
                }
                return F(async () => {
                  l.__framer_editorBarDependencies = {
                    __version: 3,
                    framer: { useCurrentRoute: _e, useLocaleInfo: se, useRouter: ue },
                    react: {
                      createElement: h,
                      Fragment: o,
                      memo: t,
                      useCallback: _,
                      useEffect: p,
                      useRef: C,
                      useState: re,
                      useLayoutEffect: v,
                    },
                    "react-dom": { createPortal: f },
                  };
                  let { createEditorBar: e } = await import(`init.mjs`);
                  return { default: e() };
                });
              })(),
        adaptLayoutToTextDirection: !1,
        LayoutTemplate: Nn,
        loadSnippetsModule: new Ae(
          () => import(`./JxHyPYGiQo0AtBuIQWFRXrsPd57d_F9SRpYHQHzErOM.Rae4agHX.mjs`)
        ),
        initialCollectionItemId: a,
        initialContentLocaleIdOverride: s,
      }),
    }),
    value: { routes: {} },
  });
  return (await u, d);
}
function In() {
  $ && l.__framer_events.push(arguments);
}
async function Ln(e, t) {
  function n(e, t, n = !0) {
    if (e.caught || l.__framer_hadFatalError) return;
    let r = t?.componentStack;
    if (n) {
      if (
        (console.warn(
          `Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:
`,
          e,
          r
        ),
        Math.random() > 0.01)
      )
        return;
    } else
      console.error(
        `Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:
`,
        e,
        r
      );
    In(n ? `published_site_load_recoverable_error` : `published_site_load_error`, {
      message: String(e),
      componentStack: r,
      stack: r ? void 0 : e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    });
  }
  try {
    let r, i, o, s, c, u, d;
    if (e)
      ((d = JSON.parse(t.dataset.framerHydrateV2)),
        (r = d.routeId),
        (i = d.localeId),
        (o = d.contentLocaleId),
        (s = d.pathVariables),
        (c = d.canonicalPathVariables),
        (u = d.breakpoints),
        (r = De(X, r)));
    else {
      De(X, void 0);
      let e = performance
        .getEntriesByType(`navigation`)[0]
        ?.serverTiming?.find((e) => e.name === `route`)?.description;
      if (e) {
        let t = new URLSearchParams(e);
        ((r = t.get(`id`)), (i = t.get(`locale`)));
        for (let [e, n] of t.entries()) e.startsWith(`var.`) && ((s ??= {}), (s[e.slice(4)] = n));
      }
      if (!r || !i) {
        let e = ae(X, decodeURIComponent(location.pathname), !0, Rn);
        ((r = e.routeId), (i = e.localeId), (s = e.pathVariables));
      }
    }
    let f = Fn({
      routeId: r,
      localeId: i,
      contentLocaleId: o,
      pathVariables: s,
      canonicalPathVariables: c,
      collectionItemId: e ? d?.collectionItemId : void 0,
      shouldResolveInitialRouteContentState: !e,
    });
    l !== void 0 &&
      (async () => {
        let e = X[r],
          t = Rn.find(({ id: e }) => (i ? e === i : e === "default")).code,
          n = d?.collectionItemId ?? null;
        if (n === null && e?.collectionId && Z) {
          let r = await Z[e.collectionId]?.(),
            [i] = Object.values(s);
          r && typeof i == `string` && (n = (await r.getRecordIdBySlug(i, t || void 0)) ?? null);
        }
        let a = Intl.DateTimeFormat().resolvedOptions(),
          o = a.timeZone,
          c = a.locale;
        (await new Promise((e) => {
          document.prerendering
            ? document.addEventListener(`prerenderingchange`, e, { once: !0 })
            : e();
        }),
          l.__framer_events.push([
            `published_site_pageview`,
            {
              framerSiteId: Q,
              version: 2,
              routePath: e?.path || `/`,
              collectionItemId: n,
              framerLocale: t || null,
              webPageId: e?.abTestingVariantId ?? r,
              abTestId: e?.abTestId,
              referrer: document.referrer || null,
              url: l.location.href,
              hostname: l.location.hostname || null,
              pathname: l.location.pathname || null,
              hash: l.location.hash || null,
              search: l.location.search || null,
              timezone: o,
              locale: c,
            },
            `eager`,
          ]),
          await he({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }),
          document.dispatchEvent(
            new CustomEvent(`framer:pageview`, { detail: { framerLocale: t || null } })
          ));
      })();
    let p = await f;
    e
      ? (ge(`framer-rewrite-breakpoints`, () => {
          (we(u), l.__framer_onRewriteBreakpoints?.(u));
        }),
        (Bn ? (e) => e() : a)(() => {
          (Ce(), Se(), ne(t, p, { onRecoverableError: n }));
        }))
      : te(t, { onRecoverableError: n }).render(p);
  } catch (e) {
    throw (n(e, void 0, !1), e);
  }
}
var X, Rn, Z, zn, Q, $, Bn;
e(() => {
  if (
    (u(),
    R(),
    n(),
    ee(),
    b(),
    Dt(),
    Mn(),
    (X = {
      augiA20Il: {
        elements: { cpVfXZ203: `benefit-3`, GNEntD79M: `benefit-2`, s8O7oce26: `benefit-1` },
        page: F(() => import(`./b_CMjcsSaEwNL-dWOGPnqJ97R4AngsIMQja86BAB7B0.C2eH35D5.mjs`)),
        path: `/`,
      },
      DS9q6l1vj: {
        elements: {},
        page: F(() => import(`./5L2PmkQwNFsHbHsSJpoJZ76X4B2VOeyCgm2cmf5Bz78.CxT0kNeo.mjs`)),
        path: `/pricing`,
      },
      tZFIJK7jE: {
        elements: {},
        page: F(() => import(`./QWKK0RDEpPAYYRMRKd9rZV1CGFdXvI0ahEN2jJFDviw.DgYOrfra.mjs`)),
        path: `/blog`,
      },
      GihOxexHA: {
        elements: {},
        page: F(() => import(`./42D_YQrkb6isQmKHhn6veC6BVf3OAb8gZc4oNRJ5pwk.DBvm-v6Q.mjs`)),
        path: `/about`,
      },
      jZLfzmQ_W: {
        elements: {},
        page: F(() => import(`./C8pvsAaxxMiIO2hSaqCLR7sZwetHbNVJ7XaIl8us6hU.C27ug5rl.mjs`)),
        path: `/terms-conditions`,
      },
      Hq7QJKDtW: {
        elements: {},
        page: F(() => import(`./5FdGsaP86gPx5DymQUGJ3ajBz4NNI3nFNbh631lo2KQ.-43PVoE5.mjs`)),
        path: `/product/crm-product-page`,
      },
      jVmrxFOsH: {
        elements: {},
        page: F(() => import(`./AGHY4Mq14a9ksS_9n9OnmMdAxlAPXeswZUsbqMAn0RE.Dbazpd4e.mjs`)),
        path: `/product/scheduling-product-page`,
      },
      l4RPhYBld: {
        elements: {},
        page: F(() => import(`./CcNfZvfPPIF-oWVEWcUoL5p1_-MyjX5hqnGoBM6BTaU.US7_-du-.mjs`)),
        path: `/product/tasks-product-page`,
      },
      U1S4SuXRY: {
        elements: {},
        page: F(() => import(`./EDWAo1S5EtKh91LK9KOydrzwqG7A_Pc8isBUzc3inJU.KL1SCTmb.mjs`)),
        path: `/product/invoicing-product-page`,
      },
      o6bjedwqm: {
        elements: {},
        page: F(() => import(`./CBA71g8_ygZ7_WMEe0hSPJeE_zXKd6Pg7jZTv1rZOrc.CZ5w7X6K.mjs`)),
        path: `/product/proposals-product-page`,
      },
      vitX62XJz: {
        elements: {},
        page: F(() => import(`./VTbih3KlxRCP9nXb8HUnU1M08NbHTR3se3XBchGNkRI.Bxk9j0i0.mjs`)),
        path: `/contact`,
      },
      JL52P3UOr: {
        elements: {},
        page: F(() => import(`./KLpYPrNlI-ApXqFpm_RfeqsSei9n7iBs8BxiSi_fHNc.EVOePFa-.mjs`)),
        path: `/case-studies`,
      },
      LjQYDxJwx: {
        elements: {},
        page: F(() => import(`./G8GW1kcRG3--YPlxBGZGY-0hirGAvcolmRTQEESK_8w.B88t0Keb.mjs`)),
        path: `/404`,
      },
      RZEUfNNev: {
        collectionId: `RPNB_ZmxN`,
        elements: {},
        page: F(() => import(`./Ty7h67Fzi01AL5046Fllv67_oNNQgNIDwCJtHMj7LKY.BTSHROch.mjs`)),
        path: `/case-studies/:CRaupKIZ4`,
      },
      aWUcNuVxS: {
        collectionId: `NU55sDMwZ`,
        elements: {},
        page: F(() => import(`./CuZq_gk1TJI9rv4pwp9BcV91hmxg88ch1ngeT7Z8XyE.t-25A7Y5.mjs`)),
        path: `/blog/:ycl9H5hfW`,
      },
    }),
    (Rn = [{ code: `en`, id: `default`, name: `English`, slug: ``, textDirection: `ltr` }]),
    (Z = {
      npYMAj6_h: async () =>
        (await import(`./npYMAj6_h.CLpjZXQu.mjs`).then((e) => (e.n(), e.r)))?.utils,
      NU55sDMwZ: async () =>
        (await import(`./tZ_IY5jrUvcoAg2tIeShuDbmQsixr0-niHSjojpk-2c.RMJhwdoZ.mjs`))?.utils,
      RPNB_ZmxN: async () =>
        (await import(`./ZtEOByf513wFfciwZcehnNgLgtbOBiR8YOiQse3TfHU.CngsYukk.mjs`))?.utils,
    }),
    (zn = void 0),
    (Q = `1d04981bc71ff34a9ab39dfd2e0e59d408395fb9bed4a7911211a6cb2d54cda5`),
    ($ = typeof document < `u`),
    (Bn = $ && /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(i.userAgent)),
    $)
  ) {
    ((l.__framer_importFromPackage = (e, t) => () =>
      h(Oe, { error: `Package component not supported: "` + t + `" in "` + e + `"` })),
      (l.__framer_events = l.__framer_events || []),
      ve());
    let e = document.getElementById(`main`);
    `framerHydrateV2` in e.dataset ? Ln(!0, e) : Ln(!1, e);
  }
  (function () {
    $ &&
      a(() => {
        ne(
          document.getElementById(`__framer-badge-container`),
          h(g, {}, h(d(() => import(`./PX9hIOIVM.BemqPo0i.mjs`))))
        );
      });
  })();
})();
export { Pn as getLayoutTemplateBreakpoints, Fn as getPageRoot };
//# sourceMappingURL=script_main.Za43XgzL.mjs.map
