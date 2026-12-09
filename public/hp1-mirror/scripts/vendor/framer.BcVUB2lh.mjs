import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  D as r,
  E as i,
  F as a,
  H as o,
  I as s,
  L as c,
  N as l,
  O as u,
  P as d,
  S as f,
  T as p,
  U as m,
  V as h,
  a as g,
  b as _,
  c as v,
  d as y,
  f as b,
  g as x,
  h as S,
  i as C,
  j as w,
  k as T,
  l as E,
  m as D,
  o as O,
  p as k,
  s as A,
  u as j,
  v as M,
  x as N,
  y as ee,
  z as P,
} from "./react.ciJ6zqF6.mjs";
import {
  $ as F,
  A as te,
  B as ne,
  C as re,
  D as I,
  E as ie,
  F as ae,
  G as oe,
  H as se,
  I as ce,
  J as le,
  K as ue,
  L as de,
  M as fe,
  N as pe,
  O as me,
  P as L,
  Q as he,
  R as ge,
  S as _e,
  T as ve,
  U as ye,
  V as be,
  W as xe,
  X as Se,
  Y as Ce,
  Z as we,
  _ as Te,
  a as Ee,
  b as R,
  c as De,
  d as Oe,
  et as ke,
  f as Ae,
  g as je,
  h as Me,
  i as Ne,
  it as Pe,
  j as Fe,
  k as Ie,
  l as Le,
  m as Re,
  n as ze,
  nt as Be,
  o as Ve,
  p as He,
  q as Ue,
  r as We,
  rt as Ge,
  s as Ke,
  tt as qe,
  u as Je,
  v as Ye,
  w as Xe,
  x as Ze,
  y as Qe,
  z as $e,
} from "./motion.Cm8W7Vqs.mjs";
function et(e) {
  return `data:image/svg+xml,${e.replaceAll(`#`, `%23`).replaceAll(`'`, `%27`).replaceAll(`"`, `%22`)}`;
}
function tt(e) {
  return typeof e == `function`;
}
function nt(e) {
  return typeof e == `boolean`;
}
function z(e) {
  return typeof e == `string`;
}
function rt(e) {
  return Number.isFinite(e);
}
function it(e) {
  return Array.isArray(e);
}
function B(e) {
  return typeof e == `object` && !!e && !it(e);
}
function at(e) {
  for (let t in e) return !1;
  return !0;
}
function ot(e) {
  return e === void 0;
}
function st(e) {
  return e === null;
}
function ct(e) {
  return e == null;
}
function lt(e) {
  return e instanceof Date && !Number.isNaN(e.getTime());
}
function ut(e) {
  return B(e) && tt(e.return);
}
function dt(e) {
  return B(e) && tt(e.then);
}
function ft(e) {
  return e instanceof Promise;
}
function pt(e) {
  return `url('${et(e)}')`;
}
function mt(e, t) {
  let n = t instanceof Error ? (t.stack ?? t.message) : t;
  return `${
    e
      ? `${e}
`
      : ``
  }In case the issue persists, report this to the Framer team via https://www.framer.com/contact/${
    n
      ? `:
${n}`
      : `.`
  }`;
}
function ht(e, t, n) {
  if (iy.has(e)) return;
  let r = Promise.resolve()
    .then(t)
    .then((t) => (iy.set(e, t), t))
    .catch((t) => {
      throw (iy.delete(e), console.warn(`Failed to preload lazy module from ${n}`, t), t);
    });
  (r.catch(Xv), iy.set(e, r));
}
function gt(e, t) {
  Zv && (ay.set(e, t), oy.has(e) && ht(e, t, `registered loader ${e}`));
}
function _t() {
  if (!Zv) return;
  let e = document.querySelectorAll(`[rel="modulepreload"][data-framer-lazy]`);
  for (let t of e) {
    let e = t.getAttribute(`data-framer-lazy`),
      n = t.getAttribute(`href`);
    if (!e || !n) continue;
    let r = e.startsWith(sy),
      i = r ? e.slice(sy.length) : e;
    if (!i) continue;
    oy.add(i);
    let a = ay.get(i);
    a ? ht(i, a, `registered loader ${i}`) : r && ht(i, () => import(n), n);
  }
}
function vt(e) {
  return typeof e == `object` && !!e && !S(e) && ly in e;
}
function yt(e, t) {
  if (t in e) return e[t];
  throw Error(`Module does not contain export '${t}'`);
}
function bt(e, t = `default`, n) {
  n && gt(n, e);
  let r,
    i,
    a,
    o = () => {
      if (i || !n || !iy.has(n)) return;
      let e = iy.get(n);
      ft(e) ? s(() => e) : (i = yt(e, t));
    },
    s = (e) =>
      i
        ? Promise.resolve(i)
        : ((r ||= e()
            .then((e) => {
              let n = yt(e, t);
              return ((i = n), n);
            })
            .catch((e) => {
              a = e;
            })),
          r),
    c = !1,
    l = D(function (t, r) {
      if (
        (_(() => {
          c = !0;
        }, []),
        a)
      )
        throw a;
      if ((o(), n !== void 0 && cy !== void 0 && cy.add(n), !i)) throw s(e);
      return A(i, { ref: r, ...t });
    });
  return (
    (l.preload = () => (o(), s(e))),
    (l.getStatus = () => ({ hasLoaded: i !== void 0, hasRendered: c })),
    l
  );
}
function xt(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function St(e) {
  return e === null || !(dy in e) ? !1 : typeof e.equals == `function`;
}
function Ct(e, t) {
  return e === t || (e !== e && t !== t);
}
function wt(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0;) if (!Ct(e[r], t[r])) return !1;
  return !0;
}
function Tt(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0;) if (!jt(e[r], t[r], !0)) return !1;
  return !0;
}
function Et(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!Ct(r, t.get(n))) return !1;
  return !0;
}
function Dt(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!jt(r, t.get(n), !0)) return !1;
  return !0;
}
function Ot(e, t) {
  if (e.size !== t.size) return !1;
  for (let n of e.keys()) if (!t.has(n)) return !1;
  return !0;
}
function kt(e, t) {
  let n = uy(e);
  if (n.length !== uy(t).length) return !1;
  for (let r of n)
    if (!xt(t, r) || (!(r === `_owner` && xt(e, `$$typeof`) && e.$$typeof) && !Ct(e[r], t[r])))
      return !1;
  return !0;
}
function At(e, t) {
  let n = uy(e);
  if (n.length !== uy(t).length) return !1;
  for (let r of n)
    if (!xt(t, r) || (!(r === `_owner` && xt(e, `$$typeof`) && e.$$typeof) && !jt(e[r], t[r], !0)))
      return !1;
  return !0;
}
function jt(e, t, n) {
  if (e === t) return !0;
  if (!e || !t) return e !== e && t !== t;
  let r = typeof e;
  if (r !== typeof t || r !== `object`) return !1;
  let i = Array.isArray(e),
    a = Array.isArray(t);
  if (i && a) return n ? Tt(e, t) : wt(e, t);
  if (i !== a) return !1;
  let o = e instanceof Map,
    s = t instanceof Map;
  if (o && s) return n ? Dt(e, t) : Et(e, t);
  if (o !== s) return !1;
  let c = e instanceof Set,
    l = t instanceof Set;
  if (c && l) return Ot(e, t);
  if (c !== l) return !1;
  let u = e instanceof Date,
    d = t instanceof Date;
  if (u && d) return e.getTime() === t.getTime();
  if (u !== d) return !1;
  let f = e instanceof RegExp,
    p = t instanceof RegExp;
  return f && p
    ? e.toString() === t.toString()
    : f === p
      ? St(e) && St(t)
        ? e.equals(t)
        : n
          ? At(e, t)
          : kt(e, t)
      : !1;
}
function Mt(e, t, n = !0) {
  try {
    return jt(e, t, n);
  } catch (e) {
    if (e instanceof Error && /stack|recursion/iu.exec(e.message))
      return (
        console.warn(`Warning: isEqual does not handle circular references.`, e.name, e.message),
        !1
      );
    throw e;
  }
}
function Nt(e) {
  return f.useCallback((t) => e[t], [e]);
}
function Pt({ api: e, children: t }) {
  return A(fy.Provider, { value: e, children: t });
}
function Ft() {
  return f.useContext(fy);
}
function It({ routes: e, children: t }) {
  let n = Nt(e),
    r = d(() => ({ getRoute: n }), [n]);
  return A(fy.Provider, { value: r, children: t });
}
function Lt() {
  let e = Ft(),
    t = l(py),
    n = t?.routeId ?? e.currentRouteId,
    r = t?.routeId ? t.pathVariables : e.currentPathVariables,
    i = t?.routeId ? void 0 : e.currentCanonicalPathVariables,
    a = n ? e.getRoute?.(n) : void 0;
  return d(() => {
    if (!(!n || !a)) return { ...a, id: n, pathVariables: r, canonicalPathVariables: i };
  }, [i, n, r, a]);
}
function Rt() {
  let e = Lt();
  if (e) return `${e.id}-${JSON.stringify(e.pathVariables)}`;
}
function zt(e) {
  let t = Lt(),
    n = f.useRef(t);
  Mt(n.current, t) || !t || ((n.current = t), e(t));
}
function Bt(e) {
  let t = Ft();
  if (e) return t.getRoute?.(e);
}
function Vt(e, t) {
  if (t && e) return e.elements && t in e.elements ? e.elements[t] : t;
}
function Ht(e) {
  let t = [`pointerdown`, `pointerup`, `keydown`, `keyup`],
    n = (e) => {
      let n = e.type;
      t.includes(n) && performance.mark(`framer-navigation-input`, { detail: { type: n } });
    };
  for (let r = 0; r < t.length; r++) document.addEventListener(t[r], n, { signal: e });
  return () => {
    for (let e = 0; e < t.length; e++) document.removeEventListener(t[e], n);
  };
}
function Ut(e, t) {
  let n = Lt(),
    r = Bt(t) ?? n;
  return f.useMemo(() => (r ? Vt(r, e) : e), [e, r]);
}
function Wt() {
  return Lt()?.pathVariables;
}
function V(e, t) {
  if (e) return;
  if (typeof t == `function`)
    try {
      t = t();
    } catch {
      t = `(assert message threw)`;
    }
  typeof t == `string` && t.length > 2048 && (t = t.slice(0, 2048) + `…`);
  let n = Error(t ? `Assertion Error: ` + t : `Assertion Error`);
  if (n.stack)
    try {
      let e = n.stack.split(`
`);
      e[1]?.includes(`assert`)
        ? (e.splice(1, 1),
          (n.stack = e.join(`
`)))
        : e[0]?.includes(`assert`) &&
          (e.splice(0, 1),
          (n.stack = e.join(`
`)));
    } catch {}
  throw n;
}
function H(e, t) {
  throw t instanceof Error
    ? t
    : Error(
        t === void 0
          ? e
            ? `Unexpected value: ${e}`
            : `Application entered invalid state`
          : String(t)
      );
}
function Gt(e) {
  let t = Object.getPrototypeOf(e);
  return (
    t === Object.prototype ||
    t === null ||
    Object.getPrototypeOf(t) === null ||
    Object.getOwnPropertyNames(t).sort().join(`\0`) === Oy
  );
}
function Kt(e) {
  return Object.prototype.toString.call(e).slice(8, -1);
}
function qt(e) {
  return typeof Buffer < `u` && Buffer.isBuffer(e);
}
function Jt(e) {
  switch (e) {
    case `"`:
      return `\\"`;
    case `<`:
      return `\\u003C`;
    case `\\`:
      return `\\\\`;
    case `
`:
      return `\\n`;
    case `\r`:
      return `\\r`;
    case `	`:
      return `\\t`;
    case `\b`:
      return `\\b`;
    case `\f`:
      return `\\f`;
    case `\u2028`:
      return `\\u2028`;
    case `\u2029`:
      return `\\u2029`;
    default:
      return e < ` ` ? `\\u${e.charCodeAt(0).toString(16).padStart(4, `0`)}` : ``;
  }
}
function Yt(e) {
  let t = ``,
    n = 0,
    r = e.length;
  for (let i = 0; i < r; i += 1) {
    let r = e[i],
      a = Jt(r);
    a && ((t += e.slice(n, i) + a), (n = i + 1));
  }
  return `"${n === 0 ? e : t + e.slice(n)}"`;
}
function Xt(e) {
  return Object.getOwnPropertySymbols(e).filter(
    (t) => Object.getOwnPropertyDescriptor(e, t).enumerable
  );
}
function Zt(e) {
  return ky.test(e) ? `.` + e : `[` + JSON.stringify(e) + `]`;
}
function Qt(e) {
  return !(!Number.isInteger(e) || e < 0 || e > Ey);
}
function $t(e) {
  return !(!Number.isInteger(e) || e < 0 || e > Ty);
}
function en(e) {
  if (e.length === 0 || (e.length > 1 && e.charCodeAt(0) === 48)) return !1;
  for (let t = 0; t < e.length; t++) {
    let n = e.charCodeAt(t);
    if (n < 48 || n > 57) return !1;
  }
  return Qt(+e);
}
function tn(e) {
  for (var t = e.length - 1; t >= 0 && !en(e[t]); t--);
  return t + 1;
}
function nn(e) {
  let t = Object.keys(e);
  return ((t.length = tn(t)), t);
}
function rn(e) {
  return new Uint8Array(e).toBase64();
}
function an(e) {
  return Uint8Array.fromBase64(e).buffer;
}
function on(e) {
  return Buffer.from(e).toString(`base64`);
}
function sn(e) {
  return Uint8Array.from(Buffer.from(e, `base64`)).buffer;
}
function cn(e) {
  let t = new Uint8Array(e),
    n = ``,
    r = 32768;
  for (let e = 0; e < t.length; e += r) {
    let i = t.subarray(e, e + r);
    n += String.fromCharCode.apply(null, i);
  }
  return btoa(n);
}
function ln(e) {
  let t = atob(e),
    n = t.length,
    r = new Uint8Array(n);
  for (let e = 0; e < n; e++) r[e] = t.charCodeAt(e);
  return r.buffer;
}
function un(e, t) {
  if (!t) return e;
  let n = {};
  for (let r of Object.keys(e)) n[r] = t[r] ?? e[r];
  return n;
}
function dn(e, t, n) {
  return fn(JSON.parse(e), t, n);
}
function fn(e, t, n) {
  let r = un(zy, n?.operations);
  if (typeof e == `number`) return s(e, !0);
  if (!Array.isArray(e) || e.length === 0) throw Error(`Invalid input`);
  let i = e,
    a = Array(i.length),
    o = null;
  function s(e, n = !1) {
    if (e === vy) return r.fromPrimitive(void 0);
    if (e === by) return r.fromPrimitive(NaN);
    if (e === xy) return r.fromPrimitive(1 / 0);
    if (e === Sy) return r.fromPrimitive(-1 / 0);
    if (e === Cy) return r.fromPrimitive(-0);
    if (n || typeof e != `number`) throw Error(`Invalid input`);
    if (e in a) return a[e];
    if (e >= i.length) throw Error(`Invalid input`);
    let c = i[e];
    if (!c || typeof c != `object`) a[e] = r.fromPrimitive(c);
    else if (Array.isArray(c))
      if (typeof c[0] == `string`) {
        let n = c[0],
          l = t && Object.hasOwn(t, n) ? t[n] : void 0;
        if (l) {
          let t = c[1];
          if ((typeof t != `number` && (t = i.push(c[1]) - 1), Object.hasOwn(a, t)))
            return (a[e] = l(a[t]));
          if (((o ??= new Set()), o.has(t))) throw Error(`Invalid circular reference`);
          return (o.add(t), (a[e] = l(s(t))), o.delete(t), a[e]);
        }
        switch (n) {
          case `Date`:
            a[e] = r.fromISOString(c[1]);
            break;
          case `Set`:
            let t = r.createSet();
            a[e] = t;
            for (let e = 1; e < c.length; e += 1) r.addValue(t, s(c[e]));
            break;
          case `Map`:
            let o = r.createMap();
            a[e] = o;
            for (let e = 1; e < c.length; e += 2) r.addEntry(o, s(c[e]), s(c[e + 1]));
            break;
          case `RegExp`:
            a[e] = r.fromRegExpInfo(c[1], c[2]);
            break;
          case `Object`: {
            let t = c[1];
            if (typeof i[t] == `object` && i[t][0] !== `BigInt`) throw Error(`Invalid input`);
            a[e] = r.box(s(t));
            break;
          }
          case `BigInt`:
            a[e] = r.fromPrimitive(BigInt(c[1]));
            break;
          case `null`:
            let l = r.createNullPrototypeObject();
            a[e] = l;
            for (let e = 1; e < c.length; e += 2) {
              let t = c[e];
              if (typeof t != `string`) throw Error(`Cannot parse an object with a non-string key`);
              if (t === `__proto__`)
                throw Error("Cannot parse an object with a `__proto__` property");
              r.set(l, t, s(c[e + 1]));
            }
            break;
          case `Int8Array`:
          case `Uint8Array`:
          case `Uint8ClampedArray`:
          case `Int16Array`:
          case `Uint16Array`:
          case `Float16Array`:
          case `Int32Array`:
          case `Uint32Array`:
          case `Float32Array`:
          case `Float64Array`:
          case `BigInt64Array`:
          case `BigUint64Array`:
          case `DataView`: {
            if (i[c[1]][0] !== `ArrayBuffer`) throw Error(`Invalid data`);
            let t = s(c[1]);
            a[e] = r.fromViewInfo(n, t, c[2], c[3]);
            break;
          }
          case `ArrayBuffer`: {
            let t = c[1];
            if (typeof t != `string`) throw Error(`Invalid ArrayBuffer encoding`);
            a[e] = r.fromArrayBuffer(Ny(t));
            break;
          }
          case `URL`:
          case `URLSearchParams`:
          case `Temporal.Duration`:
          case `Temporal.Instant`:
          case `Temporal.PlainDate`:
          case `Temporal.PlainTime`:
          case `Temporal.PlainDateTime`:
          case `Temporal.PlainMonthDay`:
          case `Temporal.PlainYearMonth`:
          case `Temporal.ZonedDateTime`:
            a[e] = r.fromStringValue(n, c[1]);
            break;
          default:
            throw Error(`Unknown type ${n}`);
        }
      } else if (c[0] === wy) {
        let t = c[1];
        if (!$t(t)) throw Error(`Invalid input`);
        let n = r.createSparseArray(t);
        a[e] = n;
        for (let e = 2; e < c.length; e += 2) {
          let i = c[e];
          if (!Qt(i) || i >= t) throw Error(`Invalid input`);
          r.set(n, i, s(c[e + 1]));
        }
      } else {
        let t = r.createArray(c.length);
        a[e] = t;
        for (let e = 0; e < c.length; e += 1) {
          let n = c[e];
          n !== yy && r.set(t, e, s(n));
        }
      }
    else {
      let t = r.createObject();
      a[e] = t;
      for (let e of Object.keys(c)) {
        if (e === `__proto__`) throw Error("Cannot parse an object with a `__proto__` property");
        r.set(t, e, s(c[e]));
      }
    }
    return a[e];
  }
  return s(0);
}
function pn(e, t, n) {
  let r = mn(!1, e, t, n);
  return typeof r == `string` ? r : `[${r.join(`,`)}]`;
}
function mn(e, t, n, r) {
  let i = un(Iy, r?.operations),
    a = [],
    o = new Map(),
    s = [];
  if (n) for (let e of Object.getOwnPropertyNames(n)) s.push({ key: e, fn: n[e] });
  let c = [],
    l = 0;
  function u(n, r) {
    let d = i.typeOf(n);
    if (d === `undefined`) return vy;
    let f;
    if (d === `number`) {
      if (((f = i.toPrimitive(n)), Number.isNaN(f))) return by;
      if (f === 1 / 0) return xy;
      if (f === -1 / 0) return Sy;
      if (f === 0 && 1 / f < 0) return Cy;
    }
    let p = i.identify(n);
    if (o.has(p)) return o.get(p);
    ((r ??= l++), o.set(p, r));
    for (let { key: e, fn: t } of s) {
      let i = t(n);
      if (i) return ((a[r] = `["${e}",${u(i)}]`), r);
    }
    if (d === `function`) throw new Dy(`Cannot stringify a function`, c, n, t);
    if (d === `symbol`) throw new Dy(`Cannot stringify a Symbol primitive`, c, n, t);
    let m = ``;
    if (d !== `object`) m = hn(d === `number` ? f : i.toPrimitive(n));
    else if (i.isThenable(n)) {
      if (!e)
        throw new Dy(
          `Cannot stringify a Promise or thenable — use stringifyAsync instead`,
          c,
          n,
          t
        );
      ((m = i.toPromise(n).then((e) => {
        let t = u(e, r);
        t < 0 && (a[r] = t);
      })),
        m.catch(() => {}));
    } else {
      let e = i.tagOf(n);
      switch (e) {
        case `Number`:
        case `String`:
        case `Boolean`:
        case `BigInt`:
          m = `["Object",${u(i.unbox(n))}]`;
          break;
        case `Date`:
          m = `["Date","${i.toISOString(n)}"]`;
          break;
        case `URL`:
          m = `["URL",${Yt(i.toStringValue(n))}]`;
          break;
        case `URLSearchParams`:
          m = `["URLSearchParams",${Yt(i.toStringValue(n))}]`;
          break;
        case `RegExp`:
          let { source: r, flags: a } = i.regExpInfo(n);
          m = a ? `["RegExp",${Yt(r)},"${a}"]` : `["RegExp",${Yt(r)}]`;
          break;
        case `Array`: {
          let e = !1,
            t = i.lengthOf(n);
          m = `[`;
          for (let r = 0; r < t; r += 1)
            if ((r > 0 && (m += `,`), i.hasOwn(n, r)))
              (c.push(`[${r}]`), (m += u(i.get(n, r))), c.pop());
            else if (e) m += yy;
            else {
              let r = i.indicesOf(n),
                a = r.length,
                o = String(t).length;
              if ((t - a) * 3 > 4 + o + a * (o + 1)) {
                m = `[` + wy + `,` + t;
                for (let e = 0; e < r.length; e++) {
                  let t = r[e];
                  (c.push(`[${t}]`), (m += `,` + t + `,` + u(i.get(n, t))), c.pop());
                }
                break;
              } else ((e = !0), (m += yy));
            }
          m += `]`;
          break;
        }
        case `Set`:
          m = `["Set"`;
          for (let e of i.valuesOf(n)) m += `,${u(e)}`;
          m += `]`;
          break;
        case `Map`:
          m = `["Map"`;
          for (let [e, t] of i.entriesOf(n)) {
            let n = i.typeOf(e),
              r = n !== `object` && n !== `function` && n !== `symbol`;
            (c.push(`.get(${r ? hn(i.toPrimitive(e)) : `...`})`),
              (m += `,${u(e)},${u(t)}`),
              c.pop());
          }
          m += `]`;
          break;
        case `Int8Array`:
        case `Uint8Array`:
        case `Uint8ClampedArray`:
        case `Int16Array`:
        case `Uint16Array`:
        case `Float16Array`:
        case `Int32Array`:
        case `Uint32Array`:
        case `Float32Array`:
        case `Float64Array`:
        case `BigInt64Array`:
        case `BigUint64Array`: {
          let t = i.viewInfo(n);
          ((m = `["` + e + `",` + u(t.buffer)),
            t.byteLength !== t.bufferByteLength && (m += `,${t.byteOffset},${t.length}`),
            (m += `]`));
          break;
        }
        case `DataView`: {
          let t = i.viewInfo(n);
          ((m = `["` + e + `",` + u(t.buffer)),
            t.byteLength !== t.bufferByteLength && (m += `,${t.byteOffset},${t.byteLength}`),
            (m += `]`));
          break;
        }
        case `ArrayBuffer`:
          m = `["ArrayBuffer","${My(i.toArrayBuffer(n))}"]`;
          break;
        case `Temporal.Duration`:
        case `Temporal.Instant`:
        case `Temporal.PlainDate`:
        case `Temporal.PlainTime`:
        case `Temporal.PlainDateTime`:
        case `Temporal.PlainMonthDay`:
        case `Temporal.PlainYearMonth`:
        case `Temporal.ZonedDateTime`:
          m = `["${e}",${Yt(i.toStringValue(n))}]`;
          break;
        default: {
          let e = i.shapeOf(n);
          if (e.kind === `not-plain`) throw new Dy(`Cannot stringify arbitrary non-POJOs`, c, n, t);
          if (e.kind === `symbol-keys`)
            throw new Dy(`Cannot stringify POJOs with symbolic keys`, c, n, t);
          if (e.kind === `null-proto`) {
            m = `["null"`;
            for (let r of e.keys) {
              if (r === `__proto__`)
                throw new Dy(`Cannot stringify objects with __proto__ keys`, c, n, t);
              (c.push(Zt(r)), (m += `,${Yt(r)},${u(i.get(n, r))}`), c.pop());
            }
            m += `]`;
          } else {
            m = `{`;
            let r = !1;
            for (let a of e.keys) {
              if (a === `__proto__`)
                throw new Dy(`Cannot stringify objects with __proto__ keys`, c, n, t);
              (r && (m += `,`),
                (r = !0),
                c.push(Zt(a)),
                (m += `${Yt(a)}:${u(i.get(n, a))}`),
                c.pop());
            }
            m += `}`;
          }
        }
      }
    }
    return ((a[r] = m), r);
  }
  let d = u(t);
  return d < 0 ? `${d}` : a;
}
function hn(e) {
  let t = typeof e;
  return t === `string`
    ? Yt(e)
    : e === void 0
      ? vy.toString()
      : e === 0 && 1 / e < 0
        ? Cy.toString()
        : t === `bigint`
          ? `["BigInt","${e}"]`
          : String(e);
}
function gn(e, t, n = `lazy`) {
  switch ((K.__framer_events?.push([e, t, n]), e)) {
    case `published_site_click`: {
      let { trackingId: e, href: n } = t;
      e &&
        document.dispatchEvent(
          new CustomEvent(`framer:click`, { detail: { trackingId: e, href: n } })
        );
      break;
    }
    case `published_site_form_submit`: {
      let { trackingId: e } = t;
      e &&
        document.dispatchEvent(new CustomEvent(`framer:formsubmit`, { detail: { trackingId: e } }));
      break;
    }
    case `published_site_pageview`: {
      let { framerLocale: e } = t;
      document.dispatchEvent(new CustomEvent(`framer:pageview`, { detail: { framerLocale: e } }));
      break;
    }
    case `published_site_trigger_invoke`: {
      let { trackingId: e } = t;
      e &&
        document.dispatchEvent(
          new CustomEvent(`framer:triggerinvoke`, { detail: { trackingId: e } })
        );
      break;
    }
  }
}
function _n(e) {
  return z(e) && (e === `` || Vy.test(e));
}
function vn() {
  return { [Hy.QueryCache]: new Map(), [Hy.CollectionUtilsCache]: new Map() };
}
function yn() {
  if (!Zv) return;
  if (Uy !== void 0) return Uy;
  let e = document.getElementById(`__framer__handoverData`);
  if (e) {
    try {
      Uy = dn(e.text) ?? vn();
    } catch (e) {
      ((Uy = vn()), console.warn(`Failed to parse handover data. Falling back to network.`, e));
    }
    return (
      ey(() => {
        (e?.remove(), (e = null));
      }),
      Uy
    );
  }
}
function bn(e, t) {
  if (
    (console.warn(
      mt(
        `Failed to resolve raw query result from DOM during hydration for: ${t}. This might make the page load slightly slower.`
      )
    ),
    Math.random() < 0.01)
  ) {
    let t = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
    gn(`published_site_load_error`, { message: String(e), stack: t });
  }
}
function xn(e, t) {
  let n = yn();
  return n ? n[e].has(t) : !1;
}
function Sn(e, t) {
  let n = yn();
  if (!n) return;
  let r = n[e];
  if (!r.has(t)) return;
  let i = r.get(t);
  return (r.delete(t), i);
}
function Cn(e) {
  return e?.id ?? hy;
}
function wn(e, t, n, r) {
  return `${e}|${t}|${n}|${r}`;
}
function Tn(e) {
  return (t) => {
    if (!e) return;
    let n = e[t];
    if (!n) return;
    if (qy.has(n)) return qy.get(n);
    let r = new Yy(n, t);
    return (qy.set(n, r), r);
  };
}
function En({ children: e, collectionUtils: t }) {
  let n = d(() => ({ get: Tn(t) }), [t]);
  return A(Jy.Provider, { value: n, children: e });
}
function Dn() {
  return l(Jy);
}
function On(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function kn() {
  return o === void 0 ? void 0 : o;
}
function An() {
  let e = kn();
  return e ? Xy.test(e.platform) : !1;
}
function jn() {
  let e = kn();
  return e
    ? Zy.test(e.platform)
      ? !0
      : Qy.test(e.platform) && e.maxTouchPoints != null && e.maxTouchPoints > 2
    : !1;
}
function Mn() {
  return An() || jn();
}
function Nn() {
  let e = kn();
  return e ? $y.test(e.userAgent) : !1;
}
function Pn() {
  let e = kn();
  return e ? eb.test(e.userAgent) && tb.test(e.vendor) && !Nn() : !1;
}
function Fn() {
  let e = kn();
  return e ? nb.test(e.userAgent) && rb.test(e.vendor) : !1;
}
function In() {
  let e = kn();
  return e ? ib.test(e.userAgent) : !1;
}
function Ln() {
  return typeof document == `object`;
}
function Rn() {
  let e = kn();
  if (!e) return -1;
  let t = ab.exec(e.userAgent);
  return t?.[1] ? parseFloat(t[1]) : -1;
}
function zn() {
  let e = kn();
  return e ? ob.test(e.userAgent) : !1;
}
function Bn() {
  return !1;
}
function Vn() {
  let e = kn();
  return e && sb.test(e.userAgent) ? `tablet` : e && cb.test(e.userAgent) ? `phone` : `desktop`;
}
function Hn() {
  return Vn() === `desktop`;
}
function Un(e) {
  return Mn() ? e.metaKey : e.ctrlKey;
}
function Wn() {}
async function Gn() {}
function Kn(e) {
  return typeof e == `function` ? e() : e;
}
function qn(e, t) {
  return fb[e] > fb[t];
}
function Jn() {
  if (!(typeof scheduler > `u`)) return scheduler;
}
function Yn(e, t) {
  let n = e?.priority,
    r = Jn();
  return n === `background`
    ? (t?.() ?? On(1))
    : r?.yield
      ? r.yield(e).catch(Wn)
      : r?.postTask
        ? r.postTask(Wn, e).catch(Wn)
        : t
          ? t()
          : n === `user-blocking`
            ? pb
            : On(0);
}
function Xn(e, t, n) {
  let r = -1 / 0,
    i,
    a = new Set();
  function o() {
    for (let e of a) e();
    a.clear();
  }
  function s() {
    return document.hidden ? (o(), !0) : !1;
  }
  function c() {
    Ln() && (document.addEventListener(`visibilitychange`, s), m.addEventListener(`pagehide`, o));
  }
  function l(n) {
    return new Promise((r) => {
      (setTimeout(r, mb),
        e(() => {
          Yn(n, t).then(r);
        }));
    });
  }
  function u(e) {
    return Ln()
      ? new Promise((t) => {
          let n = !0,
            r = () => {
              n && ((n = !1), a.delete(r), t());
            };
          (a.add(r), s() || c(), e.then(r, r));
        })
      : e;
  }
  function d(e, n) {
    let { continueAfter: r, ensureContinueBeforeUnload: i, ...a } = e,
      o = (n ?? r === `paint`) ? l(a) : Yn(a, t);
    return i ? u(o) : o;
  }
  function f(e, t, n) {
    n && e.pendingPaintYieldCount++;
    let a = d(t, n),
      o = t.signal,
      s = !0,
      c = (t) => {
        s &&
          ((s = !1),
          o?.removeEventListener(`abort`, l),
          t && (r = performance.now()),
          n && e.pendingPaintYieldCount--,
          i === e && e.pendingPaintYieldCount === 0 && (i = void 0));
      },
      l = () => c(!1);
    return (
      o?.aborted ? l() : o?.addEventListener(`abort`, l, { once: !0 }),
      a.then(
        () => c(!0),
        () => c(!0)
      ),
      a
    );
  }
  function p(e, t) {
    let a = i;
    if (!a) {
      let n = performance.now(),
        o = t ?? (e.priority === `user-blocking` ? lb : ub),
        s = Ln() && document.hidden ? db : o;
      if (n - r < s) return;
      ((a = { pendingPaintYieldCount: 0 }), (i = a));
    }
    let o = e.continueAfter === `paint` && (a.pendingPaintYieldCount > 0 || n?.() !== !1);
    return f(a, e, o);
  }
  function h(e) {
    let { batch: n, batchDuration: r, ...i } = e ?? {};
    return !Ln() && !t ? (n ? void 0 : pb) : n ? p(i, r) : d(i);
  }
  return h;
}
function Zn(e, t = !1) {
  let n = ``;
  if (m !== void 0)
    if (t) n = m.location.search;
    else {
      let e = m.history?.state?.queryParamBackAnchorSearch;
      n = e === void 0 ? m.location.search : e === `` ? `` : `?${e}`;
    }
  return n ? Qn(n, e) : e;
}
function Qn(e, t) {
  let n = t.indexOf(`#`),
    r = n === -1 ? t : t.substring(0, n),
    i = n === -1 ? `` : t.substring(n),
    a = r.indexOf(`?`),
    o = a === -1 ? r : r.substring(0, a),
    s = a === -1 ? `` : r.substring(a),
    c = new URLSearchParams(s),
    l = new URLSearchParams(e);
  for (let [e, t] of l) c.has(e) || (e !== _b && c.append(e, t));
  let u = c.toString();
  return u === `` ? r + i : o + `?` + u + i;
}
async function $n(e, t, n, r, i, a, o) {
  let s = e,
    c = !1,
    l = { ...a },
    u = Array.from(s.matchAll(vb)),
    d = await Promise.all(
      u.map(async (e) => {
        let s = e?.[0],
          u = e?.[1];
        if (!s || !u) throw Error(`Failed to replace path variables: unexpected regex match group`);
        let d = a[u];
        if (!d || !z(d)) throw Error(`No slug found for path variable ${u}`);
        let f = o?.get(i);
        if (!f || !t) return d;
        let p = f.getRecordIdBySlug(d, t),
          m = ft(p) ? await p : p;
        if (!m) return d;
        let h = f.getSlugByRecordId(m, n),
          g = ft(h) ? await h : h;
        if (!g) {
          c = !0;
          let e = f.getSlugByRecordId(m, r),
            t = ft(e) ? await e : e;
          return (t && (l[u] = t), t ?? d);
        }
        return ((l[u] = g), g);
      })
    ),
    f = 0,
    p = ``,
    m = !1;
  for (let e = 0; e < u.length; e++) {
    let t = u[e],
      n = d[e];
    !t ||
      !n ||
      ((p += s.substring(f, t.index)),
      (f = (t.index ?? 0) + (t[0]?.length ?? 0)),
      (p += d[e]),
      (m = !0));
  }
  return (
    m && ((p += s.substring(f)), (s = p)),
    { path: s, pathVariables: l, isMissingInLocale: c }
  );
}
function er(e, t) {
  return t ? `/${t}${e}` : e;
}
async function tr({
  currentLocale: e,
  nextLocale: t,
  defaultLocale: n,
  route: r,
  pathVariables: i,
  collectionUtils: a,
  preserveQueryParams: o,
}) {
  let { path: s, pathLocalized: c } = r,
    l = c?.[t.id] ?? s,
    u = { path: l, pathVariables: i, isMissingInLocale: !1 };
  if (!l) return u;
  if (i && r.collectionId)
    try {
      u = await $n(l, e, t, n, r.collectionId, i, a);
    } catch {}
  return (
    u.path !== void 0 && (u.path = er(u.path, t.slug)),
    o && u.path && (u.path = Zn(u.path, !0)),
    u
  );
}
async function nr({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r }) {
  let i = n?.collectionId;
  if (!i) return;
  let a = t?.get(i);
  if (!a || !r || !n?.path) return;
  let o = Array.from(n.path.matchAll(vb)).at(-1)?.[1];
  if (!o) return;
  let s = r[o];
  if (z(s)) return a.getRecordIdBySlug(s, e ?? void 0);
}
async function rr({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r }) {
  if (!e || e.id === hy) return;
  let i = n?.collectionId;
  if (!i) return;
  let a = t?.get(i);
  if (!a?.getContentLocaleIdByRecordId) return;
  let o = await nr({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r });
  if (o) return a.getContentLocaleIdByRecordId(o, e);
}
async function ir({
  activeLocale: e,
  defaultLocale: t,
  collectionUtilsCache: n,
  locales: r,
  pathVariables: i,
  route: a,
  routeId: o,
}) {
  if (!e || !a) return {};
  let s =
      (await rr({ activeLocale: e, collectionUtils: n, currentRoute: a, pathVariables: i })) ??
      a.canonicalLocaleIdByLocaleId?.[e.id],
    c = s ? r.find(({ id: e }) => e === s) : void 0;
  if (!c || c.id === e.id) return { contentLocaleId: s };
  let { pathVariables: l } = await tr({
    currentLocale: e,
    nextLocale: c,
    defaultLocale: t,
    route: a,
    routeId: o,
    pathVariables: i,
    collectionUtils: n,
    preserveQueryParams: !1,
  });
  return Mt(l ?? {}, i ?? {}, !1)
    ? { contentLocaleId: s }
    : { contentLocaleId: s, canonicalPathVariables: l };
}
function ar() {
  return f.useContext(xb);
}
function or() {
  return ar().activeLocale?.code ?? `en-US`;
}
function sr() {
  return f.useContext(Sb);
}
function cr() {
  let e = Dn(),
    { getRoute: t } = Ft(),
    { activeLocale: n, locales: r } = ar();
  return w(
    (i, a, o) => {
      if (!i || !t) return;
      let s = t(i),
        { pathVariables: c } = a;
      return ur(
        s,
        {
          routeId: i,
          pathVariables: c,
          locale: a.locale ?? n ?? void 0,
          locales: r,
          collectionUtils: e,
        },
        o
      );
    },
    [t, e, n, r]
  );
}
function lr(e, t = !0) {
  let n = cr();
  _(() => {
    if (!(!t || !Cb)) for (let t of e) n(t, {});
  }, [e, t, n]);
}
async function ur(e, t, n = {}) {
  if (!Cb || !e) return;
  let { priority: r = `background`, yieldBeforePreload: i = !0, shouldLoadRouteData: a = !0 } = n,
    o = e.page;
  if (!o || !vt(o)) return;
  let s = a && !!t;
  if (!(o.getStatus().hasLoaded && !s)) {
    i && (await gb({ priority: r }));
    try {
      let n = await o.preload();
      s && t && n && (await dr(n, e, t, r));
    } catch {}
  }
}
async function dr(e, t, n, r) {
  let i = e.loader;
  if (!i?.load) return;
  let { canonicalPathVariables: a } = await ir({
      activeLocale: n.locale ?? null,
      defaultLocale: n.locales?.find((e) => e.id === hy),
      collectionUtilsCache: n.collectionUtils,
      locales: n.locales ?? [],
      pathVariables: n.pathVariables,
      route: t,
      routeId: n.routeId,
    }),
    o = {
      signal: n.signal ?? new AbortController().signal,
      pathVariables: n.pathVariables ?? {},
      canonicalPathVariables: a,
      routeId: n.routeId,
      locale: n.locale,
      priority: r,
      collectionUtils: n.collectionUtils,
    };
  try {
    await i.load({}, o);
  } catch {}
}
function fr(e, t) {
  return e.replace(vb, (e, n) => {
    let r = t[n];
    return typeof r != `string` || r.length === 0 ? e : encodeURIComponent(r);
  });
}
function pr() {
  if (wb) return;
  wb = !0;
  let e = !1,
    t = () => {
      e = !0;
    };
  (m.addEventListener(`popstate`, t, { once: !0 }),
    queueMicrotask(() => {
      if ((m.removeEventListener(`popstate`, t), e)) {
        let e = `Popstate called synchronously during pushState(). Please report this to the Framer team.`;
        (console.error(e), gn(`published_site_load_recoverable_error`, { message: e }));
      }
    }));
}
function mr({ children: e, value: t }) {
  return A(Tb.Provider, { value: t, children: e });
}
function hr() {
  return f.useContext(Tb);
}
function gr(e, t, { global: n, routes: r }) {
  return r[e]?.[t] || n;
}
function _r(e) {
  let t = Eb,
    n = e.next(0),
    r = [n.value];
  for (; !n.done && t < Db;) ((n = e.next(t)), r.push(n.value), (t += Eb));
  return (
    r.length === 1 && r.push(n.value),
    { easing: `linear(${r.join(`,`)})`, duration: t - Eb }
  );
}
function vr(e) {
  return [parseFloat(e), e.endsWith(`px`) ? `px` : `%`];
}
function yr(e) {
  let { innerWidth: t, innerHeight: n } = m,
    [r, i] = vr(e.x),
    [a, o] = vr(e.y);
  return { x: i === `px` ? r : (r / 100) * t, y: o === `px` ? a : (a / 100) * n };
}
function br(e) {
  let [t, n] = vr(e);
  return n === `px` ? `calc(100% - ${t}px)` : `${100 - t}%`;
}
function xr(e) {
  let { x: t, y: n } = yr(e);
  return Math.hypot(Math.max(t, m.innerWidth - t), Math.max(n, m.innerHeight - n));
}
function Sr(e, t, n, r) {
  let i = `
      opacity: ${e.opacity};
      transform: translate(${e.x}, ${e.y}) scale(${e.scale}) rotateX(${e.rotateX}deg) rotateY(${e.rotateY}deg) rotateZ(${e.rotate}deg);
    `;
  return (e.mask && (i += r?.makeKeyframe?.(e.mask, t, n) || ``), i);
}
function Cr(e) {
  return e ? Ab[e] : void 0;
}
function wr(e, { transition: t, ...n }) {
  let r = `view-transition-` + e,
    i = { duration: `0s`, easing: `linear` };
  if (t.type === `tween`)
    ((i.duration = t.duration + `s`), (i.easing = `cubic-bezier(${t.ease.join(`,`)})`));
  else if (Tr(t)) {
    let { easing: e, duration: n } = _r(
      ae({ keyframes: [0, 1], ...Er(t), restDelta: 0.001, restSpeed: 1e-4 })
    );
    ((i.duration = n + `ms`), (i.easing = e));
  }
  let a = Cr(n?.mask?.type),
    o = Sr(n, `start`, e, a),
    s = Sr({ ...jb, mask: n.mask }, `end`, e, a);
  return (
    e === `exit` && ([o, s] = [s, o]),
    `
        ${n.mask && a?.makePropertyRules ? a.makePropertyRules(n.mask) : ``}

        @keyframes ${r} {
            0% {
                ${o}
            }

            100% {
                ${s}
            }
        }

        ::view-transition-${e === `enter` ? `new` : `old`}(root) {
            animation-name: ${r};
            animation-duration: ${i.duration};
            animation-delay: ${t.delay}s;
            animation-timing-function: ${i.easing};
            animation-fill-mode: both;
            ${n.mask && a?.makeStyles ? a.makeStyles(n.mask, e) : ``}
        }
    `
  );
}
function Tr(e) {
  return e.type === `spring`;
}
function Er(e) {
  return e.durationBasedSpring
    ? { duration: e.duration * 1e3, bounce: e.bounce }
    : { stiffness: e.stiffness, damping: e.damping, mass: e.mass };
}
function Dr({ exit: e = Nb, enter: t }) {
  let n = document.createElement(`style`);
  n.id = Mb;
  let r = `
        @media (prefers-reduced-motion) {
            ::view-transition-group(*),
            ::view-transition-old(*),
            ::view-transition-new(*) {
                animation: none !important;
            }
        }
    `;
  ((e.mask || t.mask || e.opacity || t.opacity || e.transition.delay || t.transition.delay) &&
    (r += `
            ::view-transition-old(*),
            ::view-transition-new(*) {
                mix-blend-mode: normal;
            }
        `),
    (r += `
        ::view-transition-old(*),
        ::view-transition-new(*) {
            backface-visibility: hidden;
        }
    `),
    (r += wr(`exit`, e)),
    (r += wr(`enter`, t)),
    (n.textContent = r),
    document.head.appendChild(n));
}
function Or() {
  ey(() => {
    R.render(() => {
      performance.mark(`framer-vt-remove`);
      let e = document.getElementById(Mb);
      e && document.head.removeChild(e);
    });
  });
}
function kr() {
  return !!document.startViewTransition;
}
function Ar(e) {
  return new Promise((t) => {
    R.render(() => {
      (performance.mark(`framer-vt-style`), Dr(e), t());
    });
  });
}
async function jr(e, t, n) {
  if (!kr()) {
    e();
    return;
  }
  if ((await Ar(t), n?.aborted)) return;
  performance.mark(`framer-vt`);
  let r = document.startViewTransition(async () => {
    (performance.mark(`framer-vt-freeze`),
      !n?.aborted && (n?.addEventListener(`abort`, () => r.skipTransition()), await e()));
  });
  return (
    r.updateCallbackDone
      .then(() => {
        performance.mark(`framer-vt-unfreeze`);
      })
      .catch(Pb),
    Promise.all([r.ready, r.finished])
      .then(() => {
        (performance.mark(`framer-vt-finished`), Or());
      })
      .catch(Pb),
    r
  );
}
function Mr() {
  let e = hr(),
    t = N(void 0);
  return (
    _(() => {
      t.current &&= (t.current(), void 0);
    }),
    w(
      (n, r, i, a) => {
        let o = gr(n, r, e);
        if (o) {
          let e = new Promise((e) => {
            t.current = e;
          });
          return jr(
            async () => {
              (i(), await e);
            },
            o,
            a
          );
        }
        i();
      },
      [e]
    )
  );
}
function Nr(e, t) {
  ey(() => {
    let n = document.querySelector(`link[rel='canonical']`);
    if (!n) return;
    let r = new URL(e, t);
    ((r.search = ``), n.setAttribute(`href`, r.toString()));
  });
}
function Pr(e, t) {
  ey(() => {
    let n = document.querySelector(`link[rel='canonical'][data-framer-generated-canonical]`);
    if (
      !e ||
      document.querySelector(`link[rel='canonical']:not([data-framer-generated-canonical])`)
    ) {
      n?.remove();
      return;
    }
    let r = new URL(e, t ?? document.baseURI);
    ((r.search = ``), (r.hash = ``));
    let i = n ?? document.createElement(`link`);
    (i.setAttribute(`rel`, `canonical`),
      i.setAttribute(`data-framer-generated-canonical`, ``),
      i.setAttribute(`href`, r.toString()),
      document.head.append(i));
  });
}
function Fr(e) {
  ey(() => {
    let t = Array.from(
      document.querySelectorAll(`link[rel='alternate'][hreflang][data-framer-generated-hreflang]`)
    );
    if (document.querySelector(`link[rel='canonical']:not([data-framer-generated-canonical])`)) {
      for (let e of t) e.remove();
      return;
    }
    let n = new Map();
    for (let e of t) {
      let t = e.getAttribute(`hreflang`);
      t && n.set(t, e);
    }
    let r = new Set();
    for (let { href: t, hrefLang: i } of e) {
      r.add(i);
      let e = n.get(i) ?? document.createElement(`link`);
      (e.setAttribute(`rel`, `alternate`),
        e.setAttribute(`data-framer-generated-hreflang`, ``),
        e.setAttribute(`href`, t),
        e.setAttribute(`hreflang`, i),
        document.head.append(e));
    }
    for (let e of t) {
      let t = e.getAttribute(`hreflang`);
      (!t || !r.has(t)) && e.remove();
    }
  });
}
function Ir(e, t, n, r = T) {
  r(() => {
    let t = async (e) => (await gb({ ...n, continueAfter: `paint` }), e()),
      r = t(e);
    return () => {
      (async () => {
        let e = await r;
        e && t(e);
      })();
    };
  }, t);
}
function Lr(e) {
  let t = N(new Set());
  return (
    Ir(
      () => {
        for (let e of t.current) e();
        t.current.clear();
      },
      void 0,
      { priority: `user-blocking` }
    ),
    w(
      (n) => {
        let r,
          i = new Promise((e) => {
            ((r = e), t.current.add(e));
          });
        if (!e) return { promise: i, measureDetail: n, ignore: null };
        let a = `${e}-start`,
          o = `${e}-end`,
          s = !1;
        return (
          performance.mark(a),
          i
            .finally(() => {
              s || (performance.mark(o), performance.measure(e, { start: a, end: o, detail: n }));
            })
            .catch((e) => {
              console.error(e);
            }),
          {
            promise: i,
            measureDetail: n,
            ignore: () => {
              ((s = !0), r && (t.current.delete(r), r()));
            },
          }
        );
      },
      [e]
    )
  );
}
function Rr(e) {
  return B(e) && `routeId` in e;
}
function zr(e = m.history.state) {
  return Rr(e) ? e : void 0;
}
function Br(e) {
  return e?.entryId;
}
function Vr(e) {
  Lb = e;
}
function Hr() {
  return Lb;
}
function Ur() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
function Wr(e, t) {
  return Gr(e, Br(e) ?? Br(t));
}
function Gr(e, t = Ur()) {
  return { ...e, entryId: t };
}
function Kr(e, t) {
  (performance.mark(`framer-history-replace`), Vr(Wr(e, zr())), t && Nr(t, m.location.href));
  let n =
    !t || t === m.location.href
      ? m.History.prototype.replaceState.bind(m.history)
      : m.history.replaceState.bind(m.history);
  try {
    n(Lb, ``, t);
  } catch {}
}
function qr(e) {
  (performance.mark(`framer-history-replace`),
    Vr(Gr(e)),
    History.prototype.replaceState.call(m.history, Lb, ``, void 0));
}
function Jr(e) {
  let t = m.navigation?.transition;
  if (!t) {
    e();
    return;
  }
  let n = () => {
    let n = m.navigation.transition;
    if (n && n !== t) {
      Jr(e);
      return;
    }
    e();
  };
  t.finished.then(n, n);
}
function Yr(e, t) {
  (performance.mark(`framer-history-push`), Vr(Gr(e)), Nr(t, m.location.href), pr());
  try {
    m.history.pushState(Lb, ``, t);
  } catch {}
}
function Xr({
  disabled: e,
  routeId: t,
  initialPathVariables: n,
  initialLocaleId: r,
  initialContentLocaleId: i,
  initialCanonicalPathVariables: a,
}) {
  T(() => {
    if (e) return;
    performance.mark(`framer-history-set-initial-state`);
    let o = m.location.hash ? m.location.hash.slice(1) : void 0;
    Kr({
      ...zr(),
      routeId: t,
      hash: o,
      pathVariables: n,
      localeId: r,
      contentLocaleId: i,
      canonicalPathVariables: a,
    });
  }, []);
}
function Zr(e, t, n) {
  let r = Mr(),
    i = Lr(`framer-route-change`),
    { onHistoryTraversal: a, usesCustomScrollRestoration: o } = e,
    s = o ? `manual` : `after-transition`,
    c = N(void 0),
    l = w(() => {
      (c.current?.resolve(), (c.current = void 0));
    }, []),
    u = w(
      async ({ state: e }) => {
        if (!Rr(e)) return;
        let o = i({ popstate: !0 }),
          c = Ht();
        (o.promise.finally(c), Br(Hr()) !== (Br(e) ?? Br(zr())) && a(), Vr(e));
        let {
            routeId: u,
            hash: d,
            pathVariables: f,
            localeId: p,
            contentLocaleId: h,
            canonicalPathVariables: g,
          } = e,
          _ = z(d) ? d : m.location.hash ? m.location.hash.slice(1) : void 0,
          v = !1,
          y = () => {
            v ||=
              (n(
                u,
                z(p) ? p : void 0,
                _,
                m.location.pathname + m.location.search + m.location.hash,
                B(f) ? f : void 0,
                h,
                g,
                !0,
                o,
                !1
              ),
              !0);
          },
          b = s === `after-transition`;
        (await Promise.resolve(r(t.current, u, y))
          .then((e) => e?.updateCallbackDone)
          .catch(y)
          .finally(() => {
            b || l();
          }),
          await o.promise,
          b && l(),
          await m.navigation?.transition?.finished.catch(Xv),
          Ib(),
          Nr(m.location.href));
      },
      [t, i, a, l, n, r, s]
    ),
    d = w(
      (e) => {
        if (e.navigationType !== `traverse` || !e.canIntercept) return;
        let t = e.destination?.getState();
        Rr(t) &&
          e.intercept({
            async handler() {
              (await new Promise((e, t) => {
                c.current = { resolve: e, reject: t };
              }),
                (c.current = void 0));
            },
            scroll: s,
          });
      },
      [s]
    );
  _(
    () => (
      m.addEventListener(`popstate`, u),
      Rb && m.navigation.addEventListener(`navigate`, d),
      () => {
        (m.removeEventListener(`popstate`, u),
          Rb && m.navigation.removeEventListener(`navigate`, d));
      }
    ),
    [u, d]
  );
}
async function Qr(e, t, n, r) {
  if (!e.path || !t) return !1;
  let i = r + er(fr(e.path, t), n.slug);
  return (await fetch(i, { method: `HEAD`, redirect: `manual` })).type === `opaqueredirect`
    ? ((m.location.href = m.location.origin + i), !0)
    : !1;
}
function $r() {
  let e = Dn();
  return w((t) => ei({ ...t, collectionUtils: e }), [e]);
}
async function ei({ sitePrefix: e, ...t }) {
  let n = await tr(t);
  if (n) {
    try {
      localStorage.preferredLocale = t.nextLocale.code;
    } catch {}
    try {
      if (!z(n.path)) throw Error(`Expected result.path to be a string`);
      if (n.isMissingInLocale && (await Qr(t.route, n.pathVariables, t.nextLocale, e))) return;
    } catch {}
    return n;
  }
}
function ti(e, t) {
  let n = Br(zr());
  n &&
    Jr(() => {
      let r = zr();
      if (!r || Br(r) !== n) return;
      let i = { ...r.paginationInfo, [e]: t };
      Kr({ ...r, paginationInfo: i });
    });
}
function ni(e) {
  let t = N(Promise.resolve()),
    n = N(),
    r = w(
      (r) => {
        if (r.navigationType === `traverse` || !r.canIntercept) return;
        let i = n.current;
        (i?.signal.addEventListener(`abort`, () => {
          i.abort(`user aborted`);
        }),
          r.intercept({ handler: () => t.current, scroll: e ? `manual` : `after-transition` }));
      },
      [e]
    );
  return w(
    (e, i, a) => {
      if (!Rb) {
        a?.();
        return;
      }
      ((t.current = e),
        (n.current = i),
        m.navigation.addEventListener(`navigate`, r),
        a?.(),
        e.finally(() => {
          t.current === e &&
            ((n.current = void 0), m.navigation.removeEventListener(`navigate`, r));
        }));
    },
    [r]
  );
}
function ri(e) {
  let t = 0,
    n = e.length;
  for (; t < n && e[t] === `-`;) t++;
  for (; n > t && e[n - 1] === `-`;) n--;
  return e.slice(t, n);
}
function ii(e) {
  return ri(e.trim().toLowerCase().replace(zb, `-`));
}
function ai({ children: e, value: t }) {
  return A(Vb.Provider, { value: t, children: e });
}
function oi() {
  return l(Vb);
}
function si(e, t) {
  let n = M(() => ({ inputs: t, result: e() }))[0],
    r = N(!0),
    i = N(n),
    a =
      r.current || (t && i.current.inputs && Mt(t, i.current.inputs, !1))
        ? i.current
        : { inputs: t, result: e() };
  return (
    _(() => {
      ((r.current = !1), (i.current = a));
    }, [a]),
    a.result
  );
}
function ci(e, t) {
  return si(() => e, t);
}
function li() {
  return m.location.search;
}
function ui() {
  return ``;
}
function di(e) {
  return (
    Ub.add(e),
    m.addEventListener(`popstate`, e),
    () => {
      (Ub.delete(e), m.removeEventListener(`popstate`, e));
    }
  );
}
function fi() {
  for (let e of Ub) e();
}
function pi({ children: e, routerRenderKey: n, isNavigationCommitPending: r }) {
  let i = oi() === `preview`,
    [a, o] = M(``),
    c = N(n);
  Hb(() => {
    c.current = n;
  }, [n]);
  let l = t(di, li, ui),
    u = ee(l),
    d = n !== ee(n),
    f = i ? a : d ? l : u,
    p = w(
      async (e) => {
        if (i) {
          s(() => {
            o((t) => e(new URLSearchParams(t)).toString());
          });
          return;
        }
        let t = r(),
          a = n;
        if ((await gb({ continueAfter: `paint` }), t || r() || c.current !== a)) return;
        let l = zr();
        if (!l) return;
        let u = new URL(m.location.href),
          d = e(u.searchParams).toString();
        u.search = d;
        let f = l.queryParamBackAnchorSearch,
          p = m.location.search.slice(1),
          h = f === void 0 && d !== p,
          g = f !== void 0 && d === f,
          _ = { ...l, queryParamBackAnchorSearch: g ? void 0 : (f ?? (h ? p : void 0)) },
          v = u.toString();
        (h || g ? Yr(_, v) : Kr(_, v), fi());
      },
      [r, i, n]
    ),
    h = si(() => ({ urlSearchParams: new URLSearchParams(f), replaceSearchParams: p }), [f, p]);
  return A(Wb.Provider, { value: h, children: e });
}
function mi({ parameterName: e }) {
  let t = N(e),
    { urlSearchParams: n, replaceSearchParams: r } = l(Wb);
  return [
    d(() => n.getAll(t.current), [n]),
    w(
      async (e) => {
        it(e) &&
          (await r((n) => {
            let r = t.current,
              i = new URLSearchParams(),
              a = !1;
            for (let [t, o] of n.entries()) {
              if (t !== r) {
                i.append(t, o);
                continue;
              }
              if (!a) {
                a = !0;
                for (let t of e) z(t) && i.append(r, t);
              }
            }
            if (!a) for (let t of e) z(t) && i.append(r, t);
            return i;
          }));
      },
      [r]
    ),
  ];
}
function hi({ initialValue: e, parameterName: t, optional: n }) {
  let r = N(n ? void 0 : z(e) ? e : ``),
    [i, a] = mi({ parameterName: t });
  return [
    d(() => (i.length === 0 ? r.current : (i[0] ?? ``)), [i]),
    w(
      async (e) => {
        if (e === r.current) return a(my);
        if (z(e)) return a([e]);
      },
      [a]
    ),
  ];
}
function gi({ collectionId: e, initialValue: t, parameterName: n, optional: r }) {
  let i = Dn(),
    a = ar().activeLocale ?? void 0,
    o = N(r ? void 0 : t),
    [s, c] = hi({ initialValue: void 0, parameterName: n, optional: !0 });
  return [
    d(() => (z(s) ? vi(_i(i, e).getRecordIdBySlug(s, a)) : o.current), [i, e, a, s]),
    w(
      async (t) => {
        if (ot(t)) return c(void 0);
        let n = await _i(i, e).getSlugByRecordId(t, a);
        z(n) && (await c(n));
      },
      [i, e, a, c]
    ),
  ];
}
function _i(e, t) {
  let n = e?.get(t);
  return (V(n, () => `CollectionUtilsCache not found for collectionId: ${t}`), n);
}
function vi(e) {
  if (ft(e)) throw e;
  return e;
}
function yi(e, t) {
  if (!e.startsWith(`/`) || !t.startsWith(`/`))
    throw Error(`from/to paths are expected to be absolute`);
  let [n] = bi(e),
    [r, i] = bi(t),
    a = xi(n, r);
  return (
    a === `` && (a = `.`),
    !a.startsWith(`.`) && !a.startsWith(`/`) && (a = `./` + a),
    a + `/` + i
  );
}
function bi(e) {
  let t = e.lastIndexOf(`/`);
  return [e.substring(0, t + 1), e.substring(t + 1)];
}
function xi(e, t) {
  if (e === t || ((e = `/` + Si(e)), (t = `/` + Si(t)), e === t)) return ``;
  let n = e.length,
    r = n - 1,
    i = t.length - 1,
    a = r < i ? r : i,
    o = -1,
    s = 0;
  for (; s < a; s++) {
    let n = qb(e, 1 + s);
    if (n !== qb(t, 1 + s)) break;
    n === Kb && (o = s);
  }
  if (s === a)
    if (i > a) {
      if (qb(t, 1 + s) === Kb) return Yb(t, 1 + s + 1);
      if (s === 0) return Yb(t, 1 + s);
    } else r > a && (qb(e, 1 + s) === Kb ? (o = s) : s === 0 && (o = 0));
  let c = ``;
  for (s = 1 + o + 1; s <= n; ++s)
    (s === n || qb(e, s) === Kb) && (c += c.length === 0 ? `..` : `/..`);
  return `${c}${Yb(t, 1 + o)}`;
}
function Si(e) {
  let t = ``,
    n = 0,
    r = -1,
    i = 0,
    a = 0;
  for (let o = 0; o <= e.length; ++o) {
    if (o < e.length) a = qb(e, o);
    else if (Qb(a)) break;
    else a = Kb;
    if (Qb(a)) {
      if (!(r === o - 1 || i === 1))
        if (i === 2) {
          if (t.length < 2 || n !== 2 || qb(t, t.length - 1) !== Gb || qb(t, t.length - 2) !== Gb) {
            if (t.length > 2) {
              let e = Jb(t, Zb);
              (e === -1 ? ((t = ``), (n = 0)) : ((t = Yb(t, 0, e)), (n = t.length - 1 - Jb(t, Zb))),
                (r = o),
                (i = 0));
              continue;
            } else if (t.length !== 0) {
              ((t = ``), (n = 0), (r = o), (i = 0));
              continue;
            }
          }
          Xb && ((t += t.length > 0 ? `${Zb}..` : `..`), (n = 2));
        } else
          (t.length > 0 ? (t += `${Zb}${Yb(e, r + 1, o)}`) : (t = Yb(e, r + 1, o)),
            (n = o - r - 1));
      ((r = o), (i = 0));
    } else a === Gb && i !== -1 ? ++i : (i = -1);
  }
  return t;
}
function Ci(e) {
  if (!e) return ``;
  let t;
  try {
    t = new URL(e);
  } catch {
    return ``;
  }
  return t.pathname === `/` || m.location.origin !== t.origin
    ? ``
    : t.pathname.endsWith(`/`)
      ? t.pathname.slice(0, -1)
      : t.pathname;
}
function wi(e, t) {
  let n = e.replace(vb, (e, n) => t[n] ?? e);
  if (!n.includes(`:`)) return n;
}
function Ti(e, t, n) {
  let r = Object.assign({}, t.elements, n);
  if (e.startsWith(`:`)) {
    let n = e.slice(1),
      i = t.elementPatterns?.[n];
    if (i) return wi(i, r);
  }
  if (e.includes(`:`)) return wi(e, r);
  let i = t.elements?.[e];
  return i ? wi(i, r) : e;
}
function Ei(
  e,
  {
    currentRoutePath: t,
    currentRoutePathLocalized: n,
    currentPathVariables: r,
    hash: i,
    pathVariables: a,
    hashVariables: o,
    relative: s = !0,
    preserveQueryParams: c,
    onlyHash: l = !1,
    siteCanonicalURL: u,
    localeId: d,
    localeSlug: f,
  }
) {
  let p;
  if ((i && e && (p = Ti(i, e, o)), l)) return p ?? ``;
  let h = t ?? `/`;
  (n && d && (h = n[d] ?? h), r && (h = h.replace(vb, (e, t) => String(r[t] || e))));
  let g = (d ? e?.pathLocalized?.[d] : void 0) ?? e?.path ?? `/`;
  a && (g = g.replace(vb, (e, t) => String(a[t] || e)));
  let _ = !!(h === g && p),
    v = !_ && a !== void 0 && t !== void 0 && e?.path !== void 0 && t === e.path && h !== g;
  if (s)
    if ($b.has(h) && m !== void 0) {
      let e = Ci(u);
      g = yi(m.location.pathname, e + g);
    } else g = yi(h, g);
  else g = er(g, f);
  let y = _ || v;
  return ((c || y) && (g = Zn(g, y)), p && (g = `${g}#${p}`), g);
}
function Di(e, t) {
  let n = document.currentScript?.parentElement;
  n &&
    n.addEventListener(`submit`, (r) => {
      n.hasAttribute(e) || (r.preventDefault(), n.setAttribute(t, ``));
    });
}
function Oi() {
  return `(${Di.toString()})("${nx}","${rx}")`;
}
function ki(e, t) {
  _(() => {
    let n = e.current;
    if (!n || (n.setAttribute(nx, ``), !n.hasAttribute(rx))) return;
    n.removeAttribute(rx);
    let r = !1;
    return (
      queueMicrotask(() => {
        r || (n.reportValidity() && t(n));
      }),
      () => {
        r = !0;
      }
    );
  }, []);
}
function Ai() {
  let e = new Event(`change`, { bubbles: !0 });
  return ((e[ex] = 1), e);
}
function ji() {
  let e = new MouseEvent(`click`, { bubbles: !0 });
  return ((e[ex] = 1), e);
}
function Mi(e) {
  return e instanceof HTMLInputElement && (e.type === `checkbox` || e.type === `radio`)
    ? `checked`
    : `value`;
}
function Ni(e) {
  return ex in e && e[ex] === 1;
}
function Pi(e) {
  return tx in e.nativeEvent && e.nativeEvent[tx] === 1;
}
function Fi(e) {
  let n = N(!1),
    r = N(null),
    i = t(ty, ry, ix);
  return (
    _(() => {
      if (!i) return;
      let t = r.current;
      if (n.current || !t) return;
      n.current = !0;
      let a = Mi(t),
        o = t[a];
      if (o === (a === `checked` ? !!e : e)) return;
      if (t.type === `radio` && o === !0) {
        ((t.checked = !1), t.dispatchEvent(ji()));
        return;
      }
      if (a === `checked`) {
        let e = ji();
        ((e[tx] = 1), t.dispatchEvent(e), t.dispatchEvent(ji()));
        return;
      }
      if (t.nodeName === `SELECT`) {
        t.dispatchEvent(Ai());
        return;
      }
      let s = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(t), a)?.set;
      if (!s) return;
      s.call(t, ``);
      let c = Ai();
      ((c[tx] = 1),
        t.dispatchEvent(c),
        queueMicrotask(() => {
          (s.call(t, o), t.dispatchEvent(Ai()));
        }));
    }, [i]),
    r
  );
}
function Ii() {
  if (!ax) return;
  ((sx = !0), performance.mark(`framer-react-event-handling-start`));
  let e = { capture: !0 },
    t = document.body;
  ax.forEach((n) => t.addEventListener(n, ox, e));
}
function Li() {
  return (
    _(() => {
      if (!sx || !ax) return;
      let e = { capture: !0 },
        t = document.body;
      (ax.forEach((n) => t.removeEventListener(n, ox, e)),
        (ax = void 0),
        performance.mark(`framer-react-event-handling-end`));
    }, []),
    null
  );
}
function Ri(e) {
  let t = !1;
  return function (...n) {
    if (!t) return ((t = !0), e.apply(this, n));
  };
}
function zi(e, t, n) {
  try {
    performance.measure(e, t, n);
  } catch (t) {
    console.warn(`Could not measure ${e}`, t);
  }
}
function Bi() {
  ((lx = new cx()), lx.render.markStart());
}
function Vi() {
  (a(() => {
    lx?.useInsertionEffects.markRouterStart();
  }, []),
    T(() => {
      lx?.useLayoutEffects.markRouterStart();
    }, []),
    _(() => {
      lx?.useEffects.markRouterStart();
    }, []));
}
function Hi() {
  (a(() => {
    (lx?.render.markEnd(), lx?.useInsertionEffects.markStart());
  }, []),
    T(() => {
      if ((lx?.useLayoutEffects.markStart(), document.visibilityState !== `visible`)) {
        ux = !0;
        return;
      }
      R.read(() => {
        (lx?.browserRendering.requestAnimationFrame.markStart(),
          lx?.unattributedHydrationOverhead.measure());
      });
    }, []),
    _(() => {
      (lx?.useEffects.markStart(),
        lx?.browserRendering.hasStarted ||
          (lx?.mutationEffects.measure(), lx?.useEffects.markAreSynchronous()));
    }, []));
}
function Ui() {
  (a(() => {
    lx?.useInsertionEffects.markEnd();
  }, []),
    T(() => {
      (lx?.useLayoutEffects.markEnd(),
        !(ux || document.visibilityState !== `visible`) &&
          R.read(() => {
            (lx?.browserRendering.requestAnimationFrame.markEnd(),
              gb().then(() => {
                lx?.browserRendering.layoutStylePaint.markEnd();
              }));
          }));
    }, []),
    _(() => {
      lx?.useEffects.markEnd();
    }, []));
}
function Wi() {
  return (Hi(), null);
}
function Gi() {
  return (Ui(), null);
}
function Ki(e, t) {
  let n = { style: t, "data-framer-root": `` };
  return f.isValidElement(e) ? f.cloneElement(e, n) : A(e, { ...n });
}
function qi() {
  return mx;
}
function Ji(e) {
  if (hx?.lastRoutes !== e) {
    let t = {},
      n = {},
      r = [],
      i = {},
      a = e;
    for (let r in e) {
      let i = e[r];
      V(i, `route must be defined`);
      let { path: a, pathLocalized: o } = i;
      if (a && ((t[a] = { path: a, depth: Zi(a), routeId: r }), o))
        for (let e in o) {
          let t = o[e];
          V(t, `localizedPath must be defined`);
          let i = Zi(t),
            a = (n[e] ||= {});
          a[t] = { path: t, depth: i, routeId: r };
        }
    }
    ((r = Object.values(t)), r.sort(({ depth: e }, { depth: t }) => t - e));
    for (let e in n) {
      let t = n[e];
      if (!t) continue;
      let r = Object.values(t);
      (r.sort(({ depth: e }, { depth: t }) => t - e), (i[e] = r));
    }
    hx = { pathRoutes: t, pathRoutesLocalized: n, paths: r, pathsLocalized: i, lastRoutes: a };
  }
  return {
    pathRoutes: hx.pathRoutes,
    paths: hx.paths,
    pathRoutesLocalized: hx.pathRoutesLocalized,
    pathsLocalized: hx.pathsLocalized,
  };
}
function Yi(e, t, n = !0, r = qi()) {
  return Xi(e, t, r, n);
}
function Xi(e, t, n, r = !0) {
  let { pathRoutes: i, paths: a, pathRoutesLocalized: o, pathsLocalized: s } = Ji(e),
    c,
    l,
    u = !1;
  if (n.length > 0) {
    let e = t.split(`/`).find(Boolean);
    if (
      (e &&
        ((c = n.find(({ slug: t }) => t === e)),
        c && ((l = c.id), (t = t.substring(c.slug.length + 1)), (u = !0))),
      !l)
    ) {
      let e = n.find(({ slug: e }) => e === ``);
      e && (l = e.id);
    }
  }
  if (l && u) {
    let e = o[l],
      n = e ? e[t] : void 0;
    if (n) {
      let e = Qi(t, n.path);
      if (e.isMatch) return { routeId: n.routeId, localeId: l, pathVariables: e.pathVariables };
    }
  }
  let d = i[t];
  if (d) {
    let e = Qi(t, d.path);
    if (e.isMatch) return { routeId: d.routeId, localeId: l, pathVariables: e.pathVariables };
  }
  if (l && u) {
    let e = s[l];
    if (e)
      for (let { path: n, routeId: r } of e) {
        let e = Qi(t, n);
        if (e.isMatch) return { routeId: r, localeId: l, pathVariables: e.pathVariables };
      }
  }
  for (let { path: e, routeId: n } of a) {
    let r = Qi(t, e);
    if (r.isMatch) return { routeId: n, localeId: l, pathVariables: r.pathVariables };
  }
  if (!r) throw Error(`No exact match found for path`);
  let f = i[`/`];
  if (f) return { routeId: f.routeId, localeId: l };
  let p = Object.keys(e)[0];
  if (!p) throw Error(`Router should not have undefined routes`);
  return { routeId: p, localeId: l };
}
function Zi(e) {
  let t = e.replace(/^\/|\/$/gu, ``);
  return t === `` ? 0 : t.split(`/`).length;
}
function Qi(e, t) {
  let n = [],
    r = $i(t).replace(vb, (e, t) => (n.push(t), `([^/]+)`)),
    i = RegExp(r + `$`),
    a = e.match(i);
  if (!a) return { isMatch: !1 };
  if (a.length === 1) return { isMatch: !0 };
  let o = {},
    s = a.slice(1);
  for (let e = 0; e < n.length; ++e) {
    let t = n[e];
    if (t === void 0) continue;
    let r = s[e],
      i = o[t];
    if (i) {
      if (i !== r) return { isMatch: !1 };
      continue;
    }
    if (r === void 0) throw Error(`Path variable values cannot be undefined`);
    o[t] = r;
  }
  return { isMatch: !0, pathVariables: o };
}
function $i(e) {
  return e.replace(/[|\\{}()[\]^$+*?.]/gu, `\\$&`).replace(/-/gu, `\\x2d`);
}
function ea(e) {
  return e.startsWith(`"`) && e.endsWith(`"`) ? e.slice(1, -1) : e;
}
function ta(e) {
  let t = new Map();
  if (!e) return t;
  for (let n of e.split(`,`)) {
    let [e, ...r] = n.split(`;`),
      i = e?.trim().toLowerCase();
    if (!i) continue;
    let a = ``;
    for (let e of r) {
      let t = e.indexOf(`=`);
      t !== -1 && e.slice(0, t).trim().toLowerCase() === `desc` && (a = ea(e.slice(t + 1).trim()));
    }
    t.set(i, a);
  }
  return t;
}
function na(e, t) {
  let n = e.toLowerCase(),
    r = ta(t).get(n);
  if (r !== void 0) return { name: n, description: r };
}
function ra(e) {
  if (m === void 0 || typeof performance > `u` || !(`PerformanceServerTiming` in m)) return;
  let t = performance.getEntriesByType(`navigation`)[0]?.serverTiming;
  if (!t || t.length === 0) return;
  let n = t.find((t) => t.name === e);
  if (n) return { name: n.name, description: n.description };
}
function ia() {
  let e = ra(`abtests`);
  return new URLSearchParams(e?.description);
}
function aa(e, t, n) {
  let r = e[n];
  if (!r) return;
  let i = r.abTestingParentId ?? n,
    a = e[i];
  if (!a) return;
  let { abTestingParentId: o, ...s } = r,
    c = a.elements || r.elements ? { ...a.elements, ...r.elements } : void 0;
  e[i] = {
    ...s,
    includedLocales: a.includedLocales,
    elements: c,
    abTestingVariantId: n,
    abTestId: t,
  };
}
function oa(e, t) {
  for (let [n, r] of t) aa(e, n, r);
}
function sa(e) {
  for (let t in e) e[t]?.abTestingParentId && delete e[t];
}
function ca(e, t) {
  if (!e[t] || !e[t].abTestingParentId) return;
  let n = e[t].abTestingParentId,
    r = e[n],
    { abTestingParentId: i, ...a } = e[t],
    o = r?.elements || a.elements ? { ...r?.elements, ...a.elements } : void 0;
  e[n] = { ...a, includedLocales: r?.includedLocales, elements: o, abTestingVariantId: t };
}
function la(e, t) {
  if (m === void 0) return t;
  let n = t;
  if (t) {
    ca(e, t);
    let r = e[t]?.abTestingParentId;
    r && (n = r);
  }
  return (oa(e, ia()), sa(e), n);
}
function ua(e) {
  (_(() => {
    if (e.robots) {
      let t = document.querySelector(`meta[name="robots"]`);
      t
        ? t.setAttribute(`content`, e.robots)
        : ((t = document.createElement(`meta`)),
          t.setAttribute(`name`, `robots`),
          t.setAttribute(`content`, e.robots),
          document.head.appendChild(t));
    }
  }, [e.robots]),
    a(() => {
      ((document.title = e.title || ``),
        e.viewport &&
          document.querySelector(`meta[name="viewport"]`)?.setAttribute(`content`, e.viewport));
    }, [e.title, e.viewport]));
}
function da(e, ...t) {
  gx.has(e) || (gx.add(e), console.warn(e, ...t));
}
function fa(e, t, n) {
  da(`Deprecation warning: ${e} will be removed in version ${t}${n ? `, use ${n} instead` : ``}.`);
}
function pa(e) {
  return (
    typeof e == `object` &&
    !!e &&
    yx in e &&
    e[yx] instanceof Function &&
    bx in e &&
    e[bx] instanceof Function
  );
}
function ma(e, t) {
  return {
    interpolate(e, n) {
      let r = e.get(),
        i = n.get(),
        a = vx(r);
      return (e) => {
        let n = t.interpolate(r, i)(e);
        return (a.set(n), a);
      };
    },
    difference(e, n) {
      let r = e.get();
      return t.difference(r, n.get());
    },
  };
}
function ha(e, t) {
  let n = 10 ** Math.round(Math.abs(t));
  return Math.round(e * n) / n;
}
function ga(e, t) {
  return t === 0 ? Math.round(e) : ((t -= t | 0), t < 0 && (t = 1 - t), Math.round(e - t) + t);
}
function _a(e) {
  return Math.round(e * 2) / 2;
}
function va(e, t) {
  return { x: e, y: t };
}
function ya(e) {
  switch (e) {
    case `linear`:
      return [0, 0, 1, 1];
    case `ease`:
      return [0.25, 0.1, 0.25, 1];
    case `ease-in`:
      return [0.42, 0, 1, 1];
    case `ease-out`:
      return [0, 0, 0.58, 1];
    case `ease-in-out`:
      return [0.42, 0, 0.58, 1];
  }
}
function ba(e, t, n, r = 12) {
  let i = n;
  for (let n = 1, a = r, o = 1 <= a; o ? n < a : n > a; o ? n++ : n--) i -= e(i) / t(i);
  return i;
}
function xa(e, t) {
  return e * Math.sqrt(1 - t ** 2);
}
function Sa(e) {
  return e
    ? typeof e.dampingRatio == `number` ||
        typeof e.duration == `number` ||
        typeof e.mass == `number`
    : !1;
}
function Ca(e, t, n, r = !1) {
  let [i, a] = t,
    [o, s] = n,
    c = a - i;
  if (c === 0) return (s + o) / 2;
  let l = s - o;
  if (l === 0) return o;
  let u = o + ((e - i) / c) * l;
  if (r === !0)
    if (o < s) {
      if (u < o) return o;
      if (u > s) return s;
    } else {
      if (u > o) return o;
      if (u < s) return s;
    }
  return u;
}
function wa(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function Ta(e) {
  let t = Ea(e);
  return t === void 0 ? 0 : e.includes(`%`) ? t / 100 : t;
}
function Ea(e) {
  let t = /\d?\.?\d+/u.exec(e);
  return t ? Number(t[0]) : void 0;
}
function Da(e, t, n) {
  return (
    (Lx.rgb_r = e / 255),
    (Lx.rgb_g = t / 255),
    (Lx.rgb_b = n / 255),
    Lx.rgbToHsluv(),
    { h: Lx.hsluv_h, s: Lx.hsluv_s, l: Lx.hsluv_l }
  );
}
function Oa(e, t, n, r = 1) {
  return (
    (Lx.hsluv_h = e),
    (Lx.hsluv_s = t),
    (Lx.hsluv_l = n),
    Lx.hsluvToRgb(),
    { r: Lx.rgb_r * 255, g: Lx.rgb_g * 255, b: Lx.rgb_b * 255, a: r }
  );
}
function ka(e, t, n, r) {
  let i = Math.round(e),
    a = Math.round(t * 100),
    o = Math.round(n * 100);
  return r === void 0 || r === 1
    ? `hsv(` + i + `, ` + a + `%, ` + o + `%)`
    : `hsva(` + i + `, ` + a + `%, ` + o + `%, ` + r + `)`;
}
function Aa(e, t, n) {
  return {
    r: wa(e) ? La(e, 255) * 255 : 0,
    g: wa(t) ? La(t, 255) * 255 : 0,
    b: wa(n) ? La(n, 255) * 255 : 0,
  };
}
function ja(e, t, n, r) {
  let i = [
    Ba(Math.round(e).toString(16)),
    Ba(Math.round(t).toString(16)),
    Ba(Math.round(n).toString(16)),
  ];
  return r &&
    i[0].charAt(0) === i[0].charAt(1) &&
    i[1].charAt(0) === i[1].charAt(1) &&
    i[2].charAt(0) === i[2].charAt(1)
    ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0)
    : i.join(``);
}
function Ma(e, t, n) {
  let r,
    i,
    a = La(e, 255),
    o = La(t, 255),
    s = La(n, 255),
    c = Math.max(a, o, s),
    l = Math.min(a, o, s),
    u = (i = r = (c + l) / 2);
  if (c === l) u = i = 0;
  else {
    let e = c - l;
    switch (((i = r > 0.5 ? e / (2 - c - l) : e / (c + l)), c)) {
      case a:
        u = (o - s) / e + (o < s ? 6 : 0);
        break;
      case o:
        u = (s - a) / e + 2;
        break;
      case s:
        u = (a - o) / e + 4;
        break;
    }
    u /= 6;
  }
  return { h: u * 360, s: i, l: r };
}
function Na(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && --n,
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function Pa(e, t, n) {
  let r, i, a;
  if (((e = La(e, 360)), (t = La(t * 100, 100)), (n = La(n * 100, 100)), t === 0)) r = i = a = n;
  else {
    let o = n < 0.5 ? n * (1 + t) : n + t - n * t,
      s = 2 * n - o;
    ((r = Na(s, o, e + 1 / 3)), (i = Na(s, o, e)), (a = Na(s, o, e - 1 / 3)));
  }
  return { r: r * 255, g: i * 255, b: a * 255 };
}
function Fa(e, t, n) {
  ((e = La(e, 255)), (t = La(t, 255)), (n = La(n, 255)));
  let r = Math.max(e, t, n),
    i = Math.min(e, t, n),
    a = r - i,
    o = 0,
    s = r === 0 ? 0 : a / r,
    c = r;
  if (r === i) o = 0;
  else {
    switch (r) {
      case e:
        o = (t - n) / a + (t < n ? 6 : 0);
        break;
      case t:
        o = (n - e) / a + 2;
        break;
      case n:
        o = (e - t) / a + 4;
        break;
    }
    o /= 6;
  }
  return { h: o, s, v: c };
}
function Ia(e, t, n) {
  ((e = La(e, 360) * 6), (t = La(t * 100, 100)), (n = La(n * 100, 100)));
  let r = Math.floor(e),
    i = e - r,
    a = n * (1 - t),
    o = n * (1 - i * t),
    s = n * (1 - (1 - i) * t),
    c = r % 6,
    l = [n, o, a, a, s, n][c],
    u = [s, n, n, o, a, a][c],
    d = [a, a, s, n, n, o][c];
  return { r: l * 255, g: u * 255, b: d * 255 };
}
function La(e, t) {
  let n, r;
  if (((n = typeof t == `string` ? parseFloat(t) : t), typeof e == `string`)) {
    Ra(e) && (e = `100%`);
    let t = za(e);
    ((r = Math.min(n, Math.max(0, parseFloat(e)))), t && (r = Math.floor(r * n) / 100));
  } else r = e;
  return Math.abs(r - n) < 1e-6 ? 1 : (r % n) / n;
}
function Ra(e) {
  return typeof e == `string` && e.includes(`.`) && parseFloat(e) === 1;
}
function za(e) {
  return typeof e == `string` && e.includes(`%`);
}
function Ba(e) {
  return e.length === 1 ? `0` + e : `` + e;
}
function Va(e) {
  if (e.includes(`gradient(`) || e.includes(`var(`)) return !1;
  let t = e
      .replace(/^[\s,#]+/u, ``)
      .trimEnd()
      .toLowerCase(),
    n = Fx[t];
  if ((n && (t = n), t === `transparent`)) return { r: 0, g: 0, b: 0, a: 0, format: `name` };
  let r;
  return (r = Rx.rgb.exec(t))
    ? {
        r: parseInt(r[1] ?? ``),
        g: parseInt(r[2] ?? ``),
        b: parseInt(r[3] ?? ``),
        a: 1,
        format: `rgb`,
      }
    : (r = Rx.rgba.exec(t))
      ? {
          r: parseInt(r[1] ?? ``),
          g: parseInt(r[2] ?? ``),
          b: parseInt(r[3] ?? ``),
          a: parseFloat(r[4] ?? ``),
          format: `rgb`,
        }
      : (r = Rx.hsl.exec(t))
        ? { h: parseInt(r[1] ?? ``), s: Ta(r[2] ?? ``), l: Ta(r[3] ?? ``), a: 1, format: `hsl` }
        : (r = Rx.hsla.exec(t))
          ? {
              h: parseInt(r[1] ?? ``),
              s: Ta(r[2] ?? ``),
              l: Ta(r[3] ?? ``),
              a: parseFloat(r[4] ?? ``),
              format: `hsl`,
            }
          : (r = Rx.hsv.exec(t))
            ? { h: parseInt(r[1] ?? ``), s: Ta(r[2] ?? ``), v: Ta(r[3] ?? ``), a: 1, format: `hsv` }
            : (r = Rx.hsva.exec(t))
              ? {
                  h: parseInt(r[1] ?? ``),
                  s: Ta(r[2] ?? ``),
                  v: Ta(r[3] ?? ``),
                  a: parseFloat(r[4] ?? ``),
                  format: `hsv`,
                }
              : (r = Rx.hex8.exec(t))
                ? {
                    r: Ha(r[1] ?? ``),
                    g: Ha(r[2] ?? ``),
                    b: Ha(r[3] ?? ``),
                    a: Ua(r[4] ?? ``),
                    format: n ? `name` : `hex`,
                  }
                : (r = Rx.hex6.exec(t))
                  ? {
                      r: Ha(r[1] ?? ``),
                      g: Ha(r[2] ?? ``),
                      b: Ha(r[3] ?? ``),
                      a: 1,
                      format: n ? `name` : `hex`,
                    }
                  : (r = Rx.hex4.exec(t))
                    ? {
                        r: Ha(`${r[1]}${r[1]}`),
                        g: Ha(`${r[2]}${r[2]}`),
                        b: Ha(`${r[3]}${r[3]}`),
                        a: Ua(r[4] + `` + r[4]),
                        format: n ? `name` : `hex`,
                      }
                    : (r = Rx.hex3.exec(t))
                      ? {
                          r: Ha(`${r[1]}${r[1]}`),
                          g: Ha(`${r[2]}${r[2]}`),
                          b: Ha(`${r[3]}${r[3]}`),
                          a: 1,
                          format: n ? `name` : `hex`,
                        }
                      : !1;
}
function Ha(e) {
  return parseInt(e, 16);
}
function Ua(e) {
  return Ha(e) / 255;
}
function Wa(e) {
  let t = zx.exec(e);
  if (!t) return null;
  let { r: n = `0`, g: r = `0`, b: i = `0`, a } = t.groups ?? {};
  return { r: parseFloat(n), g: parseFloat(r), b: parseFloat(i), a: a ? parseFloat(a) : 1 };
}
function Ga(e = 0) {
  let t = Math.abs(e);
  return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
}
function Ka({ r: e, g: t, b: n, a: r }) {
  return { r: Ga(e), g: Ga(t), b: Ga(n), a: r };
}
function qa(e = 0) {
  let t = Math.abs(e);
  return t > 0.0031308 ? (Math.sign(e) || 1) * (1.055 * t ** (1 / 2.4) - 0.055) : e * 12.92;
}
function Ja({ r: e, g: t, b: n, a: r }) {
  return { r: qa(e), g: qa(t), b: qa(n), a: r };
}
function Ya({ r: e, g: t, b: n, a: r }) {
  let i = Math.max(e, t, n),
    a = Math.min(e, t, n),
    o = { h: 0, s: i === 0 ? 0 : 1 - a / i, v: i, a: r };
  return (
    i - a !== 0 &&
      (o.h =
        (i === e
          ? (t - n) / (i - a) + (t < n ? 6 : 0)
          : i === t
            ? (n - e) / (i - a) + 2
            : (e - t) / (i - a) + 4) * 60),
    o
  );
}
function Xa(e) {
  return (e %= 360) < 0 ? e + 360 : e;
}
function Za({ h: e = 0, s: t = 0, v: n = 0, a: r = 1 }) {
  let i = Xa(e),
    a = Math.abs(((i / 60) % 2) - 1);
  switch (Math.floor(i / 60)) {
    case 0:
      return { r: n, g: n * (1 - t * a), b: n * (1 - t), a: r };
    case 1:
      return { r: n * (1 - t * a), g: n, b: n * (1 - t), a: r };
    case 2:
      return { r: n * (1 - t), g: n, b: n * (1 - t * a), a: r };
    case 3:
      return { r: n * (1 - t), g: n * (1 - t * a), b: n, a: r };
    case 4:
      return { r: n * (1 - t * a), g: n * (1 - t), b: n, a: r };
    case 5:
      return { r: n, g: n * (1 - t), b: n * (1 - t * a), a: r };
    default:
      return { r: n * (1 - t), g: n * (1 - t), b: n * (1 - t), a: r };
  }
}
function Qa(e) {
  return Ux(Hx(e));
}
function $a(e) {
  return Vx(Bx(e));
}
function eo(e) {
  return Wx.srgbFromValue(e);
}
function to(e, t, n, r = 1) {
  let i;
  return (
    typeof e == `number` &&
    !Number.isNaN(e) &&
    typeof t == `number` &&
    !Number.isNaN(t) &&
    typeof n == `number` &&
    !Number.isNaN(n)
      ? (i = io({ r: e, g: t, b: n, a: r }))
      : typeof e == `string`
        ? (i = no(e))
        : typeof e == `object` &&
          (i =
            e.hasOwnProperty(`r`) && e.hasOwnProperty(`g`) && e.hasOwnProperty(`b`)
              ? io(e)
              : ao(e)),
    i
  );
}
function no(e) {
  let t = Va(e);
  if (t) return t.format === `hsl` ? ao(t) : t.format === `hsv` ? ro(t) : io(t);
}
function ro(e) {
  let t = Ia(e.h, e.s, e.v);
  return { ...Ma(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : oo(e.a) };
}
function io(e) {
  let t = Aa(e.r, e.g, e.b);
  return { ...Ma(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : oo(e.a) };
}
function ao(e) {
  let t,
    n,
    r,
    i = { r: 0, g: 0, b: 0 },
    a = { h: 0, s: 0, l: 0 };
  return (
    (t = wa(e.h) ? e.h : 0),
    (t = (t + 360) % 360),
    (n = wa(e.s) ? e.s : 1),
    typeof e.s == `string` && (n = Ea(e.s)),
    (r = wa(e.l) ? e.l : 0.5),
    typeof e.l == `string` && (r = Ea(e.l)),
    (i = Pa(t, n, r)),
    (a = { h: t, s: n, l: r }),
    { ...i, ...a, a: e.a === void 0 ? 1 : e.a, format: `hsl` }
  );
}
function oo(e) {
  return ((e = parseFloat(e)), e < 0 && (e = 0), (Number.isNaN(e) || e > 1) && (e = 1), e);
}
function so(e) {
  return typeof e == `function` && e.interpolationFor && typeof e.interpolationFor == `function`;
}
function co() {
  return K.location.origin === `https://screenshot.framer.invalid`;
}
function lo() {
  gS || ((gS = !0), Me(bS));
}
function uo(e, t) {
  return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
}
function fo(e, t) {
  return `${_S}${e}%${vS}${t.join(vS)}`;
}
function po(e, t, n, r) {
  fa(`animate()`, `2.0.0`, `the new animation API (https://www.framer.com/api/animation/)`);
  let i = e,
    a;
  a = pa(e) || $x(e) ? e.get() : vx.objectToValues(e);
  let o = new mS(i, a, t, n, r);
  return (o.play(), o);
}
function mo({ children: e }) {
  if (l(SS).top) return A(E, { children: e });
  let t = N({
      byId: {},
      byName: {},
      byLastId: {},
      byPossibleId: {},
      byLastName: {},
      byLayoutId: {},
      count: { byId: {}, byName: {} },
    }),
    n = N({ byId: {}, byName: {}, byLastId: {}, byPossibleId: {}, byLastName: {}, byLayoutId: {} }),
    r = N(new Set()).current,
    i = N({
      getLayoutId: w(({ id: e, name: i, duplicatedFrom: a }) => {
        if (!e) return null;
        let o = i ? `byName` : `byId`,
          s = t.current[o][e];
        if (s) return s;
        let c = i || e;
        if (!a && !r.has(c) && (!t.current.byLayoutId[c] || t.current.byLayoutId[c] === c))
          return (
            t.current.count[o][c] === void 0 &&
              ((t.current.count[o][c] = 0), (t.current.byLayoutId[c] = c), (n.current[o][e] = c)),
            r.add(c),
            c
          );
        let l;
        if (a?.length)
          for (let s = a.length - 1; s >= 0; s--) {
            let c = a[s];
            V(!!c, `duplicatedId must be defined`);
            let u = t.current[o][c],
              d = t.current.byLastId[c];
            if (d && !l) {
              let e = t.current.byLayoutId[d],
                n = !e || e === i;
              d && !r.has(d) && (!i || n) && (l = [d, c]);
            }
            let f = u ? t.current.byLayoutId[u] : void 0,
              p = !f || f === i;
            if (u && !r.has(u) && (!i || p))
              return ((n.current[o][e] = u), (n.current.byLastId[c] = u), r.add(u), u);
          }
        let u = t.current.byLastId[e];
        if (u && !r.has(u)) return (r.add(u), (n.current.byId[e] = u), u);
        if (l) {
          let [t, i] = l;
          return ((n.current[o][e] = t), (n.current.byLastId[i] = t), r.add(t), t);
        }
        let d = t.current.byPossibleId[e];
        if (d && !r.has(d)) return (r.add(d), (n.current.byId[e] = d), d);
        let f = a?.[0],
          p = i || f || e,
          { layoutId: m, value: h } = ho(p, (t.current.count[o][p] ?? -1) + 1, r);
        if (((t.current.count[o][p] = h), (n.current[o][e] = m), a?.length && !i)) {
          let e = a[a.length - 1];
          if ((e && (n.current.byLastId[e] = m), a.length > 1))
            for (let e = 0; e < a.length - 1; e++) {
              let t = a[e];
              t !== void 0 && (n.current.byPossibleId[t] || (n.current.byPossibleId[t] = m));
            }
        }
        return ((n.current.byLayoutId[m] = c), r.add(m), m);
      }, []),
      persistLayoutIdCache: w(() => {
        ((t.current = {
          byId: { ...t.current.byId, ...n.current.byId },
          byLastId: { ...t.current.byLastId, ...n.current.byLastId },
          byPossibleId: { ...t.current.byPossibleId, ...n.current.byPossibleId },
          byName: { ...t.current.byName, ...n.current.byName },
          byLastName: { ...t.current.byLastName, ...n.current.byLastName },
          byLayoutId: { ...t.current.byLayoutId, ...n.current.byLayoutId },
          count: { ...t.current.count, byName: {} },
        }),
          (n.current = {
            byId: {},
            byName: {},
            byLastId: {},
            byPossibleId: {},
            byLastName: {},
            byLayoutId: {},
          }),
          r.clear());
      }, []),
      top: !0,
      enabled: !0,
    }).current;
  return A(SS.Provider, { value: i, children: e });
}
function ho(e, t, n) {
  let r = t,
    i = r ? `${e}-${r}` : e;
  for (; n.has(i);) (r++, (i = `${e}-${r}`));
  return { layoutId: i, value: r };
}
function go({ enabled: e = !0, ...t }) {
  let n = l(SS),
    r = d(() => ({ ...n, enabled: e }), [e]);
  return A(SS.Provider, { ...t, value: r });
}
function _o(e) {
  let t = N(null);
  return (t.current === null && (t.current = e()), t.current);
}
function vo(e) {
  let { error: t, file: n } = e,
    r = n ? `Error in ${yo(n)}` : `Error`,
    i = t instanceof Error ? t.message : `` + t;
  return j(`div`, {
    style: wS,
    children: [
      A(`div`, { className: `text`, style: ES, children: r }),
      i && A(`div`, { className: `text`, style: DS, children: i }),
    ],
  });
}
function yo(e) {
  return e.startsWith(`./`) ? e.replace(`./`, ``) : e;
}
function bo() {
  let e = J.current();
  return e === J.canvas || e === J.export;
}
function xo() {
  let [e] = M(() => bo());
  return e;
}
function So(e) {
  let t = Object.create(Object.prototype);
  return (n) => (t[n] === void 0 && (t[n] = e(n)), t[n]);
}
function Co(e, t) {
  if (e === void 0 || t === void 0) return;
  let n = e,
    r = t,
    i = 0;
  t > e && ((n = t), (r = e), (i = 1));
  let a = n / r,
    o = [];
  for (let e of zS) {
    if (n <= e) return o;
    o.push({ maxSideSize: e, width: i === 0 ? e : Math.trunc(e / a) });
  }
  return o;
}
function wo(e, t) {
  try {
    let n = new URL(e);
    return (
      t ? n.searchParams.set(`scale-down-to`, `${t}`) : n.searchParams.delete(`scale-down-to`),
      n.toString()
    );
  } catch {
    return e;
  }
}
function To(e, t, n) {
  if (!n || n.length === 0 || !t.pixelWidth) return;
  let r = [];
  for (let t of n) {
    if (t.width < BS) continue;
    let n = wo(e, t.maxSideSize);
    r.push(`${n} ${t.width}w`);
  }
  return (r.push(`${wo(e, null)} ${t.pixelWidth}w`), r.join(`, `) || void 0);
}
function Eo(e, t, n) {
  if (!t.pixelWidth || !t.pixelHeight || !n?.width || !n?.height) return;
  let r = [],
    i = Math.max(t.pixelWidth, t.pixelHeight),
    a = Math.max(n.width / t.pixelWidth, n.height / t.pixelHeight);
  for (let t of RS) {
    let n = wo(e, Math.round(i * t * a));
    r.push({ src: n, scale: t });
  }
  return r;
}
function Do(e, t, n) {
  if (![`auto`, `lossless`].includes(t.preferredSize ?? ``)) return { src: n, srcSet: void 0 };
  if (e) {
    let r = Eo(n, t, e);
    if (!r?.length) return { src: n, srcSet: void 0 };
    let [i, ...a] = r;
    return { src: i?.src, srcSet: a.map(({ src: e, scale: t }) => `${e} ${t}x`).join(`, `) };
  } else return { src: n, srcSet: To(n, t, Co(t.pixelWidth, t.pixelHeight)) };
}
function Oo() {
  return {
    backgroundRepeat: `repeat`,
    backgroundPosition: `left top`,
    backgroundSize: `64px auto`,
    backgroundImage: pt(FS.imagePlaceholderSvg),
  };
}
function ko(e) {
  switch (e) {
    case `fit`:
      return `contain`;
    case `stretch`:
      return `fill`;
    default:
      return `cover`;
  }
}
function Ao(e, t) {
  let n = e ?? `center`,
    r = t ?? `center`;
  return n === `center` && r === `center` ? `center` : n + ` ` + r;
}
function jo(e) {
  return {
    display: `block`,
    width: `100%`,
    height: `100%`,
    ...LS,
    objectPosition: Ao(e.positionX, e.positionY),
    objectFit: ko(e.fit),
  };
}
function Mo(e) {
  let t = f.useRef(e ? `auto` : `async`),
    n = w((e) => {
      ((t.current = `auto`), (e.decoding = `auto`));
    }, []),
    r = w(
      (e) => {
        n(e.currentTarget);
      },
      [n]
    ),
    i = w(
      (e) => {
        e?.complete && n(e);
      },
      [n]
    );
  return { decoding: t.current, onImageLoad: r, onImageMount: i };
}
function No({
  image: e,
  containerSize: t,
  nodeId: n,
  alt: r,
  draggable: i,
  avoidAsyncDecoding: a,
}) {
  let o = FS.useImageSource(e, t, n),
    s = jo(e),
    { decoding: c, onImageLoad: l, onImageMount: u } = Mo(a),
    { srcSet: d, src: f } =
      `srcSet` in e ? { src: o, srcSet: e.srcSet } : Do(e.nodeFixedSize, e, o);
  return A(`img`, {
    suppressHydrationWarning: !0,
    ref: u,
    decoding: c,
    fetchpriority: e.fetchPriority,
    loading: e.loading,
    width: e.pixelWidth,
    height: e.pixelHeight,
    sizes: d ? e.sizes : void 0,
    srcSet: d,
    src: f,
    onLoad: l,
    alt: r ?? e.alt ?? ``,
    style: s,
    draggable: i,
  });
}
function Po({ image: e, containerSize: t, nodeId: n }) {
  let r = f.useRef(null),
    i = FS.useImageElement(e, t, n),
    a = jo(e);
  return (
    f.useLayoutEffect(() => {
      let e = r.current;
      if (e !== null)
        return (
          e.appendChild(i),
          () => {
            e.removeChild(i);
          }
        );
    }, [i]),
    Object.assign(i.style, a),
    A(`div`, { ref: r, style: { display: `contents`, ...LS } })
  );
}
function Fo({ nodeId: e, image: t, containerSize: n }) {
  let r = f.useRef(null),
    i = FS.useImageSource(t, n, e);
  return (
    f.useLayoutEffect(() => {
      let n = r.current;
      if (n === null) return;
      let a = jo(t);
      FS.renderOptimizedCanvasImage(n, i, a, e);
    }, [e, t, i]),
    A(`div`, { ref: r, style: { display: `contents`, ...LS } })
  );
}
function Io({ layoutId: e, image: t, ...n }) {
  e && (e += `-background`);
  let r = null,
    i = !!e,
    a = null;
  if (z(t.src))
    if (t.fit === `tile` && t.pixelWidth && t.pixelHeight) {
      let e = rt(t.backgroundSize) ? t.backgroundSize : 1,
        n = { width: Math.round(e * t.pixelWidth), height: Math.round(e * t.pixelHeight) },
        o = _a(e * (t.pixelWidth / 2)),
        s = FS.useImageSource(t, n);
      ((r = {
        ...VS,
        backgroundImage: `url(${s})`,
        backgroundRepeat: `repeat`,
        backgroundPosition: Ao(t.positionX, t.positionY),
        opacity: void 0,
        border: 0,
        backgroundSize: `${o}px auto`,
      }),
        (a = null),
        (i = !0));
    } else
      a =
        J.current() === J.canvas
          ? FS.canRenderOptimizedCanvasImage(FS.useImageSource(t))
            ? A(Fo, { image: t, ...n })
            : A(Po, { image: t, ...n })
          : A(No, { image: t, avoidAsyncDecoding: J.current() === J.export, ...n });
  let o = a ? VS : (r ?? { ...VS, ...Oo() });
  return i
    ? A(I.div, { layoutId: e, style: o, "data-framer-background-image-wrapper": !0, children: a })
    : A(`div`, { style: o, "data-framer-background-image-wrapper": !0, children: a });
}
function Lo(e, t, n = !0) {
  let { borderWidth: r, borderStyle: i, borderColor: a } = e;
  if (!r) return;
  let o, s, c, l;
  if (
    (typeof r == `number`
      ? (o = s = c = l = r)
      : ((o = r.top || 0), (s = r.bottom || 0), (c = r.left || 0), (l = r.right || 0)),
    !(o === 0 && s === 0 && c === 0 && l === 0))
  ) {
    if (n && o === s && o === c && o === l) {
      t.border = `${o}px ${i} ${a}`;
      return;
    }
    ((t.borderStyle = e.borderStyle),
      (t.borderColor = e.borderColor),
      (t.borderTopWidth = `${o}px`),
      (t.borderBottomWidth = `${s}px`),
      (t.borderLeftWidth = `${c}px`),
      (t.borderRightWidth = `${l}px`));
  }
}
function Ro(e) {
  let t = e.layoutId ? `${e.layoutId}-border` : void 0;
  if (!e.borderWidth) return null;
  let n = {
    position: `absolute`,
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    ...LS,
    pointerEvents: `none`,
  };
  return e.border
    ? ((n.border = e.border), A(I.div, { style: n }))
    : (Lo(e, n, !1), A(I.div, { "data-frame-border": !0, style: n, layoutId: t }));
}
function zo(e, t) {
  let { _forwardedOverrideId: n, _forwardedOverrides: r, id: i } = t,
    a = n ?? i,
    o = r && a ? r[a] : void 0;
  return (o && typeof o == `string` && (e = { ...e, src: o }), e);
}
function Bo(e) {
  let { background: t, image: n } = e;
  if (n !== void 0 && t && !US.isImageObject(t)) return;
  let r = null;
  if (((r = z(n) ? { alt: ``, src: n } : vx.get(t, null)), US.isImageObject(r))) return zo(r, e);
}
function Vo(e) {
  return !e || (!Object.keys(e).length && e.constructor === Object);
}
function Ho(e) {
  return typeof e != `string` && typeof e != `number`;
}
function Uo(e) {
  return e != null && typeof e != `boolean` && !Vo(e);
}
function U(e) {
  return Number.isFinite(e);
}
function Wo(e) {
  return (Math.PI / 180) * e;
}
function Go(e) {
  return ot(e) ? !1 : e === 2 || e === 5;
}
function Ko(e) {
  if (typeof e == `string`) {
    let t = e.trim();
    if (t === `auto`) return 2;
    if (t.endsWith(`fr`)) return 3;
    if (t.endsWith(`%`)) return 1;
    if (t.endsWith(`vw`) || t.endsWith(`vh`)) return 4;
  }
  return 0;
}
function qo(e, t, n, r) {
  if (typeof t == `string`) {
    if (t.endsWith(`%`) && n)
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * n.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * n.height;
        default:
          break;
      }
    if (t.endsWith(`vh`)) {
      if (!r) return Jo(e);
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * r.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * r.height;
        default:
          break;
      }
    }
    return parseFloat(t);
  }
  return t;
}
function Jo(e) {
  switch (e) {
    case `minWidth`:
    case `minHeight`:
      return -1 / 0;
    case `maxWidth`:
    case `maxHeight`:
      return 1 / 0;
    default:
      H(e, `unknown constraint key`);
  }
}
function Yo(e, t, n, r) {
  return (
    t.minHeight && (e = Math.max(qo(`minHeight`, t.minHeight, n, r), e)),
    t.maxHeight && (e = Math.min(qo(`maxHeight`, t.maxHeight, n, r), e)),
    e
  );
}
function Xo(e, t, n, r) {
  return (
    t.minWidth && (e = Math.max(qo(`minWidth`, t.minWidth, n, r), e)),
    t.maxWidth && (e = Math.min(qo(`maxWidth`, t.maxWidth, n, r), e)),
    e
  );
}
function Zo(e, t, n, r, i) {
  let a = Xo(U(e) ? e : JS, n, r, i),
    o = Yo(U(t) ? t : YS, n, r, i);
  return (
    U(n.aspectRatio) &&
      n.aspectRatio > 0 &&
      (U(n.left) && U(n.right)
        ? (o = a / n.aspectRatio)
        : (U(n.top) && U(n.bottom)) || n.widthType === 0
          ? (a = o * n.aspectRatio)
          : (o = a / n.aspectRatio)),
    { width: a, height: o }
  );
}
function Qo(e, t) {
  return !U(e) || !U(t) ? null : e + t;
}
function $o(e) {
  return (
    typeof e.right == `string` ||
    typeof e.bottom == `string` ||
    (typeof e.left == `string` && (!e.center || e.center === `y`)) ||
    (typeof e.top == `string` && (!e.center || e.center === `x`))
  );
}
function es(e) {
  return !e._constraints || $o(e) ? !1 : e._constraints.enabled;
}
function ts(e) {
  let { size: t } = e,
    { width: n, height: r } = e;
  return (
    U(t) && (n === void 0 && (n = t), r === void 0 && (r = t)),
    U(n) && U(r) ? { width: n, height: r } : null
  );
}
function ns(e) {
  let t = ts(e);
  if (t === null) return null;
  let { left: n, top: r } = e;
  return U(n) && U(r) ? { x: n, y: r, ...t } : null;
}
function rs(e, t, n = !0) {
  if (e.positionFixed || e.positionAbsolute) return null;
  let r = t === 1 || t === 2;
  if (!es(e) || r) return ns(e);
  let i = is(e),
    a = as(t),
    o = a ? { sizing: a, positioning: a, viewport: null } : null;
  return qS.toRect(i, o, null, n, null);
}
function is(e) {
  let { left: t, right: n, top: r, bottom: i, center: a, _constraints: o, size: s } = e,
    { width: c, height: l } = e;
  (c === void 0 && (c = s), l === void 0 && (l = s));
  let { aspectRatio: u, autoSize: d } = o,
    f = KS.quickfix({
      left: U(t),
      right: U(n),
      top: U(r),
      bottom: U(i),
      widthType: Ko(c),
      heightType: Ko(l),
      aspectRatio: u || null,
      fixedSize: d === !0,
    }),
    p = null,
    m = null,
    h = 0,
    g = 0;
  if (f.widthType !== 0 && typeof c == `string`) {
    let e = parseFloat(c);
    c.endsWith(`fr`) ? ((h = 3), (p = e)) : c === `auto` ? (h = 2) : ((h = 1), (p = e / 100));
  } else c !== void 0 && typeof c != `string` && (p = c);
  if (f.heightType !== 0 && typeof l == `string`) {
    let e = parseFloat(l);
    l.endsWith(`fr`)
      ? ((g = 3), (m = e))
      : l === `auto`
        ? (g = 2)
        : ((g = 1), (m = parseFloat(l) / 100));
  } else l !== void 0 && typeof l != `string` && (m = l);
  let _ = 0.5,
    v = 0.5;
  return (
    (a === !0 || a === `x`) && ((f.left = !1), typeof t == `string` && (_ = parseFloat(t) / 100)),
    (a === !0 || a === `y`) && ((f.top = !1), typeof r == `string` && (v = parseFloat(r) / 100)),
    {
      left: f.left ? t : null,
      right: f.right ? n : null,
      top: f.top ? r : null,
      bottom: f.bottom ? i : null,
      widthType: h,
      heightType: g,
      width: p,
      height: m,
      aspectRatio: f.aspectRatio || null,
      centerAnchorX: _,
      centerAnchorY: v,
      minHeight: e.minHeight,
      maxHeight: e.maxHeight,
      minWidth: e.minWidth,
      maxWidth: e.maxWidth,
    }
  );
}
function as(e) {
  return e === 0 || e === 1 || e === 2 ? null : e;
}
function os() {
  return f.useContext(XS).parentSize;
}
function ss(e) {
  return typeof e == `object`;
}
function cs(e) {
  return ss(e) ? e.width : e;
}
function ls(e) {
  return ss(e) ? e.height : e;
}
function us(e, t) {
  return A(ZS, { parentSize: t, children: e });
}
function ds(e) {
  return rs(e, os(), !0);
}
function fs({ width: e, height: t }) {
  return e === `auto` || e === `min-content` || t === `auto` || t === `min-content`;
}
function ps(e) {
  if (e) {
    if (e.pixelHeight && e.pixelWidth) return { width: e.pixelWidth, height: e.pixelHeight };
    if (e.src === void 0) return { width: 1, height: 1 };
  }
}
function ms(e) {
  return e && e !== `search` && e !== `slot` && e !== `template` ? I[e] : I.div;
}
function hs(e) {
  let t = !1,
    n;
  return {
    get value() {
      return ((t ||= ((n = e()), !0)), n);
    },
  };
}
function gs(e, t, n = $S) {
  if (!(!e || n.has(e) || typeof document > `u`)) {
    if ((n.add(e), !t)) {
      if (!eC) {
        let e = document.createElement(`style`);
        if (
          (e.setAttribute(`type`, `text/css`),
          e.setAttribute(`data-framer-css`, `true`),
          !document.head)
        ) {
          console.warn(`not injecting CSS: the document is missing a <head> element`);
          return;
        }
        if ((document.head.appendChild(e), e.sheet)) eC = e.sheet;
        else {
          console.warn(`not injecting CSS: injected <style> element does not have a sheet`, e);
          return;
        }
      }
      t = eC;
    }
    try {
      t.insertRule(e, t.cssRules.length);
    } catch {}
  }
}
function _s() {
  return tC !== void 0;
}
function vs(e, t) {
  tC?.(e, t);
}
function ys() {
  return co() ? J.preview : J.current();
}
function bs(e) {
  return typeof e == `number` ? e : e.startsWith(`--`) ? Z.variable(e) : e === `` ? `""` : e;
}
function xs(e) {
  return e !== CC && e !== wC;
}
function Ss(e) {
  for (let t in e) if (xs(t) && e?.[t] === !0) return !0;
  return !1;
}
function Cs(e, t, n, r, i) {
  let a = f.useRef(null),
    o = f.useCallback(
      (e) => {
        t &&
          a.current !== !1 &&
          ((a.current = !1),
          e.currentTarget.setCustomValidity(` `),
          e.currentTarget.reportValidity(),
          t(e));
      },
      [t]
    ),
    s = f.useCallback(
      (r) => {
        if ((n?.(r), !t && !e)) return;
        let i = r.target.validity;
        a.current === !1 &&
          !Ss(i) &&
          (r.currentTarget.setCustomValidity(``),
          r.target.reportValidity(),
          (a.current = !0),
          e?.());
      },
      [t, e, n]
    ),
    c = f.useCallback(
      (e) => {
        if (!t) {
          r?.(e);
          return;
        }
        if (a.current === !1) return;
        let n = e.currentTarget.validity;
        if (Ss(n)) {
          o(e);
          return;
        }
        r?.(e);
      },
      [o, r, t]
    );
  return f.useMemo(() => ({ onInvalid: o, onChange: s, onBlur: c, onFocus: i }), [o, s, c, i]);
}
function ws(e, t, n) {
  let r = e + Math.max(t, 1) - 1;
  switch (n) {
    case `decimal`:
      return Ts(r);
    case `lower-alpha`:
    case `upper-alpha`:
    case `lower-latin`:
    case `upper-latin`:
      return Es(r);
    case `lower-roman`:
    case `upper-roman`:
      return Os(r);
    default:
      return Ts(r);
  }
}
function Ts(e) {
  return String(e).length;
}
function Es(e) {
  let t = 1;
  for (; Ds(t) < e;) t++;
  return t;
}
function Ds(e) {
  let t = 0;
  for (let n = 0; n < e; n++) t += 26 ** (n + 1);
  return t;
}
function Os(e) {
  let t = 0;
  for (let n of MC) {
    if (e < n) return t;
    t++;
  }
  let n = Math.floor((e - 888) / 1e3);
  return n >= 1 ? Math.max(t, n + 12) : t;
}
function ks(e, t) {
  return Z.variable(...e.flatMap((e) => [`${e}-rgb`, e]), t);
}
function As(e, t) {
  return `${e} > ${t}, ${e} > .ssr-variant > ${t}`;
}
function js() {
  return J.current() === J.preview ? KC.value : GC.value;
}
function Ms(e) {
  return aC(e, js, `framer-lib-combinedCSSRules`);
}
function Ns(e, t, n) {
  ((e[`data-framer-layout-hint-center-x`] = t === !0 || t === `x` || void 0),
    (e[`data-framer-layout-hint-center-y`] = t === !0 || t === `y` || void 0),
    (e[`data-framer-layout-hint-x`] = n?.x),
    (e[`data-framer-layout-hint-y`] = n?.y));
}
function Ps(e, t) {
  let n = {};
  return (
    J.current() === J.canvas &&
      Ns(n, qC ? e : void 0, {
        x: typeof t?.x == `number` ? t.x : void 0,
        y: typeof t?.y == `number` ? t.y : void 0,
      }),
    n
  );
}
function Fs(e) {
  return e.replace(/^id_/u, ``).replace(/\\/gu, ``);
}
function Is(e, t) {
  if (!t && ((t = e.children), !t)) return { props: e, children: t };
  let n = e._forwardedOverrides;
  return (
    n &&
      (t = f.Children.map(t, (e) =>
        f.isValidElement(e) ? f.cloneElement(e, { _forwardedOverrides: n }) : e
      )),
    { props: e, children: t }
  );
}
function Ls(e) {
  return (t, n) =>
    e === !0
      ? `translate(-50%, -50%) ${n}`
      : e === `x`
        ? `translateX(-50%) ${n}`
        : e === `y`
          ? `translateY(-50%) ${n}`
          : n || `none`;
}
function Rs(e, { specificLayoutId: t, postfix: n } = {}) {
  let { name: r, layoutIdKey: i, duplicatedFrom: a, __fromCodeComponentNode: o = !1, drag: s } = e,
    { getLayoutId: c, enabled: u } = l(SS);
  return d(() => {
    if (!u) return e.layoutId;
    let l = t || e.layoutId;
    if (!l && (s || !i || o)) return;
    let d = l || c({ id: i, name: r, duplicatedFrom: a });
    if (d) return n ? `${d}-${n}` : d;
  }, [u]);
}
function zs() {
  let [e, t] = f.useState(0);
  return f.useCallback(() => t((e) => e + 1), []);
}
function Bs(e) {
  let t = zs();
  _(() => {
    let n = e?.current;
    if (n)
      return (
        XC?.observeElementWithCallback(e.current, t),
        () => {
          XC?.unobserve(n);
        }
      );
  }, [e, t]);
}
function Vs(e) {
  return [
    ...(e.firstElementChild && e.firstElementChild.hasAttribute(ZC)
      ? e.firstElementChild.children
      : e.children),
  ]
    .filter(Hs)
    .map(Us);
}
function Hs(e) {
  return e instanceof HTMLBaseElement ||
    e instanceof HTMLHeadElement ||
    e instanceof HTMLLinkElement ||
    e instanceof HTMLMetaElement ||
    e instanceof HTMLScriptElement ||
    e instanceof HTMLStyleElement ||
    e instanceof HTMLTitleElement
    ? !1
    : e instanceof HTMLElement || e instanceof SVGElement;
}
function Us(e) {
  if (!(e instanceof HTMLElement) || e.children.length === 0 || e.style.display !== `contents`)
    return e;
  let t = [...e.children].find(Hs);
  return t ? Us(t) : e;
}
function Ws(e, t, n = () => [], r = {}) {
  let { id: i, visible: a, _needsMeasure: o } = e,
    { skipHook: s = !1 } = r,
    c = l(JC),
    u = J.current() === J.canvas;
  Hb(() => {
    !u ||
      c ||
      s ||
      (t.current && i && a && o && FS.queueMeasureRequest(Fs(i), t.current, n(t.current)));
  });
}
function Gs(e) {
  let t = e.closest(`[data-framer-component-container]`);
  t && FS.queueMeasureRequest(Fs(t.id), t, Vs(t));
}
function Ks(e) {
  e.willChange = `transform`;
  let t = J.current() === J.canvas;
  ew && t && (e.translateZ = QC);
}
function qs(e) {
  ((e.willChange = `transform`), Js(e, !0));
}
function Js(e, t) {
  let n = J.current() === J.canvas;
  if (!ew || !n) return;
  let r = (z(e.transform) && e.transform) || ``;
  t ? r.includes($C) || (e.transform = r + $C) : (e.transform = r.replace($C, ``));
}
function Ys(e, t, n, r = !0) {
  if (!e) return;
  let i = OS(e.style),
    a = n || i[t],
    o = () => {
      Xs(a) && (i[t] = a);
    };
  ((i[t] = null), r ? Promise.resolve().then(o) : setTimeout(o, 0));
}
function Xs(e) {
  return z(e) || rt(e) || st(e);
}
function Zs(e, t) {
  if (e.size < t) return;
  let n = Math.round(Math.random());
  for (let t of e.keys()) (++n & 1) != 1 && e.delete(t);
}
function Qs(e, t, n, r) {
  let i = t.get(n);
  if (i) return i;
  Zs(t, e);
  let a = r(n);
  return (t.set(n, a), a);
}
function $s(e, t) {
  let n = [e, t];
  return iw.test(e) ? e : Qs(1e3, aw, n, () => rw.multiplyAlpha(e, t));
}
function ec(e, t = 1) {
  let n;
  return (
    (n =
      `stops` in e
        ? e.stops
        : [
            { value: e.start, position: 0 },
            { value: e.end, position: 1 },
          ]),
    t === 1 ? n : n.map((e) => ({ ...e, value: $s(e.value, t) }))
  );
}
function tc(e, t) {
  let n = 0;
  return (
    ec(e, t).forEach((e) => {
      n ^= nw(e.value) ^ e.position;
    }),
    n
  );
}
function nc(e) {
  return e && ow.every((t) => t in e);
}
function rc(e) {
  return e && sw.every((t) => t in e);
}
function ic({ background: e, backgroundColor: t }, n) {
  t
    ? typeof t == `string` || $x(t)
      ? (n.backgroundColor = t)
      : q.isColorObject(e) && (n.backgroundColor = e.initialValue || q.toRgbString(e))
    : e &&
      ((e = vx.get(e, null)),
      typeof e == `string` || $x(e)
        ? (n.background = e)
        : lw.isLinearGradient(e)
          ? (n.background = lw.toCSS(e))
          : dw.isRadialGradient(e)
            ? (n.background = dw.toCSS(e))
            : q.isColorObject(e) && (n.backgroundColor = e.initialValue || q.toRgbString(e)));
}
function W(e, t, n, r) {
  if ((r === void 0 && (r = t), e[t] !== void 0)) {
    n[r] = e[t];
    return;
  }
}
function ac(e) {
  return e ? e.left !== void 0 && e.right !== void 0 : !1;
}
function oc(e) {
  return e ? e.top !== void 0 && e.bottom !== void 0 : !1;
}
function sc(e) {
  if (!e) return {};
  let t = {};
  (e.preserve3d === !0
    ? (t.transformStyle = `preserve-3d`)
    : e.preserve3d === !1 && (t.transformStyle = `flat`),
    e.backfaceVisible === !0
      ? (t.backfaceVisibility = `visible`)
      : e.backfaceVisible === !1 && (t.backfaceVisibility = `hidden`),
    t.backfaceVisibility && (t.WebkitBackfaceVisibility = t.backfaceVisibility),
    e.perspective !== void 0 && (t.perspective = t.WebkitPerspective = e.perspective),
    e.__fromCanvasComponent ||
      (e.center === !0
        ? ((t.left = `50%`), (t.top = `50%`))
        : e.center === `x`
          ? (t.left = `50%`)
          : e.center === `y` && (t.top = `50%`)));
  let { cornerShape: n } = e;
  return (
    ve(n)
      ? (t.cornerShape = ge(() => `superellipse(${n.get()})`))
      : n !== void 0 && (t.cornerShape = `superellipse(${n})`),
    W(e, `size`, t),
    W(e, `width`, t),
    W(e, `height`, t),
    W(e, `minWidth`, t),
    W(e, `minHeight`, t),
    W(e, `top`, t),
    W(e, `right`, t),
    W(e, `bottom`, t),
    W(e, `left`, t),
    W(e, `position`, t),
    W(e, `overflow`, t),
    W(e, `opacity`, t),
    e._border?.borderWidth || W(e, `border`, t),
    W(e, `borderRadius`, t),
    W(e, `radius`, t, `borderRadius`),
    W(e, `color`, t),
    W(e, `shadow`, t, `boxShadow`),
    W(e, `x`, t),
    W(e, `y`, t),
    W(e, `z`, t),
    W(e, `rotate`, t),
    W(e, `rotateX`, t),
    W(e, `rotateY`, t),
    W(e, `rotateZ`, t),
    W(e, `scale`, t),
    W(e, `scaleX`, t),
    W(e, `scaleY`, t),
    W(e, `skew`, t),
    W(e, `skewX`, t),
    W(e, `skewY`, t),
    W(e, `originX`, t),
    W(e, `originY`, t),
    W(e, `originZ`, t),
    ic(e, t),
    t
  );
}
function cc(e) {
  for (let t in e)
    if (
      t === `drag` ||
      t.startsWith(`while`) ||
      (typeof OS(e)[t] == `function` && t.startsWith(`on`) && !t.includes(`Animation`))
    )
      return !0;
  return !1;
}
function lc(e) {
  if (e.drag) return `grab`;
  for (let t in e) if (pw.has(t)) return `pointer`;
}
function uc(e) {
  return dc(e) ? !0 : e.style ? !!dc(e.style) : !1;
}
function dc(e) {
  return mw in e && (e[mw] === `scroll` || e[mw] === `auto`);
}
function fc(e) {
  let {
      left: t,
      top: n,
      bottom: r,
      right: i,
      width: a,
      height: o,
      center: s,
      _constraints: c,
      size: l,
      widthType: u,
      heightType: d,
      positionFixed: f,
      positionAbsolute: p,
    } = e,
    m = pe(e.minWidth),
    h = pe(e.minHeight),
    g = pe(e.maxWidth),
    _ = pe(e.maxHeight);
  return {
    top: pe(n),
    left: pe(t),
    bottom: pe(r),
    right: pe(i),
    width: pe(a),
    height: pe(o),
    size: pe(l),
    center: s,
    _constraints: c,
    widthType: u,
    heightType: d,
    positionFixed: f,
    positionAbsolute: p,
    minWidth: m,
    minHeight: h,
    maxWidth: g,
    maxHeight: _,
  };
}
function pc(e) {
  let t = l(JC),
    { style: n, _initialStyle: r, __fromCanvasComponent: i, size: a } = e,
    o = fc(e),
    s = ds(o),
    c = {
      display: `block`,
      flex: n?.flex ?? `0 0 auto`,
      userSelect: J.current() === J.preview ? void 0 : `none`,
    };
  e.__fromCanvasComponent ||
    (c.backgroundColor = e.background === void 0 ? `rgba(0, 170, 255, 0.3)` : void 0);
  let u = !cc(e) && !e.__fromCanvasComponent && !uc(e),
    d = !e.style || !(`pointerEvents` in e.style);
  u && d && (c.pointerEvents = `none`);
  let p = f.Children.count(e.children) > 0 &&
      f.Children.toArray(e.children).every((e) => typeof e == `string` || typeof e == `number`) && {
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        textAlign: `center`,
      },
    m = sc(e);
  (a === void 0 && !i && (ac(m) || (c.width = hw.width), oc(m) || (c.height = hw.height)),
    o.minWidth !== void 0 && (c.minWidth = o.minWidth),
    o.minHeight !== void 0 && (c.minHeight = o.minHeight));
  let h = {};
  (es(o) &&
    s &&
    !fs(e) &&
    (h = { left: s.x, top: s.y, width: s.width, height: s.height, right: void 0, bottom: void 0 }),
    Object.assign(c, p, r, m, h, n),
    Object.assign(c, {
      overflowX: c.overflowX ?? c.overflow,
      overflowY: c.overflowY ?? c.overflow,
      overflow: void 0,
    }),
    tw.applyWillChange(e, c, !0));
  let g = c;
  c.transform || (g = { x: 0, y: 0, ...c });
  let _ = bo();
  return (
    e.positionSticky
      ? (!_ || FS.isOnPageCanvas || t) &&
        ((g.position = `sticky`),
        (g.willChange = `transform`),
        (g.top = e.positionStickyTop),
        (g.right = e.positionStickyRight),
        (g.bottom = e.positionStickyBottom),
        (g.left = e.positionStickyLeft))
      : _ &&
        (e.positionFixed
          ? (g.position = FS.isOnPageCanvas ? `fixed` : `absolute`)
          : e.positionAbsolute && (g.position = `absolute`)),
    `rotate` in g && g.rotate === void 0 && delete g.rotate,
    [g, s]
  );
}
function mc(e) {
  let t = {};
  for (let n in e)
    (ie(n) || AS(n)) && !gw.has(n)
      ? (t[n] = OS(e)[n])
      : (n === `positionTransition` || n === `layoutTransition`) &&
        ((t.layout = !0),
        typeof OS(e)[n] != `boolean` && !e.transition && (t.transition = OS(e)[n]));
  return t;
}
function hc(e) {
  return `data-framer-name` in e;
}
function gc(e, t, n, r) {
  if (r) return n ? { width: n.width, height: n.height } : 1;
  let { _usesDOMRect: i } = e,
    { widthType: a = 0, heightType: o = 0, width: s, height: c } = t;
  return n && !i
    ? n
    : a === 0 && o === 0 && typeof s == `number` && typeof c == `number`
      ? { width: s, height: c }
      : i || e.positionFixed || e.positionAbsolute
        ? 2
        : 0;
}
function _c(e) {
  return A(I.div, { layoutId: yw, style: Sw, children: e.children });
}
function vc(e, t) {
  tt(e) ? e(t) : yc(e) && (e.current = t);
}
function yc(e) {
  return B(e) && `current` in e;
}
function bc(e) {
  return yc(e) && e.current !== null;
}
function xc() {
  let e = _o(() => new Set()),
    t = _o(() => new Map());
  return _o(() => (n, r) => ({
    get current() {
      return n.current;
    },
    set current(i) {
      if (i !== n.current) {
        if (
          ((n.current = i),
          r && r(i),
          t.forEach((e, t) => {
            e ? e() : t(null);
          }),
          i === null)
        ) {
          (t.clear(), e.clear());
          return;
        }
        e.forEach((e) => {
          let n = e(i);
          t.set(e, n);
        });
      }
    },
    observe(r) {
      e.add(r);
      let i = n.current;
      if (i) {
        let e = r(i);
        t.set(r, e);
      }
    },
    unobserve(n) {
      if (!n || (e.delete(n), !t.has(n))) return;
      let r = t.get(n);
      (r ? r() : n(null), t.delete(n));
    },
  }));
}
function Sc(e) {
  let t = N(null),
    n = xc();
  return _o(() => (yc(e) ? n(e) : tt(e) ? n(t, e) : n(t)));
}
function Cc(e, t, n) {
  let r = N(),
    i = N();
  (si(
    () => {
      i.current !== void 0 && (i.current = !0);
    },
    n ?? [{}]
  ),
    e &&
      i.current !== !1 &&
      ((i.current = !1), e.unobserve(r.current), e.observe(t), (r.current = t)));
}
function wc(e, t, n, r, i, a, o) {
  let s = e.get(t);
  return (
    (!s || s.root !== r?.current) &&
      ((s = new Cw({ root: r?.current, rootMargin: a, threshold: o })), e.set(t, s)),
    s.observeElementWithCallback(n, i),
    () => {
      s.unobserve(n);
    }
  );
}
function Tc(e, t, n) {
  let r = _o(() => `${n.rootMargin}`),
    i = l(ww),
    { enabled: a, root: o, rootMargin: s, threshold: c } = n;
  Cc(
    e,
    (e) => {
      if (a && e !== null) return wc(i, r, e, o, t, s, c);
    },
    [a, t, o, s, c]
  );
}
function Ec(e, t, n) {
  let r = f.useRef({ isInView: !1, hasAnimatedOnce: !1 }),
    { enabled: i, animateOnce: a, threshold: o, rootMargin: s = `0px 0px 0px 0px` } = n;
  Tw(
    e,
    f.useCallback(
      (e) => {
        let { isInView: n, hasAnimatedOnce: i } = r.current,
          s = Oc(e, o?.y ?? 0);
        if (s && !n) {
          if (a && i) return;
          ((r.current.hasAnimatedOnce = !0), (r.current.isInView = !0), t(!0));
          return;
        }
        if (!s && n) {
          if (((r.current.isInView = !1), a)) return;
          t(!1);
          return;
        }
      },
      [a, o?.y, t]
    ),
    { threshold: Ew, rootMargin: s, enabled: i ?? !0 }
  );
}
function Dc(e, t) {
  return t.height === 0 ? 0 : e.height / Math.min(t.height, K.innerHeight);
}
function Oc({ boundingClientRect: e, intersectionRect: t, isIntersecting: n }, r) {
  return e.height === 0 ? n : n && Dc(t, e) >= r;
}
function kc() {
  return new Map();
}
function Ac() {
  return _o(kc);
}
function jc(e, t = []) {
  let { register: n, deregister: r } = l(jw);
  _(() => {
    if (e) return (n(e), () => r(e));
  }, [n, r, ...t]);
}
function Mc(e, t) {
  return !(
    t.isCurrent === void 0 ||
    e.isCurrent !== t.isCurrent ||
    e.isPrevious !== t.isPrevious ||
    (t.isCurrent && e.isOverlayed !== t.isOverlayed)
  );
}
function Nc(e, t, n) {
  let r = { ...e };
  return (
    t &&
      (U(t.originX) && (r.originX = t.originX),
      U(t.originY) && (r.originY = t.originY),
      U(t.originZ) && (r.originZ = t.originZ)),
    n &&
      (U(n.originX) && (r.originX = n.originX),
      U(n.originY) && (r.originY = n.originY),
      U(n.originZ) && (r.originZ = n.originZ)),
    r
  );
}
function Pc(e) {
  if (!e || !(`rotateX` in e || `rotateY` in e || `z` in e)) return !1;
  let t = e.rotateX !== 0 || e.rotateY !== 0 || e.z !== 0,
    n =
      e?.transition?.rotateX.from !== 0 ||
      e?.transition?.rotateY.from !== 0 ||
      e?.transition?.z.from !== 0;
  return t || n;
}
function Fc(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `right`) {
    case `right`:
      return Lw.PushLeft;
    case `left`:
      return Lw.PushRight;
    case `bottom`:
      return Lw.PushUp;
    case `top`:
      return Lw.PushDown;
  }
}
function Ic(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return Lw.OverlayLeft;
    case `left`:
      return Lw.OverlayRight;
    case `bottom`:
      return Lw.OverlayUp;
    case `top`:
      return Lw.OverlayDown;
  }
}
function Lc(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return Lw.FlipLeft;
    case `left`:
      return Lw.FlipRight;
    case `bottom`:
      return Lw.FlipUp;
    case `top`:
      return Lw.FlipDown;
  }
}
function Rc(e, t) {
  switch (t.type) {
    case `addOverlay`:
      return Bc(e, t.transition, t.component);
    case `removeOverlay`:
      return Vc(e);
    case `add`:
      return Hc(e, t.key, t.transition, t.component);
    case `remove`:
      return Gc(e);
    case `update`:
      return zc(e, t.key, t.component);
    case `back`:
      return Uc(e);
    case `forward`:
      return Wc(e);
    default:
      return;
  }
}
function zc(e, t, n) {
  return { ...e, containers: { ...e.containers, [t]: n } };
}
function Bc(e, t, n) {
  let r = e.overlayStack[e.currentOverlay];
  if (r && r.component === n) return;
  let i = e.overlayItemId + 1,
    a = [...e.overlayStack, { key: `stack-${i}`, component: n, transition: t }];
  return {
    ...e,
    overlayStack: a,
    overlayItemId: i,
    currentOverlay: Math.max(0, Math.min(e.currentOverlay + 1, a.length - 1)),
    previousOverlay: e.currentOverlay,
  };
}
function Vc(e) {
  return { ...e, overlayStack: [], currentOverlay: -1, previousOverlay: e.currentOverlay };
}
function Hc(e, t, n, r) {
  (e.containers[t] || (e.containers[t] = r),
    (e.history = e.history.slice(0, e.current + 1)),
    (e.visualIndex = Math.max(e.history.length, 0)));
  let i = e.history[e.history.length - 1],
    a = i?.key === t;
  if (((e.overlayStack = []), a && e.currentOverlay > -1))
    return { ...e, currentOverlay: -1, previousOverlay: e.currentOverlay };
  if (a) return;
  let o = e.containerVisualIndex[t],
    s = e.containerIsRemoved[t],
    c = i?.key && n.withMagicMotion ? Xc(t, o, s, e.history) : !0;
  e.history.push({
    key: t,
    transition: n,
    visualIndex: c ? Math.max(e.visualIndex, 0) : e.containerVisualIndex[t],
  });
  let l = e.current + 1,
    u = e.current;
  for (let t in e.containerIndex)
    e.containerIndex[t] === l && (e.containerIndex[t] = Jc(t, e.history));
  e.containerIndex[t] = l;
  let { containerVisualIndex: d, containerIsRemoved: f } = Kc(e, t, c),
    p = Yc(l, u, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: l,
    previous: u,
    containerVisualIndex: d,
    containerIsRemoved: f,
    transitionForContainer: p,
    previousTransition: null,
    currentOverlay: -1,
    historyItemId: e.historyItemId + 1,
    previousOverlay: e.currentOverlay,
  };
}
function Uc(e) {
  let t = { ...e.containers },
    n = Gc(e);
  if (n) return ((n.containers = t), n);
}
function Wc(e) {
  let t = e.history[e.current + 1];
  if (!t) return;
  let { key: n, transition: r, component: i } = t,
    a = [...e.history],
    o = Hc(e, n, r, i);
  if (o) return ((o.history = a), o);
}
function Gc(e) {
  let t = e.history.slice(0, e.current + 1);
  if (t.length === 1) return;
  let n = t.pop();
  if (!n) return;
  let r = t[t.length - 1];
  (V(r, `The navigation history must have at least one component`),
    (e.containerIndex[r.key] = t.length - 1),
    t.every((e) => e.key !== n.key) && delete e.containers[n.key]);
  let i = e.current - 1,
    a = e.current,
    {
      containerIsRemoved: o,
      containerVisualIndex: s,
      previousTransition: c,
      visualIndex: l,
    } = qc(e, r, n),
    u = Yc(i, a, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: i,
    previous: a,
    containerIsRemoved: o,
    containerVisualIndex: s,
    previousTransition: c,
    visualIndex: l,
    transitionForContainer: u,
  };
}
function Kc(e, t, n) {
  let r = {
    containerVisualIndex: { ...e.containerVisualIndex },
    containerIsRemoved: { ...e.containerIsRemoved },
  };
  if (n) ((r.containerVisualIndex[t] = e.history.length - 1), (r.containerIsRemoved[t] = !1));
  else {
    let n = e.containerVisualIndex[t];
    for (let [t, i] of Object.entries(e.containerVisualIndex))
      n !== void 0 && i > n && (r.containerIsRemoved[t] = !0);
  }
  return r;
}
function qc(e, t, n) {
  let r = [t.key, n.key],
    i = e.history[e.history.length - 2],
    a = e.previousTransition === null ? null : { ...e.previousTransition },
    o = {
      containerIsRemoved: { ...e.containerIsRemoved },
      containerVisualIndex: { ...e.containerVisualIndex },
      previousTransition: a,
      visualIndex: e.visualIndex,
    };
  i && r.push(i.key);
  let s = e.containerVisualIndex[t.key],
    c = e.containerVisualIndex[n.key],
    l =
      (s !== void 0 && c !== void 0 && s <= c) ||
      (t.visualIndex !== void 0 && t.visualIndex < e.history.length - 1),
    u = t.visualIndex;
  return (
    l
      ? ((o.containerIsRemoved[n.key] = !0),
        (o.containerVisualIndex[t.key] = u === void 0 ? e.history.length - 1 : u))
      : ((o.visualIndex = e.visualIndex + 1), (o.containerVisualIndex[t.key] = e.visualIndex + 1)),
    n.transition.withMagicMotion && (o.previousTransition = n.transition || null),
    (e.containerIsRemoved[t.key] = !1),
    o
  );
}
function Jc(e, t) {
  for (let n = t.length; n > t.length; n--) if (t[n]?.key === e) return n;
  return -1;
}
function Yc(e, t, n, r, i) {
  let a = { ...i };
  for (let [i, o] of Object.entries(r)) {
    let r = Zc(o, { current: e, previous: t, history: n });
    r && (a[i] = r);
  }
  return a;
}
function Xc(e, t, n, r) {
  return n || t === void 0
    ? !0
    : t === 0
      ? !1
      : r.slice(t, r.length).some((t) => t.key === e)
        ? !0
        : !r.slice(0, t - 1).some((t) => t.key === e);
}
function Zc(e, t) {
  let { current: n, previous: r, history: i } = t;
  if (!(e !== n && e !== r)) {
    if (e === n && n > r) {
      let t = i[e];
      return Qc(`enter`, t?.transition.enter, t?.transition.animation);
    }
    if (e === r && n > r) {
      let t = i[e + 1];
      return Qc(`exit`, t?.transition.exit, t?.transition.animation);
    }
    if (e === n && n < r) {
      let t = i[e + 1];
      return Qc(`enter`, t?.transition.exit, t?.transition.animation);
    }
    if (e === r && n < r) {
      let t = i[e];
      return Qc(`exit`, t?.transition.enter, t?.transition.animation);
    }
  }
}
function Qc(e, t, n) {
  let r = {},
    i = {};
  return (
    zw.forEach((e) => {
      ((r[e] = Pw[e]), (i[e] = { ...n, from: Pw[e] }));
    }),
    t &&
      Object.keys(t).forEach((a) => {
        if (t[a] === void 0) return;
        let o = t[a],
          s = typeof t[a] == `string` ? `${OS(Pw)[a]}%` : OS(Pw)[a];
        ((OS(r)[a] = e === `enter` ? s : o),
          (i[a] = { ...n, from: e === `enter` ? o : s, velocity: 0 }));
      }),
    { ...r, transition: { ...i } }
  );
}
function $c(e) {
  let t, n;
  return (
    e.current === -1 ? (n = e.history[e.previous]) : (t = e.history[e.current]),
    { currentOverlayItem: t, previousOverlayItem: n }
  );
}
function el({ currentOverlayItem: e }) {
  return e?.transition?.exit;
}
function tl({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e?.transition?.animation
    ? e.transition.animation
    : t?.transition?.animation
      ? t.transition.animation
      : Uw;
}
function nl({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e ? e.transition.backfaceVisible : t?.transition?.backfaceVisible;
}
function rl(e) {
  if (e.backdropColor) return e.backdropColor;
  if (e.overCurrentContext) return `rgba(4,4,15,.4)`;
}
function il(e, t) {
  let { current: n, history: r } = t;
  if (e === n) {
    let t = r[e];
    return !t?.transition || t.transition.backfaceVisible;
  } else if (e < n) {
    let t = r[e + 1];
    return !t?.transition || t.transition.backfaceVisible;
  } else {
    let t = r[e];
    return !t?.transition || t.transition.backfaceVisible;
  }
}
function al(e, t) {
  let n = t.history[e];
  if (n) return n.transition.enter;
}
function ol(e, t) {
  let { current: n, previous: r, history: i } = t;
  return (e === r && n > r) || (e === n && n < r)
    ? i[e + 1]?.transition?.backfaceVisible
    : i[e]?.transition?.backfaceVisible;
}
function sl(e, t) {
  let { current: n, history: r } = t;
  if (e !== n)
    if (e < n) {
      let t = r[e + 1];
      if (t?.transition) return t.transition.exit;
    } else {
      let t = r[e];
      if (t?.transition) return t.transition.enter;
    }
}
function cl(e, t) {
  let { current: n, previous: r, history: i } = t,
    a = r > n ? r : n;
  if (e < a) {
    let t = i[e + 1];
    if (t?.transition?.animation) return t.transition.animation;
  } else if (e !== a) {
    let t = i[e];
    if (t?.transition?.animation) return t.transition.animation;
  } else {
    let t = i[e];
    if (t?.transition.animation) return t.transition.animation;
  }
  return Uw;
}
function ll(e, t, n) {
  let { current: r, previous: i, history: a } = t;
  return !!((n && a.length > 1) || (e !== i && e !== r) || r === i);
}
function ul(e, t) {
  let { current: n, previous: r } = t;
  return e > n && e > r ? !1 : e === n;
}
function dl(e) {
  return f.Children.map(e.component, (t) => {
    if (!Uo(t) || !Ho(t) || !t.props) return t;
    let n = { style: t.props.style ?? {} },
      r = e?.transition?.position,
      i = !r || (r.left !== void 0 && r.right !== void 0),
      a = !r || (r.top !== void 0 && r.bottom !== void 0),
      o = `style` in t.props ? B(t.props.style) : !0;
    return (
      i && (`width` in t.props && (n.width = `100%`), o && (n.style.width = `100%`)),
      a && (`height` in t.props && (n.height = `100%`), o && (n.style.height = `100%`)),
      f.cloneElement(t, n)
    );
  });
}
function fl(e, t) {
  if (e.goBackOnTapOutside !== !1) return t;
}
function pl(e, t) {
  let n = F(),
    r = xe();
  return A(Hw, {
    ref: (e) => {
      if (t) {
        if (typeof t == `function`) {
          t(e);
          return;
        }
        t.current = e;
      }
    },
    ...e,
    resetProjection: n,
    skipLayoutAnimation: r,
    children: e.children,
  });
}
function ml(e) {
  return B(e) || tt(e);
}
function hl(e) {
  return !!e && Kw in e && e[Kw] === !0;
}
function gl(e) {
  try {
    switch (e.type) {
      case `string`:
      case `collectionreference`:
      case `color`:
      case `date`:
      case `link`:
      case `boxshadow`:
      case `padding`:
      case `borderradius`:
      case `gap`:
      case `dimension`:
        return z(e.defaultValue) ? e.defaultValue : void 0;
      case `boolean`:
        return nt(e.defaultValue) ? e.defaultValue : void 0;
      case `enum`:
        return ot(e.defaultValue)
          ? void 0
          : e.options.includes(e.defaultValue)
            ? e.defaultValue
            : void 0;
      case `fusednumber`:
      case `number`:
        return rt(e.defaultValue) ? e.defaultValue : void 0;
      case `transition`:
        return B(e.defaultValue) ? e.defaultValue : void 0;
      case `border`:
        return B(e.defaultValue) ? e.defaultValue : void 0;
      case `font`:
      case `location`:
        return B(e.defaultValue) ? e.defaultValue : void 0;
      case `linkrelvalues`:
        return it(e.defaultValue) ? e.defaultValue : void 0;
      case `multicollectionreference`:
        return it(e.defaultValue) ? e.defaultValue : void 0;
      case `object`: {
        let t = B(e.defaultValue) ? e.defaultValue : {};
        return (B(e.controls) && _l(t, e.controls), t);
      }
      case `array`:
        return it(e.defaultValue) ? e.defaultValue : void 0;
      case `motionvalue`:
      case `file`:
      case `image`:
      case `richtext`:
      case `pagescope`:
      case `eventhandler`:
      case `changehandler`:
      case `segmentedenum`:
      case `responsiveimage`:
      case `componentinstance`:
      case `slot`:
      case `scrollsectionref`:
      case `customcursor`:
      case `cursor`:
      case `trackingid`:
      case `vectorsetitem`:
        return;
      default:
        return;
    }
  } catch {
    return;
  }
}
function _l(e, t) {
  for (let n in t) {
    let r = t[n];
    if (!r) continue;
    let i = e[n];
    if (!ot(i) || hl(r)) continue;
    let a = gl(r);
    ot(a) || (e[n] = a);
  }
}
function vl(e) {
  if (B(e.defaultProps)) return e.defaultProps;
  let t = {};
  return ((e.defaultProps = t), t);
}
function yl(e, t) {
  ml(e) && _l(vl(e), t);
}
function bl(e, t) {
  Object.assign(e, { [qw]: t });
}
function xl(e, t, n) {
  (Object.assign(e, { propertyControls: t }), yl(e, t), n !== void 0 && bl(e, n));
}
function Sl(e) {
  return e.propertyControls;
}
function Cl(e) {
  return $w in e;
}
function wl(e, t) {
  if (!Cl(e)) return;
  let n = vx.getNumber(e.opacity);
  n !== 1 && (t.opacity = n);
}
function Tl(e) {
  let t = [];
  if (e && e.length) {
    let n = e.map((e) => `drop-shadow(${e.x}px ${e.y}px ${e.blur}px ${e.color})`);
    t.push(...n);
  }
  return t;
}
function El(e, t) {
  if (!e.shadows || e.shadows.length === 0) return;
  let n = e.shadows.map((e) => `${e.x}px ${e.y}px ${e.blur}px ${e.color}`).join(`, `);
  n && (t.textShadow = n);
}
function Dl(e, t) {
  let n = [];
  (U(e.brightness) && n.push(`brightness(${e.brightness / 100})`),
    U(e.contrast) && n.push(`contrast(${e.contrast / 100})`),
    U(e.grayscale) && n.push(`grayscale(${e.grayscale / 100})`),
    U(e.hueRotate) && n.push(`hue-rotate(${e.hueRotate}deg)`),
    U(e.invert) && n.push(`invert(${e.invert / 100})`),
    U(e.saturate) && n.push(`saturate(${e.saturate / 100})`),
    U(e.sepia) && n.push(`sepia(${e.sepia / 100})`),
    U(e.blur) && n.push(`blur(${e.blur}px)`),
    e.dropShadows && n.push(...Tl(e.dropShadows)),
    n.length !== 0 && (t.filter = t.WebkitFilter = n.join(` `)));
}
function Ol(e, t) {
  U(e.backgroundBlur) &&
    (t.backdropFilter = t.WebkitBackdropFilter = `blur(${e.backgroundBlur}px)`);
}
function kl(e, t) {
  (Ol(e, t), Dl(e, t));
}
function Al(e, t) {
  let n,
    r = (...r) => {
      (K.clearTimeout(n), (n = K.setTimeout(e, t, ...r)));
    };
  return (
    (r.cancel = () => {
      K.clearTimeout(n);
    }),
    r
  );
}
function jl(...e) {
  return e.filter(Boolean).join(` `);
}
function Ml() {
  let e = f.useContext(nT);
  return !Number.isNaN(e.update);
}
function Nl(e) {
  if (e.startsWith(iT)) return e.substr(aT);
}
function Pl(e, t, n) {
  let r = u.map(e, (e) => (S(e) ? P(e, t) : e));
  return n ? r : A(E, { children: r });
}
function Fl(e) {
  let t = _o(() => Il(e));
  return (t.useSetup(e), t.cloneAsElement);
}
function Il(e) {
  let t = { forwardedRef: e, childRef: null, ref: null };
  t.ref = Ll(t);
  let n = (e, n) => {
      if (!t.forwardedRef && t.forwardedRef === e) {
        t.ref = n;
        return;
      }
      let r = !1;
      (t.childRef !== n && ((t.childRef = n), (r = !0)),
        t.forwardedRef !== e && ((t.forwardedRef = e), (r = !0)),
        r && (t.ref = Ll(t)));
    },
    r = !1;
  function i(i, a) {
    if (r)
      throw ReferenceError(
        `useCloneChildrenWithPropsAndRef: You should not call cloneChildrenWithPropsAndRef more than once during the render cycle.`
      );
    return (
      (r = !0),
      u.count(i) > 1 && e && ((t.forwardedRef = void 0), (t.ref = t.childRef)),
      u.map(i, (e) => {
        if (S(e)) {
          let r = `ref` in e ? e.ref : void 0;
          n(t.forwardedRef, r);
          let i = tt(a) ? a(e.props) : a;
          return P(e, t.ref === r ? i : { ...i, ref: t.ref });
        }
        return e;
      })
    );
  }
  let a = function (e, t) {
    return A(E, { children: i(e, t) });
  };
  return (
    (a.cloneAsArray = i),
    {
      useSetup: (e) => {
        ((r = !1), n(e, t.childRef));
      },
      cloneAsElement: a,
    }
  );
}
function Ll(e) {
  if (!e.forwardedRef) return e.childRef;
  let { forwardedRef: t, childRef: n } = e;
  return (e) => {
    (vc(n, e), vc(t, e));
  };
}
function Rl(e, t, n, r, i, a, o, s) {
  let c = f.Children.toArray(t),
    l = c[0];
  if (c.length !== 1 || !f.isValidElement(l))
    return (
      console.warn(`PropertyOverrides: expected exactly one React element for a child`, t),
      o(t, n)
    );
  let u = [],
    d = [];
  for (let [t] of Object.entries(r)) {
    if (t === i) continue;
    let n = e[t];
    if (!n || !Hl(l.props, n)) {
      d.push(t);
      continue;
    }
    let r = Vl([t], a);
    r.length && u.push({ variants: r, propOverrides: n });
  }
  if (u.length === 0) return o(l, n);
  let p = Vl([i, ...d], a);
  p.length && u.unshift({ variants: p });
  let m = [];
  for (let { variants: e, propOverrides: t } of u) {
    if (s && !e.includes(s)) continue;
    let c = s ? `active-branch` : e.join(`+`),
      d = A(
        sT.Provider,
        {
          value: { primaryVariantId: i, variants: new Set(e) },
          children: o(l, t ? { ...n, ...t } : n),
        },
        c
      ),
      f = Bl(e, a, r);
    (f.length
      ? (V(u.length > 1, `Must branch out when there are hiddenClassNames`),
        (d = A(
          `div`,
          { className: `${cT} ${f.join(` `)}`, suppressHydrationWarning: !0, children: d },
          c
        )))
      : V(u.length === 1, `Cannot branch out when hiddenClassNames is empty`),
      m.push(d));
  }
  return (
    V(!s || m.length === 1, `Must render exactly one branch when activeVariantId is given`),
    s ? m : [...m, A(`div`, { className: lT }, `property-overrides-separator`)]
  );
}
function zl(e) {
  return e.split(`-`)[2];
}
function Bl(e, t, n) {
  let r = [];
  for (let [i, a] of Object.entries(n)) {
    let n = t && !t.has(i);
    e.includes(i) || n || r.push(`hidden-${zl(a)}`);
  }
  return r;
}
function Vl(e, t) {
  return t ? e.filter((e) => t.has(e)) : e;
}
function Hl(e, t) {
  for (let n of Object.keys(t)) if (!Mt(e[n], t[n], !0)) return !0;
  return !1;
}
function Ul(e, t, n) {
  return !n || !e ? t : { ...t, ...n[e] };
}
function Wl(e) {
  return f.forwardRef(({ optimized: t, ...n }, r) => {
    let i = f.useContext(oT),
      a = f.useContext(sT)?.variants,
      o = n[_T];
    o && !Ln() && hT.setAll(o, a, t ? n : null, i);
    let s = yT(n);
    return A(e, { ref: r, ...n, ...s });
  });
}
function Gl(e) {
  return z(e) || Array.isArray(e);
}
function Kl(e) {
  return e in ST;
}
function ql(e, t) {
  let n = _o(() => ({ values: xT(t ? e : void 0) }));
  return (
    f.useEffect(() => {
      if (!t)
        for (let e of bT) {
          let t = ST[e];
          ot(t) || n.values[e].set(t);
        }
    }, [t]),
    n
  );
}
function Jl(
  {
    loopEffectEnabled: e,
    loopRepeatDelay: t,
    loopTransition: n,
    loopRepeatType: r,
    loop: i,
    loopPauseOffscreen: a,
  },
  o
) {
  let c = he(),
    l = _o(xT),
    u = N(!1),
    f = ET(),
    p = N(null),
    m = w(async () => {
      if (!i) return;
      let e = n || void 0,
        t = u.current && r === `mirror`,
        a = t ? ST : i,
        o = t ? i : ST;
      return (
        (u.current = !u.current),
        (p.current = Promise.all(
          bT.map((t) => {
            if (!(c && t !== `opacity`))
              return (
                l[t].jump(o[t] ?? ST[t]),
                new Promise((n) => {
                  let r = { ...e, onComplete: () => n() },
                    i = a[t] ?? o[t];
                  typeof i == `number` && je(l[t], i, r);
                })
              );
          })
        )),
        p.current
      );
    }, [i, r, n, c]),
    [h, g] = M(!1),
    v = N(!1),
    y = w(async () => {
      !e || !v.current || (await m(), await f(t ?? 0), y());
    }, [m, f, e, t]),
    b = w(() => {
      v.current || ((v.current = !0), s(() => g(!0)), y());
    }, [y]),
    x = w((e = !0) => {
      (bT.forEach((e) => {
        l[e].stop();
      }),
        bT.forEach((e) => {
          l[e].set(ST[e]);
        }),
        (u.current = !1),
        e && ((v.current = !1), s(() => g(!1))));
    }, []),
    S = e && i,
    C = w(() => {
      document.hidden ? x(!1) : v.current && ((v.current = !1), b());
    }, [b, x]);
  (_(() => {
    if (S)
      return (
        document.addEventListener(`visibilitychange`, C),
        () => {
          document.removeEventListener(`visibilitychange`, C);
        }
      );
  }, [S, C]),
    _(() => {
      (S && a) || (S ? b() : x());
    }, [b, x, a, S]),
    _(() => () => x(), [x]));
  let T = N(!1),
    E = w(async () => {
      p.current && (await p.current, !T.current && x());
    }, [x]);
  Tw(
    o,
    w(
      (e) => {
        e.isIntersecting ? ((T.current = !0), b()) : ((T.current = !1), E());
      },
      [b, E]
    ),
    { enabled: S && a }
  );
  let D = h || !a;
  return d(() => ({ values: l, style: S && D ? CT : wT }), [S, D]);
}
function Yl(e, t, n, r, i) {
  let a = n / 100 - 1;
  return (i ? (t - r) * a : 0) + -e * a;
}
function Xl(e, t, n) {
  let { speed: r = 100, offset: i = 0, adjustPosition: a = !1, parallaxTransformEnabled: o } = e,
    s = f.useRef(null),
    c = he(),
    u = f.useCallback(
      (e) => (s.current === null || r === 100 ? 0 : Yl(e, s.current, r, i, a)),
      [r, i, a]
    ),
    { scrollY: d } = ke(),
    p = Be(d, u),
    m = Ue(a && s.current === null ? `hidden` : n),
    h = Ue(0),
    g = l(ww);
  return (
    Cc(
      t,
      (e) => {
        if (e === null || !o) return;
        let t = wc(g, `undefined`, e, null, (e) => {
          ((s.current = e.boundingClientRect.top),
            R.update(() => {
              (p.set(u(d.get())), a && m.set(n ?? `initial`));
            }),
            t());
        });
        return t;
      },
      [a, o]
    ),
    zt(() => {
      o && p.set(0);
    }),
    { values: { y: c || !o ? h : p }, style: o ? { ...CT, visibility: m } : wT }
  );
}
function Zl(e) {
  return typeof e == `object` && !!e;
}
function Ql(e) {
  if (Zl(e)) return e?.transition;
}
function $l(e, t, n, r, i, a) {
  let o = Ql(e);
  return Promise.all(
    bT.map(
      (s) =>
        new Promise((c) => {
          if (n && s !== `opacity`) return c();
          let l = t.values[s];
          l.stop();
          let u = Zl(e) ? (e?.[s] ?? ST[s]) : ST[s];
          if ((ve(u) && (u = u.get()), !rt(u))) return c();
          let d = Ge.get(r.current);
          d && d.setBaseTarget(s, u);
          let f;
          if (z(i) && !l?.hasAnimated && K.MotionHandoffAnimation) {
            let e = K.MotionHandoffAnimation(i, s, R);
            e && (f = e);
          } else z(i) && K.MotionCancelOptimisedAnimation?.(i, s, R);
          a ? l.set(u) : je(l, u, { ...o, velocity: 0, startTime: f, onComplete: () => c() });
        })
    )
  );
}
function eu(
  { initial: e, animate: t, exit: n, presenceInitial: r, presenceAnimate: i, presenceExit: a },
  o,
  s,
  c,
  l
) {
  let u = r ?? e,
    f = i ?? t,
    p = a ?? n,
    [m, h] = Se(),
    g = N({ lastPresence: !1, lastAnimate: f, hasMounted: !1, running: !1 }),
    _ = _o(() => {
      let e = u ?? c;
      if (!B(e)) return { values: xT() };
      let t = {};
      for (let n in e) {
        let r = B(e) ? e[n] : void 0;
        rt(r) && (t[n] = r);
      }
      return { values: xT(t) };
    });
  Cc(
    o,
    (e) => {
      let { hasMounted: t } = g.current;
      if (t && f) return;
      let n = Ge.get(e);
      if (n) {
        Object.assign(g.current, { hasMounted: !0 });
        for (let e in _.values) {
          if (!Kl(e)) continue;
          let t = c?.[e];
          n.setBaseTarget(e, rt(t) ? t : ST[e]);
        }
      }
    },
    [f]
  );
  let v = he();
  Cc(o, (e) => {
    if (!s) {
      h?.();
      return;
    }
    if (e === null) return;
    if (m !== g.current.lastPresence) {
      (Object.assign(g.current, { lastPresence: m }),
        m
          ? u &&
            f &&
            (Object.assign(g.current, { running: !0 }),
            $l(f, _, v, o, l).then(() => Object.assign(g.current, { running: !1 })))
          : p
            ? (Object.assign(g.current, { running: !0 }),
              $l(p, _, v, o, l)
                .then(() => Object.assign(g.current, { running: !1 }))
                .then(() => h()))
            : h());
      return;
    }
    let { lastAnimate: t, running: n } = g.current;
    Mt(f, t) ||
      !f ||
      (Object.assign(g.current, { lastAnimate: f }),
      $l(f, _, v, o, l, !n).then(() => Object.assign(g.current, { running: !1 })));
  });
  let y = s && f;
  return d(() => ({ values: _.values, style: y ? CT : wT }), [y]);
}
function tu(e, t) {
  let n = 0,
    r = e;
  for (; r && r !== t && r instanceof HTMLElement;) ((n += r.offsetTop), (r = r.offsetParent));
  return n;
}
function nu(e, t = 0, n) {
  let r = [],
    i = [];
  for (let a = e.length; a >= 0; a--) {
    let { ref: o, offset: s } = e[a] ?? {};
    if (!o?.current) continue;
    let c = tu(o.current, document.documentElement) - kT - (s ?? 0) - t,
      l = o.current?.clientHeight ?? 0,
      u = r[r.length - 1],
      d = Math.max(c + l, 0);
    (r.push(c),
      i.unshift(Math.max(c, 0), u === void 0 ? d : Math.min(d, Math.max(u - 1, 0))),
      n?.(a));
  }
  return i;
}
function ru(e, t = 0) {
  return e < t ? `up` : `down`;
}
function iu(e, t, n = {}) {
  let { direction: r, target: i } = e ?? {},
    { repeat: a = !0, enabled: o = !0 } = n,
    s = Rt();
  f.useEffect(() => {
    if (!r || !o) return;
    let e,
      n = 0,
      s,
      c;
    return L((o, { y: l }) => {
      if ((!a && c === i) || l.current > l.scrollLength || l.current < 0) return;
      let u = ru(l.current, e);
      e = l.current;
      let d = u !== s;
      if (((s = u), d)) n = l.current;
      else {
        if (Math.abs(l.current - n) < AT) return;
        let e = u === r ? i : void 0;
        (e !== c && t(e), (c = e));
      }
    });
  }, [s, r, a, i, o, t]);
}
function au(e, t, n) {
  let r = nu(e, t),
    i = [...MT],
    a = r[0];
  if (!rt(a)) return NT;
  if ((a > 1 && (r.unshift(0, a - 1), i.unshift(`initial`, `initial`)), n)) {
    let e = r[r.length - 1];
    if (!rt(e)) return NT;
    (r.push(e + 1), i.push(`exit`));
  }
  return { inputRange: r, outputRange: i };
}
function ou(e) {
  return {
    x: e?.x ?? ST.x,
    y: e?.y ?? ST.y,
    scale: e?.scale ?? ST.scale,
    opacity: e?.opacity ?? ST.opacity,
    transformPerspective: e?.transformPerspective ?? ST.transformPerspective,
    rotate: e?.rotate ?? ST.rotate,
    rotateX: e?.rotateX ?? ST.rotateX,
    rotateY: e?.rotateY ?? ST.rotateY,
    skewX: e?.skewX ?? ST.skewX,
    skewY: e?.skewY ?? ST.skewY,
    transition: e?.transition ?? void 0,
  };
}
function su({ opacity: e, targetOpacity: t, perspective: n, enter: r, exit: i, animate: a, ...o }) {
  return f.useMemo(
    () => ({
      initial: r ?? ou({ ...o, opacity: e ?? t ?? 1, transformPerspective: n }),
      animate: a ?? ou({ opacity: t }),
      exit: i ?? ou(),
    }),
    [a, o, r, i, e, t, n]
  );
}
function cu(e, t) {
  let n = he(),
    r = su(e),
    i = e.styleAppearEffectEnabled,
    a = ql(i ? r.initial : r.animate, i),
    o = f.useRef({
      isPlaying: !1,
      scheduledAppearState: void 0,
      lastAppearState: !e.styleAppearEffectEnabled,
    }),
    s = Rt(),
    c = f.useRef(),
    l = f.useCallback(async ({ transition: i, ...o }, s) => {
      let l = i ?? r.animate.transition ?? e.transition;
      await c.current;
      let u = Ge.get(t.current);
      c.current = Promise.all(
        bT.map((e) => {
          s && a.values[e].set(r.initial[e] ?? ST[e]);
          let t = o[e] ?? ST[e];
          return (
            u && typeof t != `object` && u.setBaseTarget(e, t),
            new Promise((r) => {
              if (n && e !== `opacity`) (rt(t) && a.values[e].set(t), r());
              else {
                let n = { restDelta: e === `scale` ? 0.001 : void 0, ...l, onComplete: () => r() };
                typeof t == `number` && je(a.values[e], t, n);
              }
            })
          );
        })
      );
    }, []),
    u = e.animateOnce && o.current.lastAppearState === !0;
  Ec(
    t,
    (e) => {
      let { isPlaying: t, lastAppearState: n } = o.current;
      if (t) {
        o.current.scheduledAppearState = e;
        return;
      }
      ((o.current.scheduledAppearState = void 0),
        (o.current.lastAppearState = e),
        n !== e && l(e ? r.animate : r.exit, e));
    },
    {
      enabled: !e.targets && e.styleAppearEffectEnabled && !e.scrollDirection && !u,
      animateOnce: !!e.animateOnce,
      threshold: { y: e.threshold },
    }
  );
  let p = e.targets && i && !e.scrollDirection;
  return (
    f.useEffect(() => {
      if (!p) return;
      let t = { initial: !0 },
        n = `initial`;
      return L((i, { y: a }) => {
        let { targets: o } = e;
        if (!o || !o[0] || (o[0].ref && !o[0].ref.current)) return;
        let { inputRange: s, outputRange: c } = au(
          o,
          (e.threshold ?? 0) * a.containerLength,
          !!e.exit
        );
        if (s.length === 0 || s.length !== c.length) return;
        let u = de(a.current, s, c);
        if ((e.animateOnce && t[u]) || ((t[u] = !0), n === u)) return;
        n = u;
        let d = OS(r)[u];
        d && l(d);
      });
    }, [s, p]),
    iu(e.scrollDirection, (e) => void l(e ?? r.animate), { enabled: i, repeat: !e.animateOnce }),
    zt(() => {
      if (i && !(!e.targets && !e.scrollDirection))
        for (let e of bT) a.values[e].set(r.initial?.[e] ?? ST[e]);
    }),
    d(() => ({ values: a.values, style: i ? CT : wT }), [i])
  );
}
function lu(e, t) {
  let n = f.useRef({});
  f.useEffect(() => {
    if (t !== void 0)
      for (let r of uy(e)) {
        let i = function () {
            let e = n.current[r];
            (e && e.stop(),
              (n.current[r] = Te({
                keyframes: [a.get(), s],
                velocity: a.getVelocity(),
                ...t,
                restDelta: 0.001,
                onUpdate: o,
              })));
          },
          a = e[r],
          o,
          s;
        a.attach((e, t) => ((s = e), (o = t), R.postRender(i), a.get()));
      }
  }, [JSON.stringify(t)]);
}
function uu(e, t) {
  let n = IT();
  return {
    inputRange: nu(e, t, (t) => {
      let r = e[t - 1]?.target,
        i = e[t]?.target;
      for (let e of bT) n[e]?.unshift(r?.[e] ?? 0, i?.[e] ?? 0);
    }),
    effectKeyOutputRange: n,
  };
}
function du(e) {
  let t = IT();
  for (let { target: n } of e) for (let e of bT) t[e]?.push(n[e]);
  return t;
}
function fu(
  {
    transformTrigger: e,
    styleTransformEffectEnabled: t,
    transformTargets: n,
    spring: r,
    transformViewportThreshold: i = 0,
  },
  a
) {
  let o = he(),
    s = ql(FT(n, o), t),
    c = !t || !n,
    l = e === `onScrollTarget`,
    u = Rt();
  return (
    T(() => {
      if (!(c || !l))
        return L((e, { y: t }) => {
          if (!n[0] || (n[0].ref && !n[0].ref.current)) return;
          let { inputRange: r, effectKeyOutputRange: a } = uu(n, i * t.containerLength);
          if (r.length !== 0)
            for (let e of bT)
              (o && e !== `opacity`) ||
                (r.length === a[e].length &&
                  a[e][0] !== void 0 &&
                  s.values[e].set(de(t.current, r, a[e])));
        });
    }, [o, l, i, n, c]),
    Cc(
      a,
      (t) => {
        if (c || l || t === null) return;
        let r = du(n);
        return L(
          (e, { y: t }) => {
            for (let e of bT)
              (o && e !== `opacity`) ||
                (LT.length === r[e].length &&
                  r[e][0] !== void 0 &&
                  s.values[e].set(de(t.progress, LT, r[e])));
          },
          e === `onInView` ? { target: t ?? void 0, offset: [`start end`, `end end`] } : void 0
        );
      },
      [u, o, e, l, n, c]
    ),
    lu(s.values, r),
    zt(() => {
      if (c) return;
      let e = FT(n, o);
      for (let t of bT) s.values[t].set(e?.[t] ?? ST[t]);
    }),
    f.useMemo(() => ({ values: s.values, style: t ? CT : wT }), [t])
  );
}
function pu(e, t, n) {
  return (!(e in n) && t in n) || n[e] === !0;
}
function mu(e) {
  let t = {
    parallax: {},
    styleAppear: {},
    styleTransform: {},
    presence: { animate: e.animate, initial: e.initial, exit: e.exit },
    loop: {},
    forwardedProps: {},
    targetOpacityValue: e.__targetOpacity,
    withPerspective: e.__perspectiveFX,
    inSmartComponent: e.__smartComponentFX,
  };
  for (let n in e) {
    if (n === `__targetOpacity` || n === `__perspectiveFX` || n === `__smartComponentFX`) continue;
    let r = Nl(n);
    if (r) {
      for (let i of zT)
        if (RT[i]?.has(r)) {
          t[i][r] = OS(e)[n];
          break;
        }
    } else t.forwardedProps[n] = OS(e)[n];
  }
  return (
    (t.parallax.parallaxTransformEnabled = pu(`parallaxTransformEnabled`, `speed`, t.parallax)),
    (t.styleAppear.styleAppearEffectEnabled = pu(
      `styleAppearEffectEnabled`,
      `animateOnce`,
      t.styleAppear
    )),
    t
  );
}
function hu(e) {
  return B(e) && HT in e;
}
function gu(e, t) {
  if (!e || !B(e)) return t;
  for (let n in e) {
    let r = e[n];
    !ve(r) || !Kl(n) || (rt(r.get()) && t[n].push(r));
  }
}
function _u(e) {
  return z(e) || Array.isArray(e);
}
function vu({ presets: e, children: t }) {
  let n = N(e);
  return (
    Mt(e, n.current, !1) || (n.current = e),
    A(WT.Provider, { value: n.current, children: t })
  );
}
function yu({ componentIdentifier: e, children: t }) {
  return t(l(WT)[e] ?? {});
}
function bu() {
  return f.useContext(GT);
}
function xu(e) {
  let t = Rs(e),
    { layoutIdKey: n, duplicatedFrom: r, ...i } = e;
  return { layoutId: t, ...i };
}
function Su(e) {
  return (
    e instanceof Error &&
    (e.message.includes(`A component suspended while responding to synchronous input.`) ||
      e.message.includes(`Minified React error #426`))
  );
}
function Cu() {
  if (m === void 0 || ZT)
    return A(`div`, {
      hidden: !0,
      dangerouslySetInnerHTML: { __html: `<!-- SuspenseThatPreservesDOM fallback rendered -->` },
    });
  throw $T;
}
function wu({ children: e }) {
  return l(tE) ? A(E, { children: e }) : A(x, { fallback: eE, children: e });
}
function Tu() {
  return A(`div`, {
    hidden: !0,
    dangerouslySetInnerHTML: { __html: `<!-- Code boundary fallback rendered -->` },
  });
}
function Eu(e, t) {
  if (!Zv || Math.random() > 0.01) return;
  let n = e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    r = t?.componentStack;
  gn(`published_site_load_recoverable_error`, {
    message: String(e),
    stack: n,
    componentStack: n ? void 0 : r,
  });
}
function Du(...e) {
  console.error(...e);
}
function Ou() {
  return J.current() !== J.canvas;
}
function ku({ getErrorMessage: e, fallback: t, children: n }) {
  return Ou()
    ? A(Au, { fallback: t, children: A(rE, { fallback: t, getErrorMessage: e, children: n }) })
    : n;
}
function Au({ children: e, fallback: t = nE }) {
  return m === void 0 ? A(x, { fallback: t, children: e }) : A(wu, { children: e });
}
function ju() {
  return f.useContext(aE);
}
function Mu() {
  let e = ju();
  return f.useMemo(() => {
    if (!e) return;
    let t = e;
    for (; t.parent && t.parent.level > 0;) t = t.parent;
    return t;
  }, [e]);
}
function Nu({ children: e, scopeId: t, nodeId: n }) {
  let r = ju(),
    i = f.useMemo(
      () => ({ level: (r?.level ?? 0) + 1, scopeId: t, nodeId: n, parent: r }),
      [t, n, r]
    );
  return A(aE.Provider, { value: i, children: e });
}
function Pu(e, t) {
  return `${oE}${e}:${t}`;
}
function Fu(e, t) {
  return Lu(`component`, e, t);
}
function Iu(e, t) {
  return Lu(`override`, e, t);
}
function Lu(e, t, n) {
  return `A code ${e} crashed while rendering due to the error above. To find and fix it, open the project in the editor \u2192 open Quick Actions (press Cmd+K or Ctrl+K) \u2192 paste this: ${Pu(t, n)} \u2192 click \u201CShow Layer\u201D.`;
}
function Ru(e, t, n, r, i, a) {
  let o = Bu(e, t, n, a);
  return (o && !i && r) || (o && i);
}
function zu(e, t, n, r) {
  return Bu(e, t, n, r);
}
function Bu(e, t, n, r) {
  return !!(ot(n) || (n === 1 && r && e === t));
}
function Vu(e, t, n, r, i, a) {
  let o = ju();
  if (ot(t) || ot(n)) return A(iE, { children: e });
  let { disableCustomCode: s } = YT();
  return s && r
    ? A(`div`, {
        style: {
          padding: `12px 16px`,
          borderWidth: 1,
          borderRadius: 6,
          borderStyle: `solid`,
          borderColor: `rgba(149, 149, 149, 0.15)`,
          backgroundColor: `rgba(149, 149, 149, 0.1)`,
          fontSize: 12,
          color: `#a5a5a5`,
        },
        children: `Code component disabled`,
      })
    : (Ru(t, o?.scopeId, o?.level, r ?? !1, i ?? !1, a ?? !1) &&
        (e = A(ku, { getErrorMessage: Fu.bind(null, t, n), fallback: null, children: e })),
      i && (e = A(Nu, { scopeId: t, nodeId: n, children: e })),
      e);
}
function Hu() {
  if (lE !== void 0 || m === void 0) return;
  let e = K.matchMedia(`(any-hover: hover)`);
  ((lE = e.matches),
    e.addEventListener(`change`, function (e) {
      let t = e.matches;
      if (t !== lE) {
        lE = t;
        for (let e of uE) e();
      }
    }));
}
function Uu() {
  return (Hu(), Wu());
}
function Wu() {
  return lE ?? !1;
}
function Gu(e) {
  return (
    uE.add(e),
    Hu(),
    () => {
      uE.delete(e);
    }
  );
}
function Ku(e = !1) {
  let [t, n] = M(e);
  return (
    Hb(function () {
      function e(e = !0) {
        let t = Wu();
        e ? s(() => n(t)) : n(t);
      }
      let t = Gu(e);
      return (e(!1), t);
    }, []),
    t
  );
}
function qu(e, t, n) {
  let r = {};
  for (let [, i] of e)
    for (let e of i) {
      let i = r[e] ?? t[e] ?? n[e];
      i && (r[e] = i);
    }
  return r;
}
function Ju(e) {
  return !(!e || e.placement || e.alignment);
}
function Yu(e) {
  switch (e) {
    case `start`:
      return `0%`;
    case `center`:
      return `-50%`;
    case `end`:
      return `-100%`;
    default:
      H(e);
  }
}
function Xu(e, t = `center`) {
  switch (e) {
    case `top`:
      return `${Yu(t)}, -100%`;
    case `right`:
      return `0%, ${Yu(t)}`;
    case `bottom`:
      return `${Yu(t)}, 0%`;
    case `left`:
      return `-100%, ${Yu(t)}`;
    default:
      return `-50%, -50%`;
  }
}
function Zu(e, t) {
  let n = document.elementFromPoint(e, t);
  for (; n;) {
    if (n === document.body) return;
    let e = n.getAttribute(`data-framer-cursor`);
    if (e) return e;
    if (n.hasAttribute(_E)) {
      let e = n.getAttribute(_E);
      ((n = n.parentElement), e && (n = document.getElementById(e) ?? n));
    } else n = n.parentElement;
  }
}
function Qu(e) {
  let { registerCursors: t } = l(dE),
    n = _o(() => e),
    r = i();
  T(() => t(n, r), [t, r]);
}
function $u(e) {
  return !!(e && typeof e == `object` && yE in e);
}
function ed(e) {
  return `${e.scopeId}:${e.nodeId}:${e.furthestExternalComponent?.scopeId}:${e.furthestExternalComponent?.nodeId}`;
}
function td() {
  return J.current() === J.canvas;
}
function nd(e) {
  return e !== void 0 && !!(e.startsWith(`#`) || e.startsWith(`/`) || e.startsWith(`.`));
}
function rd(e, t) {
  try {
    return !!new URL(e).protocol;
  } catch {}
  return t;
}
function id(e, t, n, r) {
  if (z(e)) {
    let i = nd(e);
    if (!t.routes || !t.getRoute || !n || !i) return;
    let [a] = e.split(`#`, 2);
    if (a === void 0) return;
    let [o] = a.split(`?`, 2);
    if (o === void 0) return;
    try {
      let { routeId: e } = Yi(t.routes, o, o === ``, r);
      return t.getRoute(e);
    } catch {
      return;
    }
  }
  let { webPageId: i } = e;
  return t.getRoute?.(i);
}
function ad(e) {
  return z(e) && e.startsWith(`data:${EE}`);
}
function od(e) {
  if (ad(e))
    try {
      let t = new URL(e),
        n = t.pathname.substring(EE.length),
        r = t.searchParams,
        i = r.has(SE) ? r.get(SE) : void 0,
        a,
        o = r.get(CE),
        s = r.get(wE),
        c = r.get(TE);
      return (
        o &&
          s &&
          c &&
          (a = {
            collection: o,
            collectionItemId: s,
            pathVariables: Object.fromEntries(new URLSearchParams(c).entries()),
          }),
        { target: n === `none` ? null : n, element: i === `none` ? void 0 : i, collectionItem: a }
      );
    } catch {
      return;
    }
}
function sd(e, t, n) {
  let r = t.getAttribute(`data-framer-page-link-target`),
    i,
    a;
  if (r) {
    i = t.getAttribute(`data-framer-page-link-element`) ?? void 0;
    let e = t.getAttribute(`data-framer-page-link-path-variables`);
    e && (a = Object.fromEntries(new URLSearchParams(e).entries()));
  } else {
    let e = t.getAttribute(`href`);
    if (!e) return !1;
    let n = od(e);
    if (!n?.target) return !1;
    ((r = n.target), (i = n.element ?? void 0), (a = n.collectionItem?.pathVariables));
  }
  let o = i ? t.dataset.framerSmoothScroll !== void 0 : void 0;
  return (e(r, i, Object.assign({}, n, a), o), !0);
}
function cd(e) {
  if (!ad(e)) return e;
  let t = od(e);
  if (!t) return;
  let { target: n, element: r, collectionItem: i } = t;
  if (n) return { webPageId: n, hash: r ?? void 0, pathVariables: ld(i) };
}
function ld(e) {
  if (!e) return;
  let t = {};
  for (let n in e.pathVariables) {
    let r = e.pathVariables[n];
    r && (t[n] = r);
  }
  return t;
}
function ud({ children: e }) {
  return A(DE.Provider, { value: void 0, children: e });
}
function dd(e, t, n, r, i, a) {
  let o = l(DE),
    s = Mu(),
    c = d(() => ({ scopeId: t, nodeId: n, furthestExternalComponent: s }), [t, n, s]),
    f = Ft(),
    p = Lt(),
    { locales: m } = ar(),
    h = d(() => {
      let e = $u(r) ? r : cd(r);
      if (e) return id(e, f, p, m);
    }, [p, r, f, m]),
    g = !!(!td() && o?.nodeId && c.nodeId),
    _ = w(
      (e) => {
        if (i.href) {
          if ((e.preventDefault(), e.stopPropagation(), Un(e))) {
            md(i.href, ``, `_blank`);
            return;
          }
          h ? i.navigate?.() : md(i.href, i.rel, i.target);
        }
      },
      [i, h]
    ),
    v = w(
      (e) => {
        i.href && (e.preventDefault(), e.stopPropagation(), md(i.href, ``, `_blank`));
      },
      [i]
    ),
    y = w(
      (e) => {
        i.href &&
          e.key === `Enter` &&
          (e.preventDefault(),
          e.stopPropagation(),
          h ? i.navigate?.() : md(i.href, i.rel, i.target));
      },
      [i, h]
    );
  Cc(
    a,
    (e) => {
      e !== null && g && (e.dataset.hydrated = `true`);
    },
    [g]
  );
  let x = e;
  return (
    g &&
      (u.forEach(e, (e) => {
        pd(e) &&
          (V(
            fd(o),
            "outerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          V(
            fd(c),
            "innerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          xE.collectNestedLink(o, c));
      }),
      (x = u.map(e, (e) => {
        if (!pd(e)) return e;
        let t = hd(e.type),
          { children: n, ...r } = e.props,
          i = {
            ...r,
            "data-nested-link": !0,
            role: `link`,
            tabIndex: 0,
            onClick: _,
            onAuxClick: v,
            onKeyDown: y,
            as: r.as && hd(r.as),
          },
          a = `ref` in e ? e.ref : void 0;
        return b(t, { ...i, ref: a }, n);
      }))),
    A(DE.Provider, { value: c, children: x })
  );
}
function fd(e) {
  return !ot(e?.nodeId);
}
function pd(e) {
  return S(e) && (hd(e.type) !== e.type || hd(e.props.as) !== e.props.as);
}
function md(e, t, n) {
  let r = document.createElement(`a`);
  ((r.href = e),
    t && (r.rel = t),
    n && (r.target = n),
    document.body.appendChild(r),
    r.click(),
    r.remove());
}
function hd(e) {
  return e === `a` ? `span` : Xe(e) && $e(e) === `a` ? I.span : e;
}
function gd(e) {
  e &&
    R.read(() => {
      let t = document.getElementById(e);
      if (!t) return;
      let n = getComputedStyle(t),
        r = n.getPropertyValue(`--selection-color`).trim(),
        i = n.getPropertyValue(`--selection-background-color`).trim();
      R.render(() => {
        let t = document.querySelectorAll(`[data-framer-portal-id="${e}"]`);
        t.length !== 0 &&
          (r && t.forEach((e) => e.style.setProperty(OE, r)),
          i && t.forEach((e) => e.style.setProperty(kE, i)));
      });
    });
}
function _d(e) {
  return [
    `[data-framer-portal-id="${e}"] * ::selection {
    color: var(${OE});
    background-color: var(${kE}, highlight);
}`,
  ];
}
function vd({ triggerId: e, children: t }) {
  return (
    f.useLayoutEffect(() => {
      e && gd(e);
    }, [e]),
    t
  );
}
function yd(e) {
  return `${e?.x}-${e?.y}`;
}
function bd(e) {
  switch (e) {
    case `top`:
      return `bottom`;
    case `right`:
      return `left`;
    case `bottom`:
      return `top`;
    case `left`:
      return `right`;
    default:
      H(e);
  }
}
function xd(e, t, n, r = 0) {
  let i = Math.max(e, r);
  if (e < i) return i;
  let a = t + r;
  return i + a > n ? n - a : i;
}
function Sd(e, t, n) {
  switch (e) {
    case `top`:
    case `bottom`:
      return t.y < 0 || t.y + t.height > n.height ? `y` : void 0;
    case `left`:
    case `right`:
      return t.x < 0 || t.x + t.width > n.width ? `x` : void 0;
    default:
      H(e);
  }
}
function Cd(e, t, n, r) {
  switch (Sd(t, e, r)) {
    case `x`:
      return { placement: bd(t), x: n.x * -1, y: n.y };
    case `y`:
      return { placement: bd(t), x: n.x, y: n.y * -1 };
    default:
      return { placement: t, x: n.x, y: n.y };
  }
}
function wd(e, t, n, r, i, a, o) {
  let s = Y.rebaseRectOnto(t, e, n, r),
    c = { x: s.x + i.x, y: s.y + i.y, width: t.width, height: t.height };
  if (!a) return [n, c];
  let { x: l, y: u, placement: d } = Cd(c, n, i, a),
    f = Y.rebaseRectOnto(t, e, d, r);
  return [
    d,
    {
      x: xd(f.x + l, t.width, a.width, o),
      y: xd(f.y + u, t.height, a.height, o),
      width: t.width,
      height: t.height,
    },
  ];
}
function Td(e, t, n) {
  return jE.containsPoint([t, ...n], e) ? t : e;
}
function Ed(e) {
  return {
    constrainX: (t) => Math.min(Math.max(t, e.x + ME), e.x + e.width - ME),
    constrainY: (t) => Math.min(Math.max(t, e.y + ME), e.y + e.height - ME),
  };
}
function Dd({ x: e, y: t }, n, r, { constrainX: i, constrainY: a }) {
  let [o, s, c, l] = Y.points(r);
  switch (n) {
    case `left`: {
      let n = { x: i(e - NE), y: t };
      return [n, Td(l, s, [n, c]), Td(c, o, [n, l])];
    }
    case `right`: {
      let n = { x: i(e + NE), y: t };
      return [n, Td(s, l, [n, o]), Td(o, c, [n, s])];
    }
    case `top`: {
      let n = { x: e, y: a(t - NE) };
      return [n, Td(s, o, [n, l]), Td(l, c, [n, s])];
    }
    case `bottom`: {
      let n = { x: e, y: a(t + NE) };
      return [n, Td(o, s, [n, c]), Td(c, l, [n, o])];
    }
    default:
      H(n);
  }
}
function Od(e, t) {
  switch (e) {
    case `left`:
      return `${Math.min(t.y, 0)}px auto auto 0px`;
    case `right`:
      return `${Math.min(t.y, 0)}px 0px auto auto`;
    case `top`:
      return `0px auto auto ${Math.min(t.x, 0)}px`;
    case `bottom`:
      return `auto auto 0px ${Math.min(t.x, 0)}px`;
    default:
      H(e);
  }
}
function kd(e, t, n, r, i) {
  let a = Math.min(i.x, r.x),
    o = Math.min(i.y, r.y),
    s = Y.merge(r, i),
    c = Dd({ x: e, y: t }, n, i, Ed(r))
      .map((e) => `${e.x - a}px ${e.y - o}px`)
      .join(`, `);
  return {
    height: `${s.height}px`,
    width: `${s.width}px`,
    clipPath: `polygon(${c})`,
    inset: Od(n, Y.delta(r, i)),
  };
}
function Ad(e) {
  switch (e) {
    case `start`:
      return 0;
    case `center`:
      return 0.5;
    case `end`:
      return 1;
    default:
      H(e);
  }
}
function jd(e = `bottom`, t = `center`) {
  switch (e) {
    case `top`:
      return { originX: Ad(t), originY: 1 };
    case `right`:
      return { originX: 0, originY: Ad(t) };
    case `bottom`:
      return { originX: Ad(t), originY: 0 };
    case `left`:
      return { originX: 1, originY: Ad(t) };
    default:
      H(e);
  }
}
function Md(e) {
  let t = e.current,
    n = { position: `absolute`, scrolls: !1 };
  for (; t;) {
    if (
      t?.tagName === `BODY` ||
      (getComputedStyle(t)?.position === `fixed` && (n.position = `fixed`),
      (t.scrollWidth > t.clientWidth || t.scrollHeight > t.clientHeight) && (n.scrolls = !0),
      n.scrolls && n.position === `fixed`)
    )
      return n;
    t = t.parentElement;
  }
  return n;
}
function Nd(e) {
  return (R.read(e, !0), () => Ye(e));
}
function Pd(e) {
  let t = 0,
    n = 0;
  return (r, i, a, o) => {
    e.current?.style &&
      ((t = o?.clientX ?? t),
      (n = o?.clientY ?? n),
      Object.assign(e.current.style, kd(t, n, a, r, i)));
  };
}
function Fd(e, t, n, r, i) {
  e.current &&
    Object.assign(e.current.style, {
      position: t,
      visibility: `visible`,
      left: (n?.x ?? 0) + r + `px`,
      top: (n?.y ?? 0) + i + `px`,
    });
}
function Id(e, t, n, { safeArea: r, onDismiss: i }) {
  let a = _o(() => new Set()),
    o = f.useContext(PE),
    [s, c] = Se();
  return (
    f.useEffect(() => {
      if (s) {
        if (!t.current) return;
        ((t.current.style.pointerEvents = ``), o.add(t.current));
      } else {
        if (!t.current) return;
        ((t.current.style.pointerEvents = `none`), o.delete(t.current), c());
      }
    }, [s, c, t, o]),
    f.useEffect(() => {
      if (!r) {
        let e = (e) => {
          e.key === `Escape` && i();
        };
        return (K.addEventListener(`keyup`, e), () => K.removeEventListener(`keyup`, e));
      }
      let o;
      function s() {
        if (!(!o || a.size !== 0)) {
          for (let r of document.elementsFromPoint(o.x, o.y))
            if (r === e.current || r === t.current || r === n.current) return;
          i();
        }
      }
      function c(e) {
        ((o = e), R.read(s));
      }
      return (
        K.addEventListener(`mousemove`, c),
        () => {
          (K.removeEventListener(`mousemove`, c), Ye(s));
        }
      );
    }, [i, r, e, n, t]),
    a
  );
}
function Ld({
  placement: e,
  alignment: t,
  offset: n,
  collisionDetectionSize: r,
  collisionDetectionPadding: i,
}) {
  return (a, o) => wd(a, o, e, t, n, r, i);
}
function Rd(e, t) {
  return _o(() => {
    let { originX: n, originY: r } = jd(e, t),
      i = { x: me(n), y: me(r) };
    return [
      i,
      (e) => {
        let n = jd(e, t);
        (i.x.set(n.originX), i.y.set(n.originY));
      },
    ];
  });
}
function zd(e, { x: t, y: n }) {
  if (!e || !Uo(e) || !Ho(e) || (!B(e.props.style) && !ot(e.props.style))) return null;
  let r = { ...e.props.style, originX: t, originY: n };
  return f.cloneElement(e, { style: r });
}
function Bd(e, t) {
  if (t || ot(e)) {
    let e = document.querySelector(`#${IE}`) ?? document.querySelector(`#${FE}`);
    if (e) return e;
  }
  return (z(e) ? document.querySelector(e) : void 0) || document.body;
}
function Vd({
  alignment: e,
  placement: t,
  safeArea: n,
  offsetX: r,
  offsetY: i,
  anchorRef: a,
  className: o,
  children: s,
  portalSelector: c,
  zIndex: u,
  collisionDetection: d = !1,
  collisionDetectionPadding: p,
  onDismiss: m,
  ...h
}) {
  let g = f.useRef(null),
    _ = f.useRef(null),
    v = f.useRef(null),
    [y, b] = Rd(t, e);
  f.useLayoutEffect(() => {
    if (!bc(a) || !v.current || !t || !e) return;
    let o = { x: r ?? 0, y: i ?? 0 },
      s,
      c = !1,
      l = !1,
      u,
      f,
      m,
      h,
      y,
      x = 0,
      S = 0,
      C = Md(a),
      w = C.position,
      T = v.current.getBoundingClientRect(),
      E = Ld({
        placement: t,
        alignment: e,
        offset: o,
        collisionDetectionSize: d ? { width: K.innerWidth, height: K.innerHeight } : void 0,
        collisionDetectionPadding: p,
      }),
      D = () => {
        c || (Fd(g, w, m, x, S), n && y(u, m, f, h), (h = void 0));
      },
      O = () => {
        ((y = Pd(_)), h ? D() : Fd(g, w, m, x, S), (l = !0));
      },
      k = () => {
        c || b(f);
      },
      A = () => {
        if (!E || c) return;
        (w === `fixed` ? ((x = 0), (S = 0)) : ((x = K.scrollX), (S = K.scrollY)),
          (u = a.current.getBoundingClientRect()));
        let e = E(u, T);
        ((f = e[0]), (m = e[1]));
      };
    if ((A(), k(), O(), C.scrolls && (s = Nd(A)), !n))
      return () => {
        (s?.(), (c = !0));
      };
    let j = (e) => {
        ((h = e), l && (R.read(A, !1, !0), R.update(k, !1, !0), R.render(D, !1, !0)));
      },
      M = a.current;
    return (
      M.addEventListener(`mousemove`, j),
      () => {
        (M.removeEventListener(`mousemove`, j), s?.(), (c = !0));
      }
    );
  }, [n, t, e, r, i, a, d, p, b]);
  let x = Id(a, g, _, { safeArea: n, onDismiss: m }),
    S = l(JC);
  return C.createPortal(
    j(I.div, {
      ref: g,
      className: o,
      style: {
        top: 0,
        left: 0,
        visibility: `hidden`,
        width: `auto`,
        height: `auto`,
        position: `absolute`,
        zIndex: u,
      },
      ...h,
      children: [
        n
          ? A(`div`, { ref: _, style: { position: `absolute` }, "data-safearea": !0 })
          : A(`div`, { style: { position: `fixed`, inset: 0 }, "aria-hidden": !0, onClick: m }),
        A(PE.Provider, {
          value: x,
          children: A(ud, {
            children: A(AE, {
              triggerId: a.current?.id ?? void 0,
              children: A(`div`, { ref: v, children: zd(s, y) }),
            }),
          }),
        }),
      ],
    }),
    Bd(c, S)
  );
}
function Hd({ component: e, props: t }) {
  let n = l(oT),
    r = b(e, t);
  if ((`variant` in t && t.variant != null) || !n) return r;
  let { activeVariantId: i, humanReadableVariantMap: a } = n;
  if (!i || !a) return r;
  let o = {};
  for (let [e, t] of Object.entries(a)) o[t] = { variant: e };
  return A(dT, { overrides: o, breakpoint: i, children: r });
}
function Ud(e) {
  zE = e;
}
function Wd() {
  return zE;
}
function Gd(e, t) {
  return e instanceof HTMLAnchorElement
    ? e
    : e instanceof Element
      ? e === t
        ? null
        : Gd(e.parentElement, t)
      : null;
}
function Kd({ children: e }) {
  return A(wu, { children: e });
}
function qd(e) {
  return D(function (t, n) {
    return A(Kd, { children: A(e, { ...t, ref: n }) });
  });
}
function Jd(e, t, n, r, i, a) {
  let { webPageId: o, hash: s, pathVariables: c, hashVariables: l } = n;
  return Xd(e, t, o, s, a, c, l, i, r);
}
function Yd(e, t, n, r) {
  if (!(!e.routes || !e.getRoute) && nd(t))
    try {
      let [i, a] = t.split(`#`, 2);
      V(i !== void 0, `A href must have a defined pathname.`);
      let [o] = i.split(`?`, 2);
      V(o !== void 0, `A href must have a defined pathname.`);
      let s = o === ``,
        { routeId: c, pathVariables: l, localeId: u } = Yi(e.routes, o, s, r),
        d = e.getRoute(c);
      if (d)
        return {
          routeId: c,
          route: d,
          href: t,
          elementId: a,
          pathVariables: Object.assign({}, n, l),
          locale: u ? r?.find(({ id: e }) => e === u) : void 0,
        };
    } catch {}
}
function Xd(e, t, n, r, i, a, o, s, c) {
  let l = { ...i, ...a, ...s?.path },
    u = { ...i, ...o, ...s?.hash },
    d = e.getRoute?.(n),
    f = Ei(d, {
      currentRoutePath: t?.path,
      currentRoutePathLocalized: t?.pathLocalized,
      currentPathVariables: t?.pathVariables,
      hash: r,
      pathVariables: l,
      hashVariables: u,
      preserveQueryParams: e.preserveQueryParams,
      siteCanonicalURL: e.siteCanonicalURL,
      localeId: c?.id,
    });
  return {
    routeId: n,
    route: d,
    href: f,
    elementId: f.split(`#`, 2)[1],
    pathVariables: l,
    locale: c ?? void 0,
  };
}
function Zd() {
  let e = l(VE),
    t = Lt()?.pathVariables;
  return e || t;
}
function Qd(e, { webPageId: t, hash: n, pathVariables: r }, i) {
  if (t !== e.id || n) return !1;
  if (e.path && e.pathVariables) {
    let t = Object.assign({}, i, r);
    for (let [, n] of e.path.matchAll(BE)) if (!n || e.pathVariables[n] !== t[n]) return !1;
  }
  return !0;
}
function $d() {
  return !!ra(`ss-only-routes`);
}
function ef(e) {
  if (m === void 0) return;
  let t = m.location.href,
    n;
  try {
    n = new URL(e, t);
  } catch {
    return;
  }
  return ((n.hash = ``), n);
}
function tf(e) {
  return na(`rewrite`, e)?.description === `external`;
}
function nf() {
  if (!YT().checkServerSideRouter) return !1;
  if (GE === void 0) {
    let e = $d();
    ((KE = !e && Fn() && Rn() < 16.4), (GE = e || KE));
  }
  return GE;
}
function rf(e, t) {
  if (e.type === `opaqueredirect` || !e.ok) return { decision: `server` };
  let n = e.headers.get(`Framer-Location`);
  if (n)
    try {
      return { decision: `server`, redirectUrl: new URL(n, t).href };
    } catch {
      return { decision: `server` };
    }
  let r = e.headers.get(`Framer-Site-Id`);
  return r === null
    ? { decision: tf(e.headers.get(`server-timing`)) ? `server` : `client` }
    : { decision: r === Wd() ? `client` : `server` };
}
async function af(e) {
  let t = await fetch(e, {
    method: `HEAD`,
    redirect: `manual`,
    credentials: `same-origin`,
    headers: { "Framer-Navigation": `true` },
  });
  if (
    (KE &&
      t.type !== `opaqueredirect` &&
      t.status !== 0 &&
      t.ok &&
      !t.headers.has(`Framer-Location`) &&
      ((KE = !1), na(`ss-only-routes`, t.headers.get(`server-timing`)) || (GE = !1)),
    t.status >= 500)
  )
    throw Error(`Transient response status ${t.status}`);
  return rf(t, e);
}
function of(e, t) {
  HE.has(e) && HE.set(e, t);
}
async function sf(e) {
  await On(UE);
  try {
    of(e, await af(e));
  } catch {
    HE.delete(e);
  }
}
async function cf(e) {
  try {
    let t = await af(e);
    return (of(e, t), t);
  } catch {
    return (sf(e), { decision: `server` });
  }
}
function lf(e) {
  if (!nf()) return;
  let t = ef(e);
  if (!t || t.origin !== m.location.origin) return;
  let n = t.href;
  HE.has(n) || HE.set(n, cf(n));
}
function uf(e) {
  let t = ef(e);
  if (!t) return;
  let n = HE.get(t.href);
  return n && !ft(n) ? n : void 0;
}
async function df(e) {
  let t = ef(e);
  if (!t) return;
  let n = HE.get(t.href);
  if (n) return ft(n) ? Promise.race([n, On(WE).then(() => void 0)]) : n;
}
function ff() {
  let e = o.connection || o.mozConnection || o.webkitConnection || {},
    t = o.deviceMemory && o.deviceMemory < YE,
    n,
    r,
    i;
  function a() {
    ((n = e.effectiveType || ``),
      (r = e.saveData || n.includes(`2g`)),
      (i = n === `3g` || t ? XE : ZE));
  }
  (e.addEventListener?.(`change`, a), a());
  let s = new IntersectionObserver(u, { threshold: JE }),
    c = 0;
  async function l(e, t) {
    if (r) return;
    lf(e.navigationUrl);
    let { id: n, preload: a } = e,
      o = eD.get(n);
    if (!o?.size || $E.has(n)) return;
    if (c >= i) {
      setTimeout(() => l(e, t), qE);
      return;
    }
    (++c, $E.add(n));
    let u = a()?.catch(() => {});
    (s.unobserve(t), QE.delete(t));
    for (let e of o) (s.unobserve(e), QE.delete(e));
    (o.clear(), eD.delete(n), await u, --c);
  }
  function u(e) {
    for (let t of e) {
      let e = t.target,
        n = QE.get(e);
      if (!n || $E.has(n.id)) {
        (s.unobserve(e), QE.delete(e));
        continue;
      }
      let r = n.id,
        i = eD.get(r),
        a = eD.get(r)?.size ?? 0;
      t.isIntersecting
        ? (i ? i.add(e) : eD.set(r, new Set([e])), setTimeout(() => l(n, e), qE))
        : (i && i.delete(e), a <= 1 && eD.delete(r));
    }
  }
  return (e, t, n, r) => {
    if (!$E.has(n))
      return (
        QE.set(e, { id: n, preload: t, navigationUrl: r }),
        s.observe(e),
        () => {
          (QE.delete(e), s.unobserve(e));
        }
      );
  };
}
function pf(e, t) {
  let n = nd(e),
    r = {
      href: e === `` || rd(e, n) ? e : `https://${e}`,
      target: mf(t?.openInNewTab, n),
      rel: n ? void 0 : t?.rel,
    };
  return (
    t?.preserveParams && ((r.href = Zn(r.href ?? e)), (r[`data-framer-preserve-params`] = !0)),
    t?.trackLinkClick &&
      (r.onClick = () => {
        t.trackLinkClick(e);
      }),
    r
  );
}
function mf(e, t) {
  return e === void 0 ? (t ? void 0 : `_blank`) : e ? `_blank` : void 0;
}
function hf(e, t) {
  console.warn(
    mt(`Failed to resolve slug: ${e instanceof Error ? e.message : (t ?? `Unknown error`)}`)
  );
}
function gf(e, t, n) {
  try {
    let r = t?.get(e.collectionId);
    if (!r)
      return hf(void 0, `Couldn't find collection utils for collection id: "${e.collectionId}"`);
    let i = r.getSlugByRecordId(e.collectionItemId, n ?? void 0);
    return ft(i) ? i.catch(hf) : i;
  } catch (e) {
    hf(e);
  }
}
async function _f(e, t, n, r) {
  async function i(e) {
    if (!e) return {};
    let t = {};
    for (let i in e) {
      let a = e[i];
      V(a, `unresolvedSlug should be defined`);
      let o = gf(a, r, n),
        s = ft(o) ? await o : o;
      s && (t[i] = s);
    }
    return t;
  }
  let [a, o] = await Promise.allSettled([i(e), i(t)]);
  return {
    path: a.status === `fulfilled` ? a.value : void 0,
    hash: o.status === `fulfilled` ? o.value : void 0,
  };
}
function vf(e, t, n, r, i = []) {
  function a(e) {
    if (!e) return;
    let t = {};
    for (let a in e) {
      let o = e[a];
      if (!o) continue;
      let s = gf(o, r, n);
      ft(s) ? i.push(s) : s && (t[a] = s);
    }
    return t;
  }
  let o = { path: a(e), hash: a(t) };
  return i.length > 0 ? Promise.allSettled(i) : o;
}
function yf() {
  let e = Dn();
  return w((t, n, r, i = []) => vf(t, n, r, e, i), [e]);
}
function bf({ nodeId: e, clickTrackingId: t, router: n, href: r, activeLocale: i }) {
  let a = Dn();
  return w(
    async (o) => {
      if (!n.pageviewEventData?.current) return;
      let s =
          n.pageviewEventData.current instanceof Promise
            ? await n.pageviewEventData.current
            : n.pageviewEventData.current,
        c = $u(r) ? r : cd(r);
      if (!$u(c))
        return gn(
          `published_site_click`,
          {
            ...s,
            href: o ? xf(o) : null,
            nodeId: e ?? null,
            trackingId: t || null,
            targetRoutePath: null,
            targetWebPageId: null,
            targetCollectionItemId: null,
          },
          `eager`
        );
      let l = c.webPageId,
        u = n?.getRoute?.(l),
        d = u?.path ?? null,
        f = null;
      if (u?.collectionId && c.pathVariables) {
        let e = a?.get(u.collectionId);
        if (!e) return;
        let [t] = Object.values(c.pathVariables);
        if (z(t)) {
          let n = e.getRecordIdBySlug(t, i || void 0);
          f = (ft(n) ? await n : n) ?? null;
        }
      }
      return gn(
        `published_site_click`,
        {
          ...s,
          href: o ? xf(o) : null,
          nodeId: e ?? null,
          trackingId: t ?? null,
          targetRoutePath: d,
          targetWebPageId: l,
          targetCollectionItemId: f,
        },
        `eager`
      );
    },
    [e, t, n, r, i, a]
  );
}
function xf(e) {
  try {
    let t = new URL(e, K.document.baseURI);
    return t.origin === K.location.origin ? t.pathname + t.search + t.hash : t.href;
  } catch {
    return e;
  }
}
function Sf(e, t, n, r, i, a, o) {
  (n(), e.navigate?.(t, r, i, a, o));
}
function Cf(e, t, n) {
  return async (r) => {
    let i = Un(r),
      a = Gd(r.target),
      o = !a || a.getAttribute(`target`) === `_blank`,
      s = !i && !o,
      c = () => void t(e);
    if (!s) {
      (await gb({
        priority: `user-blocking`,
        ensureContinueBeforeUnload: !0,
        continueAfter: `paint`,
      }),
        c());
      return;
    }
    (r.preventDefault(), n(c));
  };
}
function wf(e, t, n) {
  return async (r) => {
    let i = await Tf(t);
    if (i.decision === `client`) {
      n(r);
      return;
    }
    Ef(t ?? e, r, i.redirectUrl);
  };
}
async function Tf(e) {
  return !e || !nf()
    ? { decision: `client` }
    : uf(e) || (lf(e), (await df(e)) ?? { decision: `server` });
}
async function Ef(e, t, n) {
  (await gb({ priority: `user-blocking`, ensureContinueBeforeUnload: !0, continueAfter: `paint` }),
    t?.(),
    m.location.assign(Df(e, n)));
}
function Df(e, t) {
  if (!t) return e;
  try {
    let n = new URL(e, m.location.href),
      r = new URL(t);
    return (n.hash && !r.hash && (r.hash = n.hash), r.href);
  } catch {
    return t;
  }
}
function Of(e) {
  let t = Ci(e);
  if (t && m.location.pathname === t) {
    let e = new URL(m.location.href);
    return ((e.pathname = `${t}/`), e.href);
  }
  return m.location.href;
}
function kf(e, t, n) {
  if (t || m === void 0) return;
  let r = Of(n),
    i;
  try {
    i = new URL(e, r);
  } catch {
    return;
  }
  let a = new URL(r);
  if (i.origin === a.origin && !(i.pathname === a.pathname && i.search === a.search)) return i.href;
}
function Af(e, t, n, r, i, a, o, s) {
  if (!n) return pf(e, r);
  let c = Yd(t, e, s, o);
  if (!c) return pf(e, r);
  let { routeId: l, route: u, elementId: d, pathVariables: f, locale: p } = c;
  if (!u) return pf(e, r);
  let m = Ei(u, {
      currentRoutePath: n.path,
      currentRoutePathLocalized: n.pathLocalized,
      currentPathVariables: n.pathVariables,
      hash: d,
      pathVariables: f,
      preserveQueryParams: t.preserveQueryParams && !Qv,
      siteCanonicalURL: t.siteCanonicalURL,
      localeId: a,
    }),
    h = mf(r.openInNewTab, !0),
    g = h === `_blank`,
    _ = kf(m, g, t.siteCanonicalURL),
    v = { pathVariables: f, locale: p },
    y = wf(m, _, (e) =>
      Sf(
        t,
        l,
        () =>
          i(l, v, { priority: `user-blocking`, yieldBeforePreload: !1, shouldLoadRouteData: !g }),
        d,
        f,
        r.smoothScroll,
        e
      )
    );
  return {
    href: m,
    target: h,
    onClick: Cf(m, r.trackLinkClick, y),
    navigate: y,
    "data-framer-page-link-current":
      (n && Qd(n, { webPageId: l, hash: d, pathVariables: f }, s)) || void 0,
    preload: () =>
      i(l, v, { priority: `background`, yieldBeforePreload: !0, shouldLoadRouteData: !g }),
    _routeId: l,
    _pathVariables: f,
    _locale: p,
    _navigationUrl: _,
  };
}
function jf(e, t, n) {
  let r = Mf(e.style, t.style),
    i = { ...e, ...t, ...(r && { style: r }), ref: n },
    { onTap: a, onClick: o } = t;
  if (!a && !o) return i;
  let { onClick: s, onTap: c } = e;
  return {
    ...i,
    onClick:
      o || s
        ? (e) => {
            (tt(s) && s?.(e), o?.(e));
          }
        : void 0,
    onTap:
      a || c
        ? (e, t) => {
            (tt(c) && c?.(e, t), a?.(e, t));
          }
        : void 0,
  };
}
function Mf(e, t) {
  let n = B(e) ? e : void 0,
    r = n && !at(n),
    i = t && !at(t);
  if (!(!r && !i)) return { ...n, ...t };
}
function Nf(e, t, n) {
  if (!(t && jn())) return e;
  let { onClick: r, ...i } = e;
  return r ? (n ? { ...i, onTap: r, onClick: Pf } : { ...i, onTap: r }) : e;
}
function Pf(e) {
  let t = Gd(e.target);
  !t || t.getAttribute(`target`) === `_blank` || e.preventDefault();
}
function Ff(e, t, n, r, i, a) {
  let o = $u(e) ? e : cd(e);
  if (!$u(o)) return z(e) ? pf(e).href : void 0;
  if (!t.getRoute || !t.currentRouteId) return;
  let s = t.getRoute(t.currentRouteId),
    {
      webPageId: c,
      hash: l,
      pathVariables: u,
      hashVariables: d,
      unresolvedHashSlugs: f,
      unresolvedPathSlugs: p,
    } = o,
    m = t.getRoute(c),
    h = p || f ? a?.(p, f) : void 0;
  if (ft(h)) return;
  let g = Object.assign({}, t.currentPathVariables, n, u, h?.path),
    _ = Object.assign({}, t.currentPathVariables, n, d, h?.hash);
  return Ei(m, {
    currentRoutePath: s?.path,
    currentRoutePathLocalized: s?.pathLocalized,
    currentPathVariables: t.currentPathVariables,
    hash: l,
    pathVariables: g,
    hashVariables: _,
    relative: !1,
    preserveQueryParams: t.preserveQueryParams,
    onlyHash: r,
    siteCanonicalURL: t.siteCanonicalURL,
    localeId: i?.id,
    localeSlug: i?.slug,
  });
}
function If() {
  return function () {
    async function e(e) {
      let t = new TextEncoder().encode(e),
        n = await crypto.subtle.digest(`SHA-256`, t);
      return Array.from(new Uint8Array(n))
        .map((e) => e.toString(16).padStart(2, `0`))
        .join(``);
    }
    function t(e) {
      let t = ``;
      for (let n = 0; n < e; n++)
        t += `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`.charAt(
          Math.floor(Math.random() * 62)
        );
      return t;
    }
    addEventListener(`message`, async (n) => {
      let { salt: r, difficulty: i, tokenLength: a, maxTime: o } = n.data,
        s = `0`.repeat(i),
        c = performance.now(),
        l = !0;
      for (; l;) {
        if (performance.now() - c > o) {
          ((l = !1), postMessage({ success: !1 }));
          return;
        }
        let n = t(a),
          i = `${Date.now()}:${n}`,
          u = await e(r + i);
        if (u.startsWith(s)) {
          postMessage({ success: !0, secret: i, hash: u });
          return;
        }
      }
    });
  }.toString();
}
async function Lf() {
  return new Promise((e, t) => {
    let n = URL.createObjectURL(new Blob([`(`, If(), `)()`], { type: `application/javascript` })),
      r = new Worker(n);
    ((r.onmessage = (t) => {
      (r.terminate(),
        URL.revokeObjectURL(n),
        t.data.success ? e({ secret: t.data.secret, hash: t.data.hash }) : e(void 0));
    }),
      (r.onerror = (e) => {
        (r.terminate(), URL.revokeObjectURL(n), t(e));
      }),
      r.postMessage({ salt: rD, difficulty: iD, tokenLength: aD, maxTime: oD }));
  });
}
function Rf(e) {
  let t = new Set();
  for (let n of e.elements)
    !zf(n) || n.disabled || !n.name || n.name.startsWith(sD) || t.add(n.name);
  return Array.from(t);
}
function zf(e) {
  return (
    e instanceof HTMLSelectElement ||
    e instanceof HTMLTextAreaElement ||
    (e instanceof HTMLInputElement &&
      ![`file`, `submit`, `reset`, `button`, `image`].includes(e.type))
  );
}
function Bf(e, t) {
  let n = Array.from(t.keys()).filter((t) => !e.includes(t));
  return [...e, ...n].map(encodeURIComponent).join(`,`);
}
function Vf(e, t) {
  try {
    let n = t.cookie.match(`(^|;) ?framerFormsUTMTags=([^;]*)(;|$)`);
    if (n !== null && n[2]) {
      let t = JSON.parse(decodeURIComponent(n[2]));
      if (!t || typeof t != `object`) return;
      [`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`].forEach(
        (n) => {
          typeof t[n] == `string` && e.append(n, t[n]);
        }
      );
    }
  } catch {}
}
function Hf() {
  let e = f.useContext(bD),
    t = f.useMemo(
      () =>
        lD.map((e) => ({
          inputRef: f.createRef(),
          originalName: e,
          methodsUsed: { setAttribute: !1, valueProperty: !1 },
        })),
      []
    );
  return {
    states: t,
    convertHoneypotFieldsForSubmission: f.useCallback(() => {
      t.forEach((e) => {
        let t = e.inputRef.current;
        t && (t.name = `${sD}_${e.originalName}`);
      });
    }, [t]),
    replaceHoneypotWithMetadata: f.useCallback(
      (n) => {
        let r = t.length,
          i = 0,
          a = [];
        (t.forEach((e) => {
          let t = e.inputRef.current;
          if (t) {
            let r = t.name,
              o = t.value;
            if (o) {
              i++;
              let t = {
                [dD.name]: e.originalName,
                [dD.value]: o,
                [dD.setAttribute]: e.methodsUsed.setAttribute,
                [dD.valueProperty]: e.methodsUsed.valueProperty,
                [dD.isInputEventTrusted]: e.methodsUsed.isInputEventTrusted,
                [dD.inputChangeTimeSinceModuleLoad]: e.methodsUsed.inputChangeTimeSinceModuleLoad,
                [dD.wasFilledBeforeHydration]: e.methodsUsed.wasFilledBeforeHydration,
              };
              a.push(JSON.stringify(t));
            }
            (n.delete(r), (t.name = e.originalName));
          }
        }),
          n.append(`${sD}_${fD.fieldData}`, `[${a.join(`,`)}]`),
          n.append(`${sD}_${fD.fieldCount}`, r.toString()),
          n.append(`${sD}_${fD.fieldFilledCount}`, i.toString()),
          n.append(`${sD}_${fD.hpVersion}`, cD),
          n.append(`${sD}_${fD.siteId}`, e || ``),
          n.append(`${sD}_${fD.timeToSubmissionSinceModuleLoad}`, pD()));
      },
      [t, e]
    ),
  };
}
function Uf({ states: e }) {
  return A(E, { children: e.map((e) => A(mD, { inputStateRef: e }, `hp_${e.originalName}`)) });
}
function Wf({ router: e, nodeId: t, submitTrackingId: n }) {
  e?.pageviewEventData?.current &&
    (e.pageviewEventData.current instanceof Promise
      ? e.pageviewEventData.current.then((e) => {
          Gf(e, t, n);
        })
      : Gf(e.pageviewEventData.current, t, n));
}
function Gf(e, t, n) {
  return gn(
    `published_site_form_submit`,
    { ...e, nodeId: t ?? null, trackingId: n || null },
    `eager`
  );
}
function Kf({ state: e }, { type: t }) {
  switch (t) {
    case `complete`:
      return e === `error` ? yD : vD;
    case `incomplete`:
      return e === `error` ? yD : _D;
    case `submit`:
      return hD;
    case `success`:
      return gD;
    case `error`:
      return yD;
    default:
      H(t);
  }
}
function qf({ state: e }) {
  return e === `incomplete` || e === `complete`;
}
function Jf(e) {
  e.preventDefault();
}
function Yf(e, t) {
  let n = rd(e, !1) ? e : `https://${e}`,
    r = document.createElement(`a`);
  ((r.href = n),
    (r.target = `_self`),
    (r.style.display = `none`),
    t.current && (t.current.appendChild(r), r.click(), r.remove()));
}
function Xf(e) {
  if (e.children.length === 0) return !1;
  for (let t of e.children)
    if (
      t instanceof HTMLInputElement ||
      t instanceof HTMLTextAreaElement ||
      t instanceof HTMLSelectElement
    ) {
      if (t.required && t.value === ``) return !0;
    } else if (Xf(t)) return !0;
  return !1;
}
async function Zf(e, t, n, r) {
  let i = await Lf();
  if (!i) throw Error(`Failed to calculate proof of work`);
  let a = { "Framer-Site-Id": r, "Framer-POW": i.secret, "Framer-Form-Fields": Bf(n, t) },
    o = await fetch(e, { body: t, method: `POST`, headers: a });
  if (o.ok) return o;
  {
    let e = await o.json(),
      t = `Failed to submit form`;
    throw Qf(e) ? Error(`${t} - ${e.error.message}`) : Error(t);
  }
}
function Qf(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `error` in e &&
    B(e.error) &&
    `message` in e.error &&
    typeof e.error.message == `string`
  );
}
function $f({ EditorBar: e, fast: n = !1 }) {
  let r = l(bD),
    i = t(ty, n ? wD : TD, ry),
    a = YT(),
    o = d(() => {
      let e = {},
        t;
      for (t in a)
        a.hasOwnProperty(t) &&
          (t.startsWith(`editorBar`) || t.startsWith(`onPage`)) &&
          (e[t] = a[t]);
      return e;
    }, [a]);
  return !e || !r || !i
    ? null
    : A(CD, { children: A(x, { children: A(e, { framerSiteId: r, features: o }) }) });
}
function ep({ currentRoutePath: e, routerAPI: t, children: n }) {
  let r = N(),
    i = N(),
    a = N(t),
    o = N(null);
  ((a.current = t),
    _(() => {
      e && ((r.current ??= new Set()), r.current.add(e), i.current?.(e));
    }, [e]));
  let [s] = M(() => ({
    getInitialState: () => ({
      visitedPages: r.current ?? new Set(),
      getCurrentRoutePath: () =>
        a.current ? np(a.current, a.current.currentRouteId, a.current.currentPathVariables) : ``,
      resolveRoute: (e) => (a.current ? np(a.current, e.webPageId, e.pathVariables) : ``),
      setRouteChangeHandler: (e) => {
        i.current = e;
      },
      sendTrackingEvent: async (e) => {
        a.current && tp(a.current.pageviewEventData.current, e);
      },
    }),
    triggerStateRef: o,
  }));
  return A(ED.Provider, { value: s, children: n });
}
async function tp(e, t) {
  if (!_n(t.trackingId)) return;
  let n = e instanceof Promise ? await e : e;
  n &&
    gn(`published_site_trigger_invoke`, { ...n, ...t, trackingId: t.trackingId || null }, `lazy`);
}
function np(e, t, n) {
  let r = e.getRoute(t);
  return r?.path ? (n ? fr(r.path, n) : r.path) : ``;
}
function rp(e, t) {
  if (e.routeId !== t.routeId) return !1;
  if (e.pathVariables === t.pathVariables) return !0;
  let n = e.pathVariables || {},
    r = t.pathVariables || {};
  return n.length === r.length && Object.keys(n).every((e) => n[e] === r[e]);
}
function ip() {
  let e = Intl.DateTimeFormat().resolvedOptions();
  ((DD = e.timeZone), (OD = e.locale));
}
function ap({
  routeId: e,
  url: t,
  pathVariables: n,
  localeId: r,
  contentLocaleId: i,
  canonicalPathVariables: a,
}) {
  Yr(
    {
      routeId: e,
      pathVariables: n,
      localeId: r,
      paginationInfo: zr()?.paginationInfo,
      contentLocaleId: i,
      canonicalPathVariables: a,
    },
    t
  );
}
function op(e, t, n) {
  let { path: r } = t;
  if (!r) return;
  let {
      historyPath: i,
      hash: a,
      pathVariables: o,
      localeId: s,
      currentRoutePath: c,
      contentLocaleId: l,
      canonicalPathVariables: u,
    } = n,
    d = c !== void 0 && c === r,
    f = zr();
  Yr(
    {
      routeId: e,
      hash: a,
      pathVariables: o,
      contentLocaleId: l,
      canonicalPathVariables: u,
      localeId: s,
      queryParamBackAnchorSearch: d ? f?.queryParamBackAnchorSearch : void 0,
    },
    i
  );
}
function sp(e, t, n, r) {
  let i = zr();
  !t.path ||
    i?.hash === n.hash ||
    (r?.(),
    Yr(
      {
        routeId: e,
        hash: n.hash,
        pathVariables: n.pathVariables,
        localeId: n.localeId,
        queryParamBackAnchorSearch: i?.queryParamBackAnchorSearch,
        paginationInfo: i?.paginationInfo,
        contentLocaleId: i?.contentLocaleId,
        canonicalPathVariables: i?.canonicalPathVariables,
      },
      Ei(t, n)
    ));
}
function cp() {
  return Rn() >= 17 ? MD : jD;
}
function lp(e = hp) {
  let t = (e) => {
    e.persisted && vp();
  };
  Fn() && (m.addEventListener(`pageshow`, t), (AD = Date.now() - cp()));
  let n = up(),
    r = gp(e);
  return function () {
    (m.removeEventListener(`pageshow`, t), n(), r());
  };
}
function up() {
  let e = m.history.scrollRestoration;
  return (
    (m.history.scrollRestoration = `manual`),
    function () {
      m.history.scrollRestoration = e;
    }
  );
}
function dp(e) {
  return B(e) && typeof e.x == `number` && typeof e.y == `number`;
}
function fp() {
  return { x: m.scrollX, y: m.scrollY };
}
function pp() {
  let e = zr();
  if (!e) return;
  let { scrollPosition: t } = e;
  if (dp(t)) return t;
}
function mp(e) {
  let t = zr();
  t && (Kr({ ...t, scrollPosition: e }), Fn() && (AD = Date.now()));
}
function hp(e, t = !1) {
  let n = pp();
  if (!n || n.x !== e.x || n.y !== e.y) {
    if (Fn() && !t) {
      let e = cp();
      if (Date.now() - AD < e) return;
    }
    mp(e);
  }
}
function gp(e) {
  let t = () => {
      e(fp());
    },
    n = () => {
      e(fp(), !0);
    },
    r = () => {
      document.visibilityState === `hidden` && n();
    };
  (document.addEventListener(`visibilitychange`, r), m.addEventListener(`pagehide`, n));
  let i = () => {
    (document.removeEventListener(`visibilitychange`, r), m.removeEventListener(`pagehide`, n));
  };
  if (!(`onscrollend` in m)) {
    let e = _p(t);
    return function () {
      (i(), e());
    };
  }
  return (
    m.addEventListener(`scrollend`, t),
    function () {
      (i(), m.removeEventListener(`scrollend`, t));
    }
  );
}
function _p(e) {
  let t, n;
  function r() {
    (clearTimeout(t), (t = void 0), (n = void 0));
  }
  let i = () => {
      let t = n;
      (r(), !(t === void 0 || Br(zr()) !== t) && e());
    },
    a = () => {
      let e = Br(zr());
      if (e === void 0) {
        r();
        return;
      }
      (clearTimeout(t), (n = e));
      let a = Fn() ? cp() : 100;
      t = m.setTimeout(i, a);
    };
  return (
    m.addEventListener(`scroll`, a),
    function () {
      (m.removeEventListener(`scroll`, a), r());
    }
  );
}
function vp() {
  let e = pp();
  return e ? (m.scrollTo(e.x, e.y), !0) : !1;
}
function yp(e, t) {
  let n = t ? { behavior: `smooth`, block: `start`, inline: `nearest` } : void 0;
  e.scrollIntoView(n);
}
function bp(e, t) {
  let n = e && document.getElementById(e);
  if (n) return (yp(n, t), !0);
}
function xp(e, t, n) {
  n !== `preserve-scroll-position` &&
    R.render(
      () => {
        (n === `restore-scroll-position` && vp()) || bp(e, t) || m.scrollTo(0, 0);
      },
      !1,
      !0
    );
}
function Sp(e, t) {
  R.read(() => {
    m.scrollY !== 0 ||
      m.scrollX !== 0 ||
      R.render(
        () => {
          vp() || bp(e, t);
        },
        !1,
        !0
      );
  });
}
function Cp(e) {
  let t = YT().scrollRestoration,
    n = N(void 0),
    r = N(!1),
    i = !!(t && !e),
    a = w(
      (e) => {
        ((n.current = e), i && (r.current = !0));
      },
      [i]
    ),
    o = w((e, t = !1) => {
      r.current || hp(e, t);
    }, []),
    s = w(() => {
      i && (r.current = !0);
    }, [i]),
    c = w(() => n.current !== void 0 || r.current, []),
    l = w((e, t) => {
      let i = n.current;
      !i ||
        i.routeId !== e ||
        i.remountKey !== t ||
        ((n.current = void 0), (r.current = !1), xp(i.hash, i.shouldSmoothScroll, i.behavior));
    }, []);
  return (
    T(() => {
      if (i) return lp(o);
    }, [i, o]),
    {
      usesCustomScrollRestoration: i,
      isNavigationCommitPending: c,
      onHistoryTraversal: s,
      scheduleScroll: a,
      commitNavigationScroll: l,
    }
  );
}
function wp({ currentRouteId: e, remountKey: t, scrollRestoration: n }) {
  let { commitNavigationScroll: r, usesCustomScrollRestoration: i } = n;
  return (
    T(() => {
      r(e, t);
    }),
    _(() => {
      i && Sp(m.location.hash.slice(1) || void 0, !1);
    }, []),
    null
  );
}
function Tp() {
  let [e, t] = f.useState(0);
  return [e, f.useCallback(() => t((e) => e + 1), [])];
}
function Ep({ children: e, loadSnippetsModule: t }) {
  return A(UD.Provider, { value: t, children: e });
}
function Dp() {
  return f.useContext(UD);
}
function Op(e) {
  return { start: `<!-- Snippet: ${e} -->`, end: `<!-- SnippetEnd: ${e} -->` };
}
async function kp(e, t, n = `beforeend`) {
  let r, i;
  switch (n) {
    case `beforebegin`:
      (V(t.parentNode, `Can't use 'beforebegin' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t));
      break;
    case `afterend`:
      (V(t.parentNode, `Can't use 'afterend' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t.nextSibling));
      break;
    case `afterbegin`:
      ((r = t), (i = t.firstChild));
      break;
    case `beforeend`:
      ((r = t), (i = null));
      break;
    default:
      H(n);
  }
  let a = document.createRange();
  (a.selectNodeContents(r), await Ap(a.createContextualFragment(e), r, i));
}
async function Ap(e, t, n) {
  for (let r = e.firstChild; r; r = r.nextSibling) {
    if (r instanceof HTMLScriptElement) {
      let e = jp(r, t, n);
      e !== void 0 && (await e);
      continue;
    }
    let e = r.cloneNode(!1);
    (t.insertBefore(e, n), r.firstChild && (await Ap(r, e, null)));
  }
}
function jp(e, t, n) {
  let r = e.cloneNode(!0);
  if (
    !e.hasAttribute(`src`) ||
    e.hasAttribute(`async`) ||
    e.hasAttribute(`defer`) ||
    e.getAttribute(`type`)?.toLowerCase() === `module`
  )
    t.insertBefore(r, n);
  else return Mp(r, t, n);
}
function Mp(e, t, n) {
  return new Promise((r) => {
    ((e.onload = e.onerror = r), t.insertBefore(e, n));
  });
}
function Np(e) {
  let t, n;
  switch (e) {
    case `bodyStart`:
      ((t = zD), (n = BD));
      break;
    case `bodyEnd`:
      ((t = VD), (n = HD));
      break;
    case `headStart`:
      ((t = FD), (n = ID));
      break;
    case `headEnd`:
      ((t = LD), (n = RD));
      break;
  }
  let r = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head,
    i = null,
    a = null;
  for (let e of r.childNodes) {
    if (e.nodeType !== Node.COMMENT_NODE) continue;
    let r = `<!--${e.nodeValue}-->`;
    r === t ? (i = e) : r === n && (a = e);
  }
  return { start: i, end: a };
}
function Pp(e, t, n) {
  if (!t || !n) return { start: null, end: null };
  let r = null,
    i = null,
    { start: a, end: o } = Op(e),
    s = t.nextSibling;
  for (; s && s !== n;) {
    if (s.nodeType !== Node.COMMENT_NODE) {
      s = s.nextSibling;
      continue;
    }
    let e = `<!--${s.nodeValue}-->`;
    if (e === a) r = s;
    else if (e === o) {
      i = s;
      break;
    }
    s = s.nextSibling;
  }
  return { start: r, end: i };
}
async function Fp(e, t, n) {
  if (t.length === 0) return;
  let { start: r, end: i } = Np(e),
    a = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head;
  for (let e of t) {
    let { start: t, end: o } = Pp(e.id, r, i),
      s = t && o;
    if (s && e.loadMode === `once`) continue;
    if ((Ip(t, o), s)) {
      await kp(e.code, o, `beforebegin`);
      continue;
    }
    let { start: c, end: l } = Op(e.id),
      u = `${c}
${e.code}
${l}`,
      d = Rp(e.id, n, r, i);
    d ? await kp(u, d, `afterend`) : await kp(u, r ?? a, r ? `afterend` : `beforeend`);
  }
}
function Ip(e, t) {
  if (!e || !t) return;
  let n = e.nextSibling;
  for (; n && n !== t;) {
    let e = n.nextSibling;
    (Lp(n) && n.remove(), (n = e));
  }
}
function Lp(e) {
  if (e.nodeType !== Node.ELEMENT_NODE) return !0;
  if (e.nodeName === `SCRIPT`) {
    let t = e.type;
    if (!t || t === `text/javascript` || t === `module`) return !1;
  }
  return !0;
}
function Rp(e, t, n, r) {
  let i = t.indexOf(e) - 1;
  if (i < 0) return null;
  for (let e = i; e >= 0; e--) {
    let i = t[e];
    if (!i) continue;
    let a = Pp(i, n, r).end;
    if (a) return a;
  }
  return null;
}
function zp() {
  let e = Dp();
  return w(
    async (t, n, r, i) => {
      if (!e) return;
      let a = document.getElementById(ND)?.dataset[PD] !== void 0;
      if (i && a) return;
      let { getSnippets: o, snippetsSorting: s } = await e.readMaybeAsync(),
        c = await o(t, n, r);
      for (let e in c) {
        let t = e,
          n = c[t],
          r = s[t];
        await Fp(t, n, r);
      }
    },
    [e]
  );
}
function Bp(e, t) {
  e.startsWith(`/`) && (e = `.` + e);
  let n = new URL(t);
  return (n.pathname.endsWith(`/`) || (n.pathname += `/`), new URL(e, n).href);
}
async function Vp({
  siteCanonicalURL: e,
  activeLocale: t,
  contentLocale: n,
  currentRoute: r,
  currentRouteId: i,
  currentPathVariables: a,
  locales: o,
  collectionUtils: s,
}) {
  if (!e || !t || !n || !r) return;
  let c,
    l = [],
    u = o.find((e) => e.id === hy),
    { path: d } = await tr({
      currentLocale: t,
      nextLocale: n,
      defaultLocale: u,
      route: r,
      routeId: i,
      pathVariables: a,
      collectionUtils: s,
      preserveQueryParams: !1,
    });
  d && (c = Bp(d, e));
  let f;
  for (let n of o) {
    if (r.includedLocales && !r.includedLocales.includes(n.id)) continue;
    let { path: o, isMissingInLocale: c } = await tr({
      currentLocale: t,
      nextLocale: n,
      defaultLocale: u,
      route: r,
      routeId: i,
      pathVariables: a,
      collectionUtils: s,
      preserveQueryParams: !1,
    });
    if (!o || c) continue;
    let d = Bp(o, e);
    (l.push({ href: d, hrefLang: n.code }), n.id === hy && (f = d));
  }
  return (
    f && l.push({ href: f, hrefLang: `x-default` }),
    () => {
      (Pr(c, m.location.href), Fr(l));
    }
  );
}
function Hp({
  activeLocale: e,
  contentLocale: t,
  currentPathVariables: n,
  currentRoute: r,
  currentRouteId: i,
  isInitialNavigation: a,
  locales: o,
  siteCanonicalURL: s,
}) {
  let c = Dn(),
    l = zp();
  _(() => {
    let u = !0,
      d = () => void (u = !1);
    return !e || !t
      ? (l(i, n ?? {}, e, a).catch((e) => {
          u && Eu(e);
        }),
        d)
      : ((e.id === t.id
          ? Gn()
          : tr({
              currentLocale: e,
              nextLocale: t,
              defaultLocale: o.find(({ id: e }) => e === hy),
              route: r,
              routeId: i,
              pathVariables: n,
              collectionUtils: c,
              preserveQueryParams: !1,
            })
        )
          .then(async (d) => {
            if (!u) return;
            let f = d ? d.pathVariables : n;
            if ((await l(i, f ?? {}, t, a), !u)) return;
            let p = await Vp({
              siteCanonicalURL: s,
              activeLocale: e,
              contentLocale: t,
              currentRoute: r,
              currentRouteId: i,
              currentPathVariables: n,
              locales: o,
              collectionUtils: c,
            });
            u && p?.();
          })
          .catch((e) => {
            u && Eu(e);
          }),
        d);
  }, [e, c, t, n, r, i, a, l, o, s]);
}
function Up(e) {
  if (!e) return Xv;
  let t = !1;
  return () => {
    t || ((t = !0), e?.());
  };
}
function Wp(e) {
  let t = ni(e),
    n = N(void 0),
    r = w(() => {
      (n.current?.abort(), (n.current = void 0));
    }, []);
  return {
    startNavigation: w(
      async (e, i, a, o = !0) => {
        r();
        let s = o ? new AbortController() : void 0;
        n.current = s;
        let c = s?.signal,
          l = Ht(c);
        if ((i.promise.finally(l), a === void 0)) return (e(c), i.promise);
        let u,
          d = new Promise((e, t) => {
            ((u = e), c?.addEventListener(`abort`, t));
          }).catch(Xv);
        if ((t(d, s, a), e(c), await i.promise, c?.aborted)) return;
        let f = m.navigation?.transition;
        u();
        try {
          await f?.finished;
        } catch (e) {
          console.error(`Navigation transition failed`, e);
        }
        c?.aborted || Ib();
      },
      [r, t]
    ),
    cancelPendingNavigation: r,
  };
}
function Gp({
  defaultPageStyle: e,
  disableHistory: t,
  initialPathVariables: n,
  initialRoute: r,
  notFoundPage: i,
  collectionUtils: a,
  routes: o,
  initialLocaleId: l,
  initialCollectionItemId: u,
  initialContentLocaleIdOverride: f,
  locales: p = my,
  initialCanonicalPathVariables: h,
  preserveQueryParams: g = !1,
  LayoutTemplate: v,
  EditorBar: y,
  siteCanonicalURL: b,
  adaptLayoutToTextDirection: x,
}) {
  (Vi(),
    Xr({
      disabled: t,
      routeId: r,
      initialPathVariables: n,
      initialLocaleId: l,
      initialContentLocaleId: f,
      initialCanonicalPathVariables: h,
    }));
  let S = Mr(),
    [C, E] = Tp(),
    D = Lr(`framer-route-change`),
    O = d(() => (!YT().synchronousNavigationOnDesktop || !Hn() ? s : (e) => e()), []),
    k = N(!0),
    M = N(),
    ee = N(0),
    P = N(r),
    F = N(n),
    te = N(),
    ne = N(l),
    re = Cp(t),
    { isNavigationCommitPending: I, usesCustomScrollRestoration: ie } = re,
    { startNavigation: ae, cancelPendingNavigation: oe } = Wp(ie),
    se = Dn(),
    ce = re.scheduleScroll,
    le = ne.current,
    ue = P.current,
    de = F.current,
    fe = o[ue],
    pe = fe?.path;
  if (!fe) throw Error(`Router cannot find route for ${ue}`);
  let me = d(() => p.find(({ id: e }) => e === hy), [p]),
    L = d(() => p.find(({ id: e }) => (le ? e === le : e === hy)) ?? null, [le, p]),
    {
      contentLocale: he,
      currentCanonicalPathVariables: ge,
      pageExistsInCurrentLocale: _e,
      setRouteContentState: ve,
    } = qp({
      activeLocale: L,
      currentRoute: fe,
      initialCanonicalPathVariables: h,
      initialContentLocaleIdOverride: f,
      locales: p,
      routes: o,
    }),
    ye = L?.textDirection ?? `ltr`,
    be = x ? ye : `ltr`;
  T(() => {
    x && document.documentElement.setAttribute(`dir`, ye);
  }, [ye, x]);
  let xe = $r(),
    Se = d(
      () => ({
        activeLocale: L,
        contentLocale: he,
        locales: p,
        setLocale: async (e) => {
          let n = ++ee.current,
            r = D({ localized: !0 });
          if ((await gb({ priority: `user-blocking`, continueAfter: `paint` }), n !== ee.current)) {
            r.ignore?.();
            return;
          }
          let i;
          z(e) ? (i = e) : B(e) && (i = e.id);
          let a = p.find(({ id: e }) => e === i);
          if (!a) {
            r.ignore?.();
            return;
          }
          let s = P.current,
            c = o[s];
          if (!c) {
            r.ignore?.();
            return;
          }
          let l = Ci(b);
          try {
            let e = await xe({
              currentLocale: L,
              nextLocale: a,
              route: c,
              routeId: s,
              defaultLocale: me,
              pathVariables: F.current,
              preserveQueryParams: g,
              sitePrefix: l,
            });
            if (!e || n !== ee.current) {
              r.ignore?.();
              return;
            }
            let i = e.path && l + e.path,
              { contentLocaleId: o, canonicalPathVariables: u } = await ir({
                activeLocale: a,
                defaultLocale: me,
                collectionUtilsCache: se,
                locales: p,
                pathVariables: e.pathVariables,
                route: c,
                routeId: s,
              });
            if (n !== ee.current) {
              r.ignore?.();
              return;
            }
            ((k.current = !1),
              (ne.current = a.id),
              (M.current = i),
              (F.current = e.pathVariables),
              ve(o, u));
            let d = c.path && e.pathVariables ? fr(c.path, e.pathVariables) : c.path;
            (ce({
              routeId: s,
              remountKey: `${a.id}${d}`,
              hash: void 0,
              shouldSmoothScroll: !1,
              behavior: `preserve-scroll-position`,
            }),
              ae(
                () => {
                  S(s, s, () => O(E));
                },
                r,
                t
                  ? void 0
                  : i
                    ? () => {
                        ap({
                          routeId: s,
                          url: i,
                          pathVariables: e.pathVariables,
                          localeId: a.id,
                          contentLocaleId: o,
                          canonicalPathVariables: u,
                        });
                      }
                    : void 0,
                !1
              ));
          } catch {
            r.ignore?.();
          }
        },
      }),
      [L, me, he, t, E, p, g, ve, o, ce, ae, S, D, O, xe, se, b]
    ),
    Ce = w(
      (e, t, n, r, i, a, s, c, l, u, d) => {
        k.current = !1;
        let f = P.current,
          p = o[e],
          m = Vt(p, n),
          h = p?.path && i ? fr(p.path, i) : p?.path;
        if (
          ((P.current = e),
          (ne.current = t),
          (F.current = i),
          (te.current = void 0),
          ve(a, s),
          (M.current = r),
          ce({
            routeId: e,
            remountKey: `${t}${h}`,
            hash: m,
            shouldSmoothScroll: u ?? !1,
            behavior: c
              ? ie
                ? `restore-scroll-position`
                : `preserve-scroll-position`
              : `scroll-to-hash-or-top`,
          }),
          c)
        ) {
          (oe(), O(E));
          return;
        }
        ae(
          (t) => {
            S(f, e, () => O(E), t);
          },
          l,
          d,
          !0
        );
      },
      [E, ve, o, ie, ce, ae, S, O, oe]
    );
  (Zr(re, P, Ce),
    _(() => {
      if (t) return;
      let e = () => {
        let e = zr(),
          t = m.location.hash === `` ? void 0 : m.location.hash.slice(1);
        (e && Vt(o[e.routeId], e.hash) === t) ||
          qr({
            ...(e ||
              (Hr() ?? { routeId: P.current, pathVariables: F.current, localeId: ne.current })),
            hash: t,
            scrollPosition: void 0,
          });
      };
      return (m.addEventListener(`hashchange`, e), () => m.removeEventListener(`hashchange`, e));
    }, [t, o]));
  let we = w(
      async (e, n, r, i, a) => {
        let s = o[e],
          c = vt(s?.page) ? s.page.getStatus() : void 0,
          l = c?.hasRendered,
          u = D({ cached: l, preloaded: l ? void 0 : c?.hasLoaded }),
          d = Up(a);
        if (
          (gb({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }).then(d),
          await gb({ priority: `user-blocking`, continueAfter: `paint` }),
          r)
        ) {
          let e = new Set(),
            t = s?.path ?? `/`;
          for (let n of t.matchAll(vb)) {
            let t = n[1];
            if (t === void 0) throw Error(`A matching path variable should not be undefined`);
            e.add(t);
          }
          r = Object.fromEntries(Object.entries(r).filter(([t]) => e.has(t)));
        }
        let f = Vt(s, n),
          m = F.current,
          h = ne.current;
        if (
          te.current === void 0 &&
          rp({ routeId: P.current, pathVariables: m }, { routeId: e, pathVariables: r })
        ) {
          let a = I();
          if (a) {
            let t = s?.path && r ? fr(s.path, r) : s?.path;
            ce({
              routeId: e,
              remountKey: `${h}${t}`,
              hash: f,
              shouldSmoothScroll: i ?? !1,
              behavior: `scroll-to-hash-or-top`,
            });
          } else oe();
          (u.ignore?.(), !a && ie && xp(f, i, `scroll-to-hash-or-top`));
          let c = o[e];
          (!t &&
            c &&
            sp(
              e,
              c,
              {
                currentRoutePath: c.path,
                currentRoutePathLocalized: c.pathLocalized,
                currentPathVariables: m,
                pathVariables: r,
                hash: n,
                localeId: h,
                preserveQueryParams: g,
                siteCanonicalURL: b,
              },
              d
            ),
            !a && !ie && xp(f, i, `scroll-to-hash-or-top`));
          return;
        }
        if (!s) return;
        let _ = o[P.current],
          v =
            Ci(b) +
            Ei(s, {
              currentRoutePath: _?.path,
              currentRoutePathLocalized: _?.pathLocalized,
              currentPathVariables: m,
              hash: n,
              pathVariables: r,
              localeId: h,
              localeSlug: p.find(({ id: e }) => e === h)?.slug,
              preserveQueryParams: g,
              relative: !1,
              siteCanonicalURL: b,
            }),
          y = {};
        te.current = y;
        let { contentLocaleId: x, canonicalPathVariables: S } = await ir({
          activeLocale: L,
          defaultLocale: me,
          collectionUtilsCache: se,
          locales: p,
          pathVariables: r,
          route: s,
          routeId: e,
        });
        te.current === y &&
          Ce(
            e,
            h,
            n,
            v,
            r,
            x,
            S,
            !1,
            u,
            i,
            t
              ? void 0
              : () => {
                  (d(),
                    op(e, s, {
                      historyPath: v,
                      currentRoutePath: _?.path,
                      hash: n,
                      pathVariables: r,
                      contentLocaleId: x,
                      canonicalPathVariables: S,
                      localeId: h,
                    }));
                }
          );
      },
      [oe, o, p, Ce, t, g, b, D, ie, I, ce, se, me, L]
    ),
    Te = Nt(o),
    Ee = M.current,
    R = kD(fe, ue, Ee, de, L, u),
    De = k.current;
  Hp({
    activeLocale: L,
    contentLocale: he,
    currentPathVariables: de,
    currentRoute: fe,
    currentRouteId: ue,
    isInitialNavigation: De,
    locales: p,
    siteCanonicalURL: b,
  });
  let Oe = d(
      () => ({
        navigate: we,
        getRoute: Te,
        currentRouteId: ue,
        currentPathVariables: de,
        currentCanonicalPathVariables: ge,
        routes: o,
        collectionUtils: a,
        preserveQueryParams: g,
        pageviewEventData: R,
        siteCanonicalURL: b,
        isInitialNavigation: De,
      }),
      [we, Te, ue, de, ge, o, a, g, b, R, De]
    ),
    ke = pe && de ? fr(pe, de) : pe,
    Ae = `${le}${ke}`,
    je = _o(() => ({ ...e, display: `contents` }));
  return A(Pt, {
    api: Oe,
    children: A(xb.Provider, {
      value: Se,
      children: A(Sb.Provider, {
        value: be,
        children: A(hE, {
          children: A(pi, {
            routerRenderKey: C,
            isNavigationCommitPending: re.isNavigationCommitPending,
            children: j(ep, {
              currentRoutePath: ke,
              routerAPI: Oe,
              children: [
                y && A($f, { EditorBar: y, fast: !0 }),
                A(QT, {
                  children: j(wu, {
                    children: [
                      A(dx.Start, {}),
                      A(wp, { currentRouteId: ue, remountKey: Ae, scrollRestoration: re }),
                      A(px, {
                        notFoundPage: i,
                        defaultPageStyle: e,
                        routerRenderKey: C,
                        children: A(Kp, {
                          LayoutTemplate: v,
                          webPageId: fe?.abTestingVariantId ?? ue,
                          style: e,
                          children: (t) =>
                            A(c, { children: _e ? Ki(fe.page, t ? je : e) : i && Ki(i, e) }, Ae),
                        }),
                      }),
                      y && A($f, { EditorBar: y }),
                      A(Li, {}),
                      A(dx.End, {}),
                    ],
                  }),
                }),
              ],
            }),
          }),
        }),
      }),
    }),
  });
}
function Kp({ LayoutTemplate: e, webPageId: t, style: n, children: r }) {
  return e ? A(e, { webPageId: t, style: n, children: r }) : r(!1);
}
function qp({
  activeLocale: e,
  currentRoute: t,
  initialCanonicalPathVariables: n,
  initialContentLocaleIdOverride: r,
  locales: i,
  routes: a,
}) {
  let o = N(n),
    s = N(r),
    c = s.current,
    l = !e || !t.includedLocales || t.includedLocales.includes(e.id),
    u = d(() => {
      if (!e) return null;
      let n;
      return (
        (n = l
          ? (c ?? t?.canonicalLocaleIdByLocaleId?.[e.id])
          : Object.values(a).find((e) => e.path && $b.has(e.path))?.canonicalLocaleIdByLocaleId?.[
              e.id
            ]),
        n ? (i.find(({ id: e }) => e === n) ?? e) : e
      );
    }, [e, t, i, c, l, a]),
    f = w((e, t) => {
      ((s.current = e), (o.current = t));
    }, []);
  return {
    contentLocale: u,
    currentCanonicalPathVariables: o.current,
    pageExistsInCurrentLocale: l,
    setRouteContentState: f,
  };
}
function Jp(e) {
  return new Promise((t, n) => {
    try {
      new URL(e);
      let r = new Image();
      ((r.onload = () => t()), (r.onerror = n), (r.src = e));
    } catch (e) {
      n(e);
    }
  });
}
function Yp(e) {
  return typeof e == `object` && !!e;
}
function Xp(e, t) {
  if (t === ``) return e;
  let n = t.split(/[.[\]]+/u).filter((e) => e.length > 0),
    r = e;
  for (let e of n) {
    if (!Yp(r)) return;
    r = r[e];
  }
  return r;
}
function Zp(e) {
  return `${e.credentials}:${e.url}`;
}
function Qp(e) {
  return z(e) && !Number.isNaN(Number(e));
}
function $p(e, t) {
  switch (e) {
    case `string`:
      return z(t) || rt(t);
    case `color`:
      return z(t);
    case `boolean`:
      return nt(t);
    case `number`:
      return rt(t) || Qp(t);
    case `link`:
    case `image`:
      return z(t) && rd(t, !1);
    default:
      return !1;
  }
}
function em(e, t) {
  if (e.status === `loading`) return t.fallbackValue;
  if (e.status === `error`) throw e.error;
  let n = Xp(e.data, t.resultKeyPath);
  if (ot(n)) throw Error(`Key '${t.resultKeyPath}' not found in response`);
  if (!$p(t.resultOutputType, n))
    throw Error(`Resolved value '${n}' is not valid for type '${t.resultOutputType}'`);
  return n;
}
function tm(e) {
  return Math.max(e * 1e3, GD);
}
function nm(e, t) {
  if (J.current() === J.canvas) return !1;
  let n = tm(t);
  return Date.now() >= e + n;
}
function rm({ client: e, children: t }) {
  return A(ZD.Provider, { value: e, children: t });
}
function im(e) {
  let {
    RootComponent: t,
    isWebsite: n,
    environment: r,
    routeId: i,
    framerSiteId: a,
    pathVariables: o,
    canonicalPathVariables: s,
    routes: c,
    collectionUtils: l,
    serverDatabaseClient: u,
    notFoundPage: d,
    isReducedMotion: p = !1,
    skipAnimations: m = !1,
    includeDataObserver: h = !1,
    localeId: g,
    locales: _,
    preserveQueryParams: v,
    EditorBar: y,
    defaultPageStyle: b,
    disableHistory: x,
    LayoutTemplate: S,
    siteCanonicalURL: C,
    adaptLayoutToTextDirection: w,
    loadSnippetsModule: T,
    initialCollectionItemId: E,
    initialContentLocaleIdOverride: D,
  } = e;
  return (
    f.useEffect(() => {
      n || lS.start();
    }, []),
    n
      ? A(ai, {
          value: r ?? `preview`,
          children: A(Ee, {
            reducedMotion: m ? `always` : p ? `user` : `never`,
            skipAnimations: m,
            children: A(En, {
              collectionUtils: l,
              children: A(rm, {
                client: u,
                children: A(XD, {
                  children: A(bD.Provider, {
                    value: a,
                    children: A(Ep, {
                      loadSnippetsModule: T,
                      children: A(Gp, {
                        initialRoute: i,
                        initialPathVariables: o,
                        initialCanonicalPathVariables: s,
                        initialLocaleId: g,
                        initialCollectionItemId: E,
                        initialContentLocaleIdOverride: D,
                        routes: c,
                        collectionUtils: l,
                        notFoundPage: d,
                        locales: _,
                        defaultPageStyle: b ?? { minHeight: `100vh`, width: `auto` },
                        preserveQueryParams: v,
                        EditorBar: y,
                        disableHistory: x,
                        LayoutTemplate: S,
                        siteCanonicalURL: C,
                        adaptLayoutToTextDirection: w,
                      }),
                    }),
                  }),
                }),
              }),
            }),
          }),
        })
      : A(h ? rT : f.Fragment, {
          children: A(It, {
            routes: c,
            children: A(Ww, { children: f.isValidElement(t) ? t : f.createElement(t, { key: i }) }),
          }),
        })
  );
}
function am(e, t) {
  let n = Ft(),
    { activeLocale: r } = ar(),
    i = yf();
  return si(() => {
    let t = [],
      a = (e) => {
        if (e)
          return z(e) || $u(e)
            ? Ff(e, n, void 0, void 0, r, o)
            : Ff(e.href, n, e.implicitPathVariables, e.refKey, r, o);
      };
    function o(e, n) {
      return i(e, n, r, t);
    }
    let s = e(a);
    if (t.length > 0) throw Promise.allSettled(t);
    return s;
  }, [n, r, i, ...t]);
}
function om(e) {
  return {
    trace(...t) {
      return FS.getLogger(e)?.trace(...t);
    },
    debug(...t) {
      return FS.getLogger(e)?.debug(...t);
    },
    info(...t) {
      return FS.getLogger(e)?.info(...t);
    },
    warn(...t) {
      return FS.getLogger(e)?.warn(...t);
    },
    error(...t) {
      return FS.getLogger(e)?.error(...t);
    },
    get enabled() {
      return FS.getLogger(e) !== void 0;
    },
  };
}
function sm() {
  return (
    Symbol.dispose ||
      Object.defineProperty(Symbol, "dispose", {
        value: Symbol.for(`Symbol.dispose`),
        writable: !1,
        enumerable: !1,
        configurable: !1,
      }),
    Symbol.dispose
  );
}
function cm() {
  return $D.priority;
}
function lm(e) {
  let t = $D;
  return (
    ($D = e),
    {
      [sm()]() {
        $D = t;
      },
    }
  );
}
function um(e = $D.priority, t = $D.canYield) {
  if (!(!t || e === void 0)) return gb({ batch: !0, priority: Kn(e) });
}
function dm(e) {
  var t = [];
  try {
    Re(t, lm({ priority: $D.priority, canYield: !1 }));
    let n = e.next();
    return (V(n.done, `Generator must not yield`), n.value);
  } catch (e) {
    var n = e,
      r = !0;
  } finally {
    Ae(t, n, r);
  }
}
async function fm(e, t, n = $D.priority, r = $D.canYield) {
  let i = { priority: n, canYield: r },
    a = t;
  if (a === void 0) {
    var o = [];
    try {
      (Re(o, lm(i)), (a = e.next()));
    } catch (e) {
      var s = e,
        c = !0;
    } finally {
      Ae(o, s, c);
    }
  }
  for (; !a.done;) {
    var l = [];
    try {
      let t = await a.value,
        o = um(n, r);
      (o && (await o), Re(l, lm(i)), (a = e.next(t)));
    } catch (e) {
      var u = e,
        d = !0;
    } finally {
      Ae(l, u, d);
    }
  }
  return a.value;
}
function pm(e, t = $D.priority, n = $D.canYield) {
  var r = [];
  try {
    Re(r, lm({ priority: t, canYield: n }));
    let i = e.next();
    return i.done ? i.value : fm(e, i, t, n);
  } catch (e) {
    var i = e,
      a = !0;
  } finally {
    Ae(r, i, a);
  }
}
function* mm(e, t = $D.priority) {
  let n = {},
    r = Object.keys(e),
    i = [];
  for (let a of r) {
    let r = e[a];
    if (ut(r)) {
      let e = r.next();
      e.done
        ? (n[a] = e.value)
        : i.push(
            fm(r, e, t).then((e) => {
              n[a] = e;
            })
          );
    } else n[a] = r;
  }
  return (i.length > 0 && (yield Promise.all(i)), n);
}
function* hm(e, t = $D.priority) {
  let n = [],
    r = e.keys(),
    i = [];
  for (let a of r) {
    let r = um(t);
    r && (yield r);
    let o = e[a];
    if (ut(o)) {
      let e = o.next();
      e.done
        ? (n[a] = e.value)
        : i.push(
            fm(o, e, t).then((e) => {
              n[a] = e;
            })
          );
    } else n[a] = o;
  }
  return (i.length > 0 && (yield Promise.all(i)), n);
}
function gm(e) {
  return ym(e) || Sm(e);
}
function _m(e) {
  return it(e) && e.every(B);
}
function vm(e) {
  return B(e) && tt(e.read) && tt(e.preload);
}
function ym(e) {
  return _m(e) || vm(e);
}
function bm(e) {
  return B(e) && B(e.schema);
}
function xm(e) {
  return B(e) && B(e.collectionByLocaleId);
}
function Sm(e) {
  return bm(e) || xm(e);
}
function Cm(e, t, n) {
  let r = e.value.length,
    i = t.value.length;
  if (r < i) return -1;
  if (r > i) return 1;
  for (let i = 0; i < r; i++) {
    let r = e.value[i],
      a = t.value[i],
      o = Qm(r, a, n);
    if (o !== 0) return o;
  }
  return 0;
}
function wm(e, t) {
  switch (e?.type) {
    case `array`:
      return { type: `array`, value: e.value.map((e) => eO.cast(e, t.definition)) };
  }
  return null;
}
function Tm(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Em(e) {
  switch (e?.type) {
    case `boolean`:
      return e;
    case `number`:
    case `string`:
      return { type: `boolean`, value: !!e.value };
  }
  return null;
}
function Dm(e) {
  return Em(e)?.value ?? !1;
}
function Om(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function km(e) {
  switch (e?.type) {
    case `color`:
      return e;
  }
  return null;
}
function Am(e, t) {
  let n = new Date(e.value),
    r = new Date(t.value);
  return n < r ? -1 : +(n > r);
}
function jm(e) {
  switch (e?.type) {
    case `date`:
      return e;
    case `number`:
    case `string`: {
      let t = new Date(e.value);
      return lt(t) ? { type: `date`, value: t.toISOString() } : null;
    }
  }
  return null;
}
function Mm(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Nm(e) {
  switch (e?.type) {
    case `enum`:
      return e;
    case `string`:
      return { type: `enum`, value: e.value };
  }
  return null;
}
function Pm(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Fm(e) {
  switch (e?.type) {
    case `file`:
      return e;
  }
  return null;
}
function Im(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function Lm(e) {
  switch (e?.type) {
    case `link`:
      return e;
    case `string`:
      try {
        let { protocol: t } = new URL(e.value);
        return t === `http:` || t === `https:` ? { type: `link`, value: e.value } : null;
      } catch {
        return null;
      }
  }
  return null;
}
function Rm(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function zm(e) {
  switch (e?.type) {
    case `number`:
    case `string`: {
      let t = Number(e.value);
      return Number.isFinite(t) ? { type: `number`, value: t } : null;
    }
  }
  return null;
}
function Bm(e) {
  return zm(e)?.value ?? null;
}
function Vm(e, t, n) {
  let r = Object.keys(e.value).sort(),
    i = Object.keys(t.value).sort();
  if (r.length < i.length) return -1;
  if (r.length > i.length) return 1;
  for (let a = 0; a < r.length; a++) {
    let o = r[a],
      s = i[a];
    if (o < s) return -1;
    if (o > s) return 1;
    let c = Qm(e.value[o] ?? null, t.value[s] ?? null, n);
    if (c !== 0) return c;
  }
  return 0;
}
function Hm(e, t) {
  switch (e?.type) {
    case `object`: {
      let n = {},
        r = Object.entries(t.definitions);
      for (let [t, i] of r) {
        let r = e.value[t] ?? null;
        n[t] = eO.cast(r, i);
      }
      return { type: `object`, value: n };
    }
  }
  return null;
}
function Um(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function Wm(e) {
  switch (e?.type) {
    case `responsiveimage`:
      return e;
  }
  return null;
}
function Gm(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
function Km(e) {
  switch (e?.type) {
    case `richtext`:
      return e;
  }
  return null;
}
function qm(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
function Jm(e) {
  switch (e?.type) {
    case `vectorsetitem`:
      return e;
  }
  return null;
}
function Ym(e, t, n) {
  let r = e.value,
    i = t.value;
  return (
    n.type === 0 && ((r = e.value.toLowerCase()), (i = t.value.toLowerCase())),
    r < i ? -1 : +(r > i)
  );
}
function Xm(e) {
  switch (e?.type) {
    case `string`:
      return e;
    case `number`:
      return { type: `string`, value: String(e.value) };
  }
  return null;
}
function Zm(e) {
  return Xm(e)?.value ?? null;
}
function Qm(e, t, n) {
  if (st(e) || st(t)) return (V(e === t), 0);
  switch (e.type) {
    case `array`:
      return (V(e.type === t.type), Cm(e, t, n));
    case `boolean`:
      return (V(e.type === t.type), Tm(e, t));
    case `color`:
      return (V(e.type === t.type), Om(e, t));
    case `date`:
      return (V(e.type === t.type), Am(e, t));
    case `enum`:
      return (V(e.type === t.type), Mm(e, t));
    case `file`:
      return (V(e.type === t.type), Pm(e, t));
    case `link`:
      return (V(e.type === t.type), Im(e, t));
    case `number`:
      return (V(e.type === t.type), Rm(e, t));
    case `object`:
      return (V(e.type === t.type), Vm(e, t, n));
    case `responsiveimage`:
      return (V(e.type === t.type), Um(e, t));
    case `richtext`:
      return (V(e.type === t.type), Gm(e, t));
    case `vectorsetitem`:
      return (V(e.type === t.type), qm(e, t));
    case `string`:
      return (V(e.type === t.type), Ym(e, t, n));
    default:
      H(e);
  }
}
async function $m(e, t) {
  return vm(e) ? (await e.preload(t), e.read(t)) : e;
}
function eh(e) {
  return e.includes(aO);
}
function th(e) {
  if (!Sm(e) || !e.id) return;
  let t = rO.get(e.id);
  if (!t) return (rO.set(e.id, new WeakRef(e)), e.id);
  if (t.deref() === e) return e.id;
}
function nh(e) {
  let t = th(e);
  if (t) return t;
  let n = iO.get(e);
  if (n) return n;
  let r = `${aO}${Math.random().toString(16).slice(2)}`;
  return (iO.set(e, r), r);
}
function rh(e, t) {
  if (ym(e)) {
    let n = nh(e) + (t?.id ?? hy),
      r = oO.get(n);
    if (r) return r;
    let i = new nO(e, t);
    return (oO.set(n, i), i);
  }
  if (bm(e)) return e;
  if (xm(e)) {
    for (; t;) {
      let n = e.collectionByLocaleId[t.id];
      if (n) return n;
      t = t.fallback;
    }
    return e.collectionByLocaleId.default;
  }
  H(e, `Unsupported collection type`);
}
function ih(e) {
  return e;
}
function ah(e) {
  return tt(e.getHash);
}
function G(e, ...t) {
  let n = `${e}(`;
  for (let e = 0; e < t.length; e++) {
    e > 0 && (n += `, `);
    let r = t[e];
    if (B(r) && ah(r)) {
      n += r.getHash();
      continue;
    }
    n += JSON.stringify(r) ?? ``;
  }
  return ih(`${n})`);
}
function oh(e) {
  if (e === void 0) return;
  if (typeof e != `function`) return e;
  let t = e();
  return () => e() ?? t;
}
function sh(e) {
  if (e !== void 0) return Kn(e);
}
function ch(e, t) {
  return { collectionId: nh(e), pointer: t };
}
function lh(e) {
  return B(e) && z(e.collectionId);
}
function uh(e, t) {
  return { collectionId: nh(e), pointer: t };
}
function dh(e) {
  return B(e) && z(e.collectionId);
}
function fh(e, t) {
  let n = new Map();
  function r(e) {
    if (B(e))
      if (e.type === `Collection` && gm(e.data)) {
        let r = rh(e.data, t),
          i = nh(r);
        n.set(i, r);
      } else
        for (let t in e) {
          let n = e[t];
          r(n);
        }
    else if (it(e)) for (let t of e) r(t);
  }
  return (r(e), n);
}
function ph(e) {
  return e;
}
function mh(e) {
  return e;
}
function hh(e) {
  return e;
}
function gh() {
  return 25;
}
function _h() {
  return 12500;
}
function vh(e) {
  return Array(e).fill({ type: `All` });
}
function yh(e) {
  return e;
}
function bh(e, t) {
  if (e) return;
  if (typeof t == `function`)
    try {
      t = t();
    } catch {
      t = `(assert message threw)`;
    }
  typeof t == `string` && t.length > 2048 && (t = t.slice(0, 2048) + `…`);
  let n = new pk(t ? `Assertion Error: ` + t : `Assertion Error`);
  if (n.stack)
    try {
      let e = n.stack.split(`
`);
      e[1]?.includes(`assert`)
        ? (e.splice(1, 1),
          (n.stack = e.join(`
`)))
        : e[0]?.includes(`assert`) &&
          (e.splice(0, 1),
          (n.stack = e.join(`
`)));
    } catch {}
  throw n;
}
function xh(e) {
  let t = new Set();
  if (!e) return t;
  bh(e.type === `array`, () => `ScalarIntersection expects an array, got: ${e.type}`);
  for (let n of e.value)
    n &&
      (bh(
        n.type === `string`,
        () => `ScalarIntersection expects an array of strings, got an array with: ${n.type}`
      ),
      t.add(n.value));
  return t;
}
function Sh(e, t) {
  switch (e?.type) {
    case `array`:
      for (let n of e.value) Sh(n, t);
      return;
    case `object`:
      for (let n in e.value) Sh(e.value[n], t);
      return;
    case `richtext`:
      t.preloadRichTextValue(e);
      return;
    case `vectorsetitem`:
      t.preloadVectorSetItemValue(e);
      return;
  }
}
function Ch(e) {
  return e.collection ? `"${e.collection}"."${e.name}"` : `"${e.name}"`;
}
function wh(e) {
  return typeof e.value == `string` ? `'${e.value}'` : e.value;
}
function Th(e) {
  return `${e.functionName}(${e.arguments.map((e) => Ah(e)).join(`, `)})`;
}
function Eh(e) {
  let t = `CASE`;
  e.value && (t += ` ${Ah(e.value)}`);
  for (let n of e.conditions) t += ` WHEN ${Ah(n.when)} THEN ${Ah(n.then)}`;
  return (e.else && (t += ` ELSE ${Ah(e.else)}`), (t += ` END`), t);
}
function Dh(e) {
  let t = Ah(e.value);
  return `${e.operator.toUpperCase()} ${t}`;
}
function Oh(e) {
  let t = Ah(e.left),
    n = Ah(e.right);
  return `${t} ${e.operator.toUpperCase()} ${n}`;
}
function kh(e) {
  return `CAST(${Ah(e.value)} as ${e.dataType})`;
}
function Ah(e) {
  switch (e.type) {
    case `Identifier`:
      return Ch(e);
    case `LiteralValue`:
      return wh(e);
    case `FunctionCall`:
      return Th(e);
    case `Case`:
      return Eh(e);
    case `UnaryOperation`:
      return Dh(e);
    case `BinaryOperation`:
      return Oh(e);
    case `TypeCast`:
      return kh(e);
    case `Select`:
      return `${Fh(e)}`;
    default:
      H(e);
  }
}
function jh(e) {
  return bm(e.data)
    ? `Collection`
    : e.alias
      ? `"${e.data.displayName}" AS "${e.alias}"`
      : `"${e.data.displayName}"`;
}
function Mh(e) {
  let t = `${Nh(e.left)} LEFT JOIN ${Nh(e.right)}`;
  return (e.constraint && (t += ` ON ${Ah(e.constraint)}`), t);
}
function Nh(e) {
  switch (e.type) {
    case `Collection`:
      return jh(e);
    case `LeftJoin`:
      return Mh(e);
    default:
      H(e);
  }
}
function Ph(e) {
  let t = ``;
  return (
    e.split(/\s+/u).forEach((e) => {
      e !== `` &&
        ([`SELECT`, `FROM`, `WHERE`, `ORDER`, `LIMIT`, `OFFSET`].includes(e)
          ? (t += `
${e}`)
          : [`AND`, `OR`].includes(e)
            ? (t += `
	${e}`)
            : (t += ` ${e}`));
    }),
    t.trim()
  );
}
function Fh(e) {
  let t = ``;
  return (
    (t += `SELECT ${e.select
      .map((e) => {
        let t = Ah(e);
        return e.alias ? `${t} AS "${e.alias}"` : t;
      })
      .join(`, `)}`),
    (t += ` FROM ${Nh(e.from)}`),
    e.where && (t += ` WHERE ${Ah(e.where)}`),
    e.orderBy &&
      (t += ` ORDER BY ${e.orderBy.map((e) => `${Ah(e)} ${e.direction ?? `asc`}`).join(`, `)}`),
    e.limit && (t += ` LIMIT ${Ah(e.limit)}`),
    e.offset && (t += ` OFFSET ${Ah(e.offset)}`),
    Ph(t)
  );
}
function Ih(e) {
  return B(e) && e.type === `Collection`;
}
function Lh(e, t) {
  return Ih(t) && gm(t.data) ? nh(t.data) : t;
}
function Rh(e, t) {
  let n = t?.id ?? `default`;
  return JSON.stringify(e, Lh) + n;
}
function zh(e) {
  if (m === void 0) return;
  let t = zr()?.paginationInfo?.[e]?.currentPage;
  return typeof t == `number` ? t : void 0;
}
function Bh(e, t) {
  return e ? 1 : (zh(t) ?? 1);
}
function Vh(e, t, n, r = !1) {
  return Uh(Hh(n, r), Math.ceil(e / t));
}
function Hh(e, t) {
  let { isInitialNavigation: n = !0 } = Ft(),
    [r, i] = p(),
    a = zh(e),
    o = N(n ? a : void 0),
    [c, l] = M(() => Bh(n, e)),
    u = N(c);
  _(
    function () {
      if (!n) return;
      let e = o.current;
      if (e === void 0 || e === u.current) {
        o.current = void 0;
        return;
      }
      ((u.current = e), s(() => l(e)));
    },
    [n]
  );
  let d = w(
      (t) => {
        let n = o.current;
        (n !== void 0 && n !== u.current) || ((o.current = void 0), ti(e, t));
      },
      [e]
    ),
    f = td(),
    m = N(!1);
  return {
    currentPage: c,
    isLoading: r,
    loadNextPage: w(
      async (e) => {
        if (!f && !(u.current >= e) && !m.current) {
          m.current = !0;
          try {
            if ((await gb({ priority: `user-blocking`, continueAfter: `paint` }), u.current >= e))
              return;
            let n = Math.min(u.current + 1, e);
            ((u.current = n),
              (t ? i : s)(() => {
                l(n);
              }));
          } finally {
            m.current = !1;
          }
        }
      },
      [t, f]
    ),
    persistToHistory: d,
  };
}
function Uh({ currentPage: e, isLoading: t, loadNextPage: n, persistToHistory: r }, i) {
  let a = d(() => ({ currentPage: e, hasNextPage: e < i, totalPages: i, isLoading: t }), [e, i, t]);
  return (
    Hb(() => {
      r(a);
    }, [r, a]),
    { paginationInfo: a, loadMore: w(() => n(i), [n, i]) }
  );
}
function Wh(e) {
  let { activeLocale: t } = ar();
  return Ak.get(e, t).use();
}
function Gh(e) {
  return Wh({ ...e, select: [] }).length;
}
function Kh(e, t) {
  let n = Object.entries(e ?? {})
    .filter(([, e]) => !(ot(e) || B(e)))
    .map(([e, n]) => ({
      type: `BinaryOperation`,
      operator: `==`,
      left: {
        type: `TypeCast`,
        value: { type: `Identifier`, name: e, collection: t },
        dataType: `STRING`,
      },
      right: { type: `LiteralValue`, value: String(n) },
    }));
  return n.length === 0
    ? { type: `LiteralValue`, value: !1 }
    : n.reduce((e, t) => ({ type: `BinaryOperation`, operator: `and`, left: e, right: t }));
}
function qh(e) {
  let t = N(e);
  return (
    a(() => {
      t.current = e;
    }, [e]),
    ci((...e) => {
      let n = t.current;
      return n(...e);
    }, [])
  );
}
function Jh(e, t) {
  (e.forEach((e) => clearTimeout(e)),
    e.clear(),
    t.forEach((e) => e?.(`Callback cancelled by variant change`)),
    t.clear());
}
function Yh() {
  return new Set();
}
function Xh(e) {
  let t = _o(Yh),
    n = _o(Yh);
  return (
    jc(() => () => Jh(n, t)),
    _(() => () => Jh(n, t), []),
    _(() => {
      Jh(n, t);
    }, [e]),
    N({
      activeVariantCallback:
        (e) =>
        async (...n) =>
          new Promise((r, i) => {
            (t.add(i), e(...n).then(r));
          }).catch(() => {}),
      delay: async (e, t) => {
        (await new Promise((e) => {
          n.add(globalThis.setTimeout(() => e(!0), t));
        }),
          e());
      },
    }).current
  );
}
function Zh(e, t, n) {
  return f.useCallback(
    (r) => (!n || !e ? {} : t ? Object.assign({}, n[e]?.[r], n[t]?.[r]) : n[e]?.[r] || {}),
    [e, t, n]
  );
}
function Qh(e) {
  for (let [t, n] of Object.entries(e)) if (K.matchMedia(n).matches) return t;
}
function $h(e) {
  let t = [];
  for (let { hash: n, mediaQuery: r } of e) r && K.matchMedia(r).matches && t.push(n);
  if (t.length > 0) return t;
  let n = e[0]?.hash;
  if (n) return [n];
}
function eg(e, t, n = !0) {
  let r = l(Vw),
    i = xo(),
    a = co(),
    o = Ln() && (!i || a),
    c = N(o ? (Qh(t) ?? e) : e),
    u = N(n && r ? e : c.current),
    d = zs(),
    f = oe(),
    p = w(
      (e) => {
        if (e !== c.current || e !== u.current) {
          let t = function () {
            ((c.current = u.current = e),
              s(() => {
                d();
              }));
          };
          i
            ? t()
            : f(() => {
                t();
              });
        }
      },
      [f, d, i]
    );
  return (
    Hb(() => {
      if (i) {
        if (a) {
          p(Qh(t) ?? e);
          return;
        }
        p(e);
      }
    }, [e, a, i, t, p]),
    Hb(() => {
      !n || r !== !0 || p(c.current);
    }, []),
    _(() => {
      if (!o || a) return;
      let e = [];
      for (let [n, r] of Object.entries(t)) {
        let t = K.matchMedia(r),
          i = (e) => {
            e.matches && p(n);
          };
        (tg(t, i), e.push([t, i]));
      }
      return () => e.forEach(([e, t]) => ng(e, t));
    }, [a, t, p, o]),
    [c.current, u.current]
  );
}
function tg(e, t) {
  e.addEventListener ? e.addEventListener(`change`, t) : e.addListener(t);
}
function ng(e, t) {
  e.removeEventListener ? e.removeEventListener(`change`, t) : e.removeListener(t);
}
function rg(e) {
  setTimeout(e, 1);
}
function ig(e) {
  let t = new Set(),
    n = $h(e);
  if (n)
    for (let e of n)
      for (let n of document.querySelectorAll(`.hidden-` + e))
        (ag(n.previousSibling) && t.add(n.previousSibling), n.parentNode?.removeChild(n));
  ($v ? K.requestIdleCallback : rg)(() => {
    document.querySelector(jk)?.remove();
  });
  for (let e of document.querySelectorAll(`.ssr-variant:empty`))
    (ag(e.previousSibling) && t.add(e.previousSibling), e.parentNode?.removeChild(e));
  for (let e of t)
    og(e.nextSibling) && (e.parentNode?.removeChild(e.nextSibling), e.parentNode?.removeChild(e));
}
function ag(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `$`;
}
function og(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `/$`;
}
function sg(e, t) {
  e !== !1 &&
    R.render(() => {
      let e = document.documentElement.style;
      t ? e.setProperty(`overflow`, `hidden`) : e.removeProperty(`overflow`);
    });
}
function cg({ blockDocumentScrolling: e = !0, dismissWithEsc: t = !1 } = {}) {
  let [n, r] = f.useState(!1),
    i = f.useCallback(
      async (t) => {
        (await gb({ priority: `user-blocking`, continueAfter: `paint` }), s(() => r(t)), sg(e, t));
      },
      [e]
    );
  return (
    f.useEffect(
      () => () => {
        gb({ priority: `user-blocking`, continueAfter: `paint` }).then(() => {
          sg(e, !1);
        });
      },
      [e]
    ),
    f.useEffect(() => {
      if (!t) return;
      let e = (e) => {
        e.key === `Escape` && (e.preventDefault(), e.stopPropagation(), i(!1));
      };
      return (K.addEventListener(`keydown`, e), () => K.removeEventListener(`keydown`, e));
    }, [t, i]),
    [n, i]
  );
}
function lg(e) {
  return B(e) && Mk in e && e.page !== void 0;
}
function ug(e, t, n) {
  let { paginationInfo: r, loadMore: i } = Vh(Gh(e), t, n, !0);
  return {
    paginatedQuery: d(() => {
      let n = t * r.currentPage;
      if (e.limit) {
        if (e.limit.type !== `LiteralValue` || typeof e.limit.value != `number`)
          throw Error(`Unexpected type for query limit`);
        n = Math.min(n, e.limit.value);
      }
      return { ...e, limit: { type: `LiteralValue`, value: n } };
    }, [e, t, r]),
    paginationInfo: r,
    loadMore: i,
  };
}
function dg(e, t) {
  return `${e}-${t}`;
}
function fg(e, t) {
  let n = e.indexOf(t) + 1;
  n >= e.length && (n = 0);
  let r = e[n];
  return (V(r !== void 0, `nextVariant should be defined`), r);
}
function pg(e, t) {
  if (e) {
    if (t) {
      let n = e[t];
      if (n) return n;
    }
    return e.default;
  }
}
function mg(e, t, n, r, i) {
  let { hover: a, pressed: o, loading: s, error: c } = e || {};
  if (c && i) return `error`;
  if (s && r) return `loading`;
  if (o && n) return `pressed`;
  if (a && t) return `hover`;
}
function hg(e, t) {
  return t[e] || `framer-v-${e}`;
}
function gg(e, t, n) {
  return e && n.has(e) ? e : t;
}
function _g() {
  let e = N(),
    t = N(),
    n = w(() => {
      e.current &&
        (document.removeEventListener(`visibilitychange`, e.current),
        (e.current = void 0),
        (t.current = void 0));
    }, []);
  return (
    _(
      () => () => {
        n();
      },
      [n]
    ),
    w(
      (r) => {
        if (!document.hidden) {
          (r(), n());
          return;
        }
        if (((t.current = r), e.current)) return;
        let i = () => {
          document.hidden || (t.current?.(), n());
        };
        ((e.current = i), document.addEventListener(`visibilitychange`, i));
      },
      [n]
    )
  );
}
function vg() {
  let e = N(),
    t = N(!1),
    n = N(),
    r = l(ww);
  return (
    _(
      () => () => {
        (e.current?.(), (n.current = void 0), (e.current = void 0));
      },
      []
    ),
    w(
      (i, a) => {
        if (!a?.current || t.current) {
          i();
          return;
        }
        if (((n.current = i), e.current)) return;
        let o = !1;
        e.current = wc(r, `undefined`, a.current, null, (e) => {
          ((t.current = e.isIntersecting),
            !o &&
              ((o = !0),
              queueMicrotask(() => {
                ((o = !1), t.current && n.current?.());
              })));
        });
      },
      [r]
    )
  );
}
function yg(e) {
  let t = _g(),
    n = vg();
  return w(
    (r, i = !1) => {
      if (Qv) {
        r();
        return;
      }
      t(i && e ? () => n(r, e) : r);
    },
    [t, n, e]
  );
}
async function bg() {
  return new Promise((e) => {
    let t = e;
    (setTimeout(() => {
      t && (performance.mark(`wait-for-click-fallback`), t());
    }, 150),
      (Fk = () => {
        (e(), (t = void 0));
      }));
  });
}
function xg(e) {
  e.button === 0 && (performance.mark(`pointerdown-listener`), (Pk = bg()));
}
function Sg() {
  (performance.mark(`click-received-listener`), (Pk = void 0), Fk?.(), (Fk = void 0));
}
function Cg(e = !1) {
  _(() => {
    e &&
      (document.addEventListener(`pointerup`, xg, !0),
      document.__proto__.addEventListener.call(document, `click`, Sg, !0));
  }, [e]);
}
function wg({
  variant: e,
  defaultVariant: t,
  transitions: n,
  enabledGestures: r,
  cycleOrder: i = [],
  variantProps: a = {},
  variantClassNames: o = {},
  ref: c,
}) {
  let l = zs(),
    u = td(),
    f = _o(() => new Set(i));
  Cg(YT().yieldOnTap);
  let p = yg(c),
    m = N({
      isHovered: !1,
      isHoveredHasUpdated: !1,
      isPressed: !1,
      isPressedHasUpdated: !1,
      isError: !1,
      hasPressedVariants: !0,
      baseVariant: gg(e, t, f),
      lastVariant: e,
      gestureVariant: void 0,
      loadedBaseVariant: {},
      defaultVariant: t,
      enabledGestures: r,
      cycleOrder: i,
      transitions: n,
    }),
    h = w((e) => {
      let {
          isHovered: t,
          isPressed: n,
          isError: r,
          enabledGestures: i,
          defaultVariant: a,
        } = m.current,
        o = gg(e, a, f),
        s = mg(i?.[o], t, n, !1, r);
      return [o, s ? dg(o, s) : void 0];
    }, []),
    g = w(
      async (e, t, n, r, i = !1, a = !1) => {
        let [o, c] = h(r);
        if (o === e && c === t) return;
        (a && (m.current.isError = !1),
          (m.current.baseVariant = o || n),
          (m.current.gestureVariant = c));
        let u = YT().yieldOnTap && m.current.isPressedHasUpdated;
        (u &&
          Pk &&
          (performance.mark(`wait-for-tap-start`),
          await Pk,
          performance.measure(`wait-for-tap`, `wait-for-tap-start`)),
          u &&
            (performance.mark(`yield-on-tap-start`),
            await gb({ priority: `user-blocking`, continueAfter: `paint` }),
            performance.measure(`yield-on-tap`, `yield-on-tap-start`)));
        let {
          isHovered: d,
          isPressed: f,
          isHoveredHasUpdated: g,
          isPressedHasUpdated: _,
        } = m.current;
        if (d || g || f || _) {
          s(l);
          return;
        }
        p(() => s(l), i);
      },
      [h, l, p]
    ),
    _ = w(
      ({ isHovered: e, isPressed: t, isError: n }) => {
        e && !u && YT().disableHoverOnMobile && !Uu() && (e = !1);
        let r = t !== m.current.isPressed,
          i = e !== m.current.isHovered;
        (e !== void 0 && (m.current.isHovered = e),
          t !== void 0 && (m.current.isPressed = t),
          n !== void 0 && (m.current.isError = n));
        let { baseVariant: a, gestureVariant: o, defaultVariant: s } = m.current;
        ((m.current.isPressedHasUpdated = r),
          (m.current.isHoveredHasUpdated = i),
          g(a, o, s, a, !1));
      },
      [g, u]
    ),
    v = w(
      (e, t = !1) => {
        let { defaultVariant: n, cycleOrder: r, baseVariant: i, gestureVariant: a } = m.current,
          o = e === Nk ? fg(r || [], i || n) : e;
        g(i, a, n, o, t, !0);
      },
      [g]
    ),
    y = w(() => {
      let { baseVariant: e } = m.current;
      ((m.current.loadedBaseVariant[e] = !0), p(() => s(l), !0));
    }, [l, p]);
  if (e !== m.current.lastVariant) {
    let [t, n] = h(e);
    ((m.current.lastVariant = t),
      (t !== m.current.baseVariant || n !== m.current.gestureVariant) &&
        ((m.current.baseVariant = t), (m.current.gestureVariant = n)));
  }
  let {
      baseVariant: b,
      gestureVariant: x,
      defaultVariant: S,
      enabledGestures: C,
      isHovered: T,
      isPressed: E,
      isError: D,
      loadedBaseVariant: O,
    } = m.current,
    k = Zh(m.current.baseVariant, m.current.gestureVariant, a);
  return d(() => {
    let e = [];
    b !== S && e.push(b);
    let t = C?.[b]?.loading,
      n = !D && !u && !!t && !O[b],
      r = n ? dg(b, `loading`) : x;
    r && e.push(r);
    let i = C?.[b],
      a = { onMouseEnter: () => _({ isHovered: !0 }), onMouseLeave: () => _({ isHovered: !1 }) };
    return (
      i?.pressed &&
        Object.assign(a, {
          onTapStart: () => _({ isPressed: !0 }),
          onTapCancel: () => _({ isPressed: !1 }),
          onTap: () => _({ isPressed: !1 }),
        }),
      {
        variants: e,
        baseVariant: b,
        gestureVariant: r,
        isLoading: n,
        transition: pg(m.current.transitions, b),
        setVariant: v,
        setGestureState: _,
        clearLoadingGesture: y,
        addVariantProps: k,
        gestureHandlers: a,
        classNames: jl(hg(b, o), mg(i, T, E, n, D)),
      }
    );
  }, [b, x, T, E, O, k, v, S, C, _, y, o]);
}
function Tg(e, { scopeId: t, nodeId: n, override: r, inComponentSlot: i }) {
  if (!Ou()) return Dg(e, r, t, n);
  let a = Eg(e, r, t, n),
    o = !1;
  function s(r, s) {
    let c = ju(),
      { disableCustomCode: l } = YT();
    if (l) return A(e, { ...r, ref: s });
    if (zu(t, c?.scopeId, c?.level, i ?? !1))
      return a.status === `success`
        ? A(Bb.Provider, {
            value: n,
            children: A(ku, {
              getErrorMessage: Iu.bind(null, t, n),
              fallback: A(e, { ...r, ref: s }),
              children: A(a.Component, { ...r, ref: s }),
            }),
          })
        : ((o ||= (Du(a.error), Du(Iu(t, n)), Eu(a.error), !0)), A(e, { ...r, ref: s }));
    if (a.status === `success`)
      return A(Bb.Provider, { value: n, children: A(a.Component, { ...r, ref: s }) });
    throw a.error;
  }
  return f.forwardRef(s);
}
function Eg(e, t, n, r) {
  try {
    return { status: `success`, Component: Dg(e, t, n, r) };
  } catch (e) {
    return { status: `error`, error: e };
  }
}
function Dg(e, t, n, r) {
  let i = Ik.get(t);
  i || ((i = new WeakMap()), Ik.set(t, i));
  let a = i.get(e);
  a || ((a = new Map()), i.set(e, a));
  let o = `${n}:${r}`;
  if (a.has(o)) return a.get(o);
  let s = t(e);
  return (a.set(o, s), s);
}
function Og(e) {
  let t = [];
  return (
    u.forEach(e, (e) => {
      S(e) && e.type === c ? t.push(...Og(e.props.children)) : e && t.push(e);
    }),
    t
  );
}
function kg(e, t, n) {
  let r = Math.floor(e / n),
    i = r * n,
    a = 0;
  for (let n = 0; n < t.length; n++) {
    let { end: r } = t[n];
    if (((a = n), r + i > e)) break;
  }
  return a + r * t.length;
}
function Ag(e, t, n, r) {
  if (t.length === 0) return 0;
  let i = t[t.length - 1].end + n,
    a = r ?? e + (t[0]?.end ?? 0),
    o = kg(e, t, i) + 1,
    s = 0,
    c = !1;
  for (; !c;) {
    let { start: e, end: n } = t[Pe(0, t.length, o)],
      r = Math.floor(o / t.length) * i;
    ((s = e + r), n + r > a ? (c = !0) : o++);
  }
  return s;
}
function jg(e, t, n, r, i) {
  if (t.length === 0) return 0;
  let a = t[t.length - 1].end + n,
    o = r ?? e - (i ?? 0),
    s = kg(e, t, a),
    c = e,
    l = !1;
  for (; !l;) {
    let { start: r, end: u } = t[Pe(0, t.length, s)],
      d = u - r,
      f = r + Math.floor(s / t.length) * a;
    o <= f + n || f >= e
      ? ((c = f), s--)
      : o <= f
        ? ((c = f), (l = !0))
        : (((i && d > i) || (c === e && o >= f)) && (c = f), (l = !0));
  }
  return c;
}
function Mg() {
  let e = l(Lk);
  return (Kg(!!e, `useTicker must be used within a Ticker component`), e);
}
function Ng() {
  let e = l(Rk);
  return (Kg(!!e, `useTickerItem must be used within a TickerItem`), e);
}
function Pg(e, t) {
  return (t?.offsetWidth ?? m.innerWidth) - (e.offsetLeft + e.offsetWidth);
}
function Fg(e, t) {
  return e === `y` ? Vk : t === `ltr` ? Bk : Hk;
}
function Ig({
  children: e,
  offset: t,
  axis: n,
  listSize: r = 0,
  numItems: i = 0,
  itemIndex: a,
  cloneIndex: o,
  bounds: s,
  alignItems: c,
  reproject: l = !0,
  size: u = `auto`,
  safeMargin: d,
}) {
  let { start: f, end: p } = s,
    { visibleLength: m, direction: h, inset: g } = Mg(),
    { sign: _ } = Fg(n, h),
    v = Be(() => {
      if (!l) return 0;
      let e = t.get();
      if ((!f && !p) || !r) return 0;
      if (e * _ + s.end <= -g - d) return r * _;
      if (d > 0) {
        let t = m - d - g;
        if (e * _ + s.start >= t) return -r * _;
      }
      return 0;
    }),
    y = Be(() => {
      let e = t.get(),
        n = v.get();
      return (!f && !p) || !r ? 0 : e * _ + f + n * _;
    }),
    b =
      o === void 0
        ? { "aria-hidden": !1, "aria-posinset": a + 1, "aria-setsize": i }
        : { "aria-hidden": !0 },
    x = u === `fill`,
    S = c === `stretch` ? `100%` : `fit-content`,
    C = {
      className: o === void 0 ? `ticker-item` : `clone-item`,
      style: {
        flexGrow: 0,
        flexShrink: 0,
        position: `relative`,
        flexBasis: u === `fill` ? `100%` : void 0,
        display: x ? `grid` : void 0,
        gridTemplateColumns: x ? `1fr` : void 0,
        gridTemplateRows: x ? `1fr` : void 0,
        minWidth: x ? 0 : void 0,
        minHeight: x ? 0 : void 0,
        height: n === `x` ? S : void 0,
        width: n === `y` ? S : void 0,
        x: n === `x` ? v : 0,
        y: n === `y` ? v : 0,
      },
      ...b,
    };
  return A(Rk.Provider, {
    value: { start: f, end: p, offset: y, projection: v, itemIndex: a, cloneIndex: o, props: C },
    children: u === `manual` ? e : A(Lg, { children: e }),
  });
}
function Lg({ children: e }) {
  let { props: t } = Ng();
  return A(I.li, { ...t, children: e });
}
function Rg(e, t, n, r, i) {
  let a = N(!1);
  _(() => {
    let o = e.current;
    if (!o) return;
    let s = !1,
      c = new AbortController(),
      l = { signal: c.signal },
      u = { ...l, capture: !0 },
      d = t === `x` ? `scrollLeft` : `scrollTop`,
      f = t === `x` ? `offsetLeft` : `offsetTop`,
      p = t === `x` ? `ArrowLeft` : `ArrowUp`,
      h = t === `x` ? `ArrowRight` : `ArrowDown`,
      g = [],
      _ = 0,
      v = () => {
        let e = g[_];
        e &&
          (e.focus({ preventScroll: !0 }),
          n.set(-e[f]),
          (o[d] = 0),
          R.render(() => {
            o[d] = 0;
          }));
      },
      y = (e) => {
        if (e.key === `Tab`) {
          (e.preventDefault(), S());
          let t = Array.from(
            document.querySelectorAll(
              `a, button, input, textarea, select, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]`
            )
          ).filter(Bg);
          t.sort(zg);
          let n = t[e.shiftKey ? 0 : t.length - 1],
            r = e.shiftKey ? t.length - 1 : 0;
          if (o.contains(n)) {
            t[r].focus();
            return;
          } else {
            let n = t.indexOf(g[_]),
              r = e.shiftKey ? -1 : 1;
            for (let e = n; e < t.length && e >= 0; e += r) {
              let n = t[e];
              if (!o.contains(n)) {
                n.focus();
                return;
              }
            }
          }
          return;
        } else e.key === p ? _-- : e.key === h && _++;
        ((_ = Pe(0, g.length, _)), v());
      },
      b = () => {
        a.current ||
          ((g = Array.from(
            o.querySelectorAll(
              `.ticker-item a, .ticker-item button, .ticker-item input, .ticker-item textarea, .ticker-item select, .ticker-item [tabindex]:not([tabindex="-1"]), .ticker-item [contenteditable="true"]`
            )
          ).filter(Bg)),
          (_ = 0),
          g.length &&
            (i(!0),
            (a.current = !0),
            v(),
            m.addEventListener(`focus`, x, u),
            m.addEventListener(`blur`, x, u),
            o.addEventListener(`keydown`, y, l)));
      },
      x = (e) => {
        (!e.target || !(e.target instanceof HTMLElement) || !o.contains(e.target)) && S();
      },
      S = () => {
        a.current &&
          ((a.current = !1),
          i(!1),
          r.set(n.get()),
          m.removeEventListener(`focus`, x),
          m.removeEventListener(`blur`, x),
          o.removeEventListener(`keydown`, y));
      },
      C = (e) => {
        let { target: t } = e;
        Bg(t) && (a.current || b());
      },
      w = () => {
        s || ((s = !0), o.addEventListener(`focus`, C, u), m.addEventListener(`pointermove`, T, l));
      },
      T = () => {
        s &&
          ((s = !1),
          o.removeEventListener(`focus`, C, !0),
          m.removeEventListener(`pointermove`, T, l));
      };
    return (
      m.addEventListener(`keydown`, w, l),
      o.addEventListener(
        `pointerdown`,
        (e) => {
          let t = e.target.closest(`[aria-hidden="true"]`);
          t && t.removeAttribute(`aria-hidden`);
        },
        l
      ),
      o.addEventListener(
        `scroll`,
        () => {
          ((o.scrollLeft = 0), (o.scrollTop = 0));
        },
        l
      ),
      () => {
        (c.abort(), S());
      }
    );
  }, []);
}
function zg(e, t) {
  return e.tabIndex >= 1 && t.tabIndex >= 1
    ? e.tabIndex - t.tabIndex
    : e.tabIndex >= 1 && t.tabIndex <= 0
      ? -1
      : +(t.tabIndex >= 1 && e.tabIndex <= 0);
}
function Bg(e) {
  return e instanceof HTMLElement;
}
function Vg(e) {
  return e.end - e.start;
}
function Hg(e) {
  return e[e.length - 1].end - e[0].start;
}
function Ug(e, t, n) {
  let r = Hg(t),
    i = Math.max(...t.map(Vg)),
    a = 0,
    o = 0;
  for (; o < e;) ((o = (r + n) * (a + 1) - i), a++);
  return Math.max(a - 1, 0);
}
function Wg(
  {
    items: e,
    velocity: t = 50,
    hoverFactor: n = 1,
    gap: r = 10,
    axis: i = `x`,
    align: a = `center`,
    offset: o,
    isStatic: s = !1,
    itemSize: c = `auto`,
    overflow: l = !1,
    loop: u = !0,
    children: f,
    as: p = `div`,
    snap: h,
    safeMargin: g = 0,
    fade: _ = 0,
    fadeTransition: v,
    pageTransition: y,
    ...b
  },
  x
) {
  let S = N(null),
    C = se(x, S),
    T = N(null),
    [E, D] = M({
      direction: `ltr`,
      visibleLength: 0,
      inset: 0,
      totalItemLength: 0,
      containerLength: 0,
      itemPositions: [],
      isMeasured: !1,
      maxInset: null,
    }),
    O = Uk[a] || a,
    { sign: k } = Fg(i, E.direction);
  if (s) {
    let t = Ue(0);
    return A(Lk.Provider, {
      value: { ...E, gap: r, clampOffset: Ie, offset: t, renderedOffset: t },
      children: A(Gg, {
        containerProps: b,
        containerRef: C,
        children: f,
        gap: r,
        axis: i,
        alignItems: O,
        offset: t,
        renderedOffset: t,
        items: e,
        itemSize: c,
        state: E,
        overflow: l,
        safeMargin: g,
        isStatic: !0,
        as: p,
        fade: _,
        sign: k,
      }),
    });
  }
  let [j, ee] = M(!1),
    P = Ue(1),
    F = Ue(0);
  o ??= F;
  let te = Be(() =>
      E.direction === `rtl` && i === `x`
        ? Pe(E.totalItemLength + r + E.inset, E.inset, o.get())
        : Pe(-E.totalItemLength - r - E.inset, -E.inset, o.get())
    ),
    ne = Ue(0),
    re = j ? ne : u ? te : o,
    I = ye(S, { margin: `100px` }),
    ie = Ce(),
    ae = I && ie,
    oe = we(),
    ce = () => {
      if (!S.current || !T.current) return;
      let e = m.getComputedStyle(S.current).direction,
        { measureItem: t, lengthProp: n, viewportLengthProp: r, getCumulativeInset: a } = Fg(i, e),
        o = i === `x` ? `paddingLeft` : `paddingTop`,
        s = i === `x` ? `paddingRight` : `paddingBottom`,
        c = S.current,
        d = T.current.querySelectorAll(`.ticker-item`);
      if (!d.length) return;
      let f = !1,
        p = [];
      for (let e = 0; e < d.length; e++) {
        let n = t(d[e], c);
        p.push(n);
        let r = E.itemPositions[e];
        (!r || n.start !== r.start || n.end !== r.end) && (f = !0);
      }
      let h = Math.min(c[n], m[r]),
        _ = l ? m[r] : h;
      g > 0 && (_ += g * 2);
      let v = Hg(p),
        y = m.getComputedStyle(c),
        b = parseInt(y[o] ?? 0),
        x = parseInt(y[s] ?? 0),
        C = l ? a(d[0]) : b,
        w = u === !1 ? Math.max(0, v - h + b + x) : null;
      (_ !== E.visibleLength ||
        v !== E.totalItemLength ||
        C !== E.inset ||
        E.itemPositions.length !== p.length ||
        f) &&
        D({
          direction: e,
          visibleLength: _,
          itemPositions: p,
          totalItemLength: v,
          inset: C,
          containerLength: h,
          maxInset: w,
          isMeasured: !0,
        });
    };
  ue(() => {
    if (!ae || !S.current) return;
    ce();
    let e = l ? fe(ce) : void 0,
      t = fe(S.current, ce);
    return () => {
      (e?.(), t());
    };
  }, [e, ae, l]);
  let le = E.totalItemLength > 0;
  be(
    le && ae && o === F && !oe
      ? (e, n) => {
          let r = (n / 1e3) * (t * k * P.get());
          o.set(o.get() - r);
        }
      : Ie
  );
  let de = d(
      () => (!le || !E.visibleLength ? 0 : Ug(E.visibleLength, E.itemPositions, r)),
      [le, E]
    ),
    pe = E.totalItemLength === 0 ? 0 : (E.totalItemLength + r) * (de + 1),
    me = [];
  if (u)
    for (let t = 0; t < de; t++) {
      let n = [];
      e.forEach((a, o) => {
        let s = E.itemPositions[o],
          l = (E.totalItemLength + r) * (t + 1),
          u = s ? { start: s.start + l, end: s.end + l } : Gk;
        n.push(
          A(
            Ig,
            {
              offset: re,
              axis: i,
              listSize: pe,
              itemIndex: o,
              cloneIndex: o,
              bounds: u,
              alignItems: O,
              size: c,
              safeMargin: g,
              numItems: e.length,
              children: a,
            },
            `clone-${t}-${o}`
          )
        );
      });
      let a = `ticker-group-${t}`;
      me.push(A(Ne, { id: a, children: n }, a));
    }
  Rg(S, i, ne, o, ee);
  let L = w((e) => (E.maxInset === null ? e : Qe(-E.maxInset, 0, e)), [E.maxInset]);
  return A(Lk.Provider, {
    value: { ...E, gap: r, clampOffset: L, offset: o, renderedOffset: re },
    children: A(Gg, {
      containerProps: b,
      children: f,
      containerRef: C,
      listRef: T,
      gap: r,
      axis: i,
      alignItems: O,
      isMeasured: le,
      isInView: ae,
      offset: o,
      renderedOffset: re,
      items: e,
      itemSize: c,
      clonedItems: me,
      clampOffset: L,
      snap: h,
      safeMargin: g,
      onPointerEnter: () => {
        je(P, n);
      },
      onPointerLeave: () => {
        je(P, 1);
      },
      totalListSize: pe,
      state: E,
      overflow: l,
      loop: u,
      as: p,
      fade: _,
      sign: k,
      fadeTransition: v,
      pageTransition: y,
    }),
  });
}
function Gg({
  children: e,
  containerProps: t,
  containerRef: n,
  listRef: r,
  gap: i,
  axis: a,
  alignItems: o,
  isMeasured: s,
  isInView: c,
  isStatic: l,
  items: u,
  offset: f,
  clonedItems: p,
  clampOffset: m,
  renderedOffset: h,
  onPointerEnter: g,
  onPointerLeave: _,
  totalListSize: v,
  itemSize: y,
  overflow: b,
  state: x,
  safeMargin: S,
  snap: C,
  loop: w,
  as: T,
  fade: D,
  sign: O,
  fadeTransition: k = Jk,
  pageTransition: M,
}) {
  let ee = d(() => I.create(T), [T]),
    P = {},
    { maxInset: F } = x;
  F !== null &&
    (P =
      a === `x`
        ? O > 0
          ? { left: F * -1, right: 0 }
          : { right: F, left: 0 }
        : { top: F * -1, bottom: 0 });
  let {
      drag: te,
      _dragX: ne,
      _dragY: re,
      dragMomentum: ie = !1,
      onDragEnd: ae,
      onPointerDown: oe,
      ...se
    } = t,
    ce = a === `x` ? ne : re,
    ue = N(null),
    de = () => {
      ue.current &&= (ue.current.stop(), null);
    };
  !ae &&
    te &&
    ce &&
    ((oe = () => {
      (ce.jump(f.get()), de());
    }),
    (ae = (e, { velocity: t }) => {
      let n = f.get();
      (de(),
        R.postRender(() => {
          let e = n + t[a] * (C ? 0.3 : 0.8);
          if (C)
            if (t[a] < 0) e = -Ag(-n, x.itemPositions, i, -e);
            else if (t[a] > 0) e = -jg(-n, x.itemPositions, i, -e, x.containerLength);
            else {
              let t = -Ag(-n, x.itemPositions, i, -n),
                r = -jg(-n, x.itemPositions, i, -n, x.containerLength);
              e = Math.abs(n - t) < Math.abs(n - r) ? t : r;
            }
          let r = w
            ? {}
            : O > 0
              ? { max: 0, min: P[a === `x` ? `left` : `top`] }
              : { min: 0, max: P.right };
          ue.current = je(
            ce,
            m(e * O) * O,
            C
              ? M
              : {
                  type: `inertia`,
                  velocity: t[a],
                  modifyTarget: () => e,
                  bounceDamping: 40,
                  bounceStiffness: 400,
                  ...r,
                }
          );
        }));
    }));
  let fe = Ue(+!w),
    pe = Ue(0),
    me = Fg(a, x.direction),
    L = typeof D == `number` ? `px` : ``,
    he = Be(
      () =>
        `linear-gradient(to ${me.direction}, rgba(0,0,0,${fe.get()}) 0px, black ${D}${L}, black calc(100% - ${D}${L}), rgba(0,0,0,${pe.get()}) 100%)`
    ),
    ge = D ? { maskImage: he, WebkitMaskImage: he } : {},
    _e = N({ start: !0, end: !1 });
  return (
    le(h, `change`, (e) => {
      if (F === null) return;
      let t = F * -1;
      ((e *= O),
        e < 0
          ? _e.current.start && (je(fe, 0, k), (_e.current.start = !1))
          : _e.current.start || (je(fe, 1, k), (_e.current.start = !0)),
        e > t
          ? _e.current.end && (je(pe, 0, k), (_e.current.end = !1))
          : _e.current.end || (je(pe, 1, k), (_e.current.end = !0)));
    }),
    j(E, {
      children: [
        A(ee, {
          ...se,
          ref: n,
          style: {
            overflowX: !b && a === `x` ? `clip` : void 0,
            overflowY: !b && a === `y` ? `clip` : void 0,
            ...Kk,
            ...t.style,
            ...ge,
          },
          onPointerEnter: g,
          onPointerLeave: _,
          drag: te,
          _dragX: ne,
          _dragY: re,
          dragConstraints: P,
          dragMomentum: ie,
          onPointerDown: oe,
          onDragEnd: ae,
          children: j(I.ul, {
            ref: r,
            style: {
              ...qk,
              flexDirection: a === `x` ? `row` : `column`,
              gap: `${i}px`,
              x: a === `x` ? h : 0,
              y: a === `y` ? h : 0,
              opacity: s || l ? 1 : 0,
              alignItems: o,
              willChange: s && c ? `transform` : void 0,
              width: `100%`,
              height: `100%`,
              maxHeight: `100%`,
              maxWidth: `100%`,
            },
            children: [
              u.map((e, t) =>
                A(
                  Ig,
                  {
                    axis: a,
                    offset: h,
                    listSize: v,
                    itemIndex: t,
                    bounds: x.itemPositions[t] ?? Gk,
                    alignItems: o,
                    size: y,
                    reproject: w,
                    safeMargin: S,
                    numItems: u.length,
                    children: e,
                  },
                  `original-` + t
                )
              ),
              p || null,
            ],
          }),
        }),
        ` `,
        e,
      ],
    })
  );
}
function Kg(e, t) {
  if (!e) throw Error(t);
}
function qg(e) {
  return -Math.sign(e);
}
function Jg(
  e,
  {
    axis: t = `y`,
    onWheel: n,
    onSwipe: r,
    swipeThreshold: i = 100,
    swipeTimeout: a = 150,
    jitterThreshold: o = 2,
    lineHeight: s = 16,
  }
) {
  let c = `IDLE`,
    l = 0,
    u = 0,
    d = 0,
    f = !1,
    p = 0,
    m = !1,
    h = null,
    g = (e) => {
      let g = t === `x` && !e.shiftKey ? e.deltaX : e.deltaY,
        _ = t === `x` && !e.shiftKey ? e.deltaY : e.deltaX;
      if (Math.abs(g) < Math.abs(_)) return;
      (n || r) && e.preventDefault();
      let v = -(e.deltaMode === WheelEvent.DOM_DELTA_LINE ? g * s : g);
      if (v === 0) return;
      (h && clearTimeout(h),
        (h = setTimeout(() => {
          ((c = `IDLE`), (m = !1), (l = 0));
        }, a)),
        c === `IDLE` && (c = `WHEELING`));
      let y = qg(v);
      function b(e, t) {
        ((c = `SWIPING`),
          (m = !0),
          (u = qg(t)),
          (f = !1),
          (p = 0),
          (d = Math.abs(e)),
          r?.(u),
          (l = (Math.abs(t) % i) * u));
      }
      switch (c) {
        case `WHEELING`: {
          let e = l + v;
          r && !m && Math.abs(e) >= i ? b(v, e) : ((l = e), n?.(v));
          break;
        }
        case `SWIPING`: {
          let e = Math.abs(v),
            t = y !== u,
            a = !1;
          if (d > 0) {
            let t = e - d;
            (t < 0 && (f = !0), f && t > o ? (p++, p > 2 && (a = !0)) : (p = 0));
          }
          if (t || a) {
            m = !1;
            let e = v;
            r && !m && Math.abs(e) >= i ? b(v, e) : ((c = `WHEELING`), (l = e), n?.(v));
            break;
          }
          d = e;
          break;
        }
      }
    };
  return (
    e.addEventListener(`wheel`, g, { passive: !1 }),
    () => {
      (h && clearTimeout(h), e.removeEventListener(`wheel`, g));
    }
  );
}
function Yg() {
  let e = l(Yk);
  return (a_(!!e, `useCarousel must be used within a Carousel component`), e);
}
function Xg(e, t, n) {
  let r = Math.floor(e / n),
    i = r * n,
    a = 0;
  for (let n = 0; n < t.length; n++) {
    let { end: r } = t[n];
    if (((a = n), r + i > e)) break;
  }
  return a + r * t.length;
}
function Zg(e, t, n, r, i) {
  if (t.length === 0) return 0;
  let a = t[t.length - 1].end + n,
    o = r ?? e - (i ?? 0),
    s = Xg(e, t, a),
    c = e,
    l = !1;
  for (; !l;) {
    let { start: r, end: u } = t[Pe(0, t.length, s)],
      d = u - r,
      f = r + Math.floor(s / t.length) * a;
    o <= f + n || f >= e
      ? ((c = f), s--)
      : o <= f
        ? ((c = f), (l = !0))
        : (((i && d > i) || (c === e && o >= f)) && (c = f), (l = !0));
  }
  return c;
}
function Qg(e, t, n, r) {
  return Zg(e, n, r, e - t, t);
}
function $g(e, t, n, r) {
  if (t.length === 0) return 0;
  let i = t[t.length - 1].end + n,
    a = r ?? e + (t[0]?.end ?? 0),
    o = Xg(e, t, i) + 1,
    s = 0,
    c = !1;
  for (; !c;) {
    let { start: e, end: n } = t[Pe(0, t.length, o)],
      r = Math.floor(o / t.length) * i;
    ((s = e + r), n + r > a ? (c = !0) : o++);
  }
  return s;
}
function e_(e, t, n, r) {
  return $g(e, n, r, e + t);
}
function t_(e, t, n, r = !0) {
  let i = { insets: [], visibleLength: t };
  if (e.length === 0) return i;
  let a = [e[0].start];
  for (let r = 1; r < e.length; r++) {
    let { start: i, end: o } = e[r];
    if (a[a.length - 1] + t < o)
      if (n !== null)
        if (i <= n) a.push(i);
        else {
          a.push(n);
          break;
        }
      else a.push(i);
  }
  if (r && n !== null && a.length > 1) {
    let r = a[a.length - 1],
      i = [];
    for (let e = 0; e < a.length - 1; e++) i.push(a[e + 1] - a[e]);
    let o = i.reduce((e, t) => e + t, 0) / i.length;
    if (n - r < o * 0.5) {
      let r = t_(e, t * 0.75, n, !1);
      if (r.insets.length === a.length) return r;
    }
  }
  return { insets: a, visibleLength: t };
}
function n_(e, t, n, r) {
  let i = -e,
    a = r === null ? Math.floor(i / n) : 0,
    o = a * n;
  for (let e = t.length - 1; e >= 0; e--) {
    let r = t[e] + o,
      s = Pe(0, t.length, e - 1),
      c = (e === 0 ? a - 1 : a) * n,
      l = t[s] + c,
      u = (r - l) / 2,
      d = Pe(0, t.length, e + 1),
      f = (e === t.length - 1 ? a + 1 : a) * n,
      p = t[d] + f;
    if (i < p - (p - r) / 2 && i >= l + u) return e;
  }
  return 0;
}
function r_({
  children: e,
  offset: t,
  targetOffset: n,
  tugOffset: r,
  loop: i = !0,
  transition: a,
  tickerRef: o,
  axis: s = `x`,
  snap: c = `page`,
  page: l,
  wheelSwipeThreshold: u,
}) {
  let d = N(!0),
    {
      clampOffset: f,
      totalItemLength: p,
      itemPositions: m,
      containerLength: h,
      gap: g,
      maxInset: v,
      direction: y,
      isMeasured: b,
    } = Mg(),
    x = p + g,
    S = t_(m, h, v),
    C = S.insets.length,
    { sign: w } = Fg(s, y),
    T = N(void 0),
    E = N(!1);
  _(() => {
    if (l === void 0 || !b || C === 0) return;
    let e = Qe(0, C - 1, l),
      r = -S.insets[e] * w;
    E.current
      ? T.current !== l && ((T.current = l), n.jump(r), t.jump(r))
      : ((E.current = !0), (T.current = l), n.jump(r), t.jump(r));
  }, [b, C, l, w, n, t, S.insets]);
  let D = (e) => ({
      current: n_(e * w, S.insets, x, v),
      isNextActive: i ? !0 : e * -w < v,
      isPrevActive: i ? !0 : e * -w > 0,
    }),
    [O, k] = M(() => D(n.get()));
  _(() => {
    j();
  }, [h, p]);
  let j = () => {
    let e = D(n.get());
    (e.current !== O.current ||
      e.isNextActive !== O.isNextActive ||
      e.isPrevActive !== O.isPrevActive) &&
      k(e);
  };
  le(n, `change`, (e) => {
    (t.set(e), j());
  });
  let ee = N(null),
    P = () => {
      ee.current &&= (ee.current.stop(), null);
    };
  _(() => {
    t.attach((e, n) => {
      (P(),
        d.current
          ? n(e)
          : (ee.current = new We({
              keyframes: [t.get(), e],
              velocity: Qe(-2e3, 2e3, t.getVelocity()),
              ...a,
              onUpdate: n,
              onComplete: () => {
                ee.current = null;
              },
            })),
        (d.current = !0));
    }, P);
  }, []);
  let F = (e) => {
      let t = f(e);
      (n.stop(), (d.current = !1), n.set(t * w));
    },
    te = (e, t) => {
      let i = -e(-n.get() * w, S.visibleLength, m, g),
        a = f(i);
      a * w === n.get() ? je(r, 0, { velocity: t * w * 400, ...Zk }) : F(a);
    },
    ne = () => te(e_, -1),
    re = () => te(Qg, 1),
    I = (e) => {
      let t = (i ? Math.floor((-n.get() * w) / x) : 0) * -x;
      F(-S.insets[e] + t);
    },
    ie = N({ nextPage: ne, prevPage: re, clampOffset: f });
  return (
    _(() => {
      ie.current = { nextPage: ne, prevPage: re, clampOffset: f };
    }, [ne, re, f]),
    _(() => {
      let e = o.current;
      if (e)
        return Jg(e, {
          axis: s,
          swipeThreshold: u,
          onSwipe: c
            ? (e) => {
                let { nextPage: t, prevPage: n } = ie.current;
                e * w === 1 ? t() : n();
              }
            : void 0,
          onWheel: (e) => {
            let { clampOffset: r } = ie.current,
              i = t.get() + e,
              a = w > 0 ? r(i) : Qe(0, v, i);
            n.jump(v ? a : i);
          },
        });
    }, [s, c, t, w]),
    A(Yk.Provider, {
      value: {
        currentPage: O.current,
        isNextActive: O.isNextActive,
        isPrevActive: O.isPrevActive,
        totalPages: C,
        nextPage: ne,
        prevPage: re,
        gotoPage: I,
        offset: t,
        targetOffset: n,
      },
      children: e,
    })
  );
}
function i_({
  children: e,
  loop: t = !0,
  transition: n = Xk,
  axis: r = `x`,
  snap: i = `page`,
  page: a,
  wheelSwipeThreshold: o,
  ...s
}) {
  let c = N(null),
    l = Ue(0),
    u = Ue(0),
    d = Ue(0);
  return A(Wk, {
    role: `region`,
    "aria-roledescription": `carousel`,
    offset: Be(() => d.get() + u.get()),
    loop: t,
    ref: c,
    axis: r,
    drag: r,
    _dragX: r === `x` && l,
    _dragY: r === `y` && l,
    snap: i,
    pageTransition: n,
    ...s,
    children: A(r_, {
      tickerRef: c,
      loop: t,
      offset: u,
      tugOffset: d,
      targetOffset: l,
      transition: n,
      snap: i,
      axis: r,
      page: a,
      wheelSwipeThreshold: o,
      children: e,
    }),
  });
}
function a_(e, t) {
  if (!e) throw Error(t);
}
function o_({ intervalSeconds: e }) {
  let { nextPage: t, currentPage: n, isNextActive: r } = Yg(),
    i = Ue(0);
  return (
    _(() => {
      if (!r) return;
      let n = je(i, [0, 1], { duration: e, ease: `linear`, onComplete: t });
      return () => n.stop();
    }, [e, i, n, r, t]),
    null
  );
}
function s_(e, t) {
  if (typeof e == `number` && Number.isFinite(e)) return e;
  if (!z(e)) return;
  let n = e.split(` `),
    r = n[0],
    i = n[1] ?? n[0],
    a = t === `x` ? i : r;
  if (!a) return;
  let o = parseInt(a);
  return Number.isNaN(o) ? void 0 : o;
}
function c_(e, t) {
  if (U(e)) return e;
  if (!z(e)) return;
  let n = e.split(` `),
    r = n[0],
    i = n[1] ?? n[0];
  if (t === `x` && i) return l_(parseInt(i));
  if (t === `y` && r) return l_(parseInt(r));
}
function l_(e) {
  return Number.isNaN(e) ? void 0 : e;
}
function u_(e) {
  let {
    carouselEffectEnabled: t,
    carouselEffectAlign: n,
    carouselEffectAutoPlay: r,
    carouselEffectControls: i,
    carouselEffectGap: a,
    carouselEffectInterval: o,
    carouselEffectLoop: s,
    carouselEffectOverflow: c,
    carouselEffectSnap: l,
    carouselEffectStackDirection: u,
    carouselEffectXOverflow: d,
    carouselEffectYOverflow: f,
    tickerEffectEnabled: p,
    tickerEffectAlign: m,
    tickerEffectDirectionModifier: h,
    tickerEffectDraggable: g,
    tickerEffectGap: _,
    tickerEffectHoverModifier: v,
    tickerEffectIsDataRepeater: y,
    tickerEffectOverflow: b,
    tickerEffectPosition: x,
    tickerEffectStackDirection: S,
    tickerEffectVelocity: C,
    tickerEffectXOverflow: w,
    tickerEffectYOverflow: T,
    ...E
  } = e;
  return {
    carouselEffectProps: {
      carouselEffectAlign: n,
      carouselEffectAutoPlay: r,
      carouselEffectControls: i,
      carouselEffectGap: a,
      carouselEffectInterval: o,
      carouselEffectLoop: s,
      carouselEffectOverflow: c,
      carouselEffectSnap: l,
      carouselEffectStackDirection: u,
      carouselEffectXOverflow: d,
      carouselEffectYOverflow: f,
    },
    tickerEffectProps: {
      tickerEffectAlign: m,
      tickerEffectDirectionModifier: h,
      tickerEffectDraggable: g,
      tickerEffectGap: _,
      tickerEffectHoverModifier: v,
      tickerEffectIsDataRepeater: y,
      tickerEffectOverflow: b,
      tickerEffectPosition: x,
      tickerEffectStackDirection: S,
      tickerEffectVelocity: C,
      tickerEffectXOverflow: w,
      tickerEffectYOverflow: T,
    },
    domProps: E,
  };
}
function d_(e) {
  let t = e.__FramerMetadata__.exports.default.annotations?.framerVariables;
  if (t)
    try {
      return JSON.parse(t);
    } catch {
      return;
    }
}
function f_(e, t) {
  return (n) => {
    let r = {},
      i = d_(t);
    for (let e in n) OS(r)[i?.[e] ?? e] = n[e];
    return A(e, { ...r });
  };
}
function p_(e, t, n, r = cA) {
  let [i, a] = f.useState(e),
    [o, s] = f.useState(e);
  return (
    t && e !== o && (s(e), a(e)),
    [
      i,
      a,
      f.useCallback(
        (e) => {
          Pi(e) ||
            (t && a(r(e)),
            n &&
              f.startTransition(() => {
                n(e);
              }));
        },
        [r, n, t]
      ),
    ]
  );
}
function m_(e, t) {
  return !e || t !== `date` ? e : e.includes(`T`) ? e.split(`T`)[0] : e;
}
function h_() {
  return A(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    width: `8`,
    height: `8`,
    viewBox: `0 0 8 8`,
    "aria-hidden": `true`,
    children: A(`path`, {
      d: `m1.5 6.5 5-5M6.5 6.5l-5-5`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.5`,
      strokeLinecap: `round`,
    }),
  });
}
function g_(e, t) {
  _(() => {
    function n(n) {
      n.key === `Escape` && e && (n.preventDefault(), n.stopPropagation(), t());
    }
    return (m.addEventListener(`keyup`, n), () => m.removeEventListener(`keyup`, n));
  }, [e, t]);
}
function __(e, t, n, r) {
  let i = m.innerHeight - r,
    a = Math.min(m.innerWidth - n, t),
    o = i / e;
  return Math.min(a, o);
}
function v_(e, { width: t, height: n }) {
  if (!e.src || !e.srcSet) return;
  let r = new m.Image();
  return (
    (r.src = e.src),
    (r.srcset = e.srcSet),
    (r.sizes = e.sizes || ``),
    (r.width = t),
    (r.height = n),
    r.decode()
  );
}
function y_() {
  return document.getElementById(IE) ?? document.getElementById(FE) ?? document.body;
}
function b_(e, t) {
  return rt(e) ? e : (t ?? 0);
}
function x_(e) {
  return b_(e?.paddingTop, e?.padding) + b_(e?.paddingBottom, e?.padding);
}
function S_(e) {
  return b_(e?.paddingLeft, e?.padding) + b_(e?.paddingRight, e?.padding);
}
function C_(e, t) {
  if (!e || !t?.src) return t;
  let n = new URL(t.src);
  return (
    n.searchParams.delete(`scale-down-to`),
    n.searchParams.delete(`lossless`),
    {
      ...t,
      sizes: `min(100vw, ${e.maxWidth - S_(e)}px)`,
      srcSet: Do(t.nodeFixedSize, t, t.src).srcSet,
    }
  );
}
function w_(e) {
  if (!e) return !1;
  for (let t in e) {
    if (!(t in bA)) continue;
    let n = bA[t],
      r = e[t];
    if (!(!rt(n) || !rt(r)) && n !== r) return !0;
  }
  return !1;
}
function T_(e) {
  let t = Ge.get(e.current);
  if (!t) return !1;
  if (w_(t.projection?.latestValues)) return !0;
  let n = t.projection?.path;
  if (!n || n.length === 0) return !1;
  for (let e of n) if (w_(e.latestValues)) return !0;
  return !1;
}
function E_(e) {
  return D(function ({ lightbox: t, lightboxClassName: n, onClick: r, ...a }, o) {
    let u = l(Ve),
      f = l(nA),
      p = !!f,
      m = N(null),
      h = o ?? m,
      v = N(),
      y = d(() => C_(t, a.background), [t, a.background]),
      [b, x] = M(!1),
      [S, C] = M(),
      T = w(() => {
        if (t) {
          if (b) {
            s(() => {
              x(!0);
            });
            return;
          }
          R.read(() => {
            if (!h.current) return;
            let e = getComputedStyle(h.current),
              n =
                h.current.getAttribute(`data-border`) === `true`
                  ? getComputedStyle(h.current, `::after`)
                  : void 0,
              r = h.current.offsetWidth ?? 1,
              i = h.current.offsetHeight ?? 1,
              a = T_(h) || p ? { duration: 0 } : t.transition;
            s(() => {
              (C({
                borderRadius: e.borderRadius,
                aspectRatio: r / (i || 1),
                borderTop: n?.borderTopWidth,
                borderRight: n?.borderRightWidth,
                borderBottom: n?.borderBottomWidth,
                borderLeft: n?.borderLeftWidth,
                borderStyle: n?.borderStyle,
                borderColor: n?.borderColor,
                transition: a,
                imageRendering: e.imageRendering,
                filter: e.filter,
              }),
                x(!0),
                f?.stop());
            });
          });
        }
      }, [t, b, h, f?.stop, p]),
      D = S?.aspectRatio ?? 1,
      O = qh(() => {
        if (!t || !y?.src) return;
        let e = v.current?.[y.src];
        if (e) return e;
        let n = __(D, t.maxWidth, S_(t), x_(t)),
          r = v_(y, { width: n, height: n * D });
        return ((v.current = { [y.src]: r }), r);
      }),
      k = w(
        async (e) => {
          (r?.(e), !(b || !t || !y) && (await O(), T()));
        },
        [r, T, b, y, t, O]
      ),
      ee = w((e) => {
        (e?.stopPropagation(),
          s(() => {
            x(!1);
          }));
      }, []);
    (g_(b, ee),
      _(() => {
        if (!t) return;
        let e;
        function n() {
          e = setTimeout(() => {
            O();
          }, 50);
        }
        function r() {
          clearTimeout(e);
        }
        let i = h.current;
        return (
          i?.addEventListener(`mouseenter`, n),
          i?.addEventListener(`mouseleave`, r),
          i?.addEventListener(`pointerdown`, O),
          () => {
            (r(),
              i?.removeEventListener(`mouseenter`, n),
              i?.removeEventListener(`mouseleave`, r),
              i?.removeEventListener(`pointerdown`, O));
          }
        );
      }, [O, h, t]));
    let P = i(),
      F = S?.transition ?? a.transition ?? u.transition,
      te = S?.borderRadius,
      ne = S?.imageRendering,
      re = S?.filter,
      ie = S?.borderTop,
      ae = S?.borderRight,
      oe = S?.borderBottom,
      se = S?.borderLeft,
      ce = S?.borderStyle,
      le = S?.borderColor,
      ue = !!(ie || ae || oe || se || ce || le),
      de = ue
        ? {
            "--border-top-width": ie,
            "--border-right-width": ae,
            "--border-bottom-width": oe,
            "--border-left-width": se,
            "--border-style": ce,
            "--border-color": le,
          }
        : void 0,
      fe = { [_E]: a.id },
      pe = b_(t?.paddingTop, t?.padding),
      me = b_(t?.paddingBottom, t?.padding),
      L = b_(t?.paddingLeft, t?.padding),
      he = b_(t?.paddingRight, t?.padding),
      ge = S?.borderRadius ? { ...a.style, borderRadius: S.borderRadius } : a.style,
      _e = b ? (a.layoutDependency ? `${a.layoutDependency}-open` : `open`) : a.layoutDependency,
      ve = p && b ? void 0 : (a.layoutId ?? (t ? P : void 0));
    return j(E, {
      children: [
        A(e, {
          ...a,
          style: ge,
          onClick: k,
          layoutId: ve,
          ref: h,
          layoutDependency: _e,
          transition: F,
        }),
        A(ze, {
          onExitComplete: () => {
            s(() => {
              (C(void 0), f?.start());
            });
          },
          children:
            b &&
            t &&
            y &&
            A(
              c,
              {
                children: g(
                  j(E, {
                    children: [
                      A(I.div, {
                        ...fe,
                        className: n,
                        onClick: ee,
                        style: {
                          position: `fixed`,
                          inset: 0,
                          zIndex: t.zIndex,
                          backgroundColor: t.backdrop ?? `transparent`,
                        },
                        transition: F,
                        initial: xA,
                        animate: SA,
                        exit: xA,
                      }),
                      A(I.div, {
                        ...fe,
                        className: n,
                        style: {
                          alignItems: `center`,
                          display: `flex`,
                          inset: `${pe}px ${he}px ${me}px ${L}px`,
                          justifyContent: `center`,
                          pointerEvents: `none`,
                          position: `fixed`,
                          zIndex: t.zIndex,
                        },
                        children: A(`div`, {
                          style: {
                            alignItems: `center`,
                            aspectRatio: D,
                            display: `flex`,
                            justifyContent: `center`,
                            maxHeight: `100%`,
                            position: `relative`,
                            width: `100%`,
                            maxWidth: t.maxWidth,
                          },
                          children: A(I.div, {
                            layoutId: ve,
                            transition: F,
                            onClick: T,
                            className: `framer-lightbox-container`,
                            "data-border": ue,
                            style: {
                              aspectRatio: D,
                              borderRadius: te,
                              bottom: 0,
                              position: `absolute`,
                              top: 0,
                              userSelect: `none`,
                              imageRendering: ne,
                              filter: re,
                              ...de,
                            },
                            children: A(Io, { image: y, alt: y.alt, draggable: a.draggable }),
                          }),
                        }),
                      }),
                    ],
                  }),
                  y_()
                ),
              },
              `backdrop`
            ),
        }),
      ],
    });
  });
}
function D_(e) {
  return f.isValidElement(e) ? e.props[`data-framer-order-id`] : void 0;
}
function O_(e, t) {
  let n = new Map(),
    r = [],
    i = new Set(t);
  for (let t of e) {
    let e = D_(t);
    e && i.has(e) ? n.set(e, t) : r.push(t);
  }
  let a = [];
  for (let e of t) {
    let t = n.get(e);
    t && a.push(t);
  }
  return [...a, ...r];
}
function k_(e, t) {
  let n = f.Children.toArray(e);
  return t
    ? n.flatMap((e) =>
        f.isValidElement(e) && e.type === f.Fragment ? f.Children.toArray(e.props.children) : e
      )
    : n;
}
function A_(e, t) {
  let n = Array.from({ length: e }, () => []);
  return (
    t.forEach((t, r) => {
      let i = N_(e, r);
      n[i]?.push(t);
    }),
    n
  );
}
function j_(e) {
  return { display: `flex`, flexDirection: `column`, rowGap: e, width: `100%` };
}
function M_(e) {
  return `masonry-stack-${e}`;
}
function N_(e, t) {
  return e <= 0 ? 0 : t % e;
}
function P_(e) {
  let t = {};
  for (let n in e) (ie(n) || AS(n)) && (t[n] = e[n]);
  return t;
}
function F_(e, t) {
  return DA && !t
    ? Document.parseHTMLUnsafe(e)
    : ((EA ??= new DOMParser()), EA.parseFromString(e, t ?? `text/html`));
}
function I_(e) {
  return e
    .replaceAll(`&`, `&amp;`)
    .replaceAll(`<`, `&lt;`)
    .replaceAll(`>`, `&gt;`)
    .replaceAll(`"`, `&quot;`)
    .replaceAll(`'`, `&#39;`);
}
function L_(e, t, n, r) {
  return e.replace(OA, (e, i, a, o, s, c, l) => {
    if (a.toLowerCase() !== `a`) return e;
    let u = s || c,
      d = od(u.replace(/&amp;/gu, `&`));
    if (!d?.target) return e;
    let f = t(d.target);
    if (!lg(f) || !lg(n)) return e;
    let p = f.path,
      m = n.path;
    if (!p || !m) return e;
    let h = ` data-framer-page-link-target="${d.target}"`,
      g = Vt(f, d.element ?? void 0);
    g && (h += ` data-framer-page-link-element="${d.element}"`);
    let _ = cd(u);
    if (!_ || z(_)) return e;
    Qd(n, _, r) && (h += ` data-framer-page-link-current`);
    let v = p,
      y = Object.assign({}, r, d.collectionItem?.pathVariables);
    if (
      (Object.keys(y).length > 0 && (v = v.replace(BE, (e, t) => `` + y[t])),
      d.collectionItem?.pathVariables)
    ) {
      let e = new URLSearchParams(d.collectionItem.pathVariables);
      h += ` data-framer-page-link-path-variables="${e}"`;
    }
    return ((v = yi(m, v)), i + o + `"${I_(v + (g ? `#${g}` : ``))}"` + h + l);
  });
}
function R_(e, t) {
  return e.length === t.length && e.every((e, n) => e === t[n]);
}
function z_(e) {
  switch (e) {
    case `top`:
      return `flex-start`;
    case `center`:
      return `center`;
    case `bottom`:
      return `flex-end`;
  }
}
function B_(e, t, n) {
  let r = N([]);
  R_(r.current, e) ||
    ((r.current = e),
    FS.fontStore.loadFonts(e).then(({ newlyLoadedFontCount: e }) => {
      !t || !n.current || J.current() !== J.canvas || (e > 0 && Gs(n.current));
    }));
}
function V_() {
  return { current: null };
}
async function H_(e, t) {
  let n = e.current;
  if (n) return n;
  let r,
    i = new Promise((e, n) => {
      ((r = e), t.signal.addEventListener(`abort`, () => n()));
    });
  return (
    Object.defineProperty(e, "current", {
      get() {
        return n;
      },
      set(e) {
        if (((n = e), e === null)) {
          t.abort();
          return;
        }
        r(e);
      },
      configurable: !0,
    }),
    i
  );
}
function U_(e) {
  return e in MA;
}
function W_(e, t) {
  let n = {};
  for (let r in e) {
    if (!U_(r)) continue;
    let i = e[r],
      a = MA[r];
    ot(i) || ot(a) || (t && r !== `opacity`) || (n[r] = [i, a]);
  }
  return n;
}
function G_(e, t = `character`, n, r, i) {
  if (r) {
    let t = V_();
    return (n.add(t), A(`span`, { ref: t, style: i, children: e }));
  }
  switch (t) {
    case `character`:
    case `line`: {
      let t = e.split(` `),
        r = t.length - 1;
      return t.map((e, t) => {
        let a = t === r;
        return j(
          c,
          {
            children: [
              A(`span`, {
                style: { whiteSpace: e.length <= 12 ? `nowrap` : `unset` },
                children: e.match(NA)?.map((e, t) => {
                  let r = V_();
                  return (n.add(r), A(`span`, { ref: r, style: i, children: e }, e + t));
                }),
              }),
              a ? null : ` `,
            ],
          },
          e + t + a
        );
      });
    }
    case `word`: {
      let t = e.split(` `),
        r = t.length - 1;
      return t.map((e, t) => {
        let a = t === r,
          o = V_();
        return (
          n.add(o),
          j(
            c,
            { children: [A(`span`, { ref: o, style: i, children: e }), a ? null : ` `] },
            e + t + a
          )
        );
      });
    }
    default:
      return e;
  }
}
function K_(e) {
  let t = e.type;
  switch (t) {
    case `appear`:
      return e.tokenization ?? `character`;
    default:
      H(t);
  }
}
function q_(e) {
  let t = [];
  return (
    rt(e.x) && t.push(`translateX(${e.x}px)`),
    rt(e.y) && t.push(`translateY(${e.y}px)`),
    rt(e.scale) && t.push(`scale(${e.scale})`),
    rt(e.rotate) && t.push(`rotate(${e.rotate}deg)`),
    rt(e.rotateX) && t.push(`rotateX(${e.rotateX}deg)`),
    rt(e.rotateY) && t.push(`rotateY(${e.rotateY}deg)`),
    rt(e.skewX) && t.push(`skewX(${e.skewX}deg)`),
    rt(e.skewY) && t.push(`skewY(${e.skewY}deg)`),
    t.join(` `)
  );
}
function J_(e, t, n, r) {
  if (!n?.effect) return;
  let i = n.type;
  switch (i) {
    case `appear`:
      switch (n.tokenization) {
        case `element`:
          return !e || !t
            ? void 0
            : {
                opacity: n.effect.opacity,
                filter: r ? void 0 : n.effect.filter,
                transform: r ? void 0 : q_(n.effect),
              };
        default:
          return !e || !t
            ? { display: `inline-block` }
            : {
                display: `inline-block`,
                opacity: n.effect.opacity,
                filter: r ? void 0 : n.effect.filter,
                transform: r ? void 0 : q_(n.effect),
              };
      }
    default:
      H(i);
  }
}
function Y_(e, t, n) {
  let r = _o(() => new Set()),
    i = bo(),
    a = n || !i,
    o = he(),
    s = N({ hasMounted: !1, hasAnimatedOnce: !1, isAnimating: !1, effect: e });
  s.current.effect = e;
  let c = e?.trigger ?? `onMount`,
    l = e?.target,
    u = e?.threshold;
  _(() => {
    if (!a || n) return;
    s.current.hasMounted = !0;
    function e() {
      let { effect: e } = s.current;
      if (
        !a ||
        !e ||
        (e?.repeat !== !0 && s.current.hasAnimatedOnce) ||
        (e?.type === `appear` && s.current.isAnimating)
      )
        return;
      Object.assign(s.current, { hasAnimatedOnce: !0, isAnimating: !0 });
      let t = e.type;
      switch (t) {
        case `appear`: {
          let { transition: t, startDelay: n, repeat: i, tokenization: a } = e,
            c = { current: void 0 };
          return (
            Z_(
              a,
              e.effect,
              r,
              t,
              n,
              i,
              o,
              () => {
                Object.assign(s.current, { isAnimating: !1 });
              },
              c
            ),
            () => c.current?.()
          );
        }
        default:
          H(t);
      }
    }
    switch (c) {
      case `onMount`:
        e();
        return;
      case `onInView`: {
        let n = t?.current;
        return n ? Ze(n, e, { amount: u ?? 0 }) : void 0;
      }
      case `onScrollTarget`: {
        let t = l?.ref?.current;
        return t
          ? Ze(t, e, {
              amount: u ?? 0,
              root: document,
              margin: l?.offset ? `${l.offset}px 0px 0px 0px` : void 0,
            })
          : void 0;
      }
      default:
        H(c);
    }
  }, [a, r, n, t, l, u, c]);
  let f = !!e,
    p = e ? K_(e) : void 0;
  return d(
    () => ({
      getTokenizer: () => {
        if ((r.clear(), !f)) return;
        let { hasMounted: e, hasAnimatedOnce: t, effect: i } = s.current,
          c = J_(a, n || X_(e, t, i), s.current.effect, o);
        return {
          text: (e) => G_(e, p, r, o, c),
          props: (e) => {
            if (i?.tokenization !== `element`) return;
            let t = V_();
            return (r.add(t), { ref: t, style: { ...e, ...c } });
          },
        };
      },
      play: () => {
        let { effect: e } = s.current;
        if (!e) return;
        let t = e.type;
        switch (t) {
          case `appear`: {
            let { transition: t, startDelay: n } = e;
            Z_(p, e.effect, r, t, n, !1, o);
            break;
          }
          default:
            H(t);
        }
      },
    }),
    [a, f, r, n, p]
  );
}
function X_(e, t, n) {
  return !(
    (e && n?.trigger === `onMount`) ||
    (t && !n?.repeat && (n?.trigger === `onInView` || n?.trigger === `onScrollTarget`))
  );
}
async function Z_(e = `character`, t, n, r, i = 0, a = !1, o, s, c) {
  let l = W_(t, o),
    u = new AbortController();
  switch ((c && (c.current = () => u.abort()), e)) {
    case `character`:
    case `element`:
    case `word`: {
      let e = await Q_(n, u);
      if (
        e === null ||
        (je(e, l, { ...r, restDelta: 0.001, delay: ce(r?.delay ?? 0, { startDelay: i }) }).then(
          () => s?.()
        ),
        !a || !c)
      )
        return;
      c.current = () => {
        let n = o ? { opacity: t.opacity } : t;
        je(e, n, { ...r, restDelta: 0.001, delay: ce(r?.delay ?? 0, { startDelay: i }) });
      };
      return;
    }
    case `line`: {
      try {
        for (let e of n) await H_(e, u);
      } catch {
        return;
      }
      let e;
      if (
        (R.read(() => {
          ((e = $_(n)),
            e.length !== 0 &&
              R.update(() => {
                let t = e.map((e, t) =>
                  je(e, l, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) })
                );
                Promise.all(t).then(() => s?.());
              }));
        }),
        !a || !c)
      )
        return;
      c.current = () => {
        if (e.length === 0) return;
        let n = o ? { opacity: t.opacity } : t;
        e.forEach((e, t) => {
          je(e, n, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) });
        });
      };
      return;
    }
    default:
      H(e);
  }
}
async function Q_(e, t) {
  if (e.size === 0) return null;
  let n = [];
  for (let r of e)
    try {
      let e = await H_(r, t);
      e && n.push(e);
    } catch {
      return null;
    }
  return n;
}
function $_(e) {
  let t = [],
    n = [],
    r = null;
  for (let i of e) {
    if (!i.current) continue;
    let e = i.current.offsetTop,
      a = i.current.offsetHeight;
    (!a || r === null || e === r ? n.push(i.current) : (t.push(n), (n = [i.current])),
      a && (r = e));
  }
  return (t.push(n), t);
}
function ev(e) {
  return e.type === c;
}
function tv(e) {
  return e.type === `br`;
}
function nv(e, t, n, r, i = {}, a, o = ev(e) ? -1 : 0) {
  let s = u.toArray(e.props.children);
  ot(n) || (s = s.slice(0, 1));
  let c = !0;
  s = s.map((e) => {
    if (((!S(e) || !tv(e)) && (c = !1), S(e))) return nv(e, t, n, r, i, a, o + 1);
    let s = ot(n) ? e : n;
    return z(s) && a ? a.text(s) : s;
  });
  let { "data-preset-tag": l, ...d } = e.props;
  if (z(e.type) || Xe(e.type)) {
    let n = $e(e.type) || e.type,
      f = l || n,
      p = z(f) ? t?.[f] : void 0;
    ((d.className = jl(`framer-text`, d.className, p)),
      a && o === 0 && !c && Object.assign(d, a.props(d.style)));
    let m = n === `h1` || n === `h2` || n === `h3` || n === `h4` || n === `h5` || n === `h6`,
      h = t?.anchor;
    if (m && h) {
      let e = rv(s, i);
      d.id = e;
      let t = jl(`framer-text`, h),
        n = A(`a`, { href: `#${e}`, className: t, children: s });
      ((d.style = { ...d.style, scrollMarginTop: r }), (s = [n]));
    }
    f === `ol` &&
      (d.style = { ...d.style, [jC]: av(d.start ?? 1, u.count(d.children), d.style?.[AC] ?? ``) });
  }
  return P(e, d, ...s);
}
function rv(e, t) {
  let n = ii(e.map(iv).join(``)),
    r = t[n] ?? 0;
  return (r > 0 && (n += `-${r}`), (t[n] = r + 1), n);
}
function iv(e) {
  return z(e) || rt(e)
    ? e.toString()
    : S(e)
      ? iv(e.props.children)
      : Array.isArray(e)
        ? e.map(iv).join(``)
        : ``;
}
function av(e, t, n) {
  return ws(Number(e) || 1, t, n);
}
function ov(e) {
  let t = (e * Math.PI) / 180,
    n = { x: -Math.sin(t) * 100, y: Math.cos(t) * 100 },
    r = va(n.x, n.y),
    i = WS(va(0.5, 0.5), r),
    a = Y.points({ x: 0, y: 0, width: 1, height: 1 }),
    o = a
      .map((e) => ({ point: e, distance: va.distance(r, e) }))
      .sort((e, t) => e.distance - t.distance),
    s = o[0]?.point,
    c = o[1]?.point;
  V(s && c, `linearGradientLine: Must have 2 closest points.`);
  let [l, u] = a.filter((e) => !va.isEqual(e, s) && !va.isEqual(e, c));
  V(l && u, `linearGradientLine: Must have 2 opposing points.`);
  let d = WS.intersection(i, WS(s, c)),
    f = WS.intersection(i, WS(l, u));
  return (V(d && f, `linearGradientLine: Must have a start and end point.`), WS(d, f));
}
function sv(e, t) {
  let n = ov(e.angle),
    r = ec(e),
    i = r[0]?.position ?? 0,
    a = r[r.length - 1]?.position ?? 1,
    o = WS.pointAtPercentDistance(n, i),
    s = WS.pointAtPercentDistance(n, a),
    c = re([i, a], [0, 1]);
  return {
    id: `id${t}g${lw.hash(e)}`,
    x1: o.x,
    y1: o.y,
    x2: s.x,
    y2: s.y,
    stops: r.map((t) => ({
      color: t.value,
      alpha: rw.getAlpha(t.value) * e.alpha,
      position: c(t.position),
    })),
  };
}
function cv(e, t) {
  return {
    id: `id${t}g${dw.hash(e)}`,
    widthFactor: e.widthFactor,
    heightFactor: e.heightFactor,
    centerAnchorX: e.centerAnchorX,
    centerAnchorY: e.centerAnchorY,
    stops: ec(e).map((t) => ({
      color: t.value,
      alpha: rw.getAlpha(t.value) * e.alpha,
      position: t.position,
    })),
  };
}
function lv(e) {
  if (!z(e) || e.charAt(e.length - 1) !== `%`) return !1;
  let t = e.slice(0, -1);
  return rt(parseFloat(t));
}
function uv(e) {
  let t = e.slice(0, -1),
    n = parseFloat(t);
  return rt(n) ? n : 50;
}
function dv(e) {
  return lv(e) ? uv(e) / 100 : e === `left` ? 0 : e === `right` ? 1 : 0.5;
}
function fv(e) {
  return lv(e) ? uv(e) / 100 : e === `top` ? 0 : e === `bottom` ? 1 : 0.5;
}
function pv(e, t, n, r) {
  if (((e = vx.get(e, `#09F`)), !US.isImageObject(e) || !e.pixelWidth || !e.pixelHeight)) return;
  let i = e.pixelWidth,
    a = e.pixelHeight,
    o,
    { fit: s } = e,
    c = 1,
    l = 1,
    u = 0,
    d = 0;
  if (s === `fill` || s === `fit` || s === `tile` || !s) {
    let n = 1,
      f = 1,
      p = i / a,
      m = t.height * p,
      h = t.width / p,
      g = m / t.width,
      _ = h / t.height;
    if (s === `tile`) {
      ((e.backgroundSize ??= 1),
        (c = Math.round(e.backgroundSize * (i / 2))),
        (l = Math.round(e.backgroundSize * (a / 2))));
      let n = t.x ?? 0,
        s = t.y ?? 0,
        f = 0,
        p = 0;
      (r && ((f = n), (p = s)),
        (u = (t.width - c) * dv(e.positionX) + f),
        (d = (t.height - l) * fv(e.positionY) + p),
        (o = `translate(${u + n}, ${d + s})`));
    } else
      ((s === `fill` || !s ? _ > g : _ < g)
        ? ((f = _), (d = (1 - _) * fv(e.positionY)))
        : ((n = g), (u = (1 - g) * dv(e.positionX))),
        (o = `translate(${u}, ${d}) scale(${n}, ${f})`));
  }
  return {
    id: `id${n}g-fillImage`,
    path: e.src ?? ``,
    transform: o,
    width: c,
    height: l,
    offsetX: u,
    offsetY: d,
  };
}
function mv(e) {
  return e.startsWith(`data:${VA}`);
}
function hv(e, t) {
  if (/^\w+:/u.test(e) && !mv(e)) return e;
  t = typeof t == `number` ? (t <= 512 ? 512 : t <= 1024 ? 1024 : t <= 2048 ? 2048 : 4096) : void 0;
  let n = J.current() === J.export;
  return FS.assetResolver(e, { pixelSize: t, isExport: n }) ?? ``;
}
function gv(e, t) {
  return (_(() => qA.subscribeToTemplate(e), [e]), qA.template(e, t));
}
function _v(e) {
  try {
    let t = F_(e).getElementsByTagName(`svg`)[0];
    if (!t) throw Error(`no svg element found`);
    return t;
  } catch {
    return;
  }
}
function vv(e, t) {
  bv(e, yv(t));
}
function yv(e) {
  return e.replace(/[^\w\-:.]|^[^a-z]+/gi, ``);
}
function bv(e, t) {
  (xv(e, t),
    Array.from(e.children).forEach((e) => {
      bv(e, t);
    }));
}
function xv(e, t) {
  e.getAttributeNames().forEach((n) => {
    let r = e.getAttribute(n);
    if (!r) return;
    if ((n === `id` && e.setAttribute(n, `${t}_${r}`), n === `href` || n === `xlink:href`)) {
      let [i, a] = r.split(`#`);
      if (i) return;
      e.setAttribute(n, `#${t}_${a}`);
      return;
    }
    let i = `url(#`;
    if (r.includes(i)) {
      let a = r.replace(i, `${i}${t}_`);
      e.setAttribute(n, a);
    }
  });
}
function Sv(e) {
  if (!e) return;
  let t = /(-?[\d.]+)([a-z%]*)/u.exec(e);
  if (!(t?.[1] === void 0 || t?.[2] === void 0) && !t[2]?.startsWith(`%`))
    return Math.round(parseFloat(t[1]) * (JA[t[2]] || 1));
}
function Cv(e) {
  let t = Sv(e.getAttribute(`width`)),
    n = Sv(e.getAttribute(`height`));
  if (!(typeof t != `number` || typeof n != `number`) && !(t <= 0 || n <= 0))
    return { width: t, height: n };
}
function wv(e) {
  return e.indexOf(`image`) >= 0;
}
function Tv(e) {
  return e.indexOf(`var(--`) >= 0;
}
function Ev(e) {
  return !!(
    e.borderRadius ||
    e.borderBottomLeftRadius ||
    e.borderBottomRightRadius ||
    e.borderTopLeftRadius ||
    e.borderTopRightRadius
  );
}
function Dv(e, t) {
  let n = e.current;
  if (!n) return;
  let r = t.providedWindow ?? K,
    i = n.firstElementChild;
  if (!i || !(i instanceof r.SVGSVGElement)) return;
  if (!i.getAttribute(`viewBox`)) {
    let e = qA.getViewBox(t.svg);
    e && i.setAttribute(`viewBox`, e);
  }
  let { withExternalLayout: a, parentSize: o } = t;
  if (!a && es(t) && o !== 1 && o !== 2) return;
  let { intrinsicWidth: s, intrinsicHeight: c, _constraints: l } = t;
  (i.viewBox?.baseVal?.width === 0 &&
    i.viewBox?.baseVal?.height === 0 &&
    U(s) &&
    U(c) &&
    i.setAttribute(`viewBox`, `0 0 ${s} ${c}`),
    l?.aspectRatio
      ? i.setAttribute(`preserveAspectRatio`, ``)
      : i.setAttribute(`preserveAspectRatio`, `none`),
    i.setAttribute(`width`, `100%`),
    i.setAttribute(`height`, `100%`));
}
function Ov({ height: e, width: t, children: n }) {
  let r = kv();
  if (!r || !n) return n;
  let { props: i } = r;
  return A(I.li, {
    ...i,
    style: { ...i.style, width: t ?? `fit-content`, height: e ?? `fit-content` },
    children: n,
  });
}
function kv() {
  try {
    return Ng();
  } catch {
    return;
  }
}
function Av(e) {
  return e > $A ? `lazy` : void 0;
}
function jv(e, t, n) {
  let r = Fv(t);
  (!n?.supportsExplicitInterCodegen &&
    !r.some((e) => e.explicitInter === !1) &&
    r.push({ explicitInter: !1, fonts: [] }),
    Object.assign(e, { fonts: r }));
}
function Mv(e) {
  return e ? (e.fonts ?? qi()) : qi();
}
function Nv(e) {
  return e.length === 0 ? [{ explicitInter: !1, fonts: [] }] : Fv(e);
}
function Pv(e) {
  return e.length === 0 ? [{ explicitInter: !1, fonts: [] }] : Fv(e);
}
function Fv(e) {
  let t = { explicitInter: !1, fonts: [] },
    n = [];
  for (let r of e)
    Iv(r)
      ? n.push({ explicitInter: r.explicitInter, fonts: r.fonts.map(Lv) })
      : t.fonts.push(Lv(r));
  return (t.fonts.length > 0 && n.push(t), n);
}
function Iv(e) {
  return tj in e;
}
function Lv(e) {
  let t = Rv(e) || zv(e) ? e : Bv(e);
  return zv(t) ? t : Vv(t);
}
function Rv(e) {
  return `source` in e;
}
function zv(e) {
  return `cssFamilyName` in e;
}
function Bv(e) {
  let t;
  return (
    (t = e.url.startsWith(`https://fonts.gstatic.com/s/`)
      ? `google`
      : e.url.startsWith(`https://framerusercontent.com/third-party-assets/fontshare/`)
        ? `fontshare`
        : `custom`),
    { ...e, source: t }
  );
}
function Vv(e) {
  let { family: t, ...n } = e,
    r = e.variationAxes && e.source !== `custom` ? `${t} ${ej}` : t;
  return { ...n, uiFamilyName: t, cssFamilyName: r };
}
function Hv(e, t) {
  let n = `${e}-start`;
  (performance.mark(n), t());
  let r = `${e}-end`;
  (performance.mark(r), performance.measure(e, n, r));
}
function Uv(e, t) {
  let n = gb({ batch: !0, priority: t.priority, signal: t.signal });
  return n ? n.then(e) : e();
}
async function Wv(e, t) {
  let n = [],
    r = !0;
  for (let i of e) {
    if (!r) {
      let e = gb({ batch: !0, priority: t.priority, signal: t.signal });
      e && (await e);
    }
    r = !1;
    try {
      let e = i();
      n.push(
        Promise.resolve(e).then(
          (e) => ({ status: `fulfilled`, value: e }),
          (e) => ({ status: `rejected`, reason: e })
        )
      );
    } catch (e) {
      n.push(Promise.resolve({ status: `rejected`, reason: e }));
    }
  }
  return Promise.all(n);
}
function Gv(e) {
  return e.loader;
}
function Kv(e, t, n) {
  let r = Gv(e);
  return r ? r.load(t, n) : Promise.resolve(void 0);
}
var qv,
  Jv,
  Yv,
  Xv,
  Zv,
  Qv,
  $v,
  ey,
  ty,
  ny,
  ry,
  iy,
  ay,
  oy,
  sy,
  cy,
  ly,
  uy,
  dy,
  fy,
  py,
  my,
  hy,
  gy,
  _y,
  vy,
  yy,
  by,
  xy,
  Sy,
  Cy,
  wy,
  Ty,
  Ey,
  Dy,
  Oy,
  ky,
  Ay,
  jy,
  My,
  Ny,
  Py,
  Fy,
  Iy,
  Ly,
  Ry,
  zy,
  K,
  By,
  Vy,
  Hy,
  Uy,
  Wy,
  Gy,
  Ky,
  qy,
  Jy,
  Yy,
  Xy,
  Zy,
  Qy,
  $y,
  eb,
  tb,
  nb,
  rb,
  ib,
  ab,
  ob,
  sb,
  cb,
  lb,
  ub,
  db,
  fb,
  pb,
  mb,
  hb,
  gb,
  _b,
  vb,
  yb,
  bb,
  xb,
  Sb,
  Cb,
  wb,
  Tb,
  Eb,
  Db,
  Ob,
  kb,
  Ab,
  jb,
  Mb,
  Nb,
  Pb,
  Fb,
  Ib,
  Lb,
  Rb,
  zb,
  Bb,
  Vb,
  Hb,
  Ub,
  Wb,
  Gb,
  Kb,
  qb,
  Jb,
  Yb,
  Xb,
  Zb,
  Qb,
  $b,
  ex,
  tx,
  nx,
  rx,
  ix,
  ax,
  ox,
  sx,
  cx,
  lx,
  ux,
  dx,
  fx,
  px,
  mx,
  hx,
  gx,
  _x,
  vx,
  yx,
  bx,
  xx,
  Sx,
  Cx,
  wx,
  Tx,
  Ex,
  Dx,
  Ox,
  kx,
  Ax,
  jx,
  Mx,
  Nx,
  Px,
  Fx,
  Ix,
  Lx,
  Rx,
  zx,
  Bx,
  Vx,
  Hx,
  Ux,
  Wx,
  Gx,
  q,
  Kx,
  qx,
  Jx,
  Yx,
  Xx,
  Zx,
  Qx,
  $x,
  eS,
  tS,
  nS,
  rS,
  iS,
  aS,
  oS,
  sS,
  cS,
  lS,
  uS,
  J,
  dS,
  fS,
  pS,
  mS,
  hS,
  gS,
  _S,
  vS,
  yS,
  bS,
  xS,
  SS,
  CS,
  wS,
  TS,
  ES,
  DS,
  OS,
  kS,
  AS,
  jS,
  MS,
  NS,
  PS,
  FS,
  IS,
  LS,
  RS,
  zS,
  BS,
  VS,
  HS,
  US,
  WS,
  Y,
  GS,
  KS,
  qS,
  JS,
  YS,
  XS,
  ZS,
  QS,
  $S,
  eC,
  tC,
  nC,
  rC,
  iC,
  aC,
  oC,
  sC,
  cC,
  lC,
  uC,
  dC,
  fC,
  pC,
  mC,
  X,
  hC,
  gC,
  _C,
  vC,
  Z,
  yC,
  bC,
  xC,
  SC,
  CC,
  wC,
  TC,
  EC,
  DC,
  OC,
  kC,
  AC,
  jC,
  MC,
  NC,
  PC,
  FC,
  IC,
  LC,
  RC,
  zC,
  BC,
  VC,
  HC,
  UC,
  WC,
  GC,
  KC,
  qC,
  JC,
  YC,
  XC,
  ZC,
  QC,
  $C,
  ew,
  tw,
  nw,
  rw,
  iw,
  aw,
  ow,
  sw,
  cw,
  lw,
  uw,
  dw,
  fw,
  pw,
  mw,
  hw,
  gw,
  _w,
  vw,
  yw,
  bw,
  xw,
  Sw,
  Cw,
  ww,
  Tw,
  Ew,
  Dw,
  Ow,
  kw,
  Aw,
  jw,
  Mw,
  Nw,
  Pw,
  Fw,
  Iw,
  Lw,
  Rw,
  zw,
  Bw,
  Vw,
  Hw,
  Uw,
  Ww,
  Gw,
  Kw,
  qw,
  Jw,
  Yw,
  Xw,
  Zw,
  Qw,
  $w,
  eT,
  tT,
  nT,
  rT,
  iT,
  aT,
  oT,
  sT,
  cT,
  lT,
  uT,
  dT,
  fT,
  pT,
  mT,
  hT,
  gT,
  _T,
  vT,
  yT,
  bT,
  xT,
  ST,
  CT,
  wT,
  TT,
  ET,
  DT,
  OT,
  kT,
  AT,
  jT,
  MT,
  NT,
  PT,
  FT,
  IT,
  LT,
  RT,
  zT,
  BT,
  VT,
  HT,
  UT,
  WT,
  GT,
  KT,
  qT,
  JT,
  YT,
  XT,
  ZT,
  QT,
  $T,
  eE,
  tE,
  nE,
  rE,
  iE,
  aE,
  oE,
  sE,
  cE,
  lE,
  uE,
  dE,
  fE,
  pE,
  mE,
  hE,
  gE,
  _E,
  vE,
  yE,
  bE,
  xE,
  SE,
  CE,
  wE,
  TE,
  EE,
  DE,
  OE,
  kE,
  AE,
  jE,
  ME,
  NE,
  PE,
  FE,
  IE,
  LE,
  RE,
  zE,
  BE,
  VE,
  HE,
  UE,
  WE,
  GE,
  KE,
  qE,
  JE,
  YE,
  XE,
  ZE,
  QE,
  $E,
  eD,
  tD,
  nD,
  rD,
  iD,
  aD,
  oD,
  sD,
  cD,
  lD,
  uD,
  dD,
  fD,
  pD,
  mD,
  hD,
  gD,
  _D,
  vD,
  yD,
  bD,
  xD,
  SD,
  CD,
  wD,
  TD,
  ED,
  DD,
  OD,
  kD,
  AD,
  jD,
  MD,
  ND,
  PD,
  FD,
  ID,
  LD,
  RD,
  zD,
  BD,
  VD,
  HD,
  UD,
  WD,
  GD,
  KD,
  qD,
  JD,
  YD,
  XD,
  ZD,
  QD,
  $D,
  eO,
  tO,
  nO,
  rO,
  iO,
  aO,
  oO,
  sO,
  cO,
  lO,
  uO,
  dO,
  fO,
  pO,
  Q,
  mO,
  hO,
  gO,
  _O,
  vO,
  $,
  yO,
  bO,
  xO,
  SO,
  CO,
  wO,
  TO,
  EO,
  DO,
  OO,
  kO,
  AO,
  jO,
  MO,
  NO,
  PO,
  FO,
  IO,
  LO,
  RO,
  zO,
  BO,
  VO,
  HO,
  UO,
  WO,
  GO,
  KO,
  qO,
  JO,
  YO,
  XO,
  ZO,
  QO,
  $O,
  ek,
  tk,
  nk,
  rk,
  ik,
  ak,
  ok,
  sk,
  ck,
  lk,
  uk,
  dk,
  fk,
  pk,
  mk,
  hk,
  gk,
  _k,
  vk,
  yk,
  bk,
  xk,
  Sk,
  Ck,
  wk,
  Tk,
  Ek,
  Dk,
  Ok,
  kk,
  Ak,
  jk,
  Mk,
  Nk,
  Pk,
  Fk,
  Ik,
  Lk,
  Rk,
  zk,
  Bk,
  Vk,
  Hk,
  Uk,
  Wk,
  Gk,
  Kk,
  qk,
  Jk,
  Yk,
  Xk,
  Zk,
  Qk,
  $k,
  eA,
  tA,
  nA,
  rA,
  iA,
  aA,
  oA,
  sA,
  cA,
  lA,
  uA,
  dA,
  fA,
  pA,
  mA,
  hA,
  gA,
  _A,
  vA,
  yA,
  bA,
  xA,
  SA,
  CA,
  wA,
  TA,
  EA,
  DA,
  OA,
  kA,
  AA,
  jA,
  MA,
  NA,
  PA,
  FA,
  IA,
  LA,
  RA,
  zA,
  BA,
  VA,
  HA,
  UA,
  WA,
  GA,
  KA,
  qA,
  JA,
  YA,
  XA,
  ZA,
  QA,
  $A,
  ej,
  tj,
  nj = e(() => {
    (h(),
      _e(),
      r(),
      v(),
      O(),
      (qv = He({
        "../../../node_modules/eventemitter3/index.js"(e, t) {
          var n = Object.prototype.hasOwnProperty,
            r = `~`;
          function i() {}
          Object.create && ((i.prototype = Object.create(null)), new i().__proto__ || (r = !1));
          function a(e, t, n) {
            ((this.fn = e), (this.context = t), (this.once = n || !1));
          }
          function o(e, t, n, i, o) {
            if (typeof n != `function`) throw TypeError(`The listener must be a function`);
            var s = new a(n, i || e, o),
              c = r ? r + t : t;
            return (
              e._events[c]
                ? e._events[c].fn
                  ? (e._events[c] = [e._events[c], s])
                  : e._events[c].push(s)
                : ((e._events[c] = s), e._eventsCount++),
              e
            );
          }
          function s(e, t) {
            --e._eventsCount === 0 ? (e._events = new i()) : delete e._events[t];
          }
          function c() {
            ((this._events = new i()), (this._eventsCount = 0));
          }
          ((c.prototype.eventNames = function () {
            var e = [],
              t,
              i;
            if (this._eventsCount === 0) return e;
            for (i in (t = this._events)) n.call(t, i) && e.push(r ? i.slice(1) : i);
            return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
          }),
            (c.prototype.listeners = function (e) {
              var t = r ? r + e : e,
                n = this._events[t];
              if (!n) return [];
              if (n.fn) return [n.fn];
              for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
              return o;
            }),
            (c.prototype.listenerCount = function (e) {
              var t = r ? r + e : e,
                n = this._events[t];
              return n ? (n.fn ? 1 : n.length) : 0;
            }),
            (c.prototype.emit = function (e, t, n, i, a, o) {
              var s = r ? r + e : e;
              if (!this._events[s]) return !1;
              var c = this._events[s],
                l = arguments.length,
                u,
                d;
              if (c.fn) {
                switch ((c.once && this.removeListener(e, c.fn, void 0, !0), l)) {
                  case 1:
                    return (c.fn.call(c.context), !0);
                  case 2:
                    return (c.fn.call(c.context, t), !0);
                  case 3:
                    return (c.fn.call(c.context, t, n), !0);
                  case 4:
                    return (c.fn.call(c.context, t, n, i), !0);
                  case 5:
                    return (c.fn.call(c.context, t, n, i, a), !0);
                  case 6:
                    return (c.fn.call(c.context, t, n, i, a, o), !0);
                }
                for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
                c.fn.apply(c.context, u);
              } else {
                var f = c.length,
                  p;
                for (d = 0; d < f; d++)
                  switch ((c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l)) {
                    case 1:
                      c[d].fn.call(c[d].context);
                      break;
                    case 2:
                      c[d].fn.call(c[d].context, t);
                      break;
                    case 3:
                      c[d].fn.call(c[d].context, t, n);
                      break;
                    case 4:
                      c[d].fn.call(c[d].context, t, n, i);
                      break;
                    default:
                      if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
                      c[d].fn.apply(c[d].context, u);
                  }
              }
              return !0;
            }),
            (c.prototype.on = function (e, t, n) {
              return o(this, e, t, n, !1);
            }),
            (c.prototype.once = function (e, t, n) {
              return o(this, e, t, n, !0);
            }),
            (c.prototype.removeListener = function (e, t, n, i) {
              var a = r ? r + e : e;
              if (!this._events[a]) return this;
              if (!t) return (s(this, a), this);
              var o = this._events[a];
              if (o.fn) o.fn === t && (!i || o.once) && (!n || o.context === n) && s(this, a);
              else {
                for (var c = 0, l = [], u = o.length; c < u; c++)
                  (o[c].fn !== t || (i && !o[c].once) || (n && o[c].context !== n)) && l.push(o[c]);
                l.length ? (this._events[a] = l.length === 1 ? l[0] : l) : s(this, a);
              }
              return this;
            }),
            (c.prototype.removeAllListeners = function (e) {
              var t;
              return (
                e
                  ? ((t = r ? r + e : e), this._events[t] && s(this, t))
                  : ((this._events = new i()), (this._eventsCount = 0)),
                this
              );
            }),
            (c.prototype.off = c.prototype.removeListener),
            (c.prototype.addListener = c.prototype.on),
            (c.prefixed = r),
            (c.EventEmitter = c),
            t !== void 0 && (t.exports = c));
        },
      })),
      (Jv = He({
        "../../../node_modules/hoist-non-react-statics/node_modules/react-is/cjs/react-is.production.min.js"(
          e
        ) {
          var t = typeof Symbol == `function` && Symbol.for,
            n = t ? Symbol.for(`react.element`) : 60103,
            r = t ? Symbol.for(`react.portal`) : 60106,
            i = t ? Symbol.for(`react.fragment`) : 60107,
            a = t ? Symbol.for(`react.strict_mode`) : 60108,
            o = t ? Symbol.for(`react.profiler`) : 60114,
            s = t ? Symbol.for(`react.provider`) : 60109,
            c = t ? Symbol.for(`react.context`) : 60110,
            l = t ? Symbol.for(`react.async_mode`) : 60111,
            u = t ? Symbol.for(`react.concurrent_mode`) : 60111,
            d = t ? Symbol.for(`react.forward_ref`) : 60112,
            f = t ? Symbol.for(`react.suspense`) : 60113,
            p = t ? Symbol.for(`react.suspense_list`) : 60120,
            m = t ? Symbol.for(`react.memo`) : 60115,
            h = t ? Symbol.for(`react.lazy`) : 60116,
            g = t ? Symbol.for(`react.block`) : 60121,
            _ = t ? Symbol.for(`react.fundamental`) : 60117,
            v = t ? Symbol.for(`react.responder`) : 60118,
            y = t ? Symbol.for(`react.scope`) : 60119;
          function b(e) {
            if (typeof e == `object` && e) {
              var t = e.$$typeof;
              switch (t) {
                case n:
                  switch (((e = e.type), e)) {
                    case l:
                    case u:
                    case i:
                    case o:
                    case a:
                    case f:
                      return e;
                    default:
                      switch (((e &&= e.$$typeof), e)) {
                        case c:
                        case d:
                        case h:
                        case m:
                        case s:
                          return e;
                        default:
                          return t;
                      }
                  }
                case r:
                  return t;
              }
            }
          }
          function x(e) {
            return b(e) === u;
          }
          ((e.AsyncMode = l),
            (e.ConcurrentMode = u),
            (e.ContextConsumer = c),
            (e.ContextProvider = s),
            (e.Element = n),
            (e.ForwardRef = d),
            (e.Fragment = i),
            (e.Lazy = h),
            (e.Memo = m),
            (e.Portal = r),
            (e.Profiler = o),
            (e.StrictMode = a),
            (e.Suspense = f),
            (e.isAsyncMode = function (e) {
              return x(e) || b(e) === l;
            }),
            (e.isConcurrentMode = x),
            (e.isContextConsumer = function (e) {
              return b(e) === c;
            }),
            (e.isContextProvider = function (e) {
              return b(e) === s;
            }),
            (e.isElement = function (e) {
              return typeof e == `object` && !!e && e.$$typeof === n;
            }),
            (e.isForwardRef = function (e) {
              return b(e) === d;
            }),
            (e.isFragment = function (e) {
              return b(e) === i;
            }),
            (e.isLazy = function (e) {
              return b(e) === h;
            }),
            (e.isMemo = function (e) {
              return b(e) === m;
            }),
            (e.isPortal = function (e) {
              return b(e) === r;
            }),
            (e.isProfiler = function (e) {
              return b(e) === o;
            }),
            (e.isStrictMode = function (e) {
              return b(e) === a;
            }),
            (e.isSuspense = function (e) {
              return b(e) === f;
            }),
            (e.isValidElementType = function (e) {
              return (
                typeof e == `string` ||
                typeof e == `function` ||
                e === i ||
                e === u ||
                e === o ||
                e === a ||
                e === f ||
                e === p ||
                (typeof e == `object` &&
                  !!e &&
                  (e.$$typeof === h ||
                    e.$$typeof === m ||
                    e.$$typeof === s ||
                    e.$$typeof === c ||
                    e.$$typeof === d ||
                    e.$$typeof === _ ||
                    e.$$typeof === v ||
                    e.$$typeof === y ||
                    e.$$typeof === g))
              );
            }),
            (e.typeOf = b));
        },
      })),
      (Yv = He({
        "../../../node_modules/hoist-non-react-statics/node_modules/react-is/index.js"(e, t) {
          t.exports = Jv();
        },
      })),
      He({
        "../../../node_modules/hoist-non-react-statics/dist/hoist-non-react-statics.cjs.js"(e, t) {
          var n = Yv(),
            r = {
              childContextTypes: !0,
              contextType: !0,
              contextTypes: !0,
              defaultProps: !0,
              displayName: !0,
              getDefaultProps: !0,
              getDerivedStateFromError: !0,
              getDerivedStateFromProps: !0,
              mixins: !0,
              propTypes: !0,
              type: !0,
            },
            i = {
              name: !0,
              length: !0,
              prototype: !0,
              caller: !0,
              callee: !0,
              arguments: !0,
              arity: !0,
            },
            a = { $$typeof: !0, render: !0, defaultProps: !0, displayName: !0, propTypes: !0 },
            o = {
              $$typeof: !0,
              compare: !0,
              defaultProps: !0,
              displayName: !0,
              propTypes: !0,
              type: !0,
            },
            s = {};
          ((s[n.ForwardRef] = a), (s[n.Memo] = o));
          function c(e) {
            return n.isMemo(e) ? o : s[e.$$typeof] || r;
          }
          var l = Object.defineProperty,
            u = Object.getOwnPropertyNames,
            d = Object.getOwnPropertySymbols,
            f = Object.getOwnPropertyDescriptor,
            p = Object.getPrototypeOf,
            m = Object.prototype;
          function h(e, t, n) {
            if (typeof t != `string`) {
              if (m) {
                var r = p(t);
                r && r !== m && h(e, r, n);
              }
              var a = u(t);
              d && (a = a.concat(d(t)));
              for (var o = c(e), s = c(t), g = 0; g < a.length; ++g) {
                var _ = a[g];
                if (!i[_] && !(n && n[_]) && !(s && s[_]) && !(o && o[_])) {
                  var v = f(t, _);
                  try {
                    l(e, _, v);
                  } catch {}
                }
              }
            }
            return e;
          }
          t.exports = h;
        },
      }),
      He({
        "../../../node_modules/fontfaceobserver/fontfaceobserver.standalone.js"(e, t) {
          (function () {
            function e(e, t) {
              document.addEventListener
                ? e.addEventListener(`scroll`, t, !1)
                : e.attachEvent(`scroll`, t);
            }
            function n(e) {
              document.body
                ? e()
                : document.addEventListener
                  ? document.addEventListener(`DOMContentLoaded`, function t() {
                      (document.removeEventListener(`DOMContentLoaded`, t), e());
                    })
                  : document.attachEvent(`onreadystatechange`, function t() {
                      (document.readyState == `interactive` || document.readyState == `complete`) &&
                        (document.detachEvent(`onreadystatechange`, t), e());
                    });
            }
            function r(e) {
              ((this.g = document.createElement(`div`)),
                this.g.setAttribute(`aria-hidden`, `true`),
                this.g.appendChild(document.createTextNode(e)),
                (this.h = document.createElement(`span`)),
                (this.i = document.createElement(`span`)),
                (this.m = document.createElement(`span`)),
                (this.j = document.createElement(`span`)),
                (this.l = -1),
                (this.h.style.cssText = `max-width:none;display:inline-block;position:absolute;height:100%;width:100%;overflow:scroll;font-size:16px;`),
                (this.i.style.cssText = `max-width:none;display:inline-block;position:absolute;height:100%;width:100%;overflow:scroll;font-size:16px;`),
                (this.j.style.cssText = `max-width:none;display:inline-block;position:absolute;height:100%;width:100%;overflow:scroll;font-size:16px;`),
                (this.m.style.cssText = `display:inline-block;width:200%;height:200%;font-size:16px;max-width:none;`),
                this.h.appendChild(this.m),
                this.i.appendChild(this.j),
                this.g.appendChild(this.h),
                this.g.appendChild(this.i));
            }
            function i(e, t) {
              e.g.style.cssText =
                `max-width:none;min-width:20px;min-height:20px;display:inline-block;overflow:hidden;position:absolute;width:auto;margin:0;padding:0;top:-999px;white-space:nowrap;font-synthesis:none;font:` +
                t +
                `;`;
            }
            function a(e) {
              var t = e.g.offsetWidth,
                n = t + 100;
              return (
                (e.j.style.width = n + `px`),
                (e.i.scrollLeft = n),
                (e.h.scrollLeft = e.h.scrollWidth + 100),
                e.l === t ? !1 : ((e.l = t), !0)
              );
            }
            function o(t, n) {
              function r() {
                var e = i;
                a(e) && e.g.parentNode !== null && n(e.l);
              }
              var i = t;
              (e(t.h, r), e(t.i, r), a(t));
            }
            function s(e, t, n) {
              ((t ||= {}),
                (n ||= m),
                (this.family = e),
                (this.style = t.style || `normal`),
                (this.weight = t.weight || `normal`),
                (this.stretch = t.stretch || `normal`),
                (this.context = n));
            }
            var c = null,
              l = null,
              u = null,
              d = null;
            function f(e) {
              return (
                l === null &&
                  (p(e) && /Apple/.test(m.navigator.vendor)
                    ? ((e = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/.exec(
                        m.navigator.userAgent
                      )),
                      (l = !!e && 603 > parseInt(e[1], 10)))
                    : (l = !1)),
                l
              );
            }
            function p(e) {
              return (d === null && (d = !!e.document.fonts), d);
            }
            function h(e, t) {
              var n = e.style,
                r = e.weight;
              if (u === null) {
                var i = document.createElement(`div`);
                try {
                  i.style.font = `condensed 100px sans-serif`;
                } catch {}
                u = i.style.font !== ``;
              }
              return [n, r, u ? e.stretch : ``, `100px`, t].join(` `);
            }
            ((s.prototype.load = function (e, t) {
              var a = this,
                s = e || `BESbswy`,
                l = 0,
                u = t || 3e3,
                d = new Date().getTime();
              return new Promise(function (e, t) {
                if (p(a.context) && !f(a.context)) {
                  var g = new Promise(function (e, t) {
                      function n() {
                        new Date().getTime() - d >= u
                          ? t(Error(`` + u + `ms timeout exceeded`))
                          : a.context.document.fonts
                              .load(h(a, `"` + a.family + `"`), s)
                              .then(function (t) {
                                1 <= t.length ? e() : setTimeout(n, 25);
                              }, t);
                      }
                      n();
                    }),
                    _ = new Promise(function (e, t) {
                      l = setTimeout(function () {
                        t(Error(`` + u + `ms timeout exceeded`));
                      }, u);
                    });
                  Promise.race([_, g]).then(function () {
                    (clearTimeout(l), e(a));
                  }, t);
                } else
                  n(function () {
                    function n() {
                      var t;
                      ((t = (v != -1 && y != -1) || (v != -1 && b != -1) || (y != -1 && b != -1)) &&
                        ((t = v != y && v != b && y != b) ||
                          (c === null &&
                            ((t = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(
                              m.navigator.userAgent
                            )),
                            (c =
                              !!t &&
                              (536 > parseInt(t[1], 10) ||
                                (parseInt(t[1], 10) === 536 && 11 >= parseInt(t[2], 10))))),
                          (t =
                            c &&
                            ((v == x && y == x && b == x) ||
                              (v == S && y == S && b == S) ||
                              (v == C && y == C && b == C)))),
                        (t = !t)),
                        t &&
                          (w.parentNode !== null && w.parentNode.removeChild(w),
                          clearTimeout(l),
                          e(a)));
                    }
                    function f() {
                      if (new Date().getTime() - d >= u)
                        (w.parentNode !== null && w.parentNode.removeChild(w),
                          t(Error(`` + u + `ms timeout exceeded`)));
                      else {
                        var e = a.context.document.hidden;
                        ((!0 === e || e === void 0) &&
                          ((v = p.g.offsetWidth),
                          (y = g.g.offsetWidth),
                          (b = _.g.offsetWidth),
                          n()),
                          (l = setTimeout(f, 50)));
                      }
                    }
                    var p = new r(s),
                      g = new r(s),
                      _ = new r(s),
                      v = -1,
                      y = -1,
                      b = -1,
                      x = -1,
                      S = -1,
                      C = -1,
                      w = document.createElement(`div`);
                    ((w.dir = `ltr`),
                      i(p, h(a, `sans-serif`)),
                      i(g, h(a, `serif`)),
                      i(_, h(a, `monospace`)),
                      w.appendChild(p.g),
                      w.appendChild(g.g),
                      w.appendChild(_.g),
                      a.context.document.body.appendChild(w),
                      (x = p.g.offsetWidth),
                      (S = g.g.offsetWidth),
                      (C = _.g.offsetWidth),
                      f(),
                      o(p, function (e) {
                        ((v = e), n());
                      }),
                      i(p, h(a, `"` + a.family + `",sans-serif`)),
                      o(g, function (e) {
                        ((y = e), n());
                      }),
                      i(g, h(a, `"` + a.family + `",serif`)),
                      o(_, function (e) {
                        ((b = e), n());
                      }),
                      i(_, h(a, `"` + a.family + `",monospace`)));
                  });
              });
            }),
              typeof t == `object`
                ? (t.exports = s)
                : ((m.FontFaceObserver = s),
                  (m.FontFaceObserver.prototype.load = s.prototype.load)));
          })();
        },
      }),
      (Xv = () => {}),
      (Zv = m !== void 0),
      (Qv =
        Zv &&
        (o.webdriver || /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(o.userAgent))),
      ($v = Zv && typeof m.requestIdleCallback == `function`),
      (ey = $v ? m.requestIdleCallback : setTimeout),
      (ty = () => Xv),
      (ny = () => !0),
      (ry = () => !1),
      (iy = new Map()),
      (ay = new Map()),
      (oy = new Set()),
      (sy = `:`),
      (cy = Zv ? void 0 : new Set()),
      (ly = `preload`),
      (uy = Object.keys),
      (dy = `equals`),
      (fy = f.createContext({})),
      (py = f.createContext({})),
      (my = []),
      (hy = `default`),
      (gy = { Pending: `pending`, Fulfilled: `fulfilled`, Rejected: `rejected` }),
      (_y = class e {
        constructor(e, t) {
          ((this.resolver = e), (this.cacheHash = t), t !== void 0 && gt(t, e));
        }
        resolver;
        cacheHash;
        static is(t) {
          return t instanceof e;
        }
        promiseState = gy.Pending;
        preloadPromise;
        value;
        reason;
        get status() {
          return (this.preload(), this.state);
        }
        get state() {
          return this.promiseState;
        }
        then(e, t) {
          return this.promiseState === gy.Fulfilled
            ? Promise.resolve(this.value).then(e, t)
            : this.promiseState === gy.Rejected
              ? Promise.reject(this.reason).then(e, t)
              : this.readAsync().then(e, t);
        }
        preload() {
          if (this.promiseState !== gy.Pending) return;
          if (this.preloadPromise) return this.preloadPromise;
          this.cacheHash !== void 0 && cy !== void 0 && cy.add(this.cacheHash);
          let e = (e) => {
              ((this.promiseState = gy.Fulfilled), (this.value = e));
            },
            t = (e) => {
              ((this.promiseState = gy.Rejected), (this.reason = e));
            },
            n;
          try {
            n = this.cacheHash && iy.has(this.cacheHash) ? iy.get(this.cacheHash) : this.resolver();
          } catch (e) {
            t(e);
            return;
          }
          if (!ft(n)) {
            e(n);
            return;
          }
          let r = n.then(e, t);
          return ((this.preloadPromise = r), r);
        }
        read = () => {
          if (this.promiseState === gy.Fulfilled) return this.value;
          throw this.promiseState === gy.Rejected
            ? this.reason
            : Error(`Need to call preload() before read()`);
        };
        async readAsync() {
          return this.readMaybeAsync();
        }
        readMaybeAsync() {
          let e = this.preload();
          return e ? e.then(this.read) : this.read();
        }
        use() {
          let e = this.preload();
          if (e) throw e;
          return this.read();
        }
      }),
      (vy = -1),
      (yy = -2),
      (by = -3),
      (xy = -4),
      (Sy = -5),
      (Cy = -6),
      (wy = -7),
      (Ty = 2 ** 32 - 1),
      (Ey = Ty - 1),
      (Dy = class extends Error {
        constructor(e, t, n, r) {
          (super(e),
            (this.name = `DevalueError`),
            (this.path = t.join(``)),
            (this.value = n),
            (this.root = r));
        }
      }),
      (Oy = Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`)),
      (ky = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/),
      (Ay = typeof Uint8Array.fromBase64 == `function`),
      (jy = typeof process == `object` && process.versions?.node !== void 0),
      (My = Ay ? rn : jy ? on : cn),
      (Ny = Ay ? an : jy ? sn : ln),
      (Py = Object.freeze({ kind: `not-plain` })),
      (Fy = Object.freeze({ kind: `symbol-keys` })),
      (Iy = Object.freeze({
        identify: (e) => e,
        typeOf: (e) => (e === null ? `null` : typeof e),
        toPrimitive: (e) => e,
        tagOf: (e) => Kt(e),
        isThenable: (e) => typeof e.then == `function`,
        toPromise: (e) => Promise.resolve(e),
        unbox: (e) => e.valueOf(),
        toISOString: (e) => (isNaN(e.getDate()) ? `` : e.toISOString()),
        toStringValue: (e) => e.toString(),
        regExpInfo: (e) => ({ source: e.source, flags: e.flags }),
        valuesOf: (e) => e,
        entriesOf: (e) => e,
        viewInfo: (e) => (
          qt(e) && (e = new Uint8Array(e)),
          {
            buffer: e.buffer,
            byteOffset: e.byteOffset,
            byteLength: e.byteLength,
            length: e.length,
            bufferByteLength: e.buffer.byteLength,
          }
        ),
        toArrayBuffer: (e) => e,
        lengthOf: (e) => e.length,
        hasOwn: (e, t) => Object.hasOwn(e, t),
        indicesOf: (e) => nn(e),
        shapeOf: (e) =>
          Gt(e)
            ? Xt(e).length > 0
              ? Fy
              : {
                  kind: Object.getPrototypeOf(e) === null ? `null-proto` : `plain`,
                  keys: Object.keys(e),
                }
            : Py,
        get: (e, t) => e[t],
      })),
      (Ly = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, `byteLength`).get),
      (Ry =
        typeof SharedArrayBuffer > `u`
          ? void 0
          : Object.getOwnPropertyDescriptor(SharedArrayBuffer.prototype, `byteLength`).get),
      (zy = Object.freeze({
        fromPrimitive: (e) => e,
        fromISOString: (e) => new Date(e),
        fromStringValue: (e, t) =>
          e === `URL`
            ? new URL(t)
            : e === `URLSearchParams`
              ? new URLSearchParams(t)
              : Temporal[e.slice(9)].from(t),
        fromArrayBuffer: (e) => e,
        fromRegExpInfo: (e, t) => new RegExp(e, t),
        fromViewInfo: (e, t, n, r) => {
          try {
            Ly.call(t);
          } catch (e) {
            if (!Ry) throw e;
            Ry.call(t);
          }
          let i = globalThis[e];
          return n === void 0 ? new i(t) : new i(t, n, r);
        },
        box: (e) => Object(e),
        createArray: (e) => Array(e),
        createSparseArray: (e) => {
          let t = [];
          return ((t[Ey] = void 0), delete t[Ey], (t.length = e), t);
        },
        createObject: () => ({}),
        createNullPrototypeObject: () => Object.create(null),
        createSet: () => new Set(),
        createMap: () => new Map(),
        set: (e, t, n) => {
          e[t] = n;
        },
        addValue: (e, t) => {
          e.add(t);
        },
        addEntry: (e, t, n) => {
          e.set(t, n);
        },
      })),
      (K = Zv
        ? m
        : {
            addEventListener: () => {},
            removeEventListener: () => {},
            dispatchEvent: () => !1,
            ResizeObserver: void 0,
            onpointerdown: !1,
            onpointermove: !1,
            onpointerup: !1,
            ontouchstart: !1,
            ontouchmove: !1,
            ontouchend: !1,
            onmousedown: !1,
            onmousemove: !1,
            onmouseup: !1,
            devicePixelRatio: 1,
            scrollX: 0,
            scrollY: 0,
            location: { hash: ``, hostname: ``, href: ``, origin: ``, pathname: ``, search: `` },
            document: { baseURI: ``, cookie: ``, referrer: null },
            setTimeout: () => 0,
            clearTimeout: () => {},
            setInterval: () => 0,
            clearInterval: () => {},
            requestAnimationFrame: () => 0,
            cancelAnimationFrame: () => {},
            requestIdleCallback: () => 0,
            getSelection: () => null,
            matchMedia: (e) => ({
              matches: !1,
              media: e,
              onchange: () => {},
              addEventListener: () => {},
              removeEventListener: () => {},
              addListener: () => {},
              removeListener: () => {},
              dispatchEvent: () => !1,
            }),
            innerHeight: 0,
            innerWidth: 0,
            SVGSVGElement: {},
            open: function (e, t, n) {},
            __framer_events: [],
          }),
      (By = 2),
      (Vy = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u),
      (Hy = { QueryCache: 0, CollectionUtilsCache: 1 }),
      (Wy = class {
        payload = vn();
        isEmpty = !0;
        set(e, t, n) {
          (this.payload[e].set(t, n), (this.isEmpty = !1));
        }
        has(e, t) {
          return this.payload[e].has(t);
        }
        get(e, t) {
          return this.payload[e].get(t);
        }
        toString() {
          if (!this.isEmpty)
            try {
              return pn(this.payload);
            } catch (e) {
              console.error(`Failed to serialize handover data.`, e);
              return;
            }
        }
        clear() {
          for (let e of Object.values(this.payload)) e.clear();
          this.isEmpty = !0;
        }
      }),
      (Gy = Zv ? void 0 : new Wy()),
      (Ky = Hy.CollectionUtilsCache),
      (qy = new WeakMap()),
      (Jy = y(void 0)),
      (Yy = class {
        constructor(e, t) {
          ((this.collectionId = t),
            (this.module = new _y(async () => {
              try {
                let t = await e();
                return (V(t, `Couldn't find CollectionUtils`), t);
              } catch (e) {
                console.error(mt(`Failed to import collection module.`, e));
                return;
              }
            })));
        }
        collectionId;
        module;
        cacheMap = new Map();
        callUtilsMethod(e, t, n) {
          let r = Cn(n),
            i = wn(e, this.collectionId, r, t);
          if (this.cacheMap.has(i)) {
            let e = this.cacheMap.get(i)?.readMaybeAsync();
            if (Gy !== void 0) {
              if (ft(e)) return e.then((e) => (Gy.set(Ky, i, e), e));
              Gy.set(Ky, i, e);
            }
            return e;
          }
          if (xn(Ky, i)) {
            let e = Sn(Ky, i);
            return (this.cacheMap.set(i, new _y(() => e)), e);
          }
          let a = this.module.readMaybeAsync(),
            o = ft(a),
            s;
          try {
            s = o ? a.then((r) => r?.[e]?.(t, n)) : a?.[e]?.(t, n);
          } catch (e) {
            (console.error(mt(`Failed to call CollectionUtils method.`, e)), (s = void 0));
          }
          if (s === void 0) {
            (Gy !== void 0 && Gy.set(Ky, i, s), this.cacheMap.set(i, s));
            return;
          }
          let c = new _y(async () => {
            try {
              let e = ft(s) ? await s : s;
              return (Gy !== void 0 && Gy.set(Ky, i, e), e);
            } catch (e) {
              console.error(mt(`Failed to call CollectionUtils method.`, e));
              return;
            }
          });
          return (this.cacheMap.set(i, c), c.readMaybeAsync());
        }
        getSlugByRecordId(e, t) {
          return this.callUtilsMethod(`getSlugByRecordId`, e, t);
        }
        getRecordIdBySlug(e, t) {
          return this.callUtilsMethod(`getRecordIdBySlug`, e, t);
        }
        getContentLocaleIdByRecordId(e, t) {
          return this.callUtilsMethod(`getContentLocaleIdByRecordId`, e, t);
        }
      }),
      (Xy = /Mac/u),
      (Zy = /iPhone|iPod|iPad/iu),
      (Qy = /MacIntel/iu),
      ($y = /Edg\//u),
      (eb = /Chrome/u),
      (tb = /Google Inc/u),
      (nb = /Safari/u),
      (rb = /Apple Computer/u),
      (ib = /Firefox\/\d+\.\d+$/u),
      (ab = /Version\/([\d.]+)/u),
      (ob = /FramerX/u),
      (sb = /tablet|iPad|Nexus 9/iu),
      (cb = /mobi/iu),
      (lb = 1e3 / 60),
      (ub = 1e3 / 25),
      (db = 500),
      (fb = { background: 0, "user-visible": 1, "user-blocking": 2 }),
      (pb = Promise.resolve()),
      (mb = 100),
      (hb = (e) => {
        R.read(e, !1, !0);
      }),
      (gb = Xn(hb)),
      (_b = `framer_variant`),
      (vb = RegExp(`:([a-z]\\w*)`, `gi`)),
      (yb = async () => {}),
      (bb = { contentLocale: null, activeLocale: null, locales: [], setLocale: yb }),
      (xb = (() => {
        let e = f.createContext(bb);
        return ((e.displayName = `LocaleInfoContext`), e);
      })()),
      (Sb = (() => {
        let e = f.createContext(`ltr`);
        return ((e.displayName = `LayoutDirectionContext`), e);
      })()),
      (Cb = !Qv),
      (wb = !1),
      (Tb = f.createContext({ global: void 0, routes: {} })),
      (Eb = 10),
      (Db = 1e4),
      (Ob = (e) => `--view-transition-${e}`),
      (kb = {
        makeKeyframe: (e, t, n) => {
          let r = 0;
          return (
            ((n === `exit` && e.angularDirection === `clockwise` && t === `start`) ||
              (n === `exit` && e.angularDirection === `counter-clockwise` && t === `end`) ||
              (n === `enter` && e.angularDirection === `counter-clockwise` && t === `start`) ||
              (n === `enter` && e.angularDirection === `clockwise` && t === `end`)) &&
              (r = (e.sweepAngle / 360) * 100),
            `${Ob(`conic-offset`)}: ${r}%;`
          );
        },
        makeStyles: (e, t) => {
          let n = `var(${Ob(`conic-offset`)})`,
            r =
              (t === `exit` && e.angularDirection === `clockwise`) ||
              (t === `enter` && e.angularDirection === `counter-clockwise`),
            i = r ? `transparent` : `black`,
            a = r ? `black` : `transparent`,
            o = `conic-gradient(from `;
          return (
            (o += `${e.angle}deg at ${e.x} ${e.y}, `),
            (o += `${i} 0%, ${i} ${n}, `),
            (o += `${a} ${n}, ${a} 100%)`),
            `mask-image: ${o}; -webkit-mask-image: ${o};`
          );
        },
        makePropertyRules: () => `
        @property ${Ob(`conic-offset`)} {
            syntax: '<percentage>';
            initial-value: 0%;
            inherits: false;
        }
    `,
      }),
      (Ab = {
        circle: {
          makeKeyframe: (e, t) => `${Ob(`circle-progress`)}: ${t === `start` ? 0 : 1};`,
          makeStyles: (e) => {
            let t = `calc(100% * ${`var(${Ob(`circle-progress`)})`})`,
              n = `radial-gradient(circle ${xr(e)}px at ${e.x} ${e.y}, black ${t}, transparent ${t})`;
            return `mask-image: ${n}; -webkit-mask-image: ${n};`;
          },
          makePropertyRules: () => `
        @property ${Ob(`circle-progress`)} {
            syntax: '<number>';
            initial-value: 0;
            inherits: false;
        }
    `,
        },
        conic: kb,
        inset: {
          makeKeyframe: (e, t) =>
            t === `start`
              ? `clip-path: inset(${e.y} ${br(e.x)} ${br(e.y)} ${e.x} round ${e.round}px);`
              : `clip-path: inset(0 round 0);`,
        },
        blinds: {
          makeKeyframe: (e, t, n) => {
            let [, r] = vr(e.width),
              i = `0${r}`;
            return (
              ((t === `start` && n === `exit`) || (t === `end` && n === `enter`)) && (i = e.width),
              `${Ob(`blinds-width`)}: ${i};`
            );
          },
          makeStyles: (e, t) => {
            let n = `var(${Ob(`blinds-width`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `repeating-linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} 0px, ${r} ${n}, `),
              (a += `${i} ${n}, ${i} ${e.width})`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${Ob(`blinds-width`)} {
                syntax: '<length-percentage>';
                initial-value: 0px;
                inherits: false;
            }
        `,
        },
        wipe: {
          makeKeyframe: (e, t, n) => {
            let r = +((t === `start` && n === `exit`) || (t === `end` && n === `enter`));
            return `${Ob(`wipe-offset`)}: ${r};`;
          },
          makeStyles: (e, t) => {
            let n = `var(${Ob(`wipe-offset`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} calc(calc(0% - ${e.width}) + calc(calc(100% + ${e.width}) * ${n})), `),
              (a += `${i} calc(calc(100% + ${e.width}) * ${n}))`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${Ob(`wipe-offset`)} {
                syntax: '<number>';
                initial-value: 0;
                inherits: false;
            }
        `,
        },
      }),
      (jb = {
        opacity: 1,
        x: `0px`,
        y: `0px`,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
      }),
      (Mb = `view-transition-styles`),
      (Nb = {
        x: `0px`,
        y: `0px`,
        scale: 1,
        opacity: 1,
        rotate3d: !1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
        transition: {
          type: `tween`,
          delay: 0,
          duration: 0.2,
          ease: [0.27, 0, 0.51, 1],
          stiffness: 400,
          damping: 30,
          mass: 1,
        },
      }),
      (Pb = () => {}),
      (Ib = () => {
        let e = document.title;
        if (e) {
          if (document.ariaNotify) {
            document.ariaNotify(e, { priority: `high` });
            return;
          }
          (Fb ||
            ((Fb = document.createElement(`div`)),
            Fb.setAttribute(`aria-live`, `assertive`),
            Fb.setAttribute(`aria-atomic`, `true`),
            (Fb.style.position = `absolute`),
            (Fb.style.transform = `scale(0)`),
            document.body.append(Fb)),
            setTimeout(() => {
              Fb.textContent = e;
            }, 60));
        }
      }),
      (Rb =
        Zv &&
        typeof m.navigation?.back == `function` &&
        !(() => {
          if (o === void 0) return !1;
          let e = o.userAgent,
            t = e.indexOf(`Chrome/`),
            n = +e.slice(t + 7, e.indexOf(`.`, t));
          return n > 101 && n < 128;
        })() &&
        !Fn()),
      (zb = /[\s?#[\]@!$&'*+,;:="<>%{}|\\^`/]+/gu),
      (Bb = f.createContext(null)),
      (Vb = (() => {
        let e = y(`preview`);
        return ((e.displayName = `RenderTargetEnvironmentContext`), e);
      })()),
      (Hb = typeof document < `u` ? T : _),
      (Ub = new Set()),
      (Wb = (() => {
        let e = y({ urlSearchParams: new URLSearchParams(), replaceSearchParams: async () => {} });
        return ((e.displayName = `URLSearchParamsContext`), e);
      })()),
      (Gb = 46),
      (Kb = 47),
      (qb = (e, t) => e.charCodeAt(t)),
      (Jb = (e, t) => e.lastIndexOf(t)),
      (Yb = (e, t, n) => e.slice(t, n)),
      (Xb = !1),
      (Zb = `/`),
      (Qb = (e) => e === Kb),
      ($b = new Set([`/404.html`, `/404`, `/404/`])),
      (ex = `__f_replay`),
      (tx = `__f_replay_ignore`),
      (nx = `data-framer-form-hydrated`),
      (rx = `data-framer-form-pending-submit`),
      (ix = () => Zv),
      (ax =
        `mousedown.mouseup.touchcancel.touchend.touchstart.auxclick.dblclick.pointercancel.pointerdown.pointerup.dragend.dragstart.drop.compositionend.compositionstart.keydown.keypress.keyup.input.textInput.copy.cut.paste.click.change.contextmenu.reset`.split(
          `.`
        )),
      (ox = (e) => {
        e.target?.closest?.(`#main`) &&
          (Ni(e) ||
            (e.stopPropagation(), performance.mark(`framer-react-event-handling-prevented`)));
      }),
      (sx = !1),
      (cx = class {
        markRenderStart = Ri(() => {
          performance.mark(`framer-hydration-start`);
        });
        markRenderEnd = Ri(() => {
          (performance.mark(`framer-hydration-render-end`),
            zi(`framer-hydration-render`, `framer-hydration-start`, `framer-hydration-render-end`));
        });
        markUseInsertionEffectsStart = Ri(() => {
          performance.mark(`framer-hydration-insertion-effects-start`);
        });
        markUseInsertionEffectRouterStart = Ri(() => {
          performance.mark(`framer-hydration-router-insertion-effect`);
        });
        markUseInsertionEffectsEnd = Ri(() => {
          (performance.mark(`framer-hydration-insertion-effects-end`),
            zi(
              `framer-hydration-insertion-effects`,
              `framer-hydration-insertion-effects-start`,
              `framer-hydration-insertion-effects-end`
            ));
        });
        markUseLayoutEffectsStart = Ri(() => {
          performance.mark(`framer-hydration-layout-effects-start`);
        });
        markRouterUseLayoutEffectStart = Ri(() => {
          performance.mark(`framer-hydration-router-layout-effect`);
        });
        markUseLayoutEffectsEnd = Ri(() => {
          (performance.mark(`framer-hydration-layout-effects-end`),
            zi(
              `framer-hydration-layout-effects`,
              `framer-hydration-layout-effects-start`,
              `framer-hydration-layout-effects-end`
            ));
        });
        markUseEffectsStart = Ri(() => {
          performance.mark(`framer-hydration-effects-start`);
        });
        markUseEffectsRouterStart = Ri(() => {
          performance.mark(`framer-hydration-router-effect`);
        });
        markUseEffectsAreSynchronous = Ri(() => {
          performance.mark(`framer-hydration-effects-sync`);
        });
        markUseEffectsEnd = Ri(() => {
          (performance.mark(`framer-hydration-effects-end`),
            zi(
              `framer-hydration-effects`,
              performance.getEntriesByName(`framer-hydration-first-paint`)[0]?.name ??
                performance.getEntriesByName(`framer-hydration-effects-start`)[0]?.name,
              `framer-hydration-effects-end`
            ));
        });
        markRafStart = Ri(() => {
          ((this.browserRendering.hasStarted = !0),
            performance.mark(`framer-hydration-browser-render-start`));
        });
        markRafEnd = Ri(() => {
          (performance.mark(`framer-hydration-browser-raf-end`),
            zi(
              `framer-hydration-raf`,
              `framer-hydration-browser-render-start`,
              `framer-hydration-browser-raf-end`
            ));
        });
        markLayoutStylePaintEnd = Ri(() => {
          (performance.mark(`framer-hydration-first-paint`),
            zi(
              `framer-hydration-time-to-first-paint`,
              `framer-hydration-start`,
              `framer-hydration-first-paint`
            ),
            zi(
              `framer-hydration-browser-render`,
              `framer-hydration-browser-raf-end`,
              `framer-hydration-first-paint`
            ));
        });
        measureMutationEffects = Ri(() => {
          zi(
            `framer-hydration-commit`,
            `framer-hydration-layout-effects-end`,
            `framer-hydration-effects-start`
          );
        });
        measureUnattributedHydrationOverhead = Ri(() => {
          zi(
            `framer-hydration-uho`,
            performance.getEntriesByName(`framer-hydration-effects-end`)[0]?.name ??
              performance.getEntriesByName(`framer-hydration-layout-effects-end`)[0]?.name,
            `framer-hydration-browser-render-start`
          );
        });
        render = { markStart: () => this.markRenderStart(), markEnd: () => this.markRenderEnd() };
        mutationEffects = { measure: () => this.measureMutationEffects() };
        useInsertionEffects = {
          markStart: () => this.markUseInsertionEffectsStart(),
          markRouterStart: () => this.markUseInsertionEffectRouterStart(),
          markEnd: () => this.markUseInsertionEffectsEnd(),
        };
        useLayoutEffects = {
          markStart: () => this.markUseLayoutEffectsStart(),
          markRouterStart: () => this.markRouterUseLayoutEffectStart(),
          markEnd: () => this.markUseLayoutEffectsEnd(),
        };
        useEffects = {
          markStart: () => this.markUseEffectsStart(),
          markRouterStart: () => this.markUseEffectsRouterStart(),
          markEnd: () => this.markUseEffectsEnd(),
          markAreSynchronous: () => this.markUseEffectsAreSynchronous(),
        };
        browserRendering = {
          hasStarted: !1,
          requestAnimationFrame: {
            markStart: () => this.markRafStart(),
            markEnd: () => this.markRafEnd(),
          },
          layoutStylePaint: { markEnd: () => this.markLayoutStylePaintEnd() },
        };
        unattributedHydrationOverhead = {
          measure: () => this.measureUnattributedHydrationOverhead(),
        };
      }),
      (ux = !1),
      (dx = { Start: Wi, End: Gi }),
      (fx = class extends Error {}),
      (px = class extends k {
        constructor(e) {
          (super(e), (this.state = { error: void 0, routerRenderKey: e.routerRenderKey }));
        }
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        static getDerivedStateFromProps(e, t) {
          if (e.routerRenderKey !== t.routerRenderKey) {
            let n = { routerRenderKey: e.routerRenderKey };
            return (t.error && (n.error = void 0), n);
          }
          return null;
        }
        render() {
          if (this.state.error === void 0) return this.props.children;
          if (!(this.state.error instanceof fx)) throw this.state.error;
          let { notFoundPage: e, defaultPageStyle: t } = this.props;
          if (!e) throw this.state.error;
          return Ki(e, t);
        }
      }),
      (mx = Object.freeze([])),
      (gx = new Set()),
      (_x = class {
        observers = new Set();
        transactions = {};
        add(e) {
          this.observers.add(e);
          let t = !1;
          return () => {
            t || ((t = !0), this.remove(e));
          };
        }
        remove(e) {
          this.observers.delete(e);
        }
        notify(e, t) {
          if (t) {
            let n = this.transactions[t] || e;
            ((n.value = e.value), (this.transactions[t] = n));
          } else this.callObservers(e);
        }
        finishTransaction(e) {
          let t = this.transactions[e];
          return (delete this.transactions[e], this.callObservers(t, e));
        }
        callObservers(e, t) {
          let n = [];
          return (
            new Set(this.observers).forEach((r) => {
              typeof r == `function` ? r(e, t) : (r.update(e, t), n.push(r.finish));
            }),
            n
          );
        }
      }),
      (vx = (() => {
        function e(e) {
          return (
            fa(
              `Animatable()`,
              `2.0.0`,
              `the new animation API (https://www.framer.com/api/animation/)`
            ),
            pa(e) ? e : new xx(e)
          );
        }
        return (
          (e.transaction = (e) => {
            let t = Math.random(),
              n = new Set();
            e((e, r) => {
              (e.set(r, t), n.add(e));
            }, t);
            let r = [];
            (n.forEach((e) => {
              r.push(...e.finishTransaction(t));
            }),
              r.forEach((e) => {
                e(t);
              }));
          }),
          (e.getNumber = (t, n = 0) => e.get(t, n)),
          (e.get = (e, t) => (e == null ? t : pa(e) ? e.get() : e)),
          (e.objectToValues = (e) => {
            if (!e) return e;
            let t = {};
            for (let n in e) {
              let r = e[n];
              pa(r) ? (t[n] = r.get()) : (t[n] = r);
            }
            return t;
          }),
          e
        );
      })()),
      (yx = `onUpdate`),
      (bx = `finishTransaction`),
      (xx = class {
        constructor(e) {
          this.value = e;
        }
        value;
        observers = new _x();
        static interpolationFor(e, t) {
          if (pa(e)) return ma(e, t);
        }
        get() {
          return this.value;
        }
        set(e, t) {
          let n = this.value;
          (pa(e) && (e = e.get()), (this.value = e));
          let r = { value: e, oldValue: n };
          this.observers.notify(r, t);
        }
        finishTransaction(e) {
          return this.observers.finishTransaction(e);
        }
        onUpdate(e) {
          return this.observers.add(e);
        }
      }),
      ((e) => {
        ((e.isQuadrilateralPoints = (e) => e?.length === 4),
          (e.add = (...e) => e.reduce((e, t) => ({ x: e.x + t.x, y: e.y + t.y }), { x: 0, y: 0 })),
          (e.subtract = (e, t) => ({ x: e.x - t.x, y: e.y - t.y })),
          (e.multiply = (e, t) => ({ x: e.x * t, y: e.y * t })),
          (e.divide = (e, t) => ({ x: e.x / t, y: e.y / t })),
          (e.absolute = (e) => ({ x: Math.abs(e.x), y: Math.abs(e.y) })),
          (e.reverse = (e) => ({ x: e.x * -1, y: e.y * -1 })),
          (e.pixelAligned = (e, t = { x: 0, y: 0 }) => ({ x: ga(e.x, t.x), y: ga(e.y, t.y) })),
          (e.distance = (e, t) => {
            let n = Math.abs(e.x - t.x),
              r = Math.abs(e.y - t.y);
            return Math.sqrt(n * n + r * r);
          }),
          (e.angle = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI - 90),
          (e.angleFromX = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI),
          (e.isEqual = (e, t) => e.x === t.x && e.y === t.y),
          (e.rotationNormalizer = () => {
            let e;
            return (t) => {
              typeof e != `number` && (e = t);
              let n = e - t,
                r = Math.abs(n) + 180,
                i = Math.floor(r / 360);
              return (n < 180 && (t -= i * 360), n > 180 && (t += i * 360), (e = t), t);
            };
          }));
        function t(e, t) {
          return { x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 };
        }
        e.center = t;
        function n(e) {
          let t = 0,
            n = 0;
          return (
            e.forEach((e) => {
              ((t += e.x), (n += e.y));
            }),
            { x: t / e.length, y: n / e.length }
          );
        }
        e.centroid = n;
        function r(t) {
          let n = e.centroid(t),
            r = new Map();
          for (let e = 0; e < t.length; e++) {
            let i = t[e];
            i && r.set(i, Math.atan2(i.y - n.y, i.x - n.x));
          }
          return t.sort((e, t) => (r.get(e) ?? 0) - (r.get(t) ?? 0));
        }
        e.sortClockwise = r;
      })((va ||= {})),
      (Sx = { curve: `ease`, duration: 1 }),
      (Cx = class {
        constructor(e, t) {
          ((this.interpolation = t), (this.options = { ...Sx, ...e }));
          let n;
          n = typeof this.options.curve == `string` ? ya(this.options.curve) : this.options.curve;
          let [r, i, a, o] = n;
          this.unitBezier = new wx(va(r, i), va(a, o));
        }
        interpolation;
        unitBezier;
        options;
        current;
        destination;
        interpolator;
        progress = 0;
        setFrom(e) {
          ((this.current = e), this.updateInterpolator());
        }
        setTo(e) {
          ((this.destination = e), this.updateInterpolator());
        }
        isReady() {
          return this.interpolator !== void 0;
        }
        updateInterpolator() {
          this.current === void 0 ||
            this.destination === void 0 ||
            (this.interpolator = this.interpolation.interpolate(this.current, this.destination));
        }
        next = (e) => {
          let { duration: t } = this.options;
          this.progress += e / t;
          let n = this.unitBezier.solve(this.progress, this.solveEpsilon(t));
          return (
            V(this.interpolator !== void 0, `setFrom() or setTo() must be called before next()`),
            (this.current = this.interpolator(n)),
            this.current
          );
        };
        isFinished() {
          return this.progress >= 1;
        }
        solveEpsilon(e) {
          return 1 / (200 * e);
        }
      }),
      (wx = class {
        a;
        b;
        c;
        constructor(e, t) {
          ((this.c = va.multiply(e, 3)),
            (this.b = va.subtract(va.multiply(va.subtract(t, e), 3), this.c)),
            (this.a = va.subtract(va.subtract(va(1, 1), this.c), this.b)));
        }
        solve(e, t) {
          return this.sampleY(this.solveForT(e, t));
        }
        sampleX(e) {
          return ((this.a.x * e + this.b.x) * e + this.c.x) * e;
        }
        sampleY(e) {
          return ((this.a.y * e + this.b.y) * e + this.c.y) * e;
        }
        sampleDerivativeX(e) {
          return (3 * this.a.x * e + 2 * this.b.x) * e + this.c.x;
        }
        solveForT(e, t) {
          let n, r, i, a, o, s;
          for (i = e, s = 0; s < 8; ++s) {
            if (((a = this.sampleX(i) - e), Math.abs(a) < t)) return i;
            if (((o = this.sampleDerivativeX(i)), Math.abs(o) < t)) break;
            i -= a / o;
          }
          if (((n = 0), (r = 1), (i = e), i < n)) return n;
          if (i > r) return r;
          for (; n < r;) {
            if (((a = this.sampleX(i)), Math.abs(a - e) < t)) return i;
            (e > a ? (n = i) : (r = i), (i = (r - n) * 0.5 + n));
          }
          return i;
        }
      }),
      (Tx = class {
        accelerationForState;
        constructor(e) {
          this.accelerationForState = e;
        }
        integrateState(e, t) {
          let n = this.evaluateState(e),
            r = this.evaluateStateWithDerivative(e, t * 0.5, n),
            i = this.evaluateStateWithDerivative(e, t * 0.5, r),
            a = this.evaluateStateWithDerivative(e, t, i),
            o = (1 / 6) * (n.dx + 2 * (r.dx + i.dx) + a.dx),
            s = (1 / 6) * (n.dv + 2 * (r.dv + i.dv) + a.dv);
          return ((e.x += o * t), (e.v += s * t), e);
        }
        evaluateState(e) {
          let t = this.accelerationForState(e);
          return { dx: e.v, dv: t };
        }
        evaluateStateWithDerivative(e, t, n) {
          let r = { x: e.x + n.dx * t, v: e.v + n.dv * t };
          return { dx: r.v, dv: this.accelerationForState(r) };
        }
      }),
      (Ex = 0.001),
      (Dx = 0.01),
      (Ox = 10),
      (kx = Number.MIN_VALUE),
      (Ax = 1),
      (jx = {
        computeDampingRatio: (e, t, n = 1) => t / (2 * Math.sqrt(n * e)),
        computeDuration: (e, t, n = 0, r = 1) => {
          let i,
            a = jx.computeDampingRatio(e, t),
            o = Math.sqrt(e / r);
          if (a < 1) {
            let e = Math.sqrt(1 - a ** 2),
              t = -((n / (e * o) - a / e) / Ex);
            if (t <= 0) return null;
            i = Math.log(t) / (a * o);
          } else return null;
          return i;
        },
        computeDerivedCurveOptions: (e, t, n = 0, r = 1) => {
          let i, a;
          ((e = Math.max(Math.min(e, Ax), kx)),
            (t = Math.max(Math.min(t, Ox), Dx)),
            e < 1
              ? ((a = function (r) {
                  let i = r * e,
                    a = i * t,
                    o = i - n,
                    s = xa(r, e),
                    c = Math.exp(-a);
                  return Ex - (o / s) * c;
                }),
                (i = function (r) {
                  let i = r * e * t,
                    o = i * n + n,
                    s = e ** 2 * r ** 2 * t,
                    c = Math.exp(-i),
                    l = xa(r ** 2, e);
                  return ((-a(r) + Ex > 0 ? -1 : 1) * ((o - s) * c)) / l;
                }))
              : ((a = function (e) {
                  let r = Math.exp(-e * t),
                    i = (e - n) * t + 1;
                  return -Ex + r * i;
                }),
                (i = function (e) {
                  return Math.exp(-e * t) * ((n - e) * t ** 2);
                })));
          let o = { tension: 100, friction: 10, velocity: n },
            s = 5 / t,
            c = ba(a, i, s);
          return (
            Number.isNaN(c) ||
              ((o.tension = c ** 2 * r), (o.friction = e * 2 * Math.sqrt(r * o.tension))),
            o
          );
        },
      }),
      (Mx = { tension: 500, friction: 10, tolerance: 1 / 1e4, velocity: 0 }),
      (Nx = { dampingRatio: 1, duration: 1, velocity: 0, mass: 1 }),
      (Px = class {
        constructor(e, t) {
          this.interpolation = t;
          let n;
          if (Sa(e)) {
            let t = { ...Nx, ...e };
            n = jx.computeDerivedCurveOptions(t.dampingRatio, t.duration, t.velocity, t.mass);
          } else n = e;
          ((this.options = { ...Mx, ...n }),
            (this.state = { x: 0, v: this.options.velocity }),
            (this.integrator = new Tx(
              (e) => -this.options.tension * e.x - this.options.friction * e.v
            )));
        }
        interpolation;
        options;
        current;
        destination;
        difference;
        state;
        integrator;
        interpolator;
        isReady() {
          return this.interpolator !== void 0 && this.difference !== void 0;
        }
        next(e) {
          return (
            (this.state = this.integrator.integrateState(this.state, e)),
            V(this.interpolator !== void 0, `setFrom() or setTo() must be called before next()`),
            this.interpolator(this.progress())
          );
        }
        isFinished() {
          let e = Math.abs(this.state.x) < this.options.tolerance,
            t = Math.abs(this.state.v) < this.options.tolerance;
          return e && t;
        }
        setFrom(e) {
          ((this.current = e), this.updateInterpolator());
        }
        setVelocity(e) {
          this.state.v = e;
        }
        progress() {
          return (
            V(this.difference !== void 0, `setTo() must be called before progress()`),
            1 - this.state.x / this.difference
          );
        }
        setTo(e) {
          (V(this.current !== void 0, `setFrom() must be called before setTo()`),
            (this.destination = e),
            (this.difference = this.interpolation.difference(this.destination, this.current)),
            (this.state.x = this.difference),
            this.updateInterpolator());
        }
        getState() {
          return this.state;
        }
        updateInterpolator() {
          this.current === void 0 ||
            this.destination === void 0 ||
            (this.interpolator = this.interpolation.interpolate(this.current, this.destination));
        }
      }),
      (Fx = {
        aliceblue: `f0f8ff`,
        antiquewhite: `faebd7`,
        aqua: `0ff`,
        aquamarine: `7fffd4`,
        azure: `f0ffff`,
        beige: `f5f5dc`,
        bisque: `ffe4c4`,
        black: `000`,
        blanchedalmond: `ffebcd`,
        blue: `00f`,
        blueviolet: `8a2be2`,
        brown: `a52a2a`,
        burlywood: `deb887`,
        burntsienna: `ea7e5d`,
        cadetblue: `5f9ea0`,
        chartreuse: `7fff00`,
        chocolate: `d2691e`,
        coral: `ff7f50`,
        cornflowerblue: `6495ed`,
        cornsilk: `fff8dc`,
        crimson: `dc143c`,
        cyan: `0ff`,
        darkblue: `00008b`,
        darkcyan: `008b8b`,
        darkgoldenrod: `b8860b`,
        darkgray: `a9a9a9`,
        darkgreen: `006400`,
        darkgrey: `a9a9a9`,
        darkkhaki: `bdb76b`,
        darkmagenta: `8b008b`,
        darkolivegreen: `556b2f`,
        darkorange: `ff8c00`,
        darkorchid: `9932cc`,
        darkred: `8b0000`,
        darksalmon: `e9967a`,
        darkseagreen: `8fbc8f`,
        darkslateblue: `483d8b`,
        darkslategray: `2f4f4f`,
        darkslategrey: `2f4f4f`,
        darkturquoise: `00ced1`,
        darkviolet: `9400d3`,
        deeppink: `ff1493`,
        deepskyblue: `00bfff`,
        dimgray: `696969`,
        dimgrey: `696969`,
        dodgerblue: `1e90ff`,
        firebrick: `b22222`,
        floralwhite: `fffaf0`,
        forestgreen: `228b22`,
        fuchsia: `f0f`,
        gainsboro: `dcdcdc`,
        ghostwhite: `f8f8ff`,
        gold: `ffd700`,
        goldenrod: `daa520`,
        gray: `808080`,
        green: `008000`,
        greenyellow: `adff2f`,
        grey: `808080`,
        honeydew: `f0fff0`,
        hotpink: `ff69b4`,
        indianred: `cd5c5c`,
        indigo: `4b0082`,
        ivory: `fffff0`,
        khaki: `f0e68c`,
        lavender: `e6e6fa`,
        lavenderblush: `fff0f5`,
        lawngreen: `7cfc00`,
        lemonchiffon: `fffacd`,
        lightblue: `add8e6`,
        lightcoral: `f08080`,
        lightcyan: `e0ffff`,
        lightgoldenrodyellow: `fafad2`,
        lightgray: `d3d3d3`,
        lightgreen: `90ee90`,
        lightgrey: `d3d3d3`,
        lightpink: `ffb6c1`,
        lightsalmon: `ffa07a`,
        lightseagreen: `20b2aa`,
        lightskyblue: `87cefa`,
        lightslategray: `789`,
        lightslategrey: `789`,
        lightsteelblue: `b0c4de`,
        lightyellow: `ffffe0`,
        lime: `0f0`,
        limegreen: `32cd32`,
        linen: `faf0e6`,
        magenta: `f0f`,
        maroon: `800000`,
        mediumaquamarine: `66cdaa`,
        mediumblue: `0000cd`,
        mediumorchid: `ba55d3`,
        mediumpurple: `9370db`,
        mediumseagreen: `3cb371`,
        mediumslateblue: `7b68ee`,
        mediumspringgreen: `00fa9a`,
        mediumturquoise: `48d1cc`,
        mediumvioletred: `c71585`,
        midnightblue: `191970`,
        mintcream: `f5fffa`,
        mistyrose: `ffe4e1`,
        moccasin: `ffe4b5`,
        navajowhite: `ffdead`,
        navy: `000080`,
        oldlace: `fdf5e6`,
        olive: `808000`,
        olivedrab: `6b8e23`,
        orange: `ffa500`,
        orangered: `ff4500`,
        orchid: `da70d6`,
        palegoldenrod: `eee8aa`,
        palegreen: `98fb98`,
        paleturquoise: `afeeee`,
        palevioletred: `db7093`,
        papayawhip: `ffefd5`,
        peachpuff: `ffdab9`,
        peru: `cd853f`,
        pink: `ffc0cb`,
        plum: `dda0dd`,
        powderblue: `b0e0e6`,
        purple: `800080`,
        rebeccapurple: `663399`,
        red: `f00`,
        rosybrown: `bc8f8f`,
        royalblue: `4169e1`,
        saddlebrown: `8b4513`,
        salmon: `fa8072`,
        sandybrown: `f4a460`,
        seagreen: `2e8b57`,
        seashell: `fff5ee`,
        sienna: `a0522d`,
        silver: `c0c0c0`,
        skyblue: `87ceeb`,
        slateblue: `6a5acd`,
        slategray: `708090`,
        slategrey: `708090`,
        snow: `fffafa`,
        springgreen: `00ff7f`,
        steelblue: `4682b4`,
        tan: `d2b48c`,
        teal: `008080`,
        thistle: `d8bfd8`,
        tomato: `ff6347`,
        turquoise: `40e0d0`,
        violet: `ee82ee`,
        wheat: `f5deb3`,
        white: `fff`,
        whitesmoke: `f5f5f5`,
        yellow: `ff0`,
        yellowgreen: `9acd32`,
      }),
      (Ix = class e {
        constructor() {
          ((this.hex = `#000000`),
            (this.rgb_r = 0),
            (this.rgb_g = 0),
            (this.rgb_b = 0),
            (this.xyz_x = 0),
            (this.xyz_y = 0),
            (this.xyz_z = 0),
            (this.luv_l = 0),
            (this.luv_u = 0),
            (this.luv_v = 0),
            (this.lch_l = 0),
            (this.lch_c = 0),
            (this.lch_h = 0),
            (this.hsluv_h = 0),
            (this.hsluv_s = 0),
            (this.hsluv_l = 0),
            (this.hpluv_h = 0),
            (this.hpluv_p = 0),
            (this.hpluv_l = 0),
            (this.r0s = 0),
            (this.r0i = 0),
            (this.r1s = 0),
            (this.r1i = 0),
            (this.g0s = 0),
            (this.g0i = 0),
            (this.g1s = 0),
            (this.g1i = 0),
            (this.b0s = 0),
            (this.b0i = 0),
            (this.b1s = 0),
            (this.b1i = 0));
        }
        static fromLinear(e) {
          return e <= 0.0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
        }
        static toLinear(e) {
          return e > 0.04045 ? ((e + 0.055) / 1.055) ** 2.4 : e / 12.92;
        }
        static yToL(t) {
          return t <= e.epsilon ? (t / e.refY) * e.kappa : 116 * (t / e.refY) ** (1 / 3) - 16;
        }
        static lToY(t) {
          return t <= 8 ? (e.refY * t) / e.kappa : e.refY * ((t + 16) / 116) ** 3;
        }
        static rgbChannelToHex(t) {
          let n = Math.round(t * 255),
            r = n % 16,
            i = ((n - r) / 16) | 0;
          return e.hexChars.charAt(i) + e.hexChars.charAt(r);
        }
        static hexToRgbChannel(t, n) {
          let r = e.hexChars.indexOf(t.charAt(n)),
            i = e.hexChars.indexOf(t.charAt(n + 1));
          return (r * 16 + i) / 255;
        }
        static distanceFromOriginAngle(e, t, n) {
          let r = t / (Math.sin(n) - e * Math.cos(n));
          return r < 0 ? 1 / 0 : r;
        }
        static distanceFromOrigin(e, t) {
          return Math.abs(t) / Math.sqrt(e ** 2 + 1);
        }
        static min6(e, t, n, r, i, a) {
          return Math.min(e, Math.min(t, Math.min(n, Math.min(r, Math.min(i, a)))));
        }
        rgbToHex() {
          ((this.hex = `#`),
            (this.hex += e.rgbChannelToHex(this.rgb_r)),
            (this.hex += e.rgbChannelToHex(this.rgb_g)),
            (this.hex += e.rgbChannelToHex(this.rgb_b)));
        }
        hexToRgb() {
          ((this.hex = this.hex.toLowerCase()),
            (this.rgb_r = e.hexToRgbChannel(this.hex, 1)),
            (this.rgb_g = e.hexToRgbChannel(this.hex, 3)),
            (this.rgb_b = e.hexToRgbChannel(this.hex, 5)));
        }
        xyzToRgb() {
          ((this.rgb_r = e.fromLinear(
            e.m_r0 * this.xyz_x + e.m_r1 * this.xyz_y + e.m_r2 * this.xyz_z
          )),
            (this.rgb_g = e.fromLinear(
              e.m_g0 * this.xyz_x + e.m_g1 * this.xyz_y + e.m_g2 * this.xyz_z
            )),
            (this.rgb_b = e.fromLinear(
              e.m_b0 * this.xyz_x + e.m_b1 * this.xyz_y + e.m_b2 * this.xyz_z
            )));
        }
        rgbToXyz() {
          let t = e.toLinear(this.rgb_r),
            n = e.toLinear(this.rgb_g),
            r = e.toLinear(this.rgb_b);
          ((this.xyz_x = 0.41239079926595 * t + 0.35758433938387 * n + 0.18048078840183 * r),
            (this.xyz_y = 0.21263900587151 * t + 0.71516867876775 * n + 0.072192315360733 * r),
            (this.xyz_z = 0.019330818715591 * t + 0.11919477979462 * n + 0.95053215224966 * r));
        }
        xyzToLuv() {
          let t = this.xyz_x + 15 * this.xyz_y + 3 * this.xyz_z,
            n = 4 * this.xyz_x,
            r = 9 * this.xyz_y;
          (t === 0 ? ((n = NaN), (r = NaN)) : ((n /= t), (r /= t)),
            (this.luv_l = e.yToL(this.xyz_y)),
            this.luv_l === 0
              ? ((this.luv_u = 0), (this.luv_v = 0))
              : ((this.luv_u = 13 * this.luv_l * (n - e.refU)),
                (this.luv_v = 13 * this.luv_l * (r - e.refV))));
        }
        luvToXyz() {
          if (this.luv_l === 0) {
            ((this.xyz_x = 0), (this.xyz_y = 0), (this.xyz_z = 0));
            return;
          }
          let t = this.luv_u / (13 * this.luv_l) + e.refU,
            n = this.luv_v / (13 * this.luv_l) + e.refV;
          ((this.xyz_y = e.lToY(this.luv_l)),
            (this.xyz_x = 0 - (9 * this.xyz_y * t) / ((t - 4) * n - t * n)),
            (this.xyz_z = (9 * this.xyz_y - 15 * n * this.xyz_y - n * this.xyz_x) / (3 * n)));
        }
        luvToLch() {
          if (
            ((this.lch_l = this.luv_l),
            (this.lch_c = Math.sqrt(this.luv_u * this.luv_u + this.luv_v * this.luv_v)),
            this.lch_c < 1e-8)
          )
            this.lch_h = 0;
          else {
            let e = Math.atan2(this.luv_v, this.luv_u);
            ((this.lch_h = (e * 180) / Math.PI), this.lch_h < 0 && (this.lch_h = 360 + this.lch_h));
          }
        }
        lchToLuv() {
          let e = (this.lch_h / 180) * Math.PI;
          ((this.luv_l = this.lch_l),
            (this.luv_u = Math.cos(e) * this.lch_c),
            (this.luv_v = Math.sin(e) * this.lch_c));
        }
        calculateBoundingLines(t) {
          let n = (t + 16) ** 3 / 1560896,
            r = n > e.epsilon ? n : t / e.kappa,
            i = r * (284517 * e.m_r0 - 94839 * e.m_r2),
            a = r * (838422 * e.m_r2 + 769860 * e.m_r1 + 731718 * e.m_r0),
            o = r * (632260 * e.m_r2 - 126452 * e.m_r1),
            s = r * (284517 * e.m_g0 - 94839 * e.m_g2),
            c = r * (838422 * e.m_g2 + 769860 * e.m_g1 + 731718 * e.m_g0),
            l = r * (632260 * e.m_g2 - 126452 * e.m_g1),
            u = r * (284517 * e.m_b0 - 94839 * e.m_b2),
            d = r * (838422 * e.m_b2 + 769860 * e.m_b1 + 731718 * e.m_b0),
            f = r * (632260 * e.m_b2 - 126452 * e.m_b1);
          ((this.r0s = i / o),
            (this.r0i = (a * t) / o),
            (this.r1s = i / (o + 126452)),
            (this.r1i = ((a - 769860) * t) / (o + 126452)),
            (this.g0s = s / l),
            (this.g0i = (c * t) / l),
            (this.g1s = s / (l + 126452)),
            (this.g1i = ((c - 769860) * t) / (l + 126452)),
            (this.b0s = u / f),
            (this.b0i = (d * t) / f),
            (this.b1s = u / (f + 126452)),
            (this.b1i = ((d - 769860) * t) / (f + 126452)));
        }
        calcMaxChromaHpluv() {
          let t = e.distanceFromOrigin(this.r0s, this.r0i),
            n = e.distanceFromOrigin(this.r1s, this.r1i),
            r = e.distanceFromOrigin(this.g0s, this.g0i),
            i = e.distanceFromOrigin(this.g1s, this.g1i),
            a = e.distanceFromOrigin(this.b0s, this.b0i),
            o = e.distanceFromOrigin(this.b1s, this.b1i);
          return e.min6(t, n, r, i, a, o);
        }
        calcMaxChromaHsluv(t) {
          let n = (t / 360) * Math.PI * 2,
            r = e.distanceFromOriginAngle(this.r0s, this.r0i, n),
            i = e.distanceFromOriginAngle(this.r1s, this.r1i, n),
            a = e.distanceFromOriginAngle(this.g0s, this.g0i, n),
            o = e.distanceFromOriginAngle(this.g1s, this.g1i, n),
            s = e.distanceFromOriginAngle(this.b0s, this.b0i, n),
            c = e.distanceFromOriginAngle(this.b1s, this.b1i, n);
          return e.min6(r, i, a, o, s, c);
        }
        hsluvToLch() {
          if (this.hsluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
          else if (this.hsluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
          else {
            ((this.lch_l = this.hsluv_l), this.calculateBoundingLines(this.hsluv_l));
            let e = this.calcMaxChromaHsluv(this.hsluv_h);
            this.lch_c = (e / 100) * this.hsluv_s;
          }
          this.lch_h = this.hsluv_h;
        }
        lchToHsluv() {
          if (this.lch_l > 99.9999999) ((this.hsluv_s = 0), (this.hsluv_l = 100));
          else if (this.lch_l < 1e-8) ((this.hsluv_s = 0), (this.hsluv_l = 0));
          else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHsluv(this.lch_h);
            ((this.hsluv_s = (this.lch_c / e) * 100), (this.hsluv_l = this.lch_l));
          }
          this.hsluv_h = this.lch_h;
        }
        hpluvToLch() {
          if (this.hpluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
          else if (this.hpluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
          else {
            ((this.lch_l = this.hpluv_l), this.calculateBoundingLines(this.hpluv_l));
            let e = this.calcMaxChromaHpluv();
            this.lch_c = (e / 100) * this.hpluv_p;
          }
          this.lch_h = this.hpluv_h;
        }
        lchToHpluv() {
          if (this.lch_l > 99.9999999) ((this.hpluv_p = 0), (this.hpluv_l = 100));
          else if (this.lch_l < 1e-8) ((this.hpluv_p = 0), (this.hpluv_l = 0));
          else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHpluv();
            ((this.hpluv_p = (this.lch_c / e) * 100), (this.hpluv_l = this.lch_l));
          }
          this.hpluv_h = this.lch_h;
        }
        hsluvToRgb() {
          (this.hsluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
        }
        hpluvToRgb() {
          (this.hpluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
        }
        hsluvToHex() {
          (this.hsluvToRgb(), this.rgbToHex());
        }
        hpluvToHex() {
          (this.hpluvToRgb(), this.rgbToHex());
        }
        rgbToHsluv() {
          (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHsluv());
        }
        rgbToHpluv() {
          (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHpluv());
        }
        hexToHsluv() {
          (this.hexToRgb(), this.rgbToHsluv());
        }
        hexToHpluv() {
          (this.hexToRgb(), this.rgbToHpluv());
        }
      }),
      (Ix.hexChars = `0123456789abcdef`),
      (Ix.refY = 1),
      (Ix.refU = 0.19783000664283),
      (Ix.refV = 0.46831999493879),
      (Ix.kappa = 903.2962962),
      (Ix.epsilon = 0.0088564516),
      (Ix.m_r0 = 3.240969941904521),
      (Ix.m_r1 = -1.537383177570093),
      (Ix.m_r2 = -0.498610760293),
      (Ix.m_g0 = -0.96924363628087),
      (Ix.m_g1 = 1.87596750150772),
      (Ix.m_g2 = 0.041555057407175),
      (Ix.m_b0 = 0.055630079696993),
      (Ix.m_b1 = -0.20397695888897),
      (Ix.m_b2 = 1.056971514242878),
      (Lx = new Ix()),
      (Rx = {
        rgb: RegExp(
          `rgb[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`
        ),
        rgba: RegExp(
          `rgba[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`
        ),
        hsl: RegExp(
          `hsl[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`
        ),
        hsla: RegExp(
          `hsla[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`
        ),
        hsv: RegExp(
          `hsv[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`
        ),
        hsva: RegExp(
          `hsva[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`
        ),
        hex3: /^([\da-f])([\da-f])([\da-f])$/iu,
        hex6: /^([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
        hex4: /^#?([\da-f])([\da-f])([\da-f])([\da-f])$/iu,
        hex8: /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
      }),
      (zx =
        /^color\(display-p3\s+(?<r>\d+\.\d+|\d+|\.\d+)\s+(?<g>\d+\.\d+|\d+|\.\d+)\s+(?<b>\d+\.\d+|\d+|\.\d+)(?:\s*\/\s*(?<a>\d+\.\d+|\d+|\.\d+))?\)$/u),
      (Bx = (e) => {
        let { r: t, g: n, b: r, a: i } = Ka(e);
        return {
          x: 0.486570948648216 * t + 0.265667693169093 * n + 0.1982172852343625 * r,
          y: 0.2289745640697487 * t + 0.6917385218365062 * n + 0.079286914093745 * r,
          z: 0 * t + 0.0451133818589026 * n + 1.043944368900976 * r,
          a: i,
        };
      }),
      (Vx = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        Ja({
          r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * n,
          g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * n,
          b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * n,
          a: r,
        })),
      (Hx = (e) => {
        let { r: t, g: n, b: r, a: i } = Ka(e);
        return {
          x: 0.4123907992659593 * t + 0.357584339383878 * n + 0.1804807884018343 * r,
          y: 0.2126390058715102 * t + 0.715168678767756 * n + 0.0721923153607337 * r,
          z: 0.0193308187155918 * t + 0.119194779794626 * n + 0.9505321522496607 * r,
          a: i,
        };
      }),
      (Ux = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        Ja({
          r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * n,
          g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * n,
          b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * n,
          a: r,
        })),
      (Wx = class e {
        format = `p3`;
        r;
        g;
        b;
        a;
        constructor(e) {
          ((this.r = e.r ?? 0), (this.g = e.g ?? 0), (this.b = e.b ?? 0), (this.a = e.a ?? 1));
        }
        hsv() {
          return Ya(this);
        }
        rgb() {
          return $a(this);
        }
        hsl() {
          return Ma(this.r, this.g, this.b);
        }
        toString(e = `p3`, t) {
          switch (e) {
            case `p3`: {
              let e = t?.r ?? this.r,
                n = t?.g ?? this.g,
                r = t?.b ?? this.b,
                i = t?.a ?? this.a;
              return i === 1
                ? `color(display-p3 ${e} ${n} ${r})`
                : `color(display-p3 ${e} ${n} ${r} / ${i})`;
            }
            case `srgb`: {
              let e = this.rgb(),
                n = Math.round(Math.max(0, Math.min(e.r, 1)) * 100) / 100,
                r = Math.round(Math.max(0, Math.min(e.g, 1)) * 100) / 100,
                i = Math.round(Math.max(0, Math.min(e.b, 1)) * 100) / 100,
                a = t?.r ?? n * 255,
                o = t?.g ?? r * 255,
                s = t?.b ?? i * 255,
                c = t?.a ?? e.a ?? 1;
              return c === 1 ? `rgb(${a}, ${o}, ${s})` : `rgba(${a}, ${o}, ${s}, ${c})`;
            }
          }
        }
        static isP3String(e) {
          return e.startsWith(`color(display-p3`);
        }
        static fromHSV(t, n = `p3`) {
          switch (n) {
            case `p3`:
              return new e(Za(t));
            case `srgb`:
              return new e(Qa(Za(t)));
          }
        }
        static fromRGB(t) {
          return new e(
            Qa({
              r: Math.round((t.r / 255) * 1e4) / 1e4,
              g: Math.round((t.g / 255) * 1e4) / 1e4,
              b: Math.round((t.b / 255) * 1e4) / 1e4,
              a: t.a ?? 1,
            })
          );
        }
        static fromRGBString(t) {
          let n = q(t);
          if (n) return e.fromRGB(n);
        }
        static fromString(t) {
          if (!e.isP3String(t)) return;
          let n = Wa(t);
          if (n) return new e({ r: n.r, g: n.g, b: n.b, a: n.a });
        }
        static srgbFromValue(t) {
          if (!z(t) || !q.isP3String(t)) return t;
          let n = e.fromString(t);
          return n ? n.toString(`srgb`) : t;
        }
        static multiplyAlpha(t, n) {
          return new e({ r: t.r, g: t.g, b: t.b, a: t.a * n });
        }
      }),
      (Gx = new Map()),
      (q = (() => {
        function e(n, r, i, a) {
          if (typeof n == `string`) {
            let r = Gx.get(n);
            return (
              r || ((r = t(n)), r === void 0 ? { ...e(`black`), isValid: !1 } : (Gx.set(n, r), r))
            );
          }
          let o = t(n, r, i, a);
          return o === void 0 ? { ...e(`black`), isValid: !1 } : o;
        }
        function t(t, n, r, i) {
          if (t === ``) return;
          let a = to(t, n, r, i);
          if (a) {
            let n = {
              r: a.r,
              g: a.g,
              b: a.b,
              a: a.a,
              h: a.h,
              s: a.s,
              l: a.l,
              initialValue: typeof t == `string` && a.format !== `hsv` ? t : void 0,
              roundA: Math.round(100 * a.a) / 100,
              format: a.format,
              mix: e.mix,
              toValue: () => e.toRgbString(n),
            };
            return n;
          } else return;
        }
        let n = {
          isRGB(e) {
            return e === `rgb` || e === `rgba`;
          },
          isHSL(e) {
            return e === `hsl` || e === `hsla`;
          },
        };
        ((e.inspect = (e, t) =>
          e.format === `hsl`
            ? `<${e.constructor.name} h:${e.h} s:${e.s} l:${e.l} a:${e.a}>`
            : e.format === `hex` || e.format === `name`
              ? `<${e.constructor.name} "${t}">`
              : `<${e.constructor.name} r:${e.r} g:${e.g} b:${e.b} a:${e.a}>`),
          (e.isColor = (t) => (typeof t == `string` ? e.isColorString(t) : e.isColorObject(t))),
          (e.isColorString = (e) => typeof e == `string` && Va(e) !== !1),
          (e.isColorObject = (e) =>
            B(e) &&
            typeof e.r == `number` &&
            typeof e.g == `number` &&
            typeof e.b == `number` &&
            typeof e.h == `number` &&
            typeof e.s == `number` &&
            typeof e.l == `number` &&
            typeof e.a == `number` &&
            typeof e.roundA == `number` &&
            typeof e.format == `string`),
          (e.toString = (t) => e.toRgbString(t)),
          (e.toHex = (e, t = !1) => ja(e.r, e.g, e.b, t)),
          (e.toHexString = (t, n = !1) => `#${e.toHex(t, n)}`),
          (e.isP3String = (e) => typeof e == `string` && Wx.isP3String(e)),
          (e.toRgbString = (e) =>
            e.a === 1
              ? `rgb(` + Math.round(e.r) + `, ` + Math.round(e.g) + `, ` + Math.round(e.b) + `)`
              : `rgba(` +
                Math.round(e.r) +
                `, ` +
                Math.round(e.g) +
                `, ` +
                Math.round(e.b) +
                `, ` +
                e.roundA +
                `)`),
          (e.toHusl = (e) => ({ ...Da(e.r, e.g, e.b), a: e.roundA })),
          (e.toHslString = (t) => {
            let n = e.toHsl(t),
              r = Math.round(n.h),
              i = Math.round(n.s * 100),
              a = Math.round(n.l * 100);
            return t.a === 1
              ? `hsl(` + r + `, ` + i + `%, ` + a + `%)`
              : `hsla(` + r + `, ` + i + `%, ` + a + `%, ` + t.roundA + `)`;
          }),
          (e.toHsv = (e) => {
            let t = Fa(e.r, e.g, e.b);
            return { h: t.h * 360, s: t.s, v: t.v, a: e.a };
          }),
          (e.toHsvString = (e) => {
            let t = Fa(e.r, e.g, e.b),
              n = Math.round(t.h * 360),
              r = Math.round(t.s * 100),
              i = Math.round(t.v * 100);
            return e.a === 1
              ? `hsv(` + n + `, ` + r + `%, ` + i + `%)`
              : `hsva(` + n + `, ` + r + `%, ` + i + `%, ` + e.roundA + `)`;
          }),
          (e.toName = (e) => {
            if (e.a === 0) return `transparent`;
            if (e.a < 1) return !1;
            let t = ja(e.r, e.g, e.b, !0);
            for (let e of Object.keys(Fx)) if (Fx[e] === t) return e;
            return !1;
          }),
          (e.toHsl = (e) => ({ h: Math.round(e.h), s: e.s, l: e.l, a: e.a })),
          (e.toRgb = (e) => ({
            r: Math.round(e.r),
            g: Math.round(e.g),
            b: Math.round(e.b),
            a: e.a,
          })),
          (e.brighten = (t, n = 10) => {
            let r = e.toRgb(t);
            return (
              (r.r = Math.max(0, Math.min(255, r.r - Math.round(255 * -(n / 100))))),
              (r.g = Math.max(0, Math.min(255, r.g - Math.round(255 * -(n / 100))))),
              (r.b = Math.max(0, Math.min(255, r.b - Math.round(255 * -(n / 100))))),
              e(r)
            );
          }),
          (e.lighten = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l += n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.darken = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l -= n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.saturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s += n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.desaturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s -= n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.grayscale = (t) => e.desaturate(t, 100)),
          (e.hueRotate = (t, n) => {
            let r = e.toHsl(t);
            return ((r.h += n), (r.h = r.h > 360 ? r.h - 360 : r.h), e(r));
          }),
          (e.alpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: n })),
          (e.transparent = (t) => e.alpha(t, 0)),
          (e.multiplyAlpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: t.a * n })),
          (e.alphaComposite = (t, n) => {
            if (t.a === 1) return t;
            if (n.a < 1)
              throw Error(
                "Bottom color must be fully opaque for alpha blending, you should check and determine your own strategy for resolving alpha bottom layers, ie. `Color.alphaComposite(bottom, Color('white'))`"
              );
            return t.a === 0
              ? n
              : e({
                  r: Math.round(t.r * t.a + n.r * (1 - t.a)),
                  g: Math.round(t.g * t.a + n.g * (1 - t.a)),
                  b: Math.round(t.b * t.a + n.b * (1 - t.a)),
                  a: 1,
                });
          }),
          (e.interpolate = (t, n, r = `rgb`) => {
            if (!e.isColorObject(t) || !e.isColorObject(n))
              throw TypeError(`Both arguments for Color.interpolate must be Color objects`);
            return (i) => e.mixAsColor(t, n, i, !1, r);
          }),
          (e.mix = (t, n, { model: r = `rgb` } = {}) => {
            let i = typeof t == `string` ? e(t) : t,
              a = e.interpolate(i, n, r);
            return (t) => e.toRgbString(a(t));
          }),
          (e.mixAsColor = (t, r, i = 0.5, a = !1, o = `rgb`) => {
            let s = null;
            if (n.isRGB(o))
              s = e({
                r: Ca(i, [0, 1], [t.r, r.r], a),
                g: Ca(i, [0, 1], [t.g, r.g], a),
                b: Ca(i, [0, 1], [t.b, r.b], a),
                a: Ca(i, [0, 1], [t.a, r.a], a),
              });
            else {
              let c, l;
              (n.isHSL(o)
                ? ((c = e.toHsl(t)), (l = e.toHsl(r)))
                : ((c = e.toHusl(t)), (l = e.toHusl(r))),
                c.s === 0 ? (c.h = l.h) : l.s === 0 && (l.h = c.h));
              let u = c.h,
                d = l.h,
                f = d - u;
              f > 180 ? (f = d - 360 - u) : f < -180 && (f = d + 360 - u);
              let p = {
                h: Ca(i, [0, 1], [u, u + f], a),
                s: Ca(i, [0, 1], [c.s, l.s], a),
                l: Ca(i, [0, 1], [c.l, l.l], a),
                a: Ca(i, [0, 1], [t.a, r.a], a),
              };
              s = n.isHSL(o) ? e(p) : e(Oa(p.h, p.s, p.l, p.a));
            }
            return s;
          }),
          (e.random = (t = 1) => {
            function n() {
              return Math.floor(Math.random() * 255);
            }
            return e(`rgba(` + n() + `, ` + n() + `, ` + n() + `, ` + t + `)`);
          }),
          (e.grey = (t = 0.5, n = 1) => (
            (t = Math.floor(t * 255)),
            e(`rgba(` + t + `, ` + t + `, ` + t + `, ` + n + `)`)
          )),
          (e.gray = e.grey),
          (e.rgbToHsl = (e, t, n) => Ma(e, t, n)),
          (e.isValidColorProperty = (t, n) =>
            !!(
              (t.toLowerCase().slice(-5) === `color` || t === `fill` || t === `stroke`) &&
              typeof n == `string` &&
              e.isColorString(n)
            )),
          (e.difference = (e, t) => {
            let n = (e.r + t.r) / 2,
              r = e.r - t.r,
              i = e.g - t.g,
              a = e.b - t.b,
              o = r ** 2,
              s = i ** 2,
              c = a ** 2;
            return Math.sqrt(2 * o + 4 * s + 3 * c + (n * (o - c)) / 256);
          }),
          (e.equal = (e, t, n = 0.1) =>
            !(
              Math.abs(e.r - t.r) >= n ||
              Math.abs(e.g - t.g) >= n ||
              Math.abs(e.b - t.b) >= n ||
              Math.abs(e.a - t.a) * 256 >= n
            )));
        function r(e) {
          e /= 255;
          let t = Math.abs(e);
          return t < 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
        }
        return (
          (e.luminance = (t) => {
            let { r: n, g: i, b: a } = e.toRgb(t);
            return 0.2126 * r(n) + 0.7152 * r(i) + 0.0722 * r(a);
          }),
          (e.contrast = (t, n) => {
            let r = e.luminance(t),
              i = e.luminance(n);
            return (Math.max(r, i) + 0.05) / (Math.min(r, i) + 0.05);
          }),
          e
        );
      })()),
      (Kx = {
        handleUndefined: (e, t) => (e === void 0 && (e = t), t === void 0 && (t = e), [e, t]),
      }),
      (qx = (e = `husl`) => ({
        interpolate(t, n) {
          return (([t, n] = Kx.handleUndefined(t, n)), q.interpolate(q(t), q(n), e));
        },
        difference(e, t) {
          return q.difference(q(e), q(t));
        },
      })),
      (Jx = {
        interpolate(e, t) {
          return (([e, t] = Kx.handleUndefined(e, t)), (n) => (n < 0.5 ? e : t));
        },
        difference(e, t) {
          return e === t ? 0 : 1;
        },
      }),
      (Yx = {
        interpolate(e, t) {
          [e, t] = Kx.handleUndefined(e, t);
          let n = e,
            r = t - n;
          return (e) => n + r * e;
        },
        difference(e, t) {
          return t - e;
        },
      }),
      (Xx = (e) => ({
        interpolate(t, n) {
          [t, n] = Kx.handleUndefined(t, n);
          let r = Object.assign({}, t),
            i = {},
            a = new Set();
          for (let r in t) ((i[r] = e.interpolate(t[r], n[r])), a.add(r));
          for (let r in n) a.has(r) || ((i[r] = e.interpolate(t[r], n[r])), a.add(r));
          return (e) => {
            for (let t in i) r[t] = i[t](e);
            return r;
          };
        },
        difference(t, n) {
          let r = 0;
          for (let i in t) {
            let a = e.difference(t[i], n[i]);
            r += a ** 2;
          }
          return Math.sqrt(r);
        },
      })),
      (Zx = { colorModel: `husl` }),
      (Qx = class e {
        options;
        constructor(e = Zx) {
          this.options = { ...Zx, ...e };
        }
        interPolationForValue(t) {
          let n = typeof t;
          if (n === `number`) return Yx;
          if (n === `boolean` || n === `function`) return Jx;
          if (q.isColor(t)) return qx(this.options.colorModel);
          if (n === `object`) {
            if (t === null) return Jx;
            let n = t.constructor;
            if (n && so(n)) {
              let r = n.interpolationFor(t, this);
              if (r && r !== this && r.constructor !== e) return r;
            }
            return Xx(this);
          }
          return (console.warn(`No interpolation defined for ${t}`), Jx);
        }
        interpolate = (e, t) => (
          ([e, t] = Kx.handleUndefined(e, t)),
          this.interPolationForValue(e).interpolate(e, t)
        );
        difference = (e, t) => this.interPolationForValue(e).difference(e, t);
      }),
      ($x = (e) => e instanceof De),
      (eS = { delta: 1 / 60, maxValues: 1e4 }),
      (tS = class {
        animator;
        values;
        currentTime = 0;
        totalTime;
        options;
        constructor(e) {
          ((this.options = { ...eS, ...e }), (this.animator = e.animator));
        }
        preCalculate() {
          if (!this.animator.isReady()) return;
          let { delta: e } = this.options;
          for (
            this.values = [];
            !this.animator.isFinished() && this.values.length < this.options.maxValues;
          ) {
            let e = this.animator.next(this.options.delta);
            (typeof e == `object` && e && (e = { ...e }), this.values.push(e));
          }
          this.totalTime = this.values.length * e;
        }
        indexForTime(e) {
          return (
            V(this.values !== void 0, `values must be set before calling indexForTime()`),
            V(this.totalTime !== void 0, `totalTime must be set before calling indexForTime()`),
            Math.max(
              0,
              Math.min(
                this.values.length - 1,
                Math.round(this.values.length * (e / this.totalTime)) - 1
              )
            )
          );
        }
        valueForTime(e) {
          V(this.values !== void 0, `values must be set before calling valueForTime()`);
          let t = this.indexForTime(e);
          return this.values[t];
        }
        setFrom(e) {
          (this.animator.setFrom(e), this.preCalculate());
        }
        setTo(e) {
          (this.animator.setTo(e), this.preCalculate());
        }
        isReady() {
          return (
            V(this.totalTime !== void 0, `totalTime must be set before calling isReady()`),
            this.values !== void 0 && this.values.length > 0 && this.totalTime > 0
          );
        }
        next(e) {
          return ((this.currentTime += e), this.valueForTime(this.currentTime));
        }
        isFinished() {
          return (
            V(this.totalTime !== void 0, `totalTime must be set before calling isFinished()`),
            this.totalTime === 0 || this.currentTime >= this.totalTime
          );
        }
        get endValue() {
          (this.preCalculate(),
            V(
              this.totalTime !== void 0,
              `expecting totalTime to be set after calling preCalculate()`
            ));
          let e = this.valueForTime(this.totalTime);
          return (
            V(this.values !== void 0, `expecting values to be set after calling preCalculate()`),
            this.values.length > 0 ? e : this.animator.next(0)
          );
        }
      }),
      (nS = qv().EventEmitter),
      (rS = class {
        _emitter = new nS();
        eventNames() {
          return this._emitter.eventNames();
        }
        eventListeners() {
          let e = {};
          for (let t of this._emitter.eventNames()) e[t] = this._emitter.listeners(t);
          return e;
        }
        on(e, t) {
          this.addEventListener(e, t, !1, !1, this);
        }
        off(e, t) {
          this.removeEventListeners(e, t);
        }
        once(e, t) {
          this.addEventListener(e, t, !0, !1, this);
        }
        unique(e, t) {
          this.addEventListener(e, t, !1, !0, this);
        }
        addEventListener(e, t, n, r, i) {
          if (r) {
            for (let e of this._emitter.eventNames()) if (t === this._emitter.listeners(e)) return;
          }
          n === !0 ? this._emitter.once(e, t, i) : this._emitter.addListener(e, t, i);
        }
        removeEventListeners(e, t) {
          e ? this._emitter.removeListener(e, t) : this.removeAllEventListeners();
        }
        removeAllEventListeners() {
          this._emitter.removeAllListeners();
        }
        countEventListeners(e) {
          if (e) return this._emitter.listeners(e).length;
          {
            let e = 0;
            for (let t of this._emitter.eventNames()) e += this._emitter.listeners(t).length;
            return e;
          }
        }
        emit(e, ...t) {
          this._emitter.emit(e, ...t);
        }
      }),
      (iS = (e) => {
        setTimeout(e, 1 / 60);
      }),
      (aS = K.requestAnimationFrame || iS),
      (oS = (e) => aS(e)),
      (sS = 1 / 60),
      (cS = class extends rS {
        _started = !1;
        _frame = 0;
        _frameTasks = [];
        addFrameTask(e) {
          this._frameTasks.push(e);
        }
        _processFrameTasks() {
          let e = this._frameTasks,
            t = e.length;
          if (t !== 0) {
            for (let n = 0; n < t; n++) e[n]?.();
            e.length = 0;
          }
        }
        static set TimeStep(e) {
          sS = e;
        }
        static get TimeStep() {
          return sS;
        }
        constructor(e = !1) {
          (super(), e && this.start());
        }
        start() {
          return this._started
            ? this
            : ((this._frame = 0), (this._started = !0), oS(this.tick), this);
        }
        stop() {
          return ((this._started = !1), this);
        }
        get frame() {
          return this._frame;
        }
        get time() {
          return this._frame * sS;
        }
        tick = () => {
          this._started &&
            (oS(this.tick),
            this.emit(`update`, this._frame, sS),
            this.emit(`render`, this._frame, sS),
            this._processFrameTasks(),
            this._frame++);
        };
      }),
      (lS = new cS()),
      (uS = { target: co() ? `EXPORT` : `PREVIEW`, zoom: 1 }),
      (J = {
        canvas: `CANVAS`,
        export: `EXPORT`,
        thumbnail: `THUMBNAIL`,
        preview: `PREVIEW`,
        current: () => uS.target,
        hasRestrictions: () => {
          let e = uS.target;
          return e === `CANVAS` || e === `EXPORT`;
        },
      }),
      (dS = class {
        constructor(e, t, n) {
          ((this.animator = e),
            (this.updateCallback = t),
            (this.finishedCallback = n),
            this.animator.isReady() ||
              console.warn(`AnimationDriver initialized with animator that isn't ready`));
        }
        animator;
        updateCallback;
        finishedCallback;
        update = (e, t) => {
          if (this.animator.isFinished()) this.finish();
          else {
            let e = this.animator.next(t);
            this.updateCallback(e);
          }
        };
        finish() {
          this.finishedCallback && this.finishedCallback(this.animator.isFinished());
        }
        isFinished() {
          return this.animator.isFinished();
        }
      }),
      (fS = class extends dS {
        play() {
          if (uS.target !== J.preview) {
            this.finishedCallback?.(!1);
            return;
          }
          lS.on(`update`, this.update);
        }
        cancel() {
          lS.off(`update`, this.update);
        }
        finish() {
          (lS.off(`update`, this.update), super.finish());
        }
      }),
      (pS = { precalculate: !1, colorModel: `husl` }),
      (mS = class e {
        driver;
        constructor(t, n, r, i, a, o = fS) {
          this.resetFinishedPromise();
          let s = { ...pS },
            c = {};
          a && (Object.assign(s, a), Object.assign(c, a));
          let l;
          l = s.customInterpolation ? s.customInterpolation : new Qx(a);
          let u;
          ((u = i ? new i(c, l) : new Cx({}, l)),
            s.precalculate && (u = new tS({ animator: u })),
            u.setFrom(n),
            u.setTo(r));
          let d = (n) => {
              e.driverCallbackHandler(t, n);
            },
            f = (n) => {
              n &&
                (e.driverCallbackHandler(t, r),
                this.playStateSource === `running` && (this.playStateValue = `finished`));
            };
          this.driver = new o(u, d, f);
        }
        static driverCallbackHandler(e, t) {
          if (pa(e) || $x(e)) e.set(t);
          else {
            let n = e;
            vx.transaction((e) => {
              for (let r in n) {
                let i = n[r];
                pa(i) ? e(i, t[r]) : (n[r] = t[r]);
              }
            });
          }
        }
        playStateSource = `idle`;
        get playStateValue() {
          return this.playStateSource;
        }
        set playStateValue(e) {
          if (e !== this.playStateSource) {
            let t = e;
            switch (((this.playStateSource = e), e)) {
              case `idle`:
                (t === `running` && this.oncancel?.(),
                  this.readyResolve && this.readyResolve(),
                  this.resetReadyPromise());
                break;
              case `finished`:
                if (t === `idle`) {
                  console.warn(`Bad state transition`);
                  break;
                }
                (this.onfinish?.(), this.finishedResolve && this.finishedResolve());
                break;
              case `running`:
                this.resetReadyPromise();
                break;
            }
            (t === `finished` && this.resetFinishedPromise(),
              e === `finished` && (this.playStateValue = `idle`));
          }
        }
        get playState() {
          return this.playStateValue;
        }
        onfinish;
        oncancel;
        readyPromise = Promise.resolve();
        readyResolve = null;
        resetReadyPromise() {
          ((this.readyResolve = null),
            (this.readyPromise = new Promise((e, t) => {
              this.readyResolve = e;
            })));
        }
        get ready() {
          return this.readyPromise;
        }
        finishedPromise = Promise.resolve();
        finishedResolve = null;
        finishedReject = null;
        resetFinishedPromise() {
          ((this.finishedResolve = null),
            (this.finishedReject = null),
            (this.finishedPromise = new Promise((e, t) => {
              ((this.finishedResolve = e), (this.finishedReject = t));
            })),
            this.finishedPromise.catch((e) => {}));
        }
        get finished() {
          return this.finishedPromise;
        }
        play() {
          ((this.playStateValue = `running`), this.driver.play());
        }
        cancel() {
          this.playStateValue === `running` &&
            (this.driver.cancel(),
            this.playState !== `idle` && this.finishedReject && this.finishedReject(`AbortError`),
            (this.playStateValue = `idle`));
        }
        finish() {
          this.playStateSource === `running` &&
            ((this.playStateValue = `finished`), this.driver.finish());
        }
        isFinished() {
          return this.playStateValue === `finished`;
        }
      }),
      (hS = (e) => ({
        correct: (t, { projectionDelta: n, treeScale: r }) => {
          if ((typeof t == `string` && (t = parseFloat(t)), t === 0)) return `0px`;
          let i = t;
          return (
            n && r && ((i = Math.round(t / n[e].scale / r[e])), (i = Math.max(i, 1))),
            i + `px`
          );
        },
      })),
      Me({
        borderTopWidth: hS(`y`),
        borderLeftWidth: hS(`x`),
        borderRightWidth: hS(`x`),
        borderBottomWidth: hS(`y`),
      }),
      (gS = !1),
      (_S = `calc(`),
      (vS = `*`),
      (yS = {
        correct: (e, t) => {
          if (!t.target) return e;
          if (typeof e == `string`) {
            if (e.startsWith(_S)) {
              let [n, ...r] = e.slice(_S.length).split(vS);
              if (ot(n) || !Fe.test(n.trim())) return e;
              let i = parseFloat(n),
                a = uo(i, t.target.x),
                o = uo(i, t.target.y);
              return `${fo(a, r)} ${fo(o, r)}`;
            }
            if (Fe.test(e)) e = parseFloat(e);
            else return e;
          }
          return `${uo(e, t.target.x)}% ${uo(e, t.target.y)}%`;
        },
      }),
      (bS = {
        borderRadius: {
          ...yS,
          applyTo: [
            `borderTopLeftRadius`,
            `borderTopRightRadius`,
            `borderBottomLeftRadius`,
            `borderBottomRightRadius`,
          ],
        },
        borderTopLeftRadius: yS,
        borderTopRightRadius: yS,
        borderBottomLeftRadius: yS,
        borderBottomRightRadius: yS,
      }),
      (xS = (() => {
        function e(e, t, n, r) {
          return pa(e) ? po(e, t, n, r) : je(e, t, n);
        }
        return (
          (e.spring = (t, n, r) => e(t, n, Px, r)),
          (e.bezier = (t, n, r) => e(t, n, Cx, r)),
          (e.linear = (t, n, r) => e.bezier(t, n, { ...r, curve: `linear` })),
          (e.ease = (t, n, r) => e.bezier(t, n, { ...r, curve: `ease` })),
          (e.easeIn = (t, n, r) => e.bezier(t, n, { ...r, curve: `ease-in` })),
          (e.easeOut = (t, n, r) => e.bezier(t, n, { ...r, curve: `ease-out` })),
          (e.easeInOut = (t, n, r) => e.bezier(t, n, { ...r, curve: `ease-in-out` })),
          e
        );
      })()),
      (SS = f.createContext({
        getLayoutId: (e) => null,
        persistLayoutIdCache: () => {},
        top: !1,
        enabled: !0,
      })),
      (CS = {
        background: void 0,
        display: `flex`,
        flexDirection: `column`,
        justifyContent: `center`,
        alignItems: `center`,
        lineHeight: `1.4em`,
        textOverflow: `ellipsis`,
        overflow: `hidden`,
        minHeight: 0,
        width: `100%`,
        height: `100%`,
      }),
      (wS = {
        ...CS,
        border: `1px solid rgba(149, 149, 149, 0.15)`,
        borderRadius: 6,
        fontSize: `12px`,
        backgroundColor: `rgba(149, 149, 149, 0.1)`,
        color: `#a5a5a5`,
      }),
      (TS = {
        overflow: `hidden`,
        whiteSpace: `nowrap`,
        textOverflow: `ellipsis`,
        maxWidth: `100%`,
        flexShrink: 0,
        padding: `0 10px`,
      }),
      (ES = { ...TS, fontWeight: 500 }),
      (DS = {
        ...TS,
        whiteSpace: `pre`,
        maxHeight: `calc(50% - calc(20px * var(--framerInternalCanvas-canvasPlaceholderContentScaleFactor, 1)))`,
        WebkitMaskImage: `linear-gradient(to bottom, black 80%, transparent 100%)`,
      }),
      (OS = (e) => e),
      (kS =
        /^(?:children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|[dkrxyz]|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y1|y2|yChannelSelector|zoomAndPan|for|class|autofocus|(?:[Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*)$/u),
      (AS = So(
        (e) =>
          kS.test(e) || (e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91)
      )),
      (jS = (e) => () => {
        da(e);
      }),
      (MS = () => () => {}),
      (NS = {
        imagePlaceholderSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="126" height="126"><path id="a" d="M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z" fill="rgb(136, 136, 136, 0.2)" fill-rule="evenodd"/></svg>`,
        useImageSource(e) {
          return e.src ?? ``;
        },
        useImageElement(e, t, n) {
          let r = FS.useImageSource(e, t, n);
          return d(() => {
            let t = new Image();
            return ((t.src = r), e.srcSet && (t.srcset = e.srcSet), t);
          }, [r, e.srcSet]);
        },
        canRenderOptimizedCanvasImage() {
          return !1;
        },
        fontStore: {
          isSelectorLoaded() {
            return !0;
          },
          async loadFonts() {
            return { newlyLoadedFontCount: 0 };
          },
          async loadWebFontsFromSelectors() {
            return [];
          },
          async loadMissingFonts() {},
        },
        isOnPageCanvas: !1,
      }),
      (PS = !1),
      (FS = new Proxy(NS, {
        get(e, t, n) {
          return Reflect.has(e, t)
            ? Reflect.get(e, t, n)
            : [`getLogger`].includes(String(t))
              ? MS()
              : jS(
                  PS
                    ? `${String(t)} is not available in this version of Framer.`
                    : `${String(t)} is only available inside of Framer. https://www.framer.com/`
                );
        },
      })),
      (IS = {
        isSelectorLoaded(e) {
          return FS.fontStore.isSelectorLoaded(e);
        },
        loadFonts(e) {
          return FS.fontStore.loadFonts(e);
        },
        loadWebFontsFromSelectors(e) {
          return FS.fontStore.loadWebFontsFromSelectors(e);
        },
        loadMissingFonts(e, t) {
          return FS.fontStore.loadMissingFonts(e, t);
        },
      }),
      (LS = { borderRadius: `inherit`, cornerShape: `inherit` }),
      (RS = [1, 2, 2.2]),
      (zS = [512, 1024, 2048, 4096]),
      (BS = 512),
      (VS = { position: `absolute`, ...LS, top: 0, right: 0, bottom: 0, left: 0 }),
      (HS = `src`),
      (US = {
        isImageObject: function (e) {
          return !e || typeof e == `string` ? !1 : typeof e == `object` && HS in e;
        },
      }),
      (WS = (() => {
        function e(e, t) {
          return { a: e, b: t };
        }
        return (
          (e.offset = (t, n) => {
            let r = Wo(va.angleFromX(t.a, t.b)),
              i = n * Math.sin(r),
              a = n * Math.cos(r);
            return e({ x: t.a.x + i, y: t.a.y - a }, { x: t.b.x + i, y: t.b.y - a });
          }),
          (e.intersection = (e, t, n) => {
            let r = e.a.x,
              i = e.a.y,
              a = e.b.x,
              o = e.b.y,
              s = t.a.x,
              c = t.a.y,
              l = t.b.x,
              u = t.b.y,
              d = (l - s) * (c - i) - (u - c) * (s - r),
              f = (l - s) * (o - i) - (u - c) * (a - r),
              p = (a - r) * (c - i) - (o - i) * (s - r);
            if ((d === 0 && f === 0) || f === 0) return null;
            let m = d / f,
              h = p / f;
            return n && (m < 0 || m > 1 || h < 0 || h > 1)
              ? null
              : { x: r + m * (a - r), y: i + m * (o - i) };
          }),
          (e.intersectionAngle = (e, t) => {
            let n = e.b.x - e.a.x,
              r = e.b.y - e.a.y,
              i = t.b.x - t.a.x,
              a = t.b.y - t.a.y;
            return Math.atan2(n * a - r * i, n * i + r * a) * (180 / Math.PI);
          }),
          (e.isOrthogonal = (e) => e.a.x === e.b.x || e.a.y === e.b.y),
          (e.perpendicular = (t, n) => {
            let r = t.a.x - t.b.x,
              i = t.a.y - t.b.y;
            return e(va(n.x - i, n.y + r), n);
          }),
          (e.projectPoint = (t, n) => {
            let r = e.perpendicular(t, n);
            return e.intersection(t, r);
          }),
          (e.pointAtPercentDistance = (t, n) => {
            let r = e.distance(t),
              i = (n * r) / r;
            return { x: i * t.b.x + (1 - i) * t.a.x, y: i * t.b.y + (1 - i) * t.a.y };
          }),
          (e.distance = (e) => va.distance(e.a, e.b)),
          e
        );
      })()),
      (Y = {
        equals: function (e, t) {
          return e === t
            ? !0
            : !e || !t
              ? !1
              : e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
        },
        from: (e) => ({ x: e.x, y: e.y, width: e.width, height: e.height }),
        atOrigin: (e) => ({ x: 0, y: 0, width: e.width, height: e.height }),
        fromTwoPoints: (e, t) => ({
          x: Math.min(e.x, t.x),
          y: Math.min(e.y, t.y),
          width: Math.abs(e.x - t.x),
          height: Math.abs(e.y - t.y),
        }),
        fromRect: (e) => ({
          x: e.left,
          y: e.top,
          width: e.right - e.left,
          height: e.bottom - e.top,
        }),
        multiply: (e, t) => ({ x: e.x * t, y: e.y * t, width: e.width * t, height: e.height * t }),
        divide: (e, t) => Y.multiply(e, 1 / t),
        offset: (e, t) => {
          let n = typeof t.x == `number` ? t.x : 0,
            r = typeof t.y == `number` ? t.y : 0;
          return { ...e, x: e.x + n, y: e.y + r };
        },
        inflate: (e, t) => {
          if (t === 0) return e;
          let n = 2 * t;
          return { x: e.x - t, y: e.y - t, width: e.width + n, height: e.height + n };
        },
        pixelAligned: (e) => {
          let t = Math.round(e.x),
            n = Math.round(e.y),
            r = Math.round(e.x + e.width),
            i = Math.round(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        halfPixelAligned: (e) => {
          let t = Math.round(e.x * 2) / 2,
            n = Math.round(e.y * 2) / 2,
            r = Math.round((e.x + e.width) * 2) / 2,
            i = Math.round((e.y + e.height) * 2) / 2;
          return { x: t, y: n, width: Math.max(r - t, 1), height: Math.max(i - n, 1) };
        },
        round: (e, t = 0) => ({
          x: ha(e.x, t),
          y: ha(e.y, t),
          width: ha(e.width, t),
          height: ha(e.height, t),
        }),
        roundToOutside: (e) => {
          let t = Math.floor(e.x),
            n = Math.floor(e.y),
            r = Math.ceil(e.x + e.width),
            i = Math.ceil(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        minX: (e) => e.x,
        maxX: (e) => e.x + e.width,
        minY: (e) => e.y,
        maxY: (e) => e.y + e.height,
        positions: (e) => ({
          minX: e.x,
          midX: e.x + e.width / 2,
          maxX: Y.maxX(e),
          minY: e.y,
          midY: e.y + e.height / 2,
          maxY: Y.maxY(e),
        }),
        center: (e) => ({ x: e.x + e.width / 2, y: e.y + e.height / 2 }),
        boundingRectFromPoints: (e) => {
          let t = 1 / 0,
            n = -1 / 0,
            r = 1 / 0,
            i = -1 / 0;
          for (let a = 0; a < e.length; a++) {
            let o = e[a];
            ((t = Math.min(t, o.x)),
              (n = Math.max(n, o.x)),
              (r = Math.min(r, o.y)),
              (i = Math.max(i, o.y)));
          }
          return { x: t, y: r, width: n - t, height: i - r };
        },
        fromPoints: (e) => {
          let [t, n, r, i] = e,
            { x: a, y: o } = t;
          return { x: a, y: o, width: va.distance(t, n), height: va.distance(t, i) };
        },
        merge: (...e) => {
          let t = { x: Math.min(...e.map(Y.minX)), y: Math.min(...e.map(Y.minY)) },
            n = { x: Math.max(...e.map(Y.maxX)), y: Math.max(...e.map(Y.maxY)) };
          return Y.fromTwoPoints(t, n);
        },
        intersection: (e, t) => {
          let n = Math.max(e.x, t.x),
            r = Math.min(e.x + e.width, t.x + t.width),
            i = Math.max(e.y, t.y),
            a = Math.min(e.y + e.height, t.y + t.height);
          return { x: n, y: i, width: r - n, height: a - i };
        },
        points: (e) => [
          { x: Y.minX(e), y: Y.minY(e) },
          { x: Y.minX(e), y: Y.maxY(e) },
          { x: Y.maxX(e), y: Y.minY(e) },
          { x: Y.maxX(e), y: Y.maxY(e) },
        ],
        pointsAtOrigin: (e) => [
          { x: 0, y: 0 },
          { x: e.width, y: 0 },
          { x: e.width, y: e.height },
          { x: 0, y: e.height },
        ],
        transform: (e, t) => {
          let { x: n, y: r } = t.transformPoint({ x: e.x, y: e.y }),
            { x: i, y: a } = t.transformPoint({ x: e.x + e.width, y: e.y }),
            { x: o, y: s } = t.transformPoint({ x: e.x + e.width, y: e.y + e.height }),
            { x: c, y: l } = t.transformPoint({ x: e.x, y: e.y + e.height }),
            u = Math.min(n, i, o, c),
            d = Math.max(n, i, o, c) - u,
            f = Math.min(r, a, s, l);
          return { x: u, y: f, width: d, height: Math.max(r, a, s, l) - f };
        },
        containsPoint: (e, t) =>
          !(
            t.x < Y.minX(e) ||
            t.x > Y.maxX(e) ||
            t.y < Y.minY(e) ||
            t.y > Y.maxY(e) ||
            Number.isNaN(e.x) ||
            Number.isNaN(e.y)
          ),
        containsRect: (e, t) => {
          for (let n of Y.points(t)) if (!Y.containsPoint(e, n)) return !1;
          return !0;
        },
        toCSS: (e) => ({
          display: `block`,
          transform: `translate(${e.x}px, ${e.y}px)`,
          width: `${e.width}px`,
          height: `${e.height}px`,
        }),
        inset: (e, t) => ({
          x: e.x + t,
          y: e.y + t,
          width: Math.max(0, e.width - 2 * t),
          height: Math.max(0, e.height - 2 * t),
        }),
        intersects: (e, t) =>
          !(t.x >= Y.maxX(e) || Y.maxX(t) <= e.x || t.y >= Y.maxY(e) || Y.maxY(t) <= e.y),
        overlapHorizontally: (e, t) => {
          let n = Y.maxX(e),
            r = Y.maxX(t);
          return n > t.x && r > e.x;
        },
        overlapVertically: (e, t) => {
          let n = Y.maxY(e),
            r = Y.maxY(t);
          return n > t.y && r > e.y;
        },
        doesNotIntersect: (e, t) => !t.some((t) => Y.intersects(t, e)),
        isEqual: (e, t) => Y.equals(e, t),
        cornerPoints: (e) => {
          let t = e.x,
            n = e.x + e.width,
            r = e.y,
            i = e.y + e.height;
          return [
            { x: t, y: r },
            { x: n, y: r },
            { x: n, y: i },
            { x: t, y: i },
          ];
        },
        midPoints: (e) => {
          let t = e.x,
            n = e.x + e.width / 2,
            r = e.x + e.width,
            i = e.y,
            a = e.y + e.height / 2,
            o = e.y + e.height;
          return [
            { x: n, y: i },
            { x: r, y: a },
            { x: n, y: o },
            { x: t, y: a },
          ];
        },
        pointDistance: (e, t) => {
          let n = 0,
            r = 0;
          return (
            t.x < e.x ? (n = e.x - t.x) : t.x > Y.maxX(e) && (n = t.x - Y.maxX(e)),
            t.y < e.y ? (r = e.y - t.y) : t.y > Y.maxY(e) && (r = t.y - Y.maxY(e)),
            va.distance({ x: n, y: r }, { x: 0, y: 0 })
          );
        },
        delta: (e, t) => {
          let n = { x: Y.minX(e), y: Y.minY(e) },
            r = { x: Y.minX(t), y: Y.minY(t) };
          return { x: n.x - r.x, y: n.y - r.y };
        },
        withMinSize: (e, t) => {
          let { width: n, height: r } = t,
            i = e.width - n,
            a = e.height - r;
          return {
            width: Math.max(e.width, n),
            height: Math.max(e.height, r),
            x: e.width < n ? e.x + i / 2 : e.x,
            y: e.height < r ? e.y + a / 2 : e.y,
          };
        },
        anyPointsOutsideRect: (e, t) => {
          let n = Y.minX(e),
            r = Y.minY(e),
            i = Y.maxX(e),
            a = Y.maxY(e);
          for (let e of t) if (e.x < n || e.x > i || e.y < r || e.y > a) return !0;
          return !1;
        },
        edges: (e) => {
          let [t, n, r, i] = Y.cornerPoints(e);
          return [WS(t, n), WS(n, r), WS(r, i), WS(i, t)];
        },
        rebaseRectOnto: (e, t, n, r) => {
          let i = { ...e };
          switch (n) {
            case `bottom`:
            case `top`:
              switch (r) {
                case `start`:
                  i.x = t.x;
                  break;
                case `center`:
                  i.x = t.x + t.width / 2 - e.width / 2;
                  break;
                case `end`:
                  i.x = t.x + t.width - e.width;
                  break;
                default:
                  H(r);
              }
              break;
            case `left`:
              i.x = t.x - e.width;
              break;
            case `right`:
              i.x = t.x + t.width;
              break;
            default:
              H(n);
          }
          switch (n) {
            case `left`:
            case `right`:
              switch (r) {
                case `start`:
                  i.y = t.y;
                  break;
                case `center`:
                  i.y = t.y + t.height / 2 - e.height / 2;
                  break;
                case `end`:
                  i.y = t.y + t.height - e.height;
                  break;
                default:
                  H(r);
              }
              break;
            case `top`:
              i.y = t.y - e.height;
              break;
            case `bottom`:
              i.y = t.y + t.height;
              break;
            default:
              H(n);
          }
          return i;
        },
        constrain: (e, t) => {
          if (!t) return e;
          let n = Math.max(e.y, t.y);
          n = Math.min(n, t.y + t.height - e.height);
          let r = Math.max(e.x, t.x);
          return (
            (r = Math.min(r, t.x + t.width - e.width)),
            { x: r, y: n, width: e.width, height: e.height }
          );
        },
        closestEdge: (e, t) => {
          let n = WS(t, Y.center(e)),
            r = Y.edges(e);
          for (let e = 0; e < r.length; e++) {
            let t = r[e];
            if (t && WS.intersection(n, t, !0)) {
              let n = GS[e];
              return (V(n, () => `Invalid edge name: ${JSON.stringify(GS)}`), { edge: t, name: n });
            }
          }
        },
        closestRect: (e, t) => {
          let n = 0,
            r = e[0];
          V(r, `Rect array is empty`);
          let i = Y.pointDistance(r, t);
          for (let a = 1; a < e.length; a += 1) {
            let o = e[a];
            V(o);
            let s = Y.pointDistance(o, t);
            if ((s < i && ((n = a), (r = o), (i = s)), i === 0)) break;
          }
          return { rect: r, index: n };
        },
      }),
      (GS = [`top`, `right`, `bottom`, `left`]),
      (KS = {
        quickfix: (e) => (
          (Go(e.widthType) || Go(e.heightType)) && (e.aspectRatio = null),
          U(e.aspectRatio) &&
            (e.left && e.right && (e.widthType = 0),
            e.top && e.bottom && (e.heightType = 0),
            e.left && e.right && e.top && e.bottom && (e.bottom = !1),
            e.widthType !== 0 && e.heightType !== 0 && (e.heightType = 0)),
          e.left &&
            e.right &&
            ((e.fixedSize || Go(e.widthType) || U(e.maxWidth)) && (e.right = !1),
            (e.widthType = 0)),
          e.top &&
            e.bottom &&
            ((e.fixedSize || Go(e.heightType) || U(e.maxHeight)) && (e.bottom = !1),
            (e.heightType = 0)),
          e
        ),
      }),
      (qS = {
        fromProperties: (e) => {
          let {
              left: t,
              right: n,
              top: r,
              bottom: i,
              width: a,
              height: o,
              centerX: s,
              centerY: c,
              aspectRatio: l,
              autoSize: u,
            } = e,
            d = KS.quickfix({
              left: U(t) || pa(t),
              right: U(n) || pa(n),
              top: U(r) || pa(r),
              bottom: U(i) || pa(i),
              widthType: Ko(a),
              heightType: Ko(o),
              aspectRatio: l || null,
              fixedSize: u === !0,
            }),
            f = null,
            p = null,
            m = 0,
            h = 0;
          if (d.widthType !== 0 && typeof a == `string`) {
            let e = parseFloat(a);
            a.endsWith(`fr`)
              ? ((m = 3), (f = e))
              : a === `auto`
                ? (m = 2)
                : ((m = 1), (f = e / 100));
          } else a !== void 0 && typeof a != `string` && (f = vx.getNumber(a));
          if (d.heightType !== 0 && typeof o == `string`) {
            let e = parseFloat(o);
            o.endsWith(`fr`)
              ? ((h = 3), (p = e))
              : o === `auto`
                ? (h = 2)
                : ((h = 1), (p = parseFloat(o) / 100));
          } else o !== void 0 && typeof o != `string` && (p = vx.getNumber(o));
          let g = 0.5,
            _ = 0.5;
          return (
            s && (g = parseFloat(s) / 100),
            c && (_ = parseFloat(c) / 100),
            {
              left: d.left ? vx.getNumber(t) : null,
              right: d.right ? vx.getNumber(n) : null,
              top: d.top ? vx.getNumber(r) : null,
              bottom: d.bottom ? vx.getNumber(i) : null,
              widthType: m,
              heightType: h,
              width: f,
              height: p,
              aspectRatio: d.aspectRatio || null,
              centerAnchorX: g,
              centerAnchorY: _,
            }
          );
        },
        toSize: (e, t, n, r) => {
          let i = null,
            a = null,
            o = t?.sizing ? vx.getNumber(t?.sizing.width) : null,
            s = t?.sizing ? vx.getNumber(t?.sizing.height) : null,
            c = Qo(e.left, e.right);
          if (o && U(c)) i = o - c;
          else if (n && Go(e.widthType)) i = n.width;
          else if (U(e.width))
            switch (e.widthType) {
              case 0:
                i = e.width;
                break;
              case 3:
                i = r ? (r.freeSpaceInParent.width / r.freeSpaceUnitDivisor.width) * e.width : null;
                break;
              case 1:
              case 4:
                o && (i = o * e.width);
                break;
              case 2:
              case 5:
                break;
              default:
                H(e.widthType);
            }
          let l = Qo(e.top, e.bottom);
          if (s && U(l)) a = s - l;
          else if (n && Go(e.heightType)) a = n.height;
          else if (U(e.height))
            switch (e.heightType) {
              case 0:
                a = e.height;
                break;
              case 3:
                a = r
                  ? (r.freeSpaceInParent.height / r.freeSpaceUnitDivisor.height) * e.height
                  : null;
                break;
              case 1:
              case 4:
                s && (a = s * e.height);
                break;
              case 2:
              case 5:
                break;
              default:
                H(e.heightType);
            }
          return Zo(i, a, e, { height: s ?? 0, width: o ?? 0 }, t?.viewport);
        },
        toRect: (e, t = null, n = null, r = !1, i = null) => {
          let a = e.left || 0,
            o = e.top || 0,
            { width: s, height: c } = qS.toSize(e, t, n, i),
            l = t?.positioning ?? null,
            u = l ? vx.getNumber(l.width) : null,
            d = l ? vx.getNumber(l.height) : null;
          (e.left === null
            ? u && e.right !== null
              ? (a = u - e.right - s)
              : u && (a = e.centerAnchorX * u - s / 2)
            : (a = e.left),
            e.top === null
              ? d && e.bottom !== null
                ? (o = d - e.bottom - c)
                : d && (o = e.centerAnchorY * d - c / 2)
              : (o = e.top));
          let f = { x: a, y: o, width: s, height: c };
          return r ? Y.pixelAligned(f) : f;
        },
      }),
      (JS = 200),
      (YS = 200),
      (XS = f.createContext({ parentSize: 0 })),
      (ZS = (e) => {
        let t = os(),
          { parentSize: n, children: r } = e,
          i = f.useMemo(() => ({ parentSize: n }), [cs(n), ls(n)]);
        return t === 1
          ? r
            ? A(E, { children: r })
            : null
          : A(XS.Provider, { value: i, children: r });
      }),
      (QS = f.createContext(void 0)),
      ($S = new Set()),
      (nC = `style[data-framer-css-ssr-minified]`),
      (rC = (() => {
        if (!Ln()) return new Set();
        let e = document.querySelector(nC)?.getAttribute(`data-framer-components`);
        return e ? new Set(e.split(` `)) : new Set();
      })()),
      (iC = `data-framer-css-ssr`),
      (aC = (e, t, n) => (
        _s() &&
          n !== void 0 &&
          !tt(t) &&
          vs(
            n,
            (Array.isArray(t)
              ? t
              : t.split(`
`)
            ).filter(Boolean)
          ),
        f.forwardRef((r, i) => {
          let { sheet: o, cache: s } = f.useContext(QS) ?? {},
            c = n;
          if (!Ln()) {
            tt(t) && (t = t(ys(), r));
            let e = Array.isArray(t)
              ? t.join(`
`)
              : t;
            sC.add(e, c);
          }
          return (
            a(() => {
              (c && rC.has(c)) ||
                (tt(t)
                  ? t(ys(), r)
                  : Array.isArray(t)
                    ? t
                    : t.split(`
`)
                ).forEach((e) => e && gs(e, o, s));
            }, []),
            A(e, { ...r, ref: i })
          );
        })
      )),
      (oC = class {
        styles = new Set();
        componentIds = new Set();
        add(e, t) {
          (this.styles.add(e), t && this.componentIds.add(t));
        }
        getStyles() {
          return this.styles;
        }
        getComponentIds() {
          return this.componentIds;
        }
        clear() {
          (this.styles.clear(), this.componentIds.clear());
        }
      }),
      (sC = new oC()),
      (cC = `--framer-will-change-override`),
      (lC = `--framer-will-change-effect-override`),
      (uC = `--framer-will-change-filter-override`),
      (dC = `--overflow-clip-fallback`),
      (fC = `--one-if-corner-shape-supported`),
      (pC = [
        `[data-framer-component-type="DeprecatedRichText"] { cursor: inherit; }`,
        `
[data-framer-component-type="DeprecatedRichText"] .text-styles-preset-reset {
    --framer-font-family: Inter, Inter Placeholder, sans-serif;
    --framer-font-style: normal;
    --framer-font-weight: 500;
    --framer-text-color: #000;
    --framer-font-size: 16px;
    --framer-letter-spacing: 0;
    --framer-text-transform: none;
    --framer-text-decoration: none;
    --framer-line-height: 1.2em;
    --framer-text-alignment: start;
    --framer-font-open-type-features: normal;
    --font-variation-settings: normal;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] p,
[data-framer-component-type="DeprecatedRichText"] div,
[data-framer-component-type="DeprecatedRichText"] h1,
[data-framer-component-type="DeprecatedRichText"] h2,
[data-framer-component-type="DeprecatedRichText"] h3,
[data-framer-component-type="DeprecatedRichText"] h4,
[data-framer-component-type="DeprecatedRichText"] h5,
[data-framer-component-type="DeprecatedRichText"] h6 {
    margin: 0;
    padding: 0;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] p,
[data-framer-component-type="DeprecatedRichText"] div,
[data-framer-component-type="DeprecatedRichText"] h1,
[data-framer-component-type="DeprecatedRichText"] h2,
[data-framer-component-type="DeprecatedRichText"] h3,
[data-framer-component-type="DeprecatedRichText"] h4,
[data-framer-component-type="DeprecatedRichText"] h5,
[data-framer-component-type="DeprecatedRichText"] h6,
[data-framer-component-type="DeprecatedRichText"] li,
[data-framer-component-type="DeprecatedRichText"] ol,
[data-framer-component-type="DeprecatedRichText"] ul,
[data-framer-component-type="DeprecatedRichText"] span:not([data-text-fill]) {
    font-family: var(--framer-font-family, Inter, Inter Placeholder, sans-serif);
    font-style: var(--framer-font-style, normal);
    font-weight: var(--framer-font-weight, 400);
    color: var(--framer-text-color, #000);
    font-size: var(--framer-font-size, 16px);
    letter-spacing: var(--framer-letter-spacing, 0);
    text-transform: var(--framer-text-transform, none);
    text-decoration: var(--framer-text-decoration, none);
    line-height: var(--framer-line-height, 1.2em);
    text-align: var(--framer-text-alignment, start);
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] p:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] div:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h1:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h2:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h3:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h4:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h5:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h6:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] ol:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] ul:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] .framer-image:not(:first-child) {
    margin-top: var(--framer-paragraph-spacing, 0);
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] span[data-text-fill] {
    display: inline-block;
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] a,
[data-framer-component-type="DeprecatedRichText"] a span:not([data-text-fill]) {
    font-family: var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
    font-style: var(--framer-link-font-style, var(--framer-font-style, normal));
    font-weight: var(--framer-link-font-weight, var(--framer-font-weight, 400));
    color: var(--framer-link-text-color, var(--framer-text-color, #000));
    font-size: var(--framer-link-font-size, var(--framer-font-size, 16px));
    text-transform: var(--framer-link-text-transform, var(--framer-text-transform, none));
    text-decoration: var(--framer-link-text-decoration, var(--framer-text-decoration, none));
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] a:hover,
[data-framer-component-type="DeprecatedRichText"] a:hover span:not([data-text-fill]) {
    font-family: var(--framer-link-hover-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)));
    font-style: var(--framer-link-hover-font-style, var(--framer-link-font-style, var(--framer-font-style, normal)));
    font-weight: var(--framer-link-hover-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400)));
    color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-text-color, #000)));
    font-size: var(--framer-link-hover-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px)));
    text-transform: var(--framer-link-hover-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none)));
    text-decoration: var(--framer-link-hover-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none)));
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] a[data-framer-page-link-current],
[data-framer-component-type="DeprecatedRichText"] a[data-framer-page-link-current] span:not([data-text-fill]):not([data-nested-link]) {
    font-family: var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)));
    font-style: var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal)));
    font-weight: var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400)));
    color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000)));
    font-size: var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px)));
    text-transform: var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none)));
    text-decoration: var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none)));
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] a[data-framer-page-link-current]:hover,
[data-framer-component-type="DeprecatedRichText"] a[data-framer-page-link-current]:hover span:not([data-text-fill]):not([data-nested-link]) {
    font-family: var(--framer-link-hover-font-family, var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif))));
    font-style: var(--framer-link-hover-font-style, var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal))));
    font-weight: var(--framer-link-hover-font-weight, var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400))));
    color: var(--framer-link-hover-text-color, var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000))));
    font-size: var(--framer-link-hover-font-size, var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px))));
    text-transform: var(--framer-link-hover-text-transform, var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none))));
    text-decoration: var(--framer-link-hover-text-decoration, var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none))));
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] strong {
    font-weight: bolder;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] em {
    font-style: italic;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] .framer-image {
    display: block;
    max-width: 100%;
    height: auto;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] ul,
[data-framer-component-type="DeprecatedRichText"] ol {
    display: table;
    width: 100%;
    padding-left: 0;
    margin: 0;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] li {
    display: table-row;
    counter-increment: list-item;
    list-style: none;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] ol > li::before {
    display: table-cell;
    width: 2.25ch;
    box-sizing: border-box;
    padding-right: 0.75ch;
    content: counter(list-item) ".";
    white-space: nowrap;
}
`,
        `
[data-framer-component-type="DeprecatedRichText"] ul > li::before {
    display: table-cell;
    width: 2.25ch;
    box-sizing: border-box;
    padding-right: 0.75ch;
    content: "•";
}
`,
      ]),
      (mC = ((e) => (
        (e.Padding = `--framer-input-padding`),
        (e.BorderRadiusTopLeft = `--framer-input-border-radius-top-left`),
        (e.BorderRadiusTopRight = `--framer-input-border-radius-top-right`),
        (e.BorderRadiusBottomRight = `--framer-input-border-radius-bottom-right`),
        (e.BorderRadiusBottomLeft = `--framer-input-border-radius-bottom-left`),
        (e.CornerShape = `--framer-input-corner-shape`),
        (e.BorderColor = `--framer-input-border-color`),
        (e.BorderTopWidth = `--framer-input-border-top-width`),
        (e.BorderRightWidth = `--framer-input-border-right-width`),
        (e.BorderBottomWidth = `--framer-input-border-bottom-width`),
        (e.BorderLeftWidth = `--framer-input-border-left-width`),
        (e.BorderStyle = `--framer-input-border-style`),
        (e.Background = `--framer-input-background`),
        (e.FontFamily = `--framer-input-font-family`),
        (e.FontWeight = `--framer-input-font-weight`),
        (e.FontSize = `--framer-input-font-size`),
        (e.FontColor = `--framer-input-font-color`),
        (e.FontStyle = `--framer-input-font-style`),
        (e.FontLetterSpacing = `--framer-input-font-letter-spacing`),
        (e.FontTextAlignment = `--framer-input-font-text-alignment`),
        (e.FontLineHeight = `--framer-input-font-line-height`),
        (e.FontOpenType = `--framer-input-font-open-type-features`),
        (e.FontVariationAxes = `--framer-input-font-variation-axes`),
        (e.PlaceholderColor = `--framer-input-placeholder-color`),
        (e.BoxShadow = `--framer-input-box-shadow`),
        (e.FocusedBorderColor = `--framer-input-focused-border-color`),
        (e.FocusedBorderWidth = `--framer-input-focused-border-width`),
        (e.FocusedBorderStyle = `--framer-input-focused-border-style`),
        (e.FocusedBackground = `--framer-input-focused-background`),
        (e.FocusedBoxShadow = `--framer-input-focused-box-shadow`),
        (e.FocusedTransition = `--framer-input-focused-transition`),
        (e.BooleanCheckedBackground = `--framer-input-boolean-checked-background`),
        (e.BooleanCheckedBorderColor = `--framer-input-boolean-checked-border-color`),
        (e.BooleanCheckedBorderWidth = `--framer-input-boolean-checked-border-width`),
        (e.BooleanCheckedBorderStyle = `--framer-input-boolean-checked-border-style`),
        (e.BooleanCheckedBoxShadow = `--framer-input-boolean-checked-box-shadow`),
        (e.BooleanCheckedTransition = `--framer-input-boolean-checked-transition`),
        (e.InvalidTextColor = `--framer-input-invalid-text-color`),
        (e.IconBackgroundImage = `--framer-input-icon-image`),
        (e.IconMaskImage = `--framer-input-icon-mask-image`),
        (e.IconColor = `--framer-input-icon-color`),
        (e.IconContent = `--framer-input-icon-content`),
        (e.WrapperHeight = `--framer-input-wrapper-height`),
        e
      ))(mC || {})),
      (X = mC),
      (hC = `framer-form-input`),
      (gC = `framer-form-input-wrapper`),
      (_C = `framer-form-input-empty`),
      (vC = `framer-form-input-forced-focus`),
      (Z = (() => {
        function e(e, t) {
          let n = ` `;
          for (let e in t) {
            let r = t[e];
            (V(r !== void 0, "Encountered `undefined` in CSSDeclaration"),
              (n += `${e.replace(/([A-Z])/gu, `-$1`).toLowerCase()}: ${bs(r)}; `));
          }
          return e + ` {` + n + `}`;
        }
        return (
          (e.variable = (...e) => {
            let t = e[e.length - 1];
            V(t !== void 0, "Zero variables passed to `css.variable`");
            let n = t.startsWith(`--`) ? `var(${t})` : t;
            for (let t = e.length - 2; t >= 0; t--) n = `var(${e[t]}, ${n})`;
            return n;
          }),
          e
        );
      })()),
      (yC = [
        Z(`.${hC}`, {
          padding: Z.variable(X.Padding),
          background: `transparent`,
          fontFamily: Z.variable(X.FontFamily),
          fontWeight: Z.variable(X.FontWeight),
          fontSize: Z.variable(X.FontSize),
          fontStyle: Z.variable(X.FontStyle),
          color: Z.variable(X.FontColor),
          fontFeatureSettings: Z.variable(X.FontOpenType),
          fontVariationSettings: Z.variable(X.FontVariationAxes),
          border: `none`,
          textOverflow: `ellipsis`,
          whiteSpace: `nowrap`,
          overflow: `hidden`,
          width: `100%`,
          height: Z.variable(X.WrapperHeight, `100%`),
          letterSpacing: Z.variable(X.FontLetterSpacing),
          textAlign: Z.variable(X.FontTextAlignment),
          lineHeight: Z.variable(X.FontLineHeight),
        }),
        Z(`.${hC}:focus-visible`, { outline: `none` }),
      ]),
      (bC = [Z(`.${gC}`, { overflow: `hidden` })]),
      (xC = `var(${X.BorderTopWidth}) var(${X.BorderRightWidth}) var(${X.BorderBottomWidth}) var(${X.BorderLeftWidth})`),
      (SC = [
        `.${gC}:after {
        content: "";
        pointer-events: none;
        box-sizing: border-box;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-top-left-radius: var(${X.BorderRadiusTopLeft});
        border-top-right-radius: var(${X.BorderRadiusTopRight});
        border-bottom-right-radius: var(${X.BorderRadiusBottomRight});
        border-bottom-left-radius: var(${X.BorderRadiusBottomLeft});
        corner-shape: var(${X.CornerShape});
        border-color: var(${X.BorderColor});
        border-top-width: var(${X.BorderTopWidth});
        border-right-width: var(${X.BorderRightWidth});
        border-bottom-width: var(${X.BorderBottomWidth});
        border-left-width: var(${X.BorderLeftWidth});
        border-style: var(${X.BorderStyle});
        transition: var(${X.FocusedTransition});
        transition-property: border-color, border-width, border-style, border-top-left-radius, border-top-right-radius, border-bottom-right-radius, border-bottom-left-radius, corner-shape;
    }`,
      ]),
      (CC = `customError`),
      (wC = `valid`),
      (TC = 10),
      (EC = 8),
      (DC = 16),
      (OC = {
        backgroundRepeat: `no-repeat`,
        backgroundSize: `${DC}px`,
        maskRepeat: `no-repeat`,
        maskSize: `${DC}px`,
        backgroundColor: Z.variable(X.IconColor),
      }),
      (kC = {
        content: ``,
        display: `block`,
        position: `absolute`,
        right: 0,
        top: 0,
        bottom: 0,
        width: `${DC}px`,
        boxSizing: `content-box`,
        padding: Z.variable(X.Padding),
        border: `none`,
        pointerEvents: `none`,
        ...OC,
      }),
      (AC = `--list-style-type`),
      (jC = `--max-list-digits`),
      (MC = [1, 2, 3, 8, 18, 28, 38, 88, 188, 288, 388, 888]),
      (NC = { display: `flex`, flexDirection: `column`, justifyContent: `flex-start` }),
      (PC = { display: `inline-block` }),
      (FC = { display: `block` }),
      (IC = [
        `
        [data-framer-component-type="RichTextContainer"] {
            display: ${NC.display};
            flex-direction: ${NC.flexDirection};
            justify-content: ${NC.justifyContent};
            outline: none;
            flex-shrink: 0;
        }
    `,
        `
        p.framer-text,
        div.framer-text,
        figure.framer-text,
        h1.framer-text,
        h2.framer-text,
        h3.framer-text,
        h4.framer-text,
        h5.framer-text,
        h6.framer-text,
        ol.framer-text,
        ul.framer-text {
            margin: 0;
            padding: 0;
        }
    `,
        `
        p.framer-text,
        div.framer-text,
        h1.framer-text,
        h2.framer-text,
        h3.framer-text,
        h4.framer-text,
        h5.framer-text,
        h6.framer-text,
        li.framer-text,
        ol.framer-text,
        ul.framer-text,
        mark.framer-text,
        span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-font-family-preview, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)));
            font-style: var(--framer-font-style-preview, var(--framer-blockquote-font-style, var(--framer-font-style, normal)));
            font-weight: var(--framer-font-weight-preview, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400)));
            color: var(--framer-blockquote-text-color, var(--framer-text-color, #000));
            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
            letter-spacing: var(--framer-blockquote-letter-spacing, var(--framer-letter-spacing, 0));
            text-transform: var(--framer-blockquote-text-transform, var(--framer-text-transform, none));
            text-decoration-line: var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial));
            text-decoration-style: var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial));
            text-decoration-color: var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial));
            text-decoration-thickness: var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial));
            text-decoration-skip-ink: var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial));
            text-underline-offset: var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial));
            line-height: var(--framer-blockquote-line-height, var(--framer-line-height, 1.2em));
            text-align: var(--framer-blockquote-text-alignment, var(--framer-text-alignment, start));
            -webkit-text-stroke-width: var(--framer-text-stroke-width, initial);
            -webkit-text-stroke-color: var(--framer-text-stroke-color, initial);
            -moz-font-feature-settings: var(--framer-font-open-type-features, initial);
            -webkit-font-feature-settings: var(--framer-font-open-type-features, initial);
            font-feature-settings: var(--framer-font-open-type-features, initial);
            font-variation-settings: var(--framer-font-variation-axes-preview, var(--framer-font-variation-axes, normal));
            text-wrap: var(--framer-text-wrap-override, var(--framer-text-wrap));
        }
    `,
        `
        mark.framer-text,
        p.framer-text,
        div.framer-text,
        h1.framer-text,
        h2.framer-text,
        h3.framer-text,
        h4.framer-text,
        h5.framer-text,
        h6.framer-text,
        li.framer-text,
        ol.framer-text,
        ul.framer-text {
            background-color: var(--framer-blockquote-text-background-color, var(--framer-text-background-color, initial));
            border-radius: var(--framer-blockquote-text-background-radius, var(--framer-text-background-radius, initial));
            corner-shape: var(--framer-blockquote-text-background-corner-shape, var(--framer-text-background-corner-shape, initial));
            padding: var(--framer-blockquote-text-background-padding, var(--framer-text-background-padding, initial));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            p.framer-text,
            div.framer-text,
            h1.framer-text,
            h2.framer-text,
            h3.framer-text,
            h4.framer-text,
            h5.framer-text,
            h6.framer-text,
            li.framer-text,
            ol.framer-text,
            ul.framer-text,
            span.framer-text:not([data-text-fill]) {
                color: ${ks([`--framer-blockquote-text-color`, `--framer-text-color`], `#000`)};
                -webkit-text-stroke-color: ${ks([`--framer-text-stroke-color`], `initial`)};
            }

            mark.framer-text {
                background-color: ${ks([`--framer-blockquote-text-background-color`, `--framer-text-background-color`], `initial`)};
            }
        }
    `,
        `
        .framer-fit-text .framer-text {
            white-space: nowrap;
            white-space-collapse: preserve;
        }
    `,
        `
        strong.framer-text {
            font-family: var(--framer-blockquote-font-family-bold, var(--framer-font-family-bold));
            font-style: var(--framer-blockquote-font-style-bold, var(--framer-font-style-bold));
            font-weight: var(--framer-blockquote-font-weight-bold, var(--framer-font-weight-bold, bolder));
            font-variation-settings: var(--framer-blockquote-font-variation-axes-bold, var(--framer-font-variation-axes-bold));
        }
    `,
        `
        em.framer-text {
            font-family: var(--framer-blockquote-font-family-italic, var(--framer-font-family-italic));
            font-style: var(--framer-blockquote-font-style-italic, var(--framer-font-style-italic, italic));
            font-weight: var(--framer-blockquote-font-weight-italic, var(--framer-font-weight-italic));
            font-variation-settings: var(--framer-blockquote-font-variation-axes-italic, var(--framer-font-variation-axes-italic));
        }
    `,
        `
        em.framer-text > strong.framer-text {
            font-family: var(--framer-blockquote-font-family-bold-italic, var(--framer-font-family-bold-italic));
            font-style: var(--framer-blockquote-font-style-bold-italic, var(--framer-font-style-bold-italic, italic));
            font-weight: var(--framer-blockquote-font-weight-bold-italic, var(--framer-font-weight-bold-italic, bolder));
            font-variation-settings: var(--framer-blockquote-font-variation-axes-bold-italic, var(--framer-font-variation-axes-bold-italic));
        }
    `,
        `
        p.framer-text:not(:first-child),
        div.framer-text:not(:first-child),
        h1.framer-text:not(:first-child),
        h2.framer-text:not(:first-child),
        h3.framer-text:not(:first-child),
        h4.framer-text:not(:first-child),
        h5.framer-text:not(:first-child),
        h6.framer-text:not(:first-child),
        ol.framer-text:not(:first-child),
        ul.framer-text:not(:first-child),
        blockquote.framer-text:not(:first-child),
        table.framer-text:not(:first-child),
        figure.framer-text:not(:first-child),
        .framer-image.framer-text:not(:first-child) {
            margin-top: var(--framer-blockquote-paragraph-spacing, var(--framer-paragraph-spacing, 0));
        }
    `,
        `
        li.framer-text > ul.framer-text:nth-child(2),
        li.framer-text > ol.framer-text:nth-child(2) {
            margin-top: 0;
        }
    `,
        `
        .framer-text[data-text-fill] {
            display: ${PC.display};
            background-clip: text;
            -webkit-background-clip: text;
            /* make this a transparent color if you want to visualise the clipping  */
            -webkit-text-fill-color: transparent;
            padding: max(0em, calc(calc(1.3em - var(--framer-blockquote-line-height, var(--framer-line-height, 1.3em))) / 2));
            margin: min(0em, calc(calc(1.3em - var(--framer-blockquote-line-height, var(--framer-line-height, 1.3em))) / -2));
        }
    `,
        `
        code.framer-text,
        code.framer-text span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
            font-style: var(--framer-blockquote-font-style, var(--framer-code-font-style, var(--framer-font-style, normal)));
            font-weight: var(--framer-blockquote-font-weight, var(--framer-code-font-weight, var(--framer-font-weight, 400)));
            color: var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)));
            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
            letter-spacing: var(--framer-blockquote-letter-spacing, var(--framer-letter-spacing, 0));
            line-height: var(--framer-blockquote-line-height, var(--framer-line-height, 1.2em));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            code.framer-text,
            code.framer-text span.framer-text:not([data-text-fill]) {
                color: ${ks([`--framer-blockquote-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
            }
        }
    `,
        `
        blockquote.framer-text {
            margin-block-start: initial;
            margin-block-end: initial;
            margin-inline-start: initial;
            margin-inline-end: initial;
            unicode-bidi: initial;
        }
    `,
        `
        a.framer-text,
        a.framer-text span.framer-text:not([data-text-fill]),
        span.framer-text[data-nested-link],
        span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {
            /* Ensure the color is inherited from the link style rather than the parent text for nested spans */
            color: inherit;
            font-family: var(--framer-font-family-preview, var(--framer-link-font-family, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif))));
            font-style: var(--framer-font-style-preview, var(--framer-link-font-style, var(--framer-blockquote-font-style, var(--framer-font-style, normal))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-font-weight, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400))));
            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-text-transform, var(--framer-blockquote-text-transform, var(--framer-text-transform, none)));
            /* Cursor inherit to overwrite the user agent stylesheet on rich text links. */
            cursor: var(--framer-custom-cursors, pointer);
            /* Don't inherit background styles from any parent text style. */
            background-color: initial;
            border-radius: var(--framer-link-text-background-radius, initial);
            corner-shape: var(--framer-link-text-background-corner-shape, initial);
            padding: var(--framer-link-text-background-padding, initial);
        }
    `,
        `
        a.framer-text,
        span.framer-text[data-nested-link] {
            color: var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-text-color, #000)));
            text-decoration-line: var(--framer-link-text-decoration, var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial)));
            text-decoration-style: var(--framer-link-text-decoration-style, var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial)));
            text-decoration-color: var(--framer-link-text-decoration-color, var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial)));
            text-decoration-thickness: var(--framer-link-text-decoration-thickness, var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial)));
            text-decoration-skip-ink: var(--framer-link-text-decoration-skip-ink, var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial)));
            text-underline-offset: var(--framer-link-text-decoration-offset, var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial)));
            /* Don't inherit background styles from any parent text style. */
            background-color: var(--framer-link-text-background-color, initial);
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            a.framer-text,
            span.framer-text[data-nested-link] {
                color: ${ks([`--framer-link-text-color`, `--framer-blockquote-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${ks([`--framer-link-text-background-color`], `initial`)};
                text-decoration-color: ${ks([`--framer-link-text-decoration-color`, `--framer-text-decoration-color`], `currentcolor`)};
            }
        }
    `,
        `
    code.framer-text a.framer-text,
    code.framer-text a.framer-text span.framer-text:not([data-text-fill]),
    code.framer-text span.framer-text[data-nested-link],
    code.framer-text span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {
        font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
        font-style: var(--framer-blockquote-font-style, var(--framer-code-font-style, var(--framer-font-style, normal)));
        font-weight: var(--framer-blockquote-font-weight, var(--framer-code-font-weight, var(--framer-font-weight, 400)));
        color: inherit;
        font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
    }
`,
        `
    code.framer-text a.framer-text,
    code.framer-text span.framer-text[data-nested-link] {
        color: var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000))));
    }
`,
        `
    @supports not (color: color(display-p3 1 1 1)) {
        code.framer-text a.framer-text,
        code.framer-text a.framer-text span.framer-text:not([data-text-fill]),
        code.framer-text span.framer-text[data-nested-link],
        code.framer-text span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {
            color: ${ks([`--framer-link-text-color`, `--framer-blockquote-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
        }
    }
`,
        `
        /* Linked images keep the radius and padding of their image style. */
        a.framer-text:where(:not(.framer-image)):hover,
        a.framer-text:hover span.framer-text:not([data-text-fill]),
        span.framer-text[data-nested-link]:hover,
        span.framer-text[data-nested-link]:hover span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-font-family-preview, var(--framer-link-hover-font-family, var(--framer-link-font-family, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)))));
            font-style: var(--framer-font-style-preview, var(--framer-link-hover-font-style, var(--framer-link-font-style, var(--framer-blockquote-font-style, var(--framer-font-style, normal)))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-hover-font-weight, var(--framer-link-font-weight, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400)))));
            font-size: calc(var(--framer-link-hover-font-size, var(--framer-blockquote-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-hover-text-transform, var(--framer-link-text-transform, var(--framer-blockquote-text-transform, var(--framer-text-transform, none))));
            border-radius: var(--framer-link-hover-text-background-radius, var(--framer-link-text-background-radius, var(--framer-text-background-radius, initial)));
            corner-shape: var(--framer-link-hover-text-background-corner-shape, var(--framer-link-text-background-corner-shape, var(--framer-text-background-corner-shape, initial)));
            padding: var(--framer-link-hover-text-background-padding, var(--framer-link-text-background-padding, var(--framer-text-background-padding, initial)));
        }
    `,
        `
        a.framer-text:hover,
        span.framer-text[data-nested-link]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-text-color, #000))));
            text-decoration-line: var(--framer-link-hover-text-decoration, var(--framer-link-text-decoration, var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial))));
            text-decoration-style: var(--framer-link-hover-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial))));
            text-decoration-color: var(--framer-link-hover-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial))));
            text-decoration-thickness: var(--framer-link-hover-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial))));
            text-decoration-skip-ink: var(--framer-link-hover-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial))));
            text-underline-offset: var(--framer-link-hover-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial))));
            background-color: var(--framer-link-hover-text-background-color, var(--framer-link-text-background-color, var(--framer-text-background-color, initial)));
        }
    `,
        `
    @supports not (color: color(display-p3 1 1 1)) {
        a.framer-text:hover,
        span.framer-text[data-nested-link]:hover {
            color: ${ks([`--framer-link-hover-text-color`, `--framer-link-text-color`, `--framer-blockquote-text-color`, `--framer-text-color`], `#000`)};
            background-color: ${ks([`--framer-link-hover-text-background-color`, `--framer-link-text-background-color`, `--framer-text-background-color`], `initial`)};
            text-decoration-color: ${ks([`--framer-link-hover-text-decoration-color`, `--framer-link-text-decoration-color`, `--framer-text-decoration-color`], `currentcolor`)};
        }
    }
    `,
        `
        code.framer-text a.framer-text:hover,
        code.framer-text span.framer-text[data-nested-link]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)))));
        }
    `,
        `
    @supports not (color: color(display-p3 1 1 1)) {
        code.framer-text a.framer-text:hover,
        code.framer-text span.framer-text[data-nested-link]:hover {
            color: ${ks([`--framer-link-hover-text-color`, `--framer-link-text-color`, `--framer-blockquote-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
        }
    }
   `,
        `
        a.framer-text:where(:not(.framer-image))[data-framer-page-link-current],
        a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),
        span.framer-text[data-framer-page-link-current],
        span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-font-family-preview, var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif))));
            font-style: var(--framer-font-style-preview, var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400))));
            font-size: calc(var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none)));
            border-radius: var(--framer-link-current-text-background-radius, var(--framer-link-text-background-radius, initial));
            corner-shape: var(--framer-link-current-text-background-corner-shape, var(--framer-link-text-background-corner-shape, initial));
            padding: var(--framer-link-current-text-background-padding, var(--framer-link-text-background-padding, initial));
        }
    `,
        `
        a.framer-text[data-framer-page-link-current],
        span.framer-text[data-framer-page-link-current] {
            color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000)));
            text-decoration-line: var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, initial)));
            text-decoration-style: var(--framer-link-current-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, initial)));
            text-decoration-color: var(--framer-link-current-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, initial)));
            text-decoration-thickness: var(--framer-link-current-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, initial)));
            text-decoration-skip-ink: var(--framer-link-current-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial)));
            text-underline-offset: var(--framer-link-current-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset, initial)));
            background-color: var(--framer-link-current-text-background-color, var(--framer-link-text-background-color, var(--framer-text-background-color, initial)));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            a.framer-text[data-framer-page-link-current],
            span.framer-text[data-framer-page-link-current]{
                color: ${ks([`--framer-link-current-text-color`, `--framer-link-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${ks([`--framer-link-current-text-background-color`, `--framer-link-text-background-color`, `--framer-text-background-color`], `initial`)};
                text-decoration-color: ${ks([`--framer-link-current-text-decoration-color`, `--framer-link-text-decoration-color`, `--framer-text-decoration-color`], `currentcolor`)};
            }
        }
    `,
        `
        code.framer-text a.framer-text[data-framer-page-link-current],
        code.framer-text a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),
        code.framer-text span.framer-text[data-framer-page-link-current],
        code.framer-text span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
            font-style: var(--framer-code-font-style, var(--framer-font-style, normal));
            font-weight: var(--framer-code-font-weight, var(--framer-font-weight, 400));
            color: inherit;
            font-size: calc(var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));
        }
    `,
        `
        code.framer-text a.framer-text[data-framer-page-link-current],
        code.framer-text span.framer-text[data-framer-page-link-current] {
            color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-code-text-color, var(--framer-text-color, #000))));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            code.framer-text a.framer-text[data-framer-page-link-current],
            code.framer-text a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),
            code.framer-text span.framer-text[data-framer-page-link-current],
            code.framer-text span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {
                color: ${ks([`--framer-link-current-text-color`, `--framer-link-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${ks([`--framer-link-current-text-background-color`, `--framer-link-text-background-color`, `--framer-text-background-color`], `initial`)};
            }
        }
    `,
        `
        a.framer-text:where(:not(.framer-image))[data-framer-page-link-current]:hover,
        a.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]),
        span.framer-text[data-framer-page-link-current]:hover,
        span.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]) {
            color: inherit;
            font-family: var(--framer-font-family-preview, var(--framer-link-hover-font-family, var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)))));
            font-style: var(--framer-font-style-preview, var(--framer-link-hover-font-style, var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal)))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-hover-font-weight, var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400)))));
            font-size: calc(var(--framer-link-hover-font-size, var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px)))) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-hover-text-transform, var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none))));
            border-radius: var(--framer-link-hover-text-background-radius, var(--framer-link-current-text-background-radius, var(--framer-link-text-background-radius, initial)));
            corner-shape: var(--framer-link-hover-text-background-corner-shape, var(--framer-link-current-text-background-corner-shape, var(--framer-link-text-background-corner-shape, initial)));
            padding: var(--framer-link-hover-text-background-padding, var(--framer-link-current-text-background-padding, var(--framer-link-text-background-padding, initial)));
        }
    `,
        `
        a.framer-text[data-framer-page-link-current]:hover,
        span.framer-text[data-framer-page-link-current]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000))));
            text-decoration-line: var(--framer-link-hover-text-decoration, var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, initial))));
            text-decoration-style: var(--framer-link-hover-text-decoration-style, var(--framer-link-current-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, initial))));
            text-decoration-color: var(--framer-link-hover-text-decoration-color, var(--framer-link-current-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, initial))));
            text-decoration-thickness: var(--framer-link-hover-text-decoration-thickness, var(--framer-link-current-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, initial))));
            text-decoration-skip-ink: var(--framer-link-hover-text-decoration-skip-ink, var(--framer-link-current-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial))));
            text-underline-offset: var(--framer-link-hover-text-decoration-offset, var(--framer-link-current-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset, initial))));
            background-color: var(--framer-link-hover-text-background-color, var(--framer-link-current-text-background-color, var(--framer-link-text-background-color, initial)));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            a.framer-text[data-framer-page-link-current]:hover,
            span.framer-text[data-framer-page-link-current]:hover {
                color: ${ks([`--framer-link-hover-text-color`, `--framer-link-current-text-color`, `--framer-link-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${ks([`--framer-link-hover-text-background-color`, `--framer-link-current-text-background-color`, `--framer-link-text-background-color`], `initial`)};
                text-decoration-color: ${ks([`--framer-link-hover-text-decoration-color`, `--framer-link-current-text-decoration-color`, `--framer-link-text-decoration-color`, `--framer-text-decoration-color`], `currentcolor`)};
            }
        }
    `,
        `
        code.framer-text a.framer-text[data-framer-page-link-current]:hover,
        code.framer-text span.framer-text[data-framer-page-link-current]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)))));
        }
    `,
        `
        @supports not (color: color(display-p3 1 1 1)) {
            code.framer-text a.framer-text[data-framer-page-link-current]:hover,
            code.framer-text a.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]),
            code.framer-text span.framer-text[data-framer-page-link-current]:hover,
            code.framer-text span.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]) {
                color: ${ks([`--framer-link-hover-text-color`, `--framer-link-current-text-color`, `--framer-link-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${ks([`--framer-link-hover-text-background-color`, `--framer-link-current-text-background-color`, `--framer-link-text-background-color`], `initial`)};
            }
        }
    `,
        `
        .framer-image.framer-text {
            display: ${FC.display};
            max-width: 100%;
            height: auto;
        }
    `,
        `
        /* A linked image gets its image style on both the link and the image; only the image draws the border and shadow. */
        a.framer-image.framer-text {
            border: none;
            box-shadow: none;
        }
    `,
        `
        .text-styles-preset-reset.framer-text {
            --framer-font-family: Inter, Inter Placeholder, sans-serif;
            --framer-font-style: normal;
            --framer-font-weight: 500;
            --framer-text-color: #000;
            --framer-font-size: 16px;
            --framer-letter-spacing: 0;
            --framer-text-transform: none;
            --framer-text-decoration: none;
            --framer-text-decoration-style: none;
            --framer-text-decoration-color: none;
            --framer-text-decoration-thickness: none;
            --framer-text-decoration-skip-ink: none;
            --framer-text-decoration-offset: none;
            --framer-line-height: 1.2em;
            --framer-text-alignment: start;
            --framer-font-open-type-features: normal;
            --framer-text-background-color: initial;
            --framer-text-background-radius: initial;
            --framer-text-background-corner-shape: initial;
            --framer-text-background-padding: initial;
        }
    `,
        `
        ol.framer-text {
            --list-style-type: decimal;
        }
    `,
        `
        ul.framer-text,
        ol.framer-text {
            padding-inline-start: 0;
            position: relative;
        }
    `,
        `
        li.framer-text {
            counter-increment: list-item;
            list-style: "";
            padding-inline-start: 2ch;
        }
    `,
        `
        ol.framer-text > li.framer-text {
            padding-inline-start: calc(calc(var(${jC}, 1) + 1) * 1ch);
        }
    `,
        `
        ol.framer-text > li.framer-text::before {
            position: absolute;
            inset-inline-start: 0;
            content: counter(list-item, var(--list-style-type)) ".";
            font-variant-numeric: tabular-nums;
        }
    `,
        `
        ul.framer-text > li.framer-text::before {
            position: absolute;
            inset-inline-start: 0;
            content: "•";
        }
    `,
        `
        .framer-table-wrapper {
            overflow-x: auto;
        }
    `,
        `
        table.framer-text,
        .framer-table-wrapper table.framer-text {
            border-collapse: separate;
            border-spacing: 0;
            table-layout: auto;
            word-break: normal;
            width: 100%;
        }
    `,
        `
        td.framer-text,
        th.framer-text {
            min-width: 16ch;
            overflow-wrap: anywhere;
            vertical-align: top;
        }
    `,
        `
        ${As(`.framer-text-module[data-width="fill"]`, `:first-child`)} {
            width: 100% !important;
        }
    `,
      ]),
      (LC = `--text-truncation-display-inline-for-safari-16`),
      (RC = `--text-truncation-display-none-for-safari-16`),
      (zC = `--text-truncation-line-break-for-safari-16`),
      (BC = [
        `div.framer-text`,
        `p.framer-text`,
        `h1.framer-text`,
        `h2.framer-text`,
        `h3.framer-text`,
        `h4.framer-text`,
        `h5.framer-text`,
        `h6.framer-text`,
        `ol.framer-text`,
        `ul.framer-text`,
        `li.framer-text`,
        `blockquote.framer-text`,
        `.framer-text.framer-image`,
      ]),
      (VC = `(background: -webkit-named-image(i))`),
      (HC = `(contain-intrinsic-size: inherit)`),
      (UC = [
        `@supports ${VC} and (not ${HC}) {
        /* Render block-like elements inline when text is truncated, otherwise default to user agent (revert)  */
        ${BC.join(`, `)} { display: var(${LC}, revert) }

        /* Add a line break after each block-like element that we render inline, to resemble the block-like behavior */
        ${BC.map((e) => `${e}::after`).join(`, `)} { content: var(${zC}); white-space: pre; }

        /* Don't render modules (e.g. videos, code-blocks), or tables when text is truncated, because often these can't be truncated and their children might be block elements */
        .framer-text.framer-text-module,
        .framer-text.framer-table-wrapper { display: var(${RC}, revert) }

        /* Render text-fill elements inline when text is truncated, otherwise default to their default value (e.g. inline-block) */
        p.framer-text[data-text-fill] { display: var(${LC}, ${PC.display}) }
    }`,
      ]),
      (WC = (e) => {
        let t = [
            `[data-framer-component-type="Text"] { cursor: inherit; }`,
            `[data-framer-component-text-autosized] * { white-space: pre; }`,
            `
[data-framer-component-type="Text"] > * {
    text-align: var(--framer-text-alignment, start);
}`,
            `
[data-framer-component-type="Text"] span span,
[data-framer-component-type="Text"] p span,
[data-framer-component-type="Text"] h1 span,
[data-framer-component-type="Text"] h2 span,
[data-framer-component-type="Text"] h3 span,
[data-framer-component-type="Text"] h4 span,
[data-framer-component-type="Text"] h5 span,
[data-framer-component-type="Text"] h6 span {
    display: block;
}`,
            `
[data-framer-component-type="Text"] span span span,
[data-framer-component-type="Text"] p span span,
[data-framer-component-type="Text"] h1 span span,
[data-framer-component-type="Text"] h2 span span,
[data-framer-component-type="Text"] h3 span span,
[data-framer-component-type="Text"] h4 span span,
[data-framer-component-type="Text"] h5 span span,
[data-framer-component-type="Text"] h6 span span {
    display: unset;
}`,
            `
[data-framer-component-type="Text"] div div span,
[data-framer-component-type="Text"] a div span,
[data-framer-component-type="Text"] span span span,
[data-framer-component-type="Text"] p span span,
[data-framer-component-type="Text"] h1 span span,
[data-framer-component-type="Text"] h2 span span,
[data-framer-component-type="Text"] h3 span span,
[data-framer-component-type="Text"] h4 span span,
[data-framer-component-type="Text"] h5 span span,
[data-framer-component-type="Text"] h6 span span,
[data-framer-component-type="Text"] a {
    font-family: var(--font-family);
    font-style: var(--font-style);
    font-weight: min(calc(var(--framer-font-weight-increase, 0) + var(--font-weight, 400)), 900);
    color: var(--text-color);
    letter-spacing: var(--letter-spacing);
    font-size: var(--font-size);
    text-transform: var(--text-transform);
    --text-decoration: var(--framer-text-decoration-style, solid) var(--framer-text-decoration, none) var(--framer-text-decoration-color, currentcolor) var(--framer-text-decoration-thickness, auto);
    --text-decoration-skip-ink: var(--framer-text-decoration-skip-ink);
    --text-underline-offset: var(--framer-text-decoration-offset);
    line-height: var(--line-height);
}`,
            `
[data-framer-component-type="Text"] div div span,
[data-framer-component-type="Text"] a div span,
[data-framer-component-type="Text"] span span span,
[data-framer-component-type="Text"] p span span,
[data-framer-component-type="Text"] h1 span span,
[data-framer-component-type="Text"] h2 span span,
[data-framer-component-type="Text"] h3 span span,
[data-framer-component-type="Text"] h4 span span,
[data-framer-component-type="Text"] h5 span span,
[data-framer-component-type="Text"] h6 span span,
[data-framer-component-type="Text"] a {
    --font-family: var(--framer-font-family);
    --font-style: var(--framer-font-style);
    --font-weight: var(--framer-font-weight);
    --text-color: var(--framer-text-color);
    --letter-spacing: var(--framer-letter-spacing);
    --font-size: var(--framer-font-size);
    --text-transform: var(--framer-text-transform);
    --text-decoration: var(--framer-text-decoration-style, solid) var(--framer-text-decoration, none) var(--framer-text-decoration-color, currentcolor) var(--framer-text-decoration-thickness, auto);
    --text-decoration-skip-ink: var(--framer-text-decoration-skip-ink);
    --text-underline-offset: var(--framer-text-decoration-offset);
    --line-height: var(--framer-line-height);
}`,
            `
[data-framer-component-type="Text"] a,
[data-framer-component-type="Text"] a div span,
[data-framer-component-type="Text"] a span span span,
[data-framer-component-type="Text"] a p span span,
[data-framer-component-type="Text"] a h1 span span,
[data-framer-component-type="Text"] a h2 span span,
[data-framer-component-type="Text"] a h3 span span,
[data-framer-component-type="Text"] a h4 span span,
[data-framer-component-type="Text"] a h5 span span,
[data-framer-component-type="Text"] a h6 span span {
    --font-family: var(--framer-link-font-family, var(--framer-font-family));
    --font-style: var(--framer-link-font-style, var(--framer-font-style));
    --font-weight: var(--framer-link-font-weight, var(--framer-font-weight));
    --text-color: var(--framer-link-text-color, var(--framer-text-color));
    --font-size: var(--framer-link-font-size, var(--framer-font-size));
    --text-transform: var(--framer-link-text-transform, var(--framer-text-transform));
    --text-decoration: var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, solid)) var(--framer-link-text-decoration, var(--framer-text-decoration, none)) var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, currentcolor)) var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, auto));
    --text-decoration-skip-ink: var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink));
    --text-underline-offset: var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset));
}`,
            `
[data-framer-component-type="Text"] a:hover,
[data-framer-component-type="Text"] a div span:hover,
[data-framer-component-type="Text"] a span span span:hover,
[data-framer-component-type="Text"] a p span span:hover,
[data-framer-component-type="Text"] a h1 span span:hover,
[data-framer-component-type="Text"] a h2 span span:hover,
[data-framer-component-type="Text"] a h3 span span:hover,
[data-framer-component-type="Text"] a h4 span span:hover,
[data-framer-component-type="Text"] a h5 span span:hover,
[data-framer-component-type="Text"] a h6 span span:hover {
    --font-family: var(--framer-link-hover-font-family, var(--framer-link-font-family, var(--framer-font-family)));
    --font-style: var(--framer-link-hover-font-style, var(--framer-link-font-style, var(--framer-font-style)));
    --font-weight: var(--framer-link-hover-font-weight, var(--framer-link-font-weight, var(--framer-font-weight)));
    --text-color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-text-color)));
    --font-size: var(--framer-link-hover-font-size, var(--framer-link-font-size, var(--framer-font-size)));
    --text-transform: var(--framer-link-hover-text-transform, var(--framer-link-text-transform, var(--framer-text-transform)));
    --text-decoration: var(--framer-link-hover-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, solid))) var(--framer-link-hover-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none))) var(--framer-link-hover-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, currentcolor))) var(--framer-link-hover-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, auto)));
    --text-decoration-skip-ink: var(--framer-link-hover-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink)));
    --text-underline-offset: var(--framer-link-hover-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset)));
}`,
            `
[data-framer-component-type="Text"].isCurrent a,
[data-framer-component-type="Text"].isCurrent a div span,
[data-framer-component-type="Text"].isCurrent a span span span,
[data-framer-component-type="Text"].isCurrent a p span span,
[data-framer-component-type="Text"].isCurrent a h1 span span,
[data-framer-component-type="Text"].isCurrent a h2 span span,
[data-framer-component-type="Text"].isCurrent a h3 span span,
[data-framer-component-type="Text"].isCurrent a h4 span span,
[data-framer-component-type="Text"].isCurrent a h5 span span,
[data-framer-component-type="Text"].isCurrent a h6 span span {
    --font-family: var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family)));
    --font-style: var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style)));
    --font-weight: var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight)));
    --text-color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color)));
    --font-size: var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size)));
    --text-transform: var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform)));
    --text-decoration: var(--framer-link-current-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, solid))) var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none))) var(--framer-link-current-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, currentcolor))) var(--framer-link-current-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, auto)));
    --text-decoration-skip-ink: var(--framer-link-current-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink)));
    --text-underline-offset: var(--framer-link-current-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset)));
}`,
          ],
          n = [
            `[data-framer-component-type="Scroll"]::-webkit-scrollbar { display: none; }`,
            `[data-framer-component-type="ScrollContentWrapper"] > * { position: relative; }`,
          ],
          r = [
            `[data-framer-component-type="NativeScroll"] { -webkit-overflow-scrolling: touch; }`,
            `[data-framer-component-type="NativeScroll"] > * { position: relative; }`,
            `[data-framer-component-type="NativeScroll"].direction-both { overflow-x: auto; overflow-y: auto; }`,
            `[data-framer-component-type="NativeScroll"].direction-vertical { overflow-x: hidden; overflow-y: auto; }`,
            `[data-framer-component-type="NativeScroll"].direction-horizontal { overflow-x: auto; overflow-y: hidden; }`,
            `[data-framer-component-type="NativeScroll"].direction-vertical > * { width: 100% !important; }`,
            `[data-framer-component-type="NativeScroll"].direction-horizontal > * { height: 100% !important; }`,
            `[data-framer-component-type="NativeScroll"].scrollbar-hidden::-webkit-scrollbar { display: none; }`,
          ],
          i = [
            `[data-framer-cursor="pointer"] { cursor: pointer; }`,
            `[data-framer-cursor="grab"] { cursor: grab; }`,
            `[data-framer-cursor="grab"]:active { cursor: grabbing; }`,
          ],
          a = [
            `[data-framer-component-type="Frame"] *, [data-framer-component-type="Stack"] * { pointer-events: auto; }`,
            `[data-framer-generated] * { pointer-events: unset }`,
          ],
          o = [
            `[data-hide-scrollbars="true"]::-webkit-scrollbar { width: 0px; height: 0px; }`,
            `[data-hide-scrollbars="true"]::-webkit-scrollbar-thumb { background: transparent; }`,
            `[data-hide-scrollbars="true"] { scrollbar-width: none; }`,
          ],
          s = `(background: -webkit-named-image(i))`,
          c = (e) =>
            e
              ? [
                  `body { ${cC}: none; }`,
                  `@supports ${s} and (not (grid-template-rows: subgrid)) { body { ${cC}: transform; } }`,
                ]
              : [`body { ${cC}: none; ${lC}: none; }`],
          l = (e) =>
            e
              ? [
                  `body { ${uC}: none; }`,
                  `@supports ${s} and (not (position-area: top right)) { body { ${uC}: filter; } }`,
                ]
              : [`body { ${uC}: none; }`],
          u = (e) => (e ? a : []),
          d = `@supports (not (overflow: clip)) {
        :root { ${dC}: hidden; }
    }`,
          f = `@supports (corner-shape: superellipse(2)) { :root { ${fC}: 1 } }`;
        return [
          ...c(e),
          ...l(e),
          `[data-framer-component-type] { position: absolute; }`,
          ...t,
          ...IC,
          ...pC,
          `
[data-framer-component-type="Stack"]:not([data-framer-generated]) > *,
[data-framer-component-type="Stack"]:not([data-framer-generated]) > [data-framer-component-type] {
    position: relative;
}`,
          `
NavigationContainer
[data-framer-component-type="NavigationContainer"] > *,
[data-framer-component-type="NavigationContainer"] > [data-framer-component-type] {
    position: relative;
}`,
          ...n,
          ...r,
          `[data-framer-component-type="PageContentWrapper"] > *, [data-framer-component-type="PageContentWrapper"] > [data-framer-component-type] { position: relative; }`,
          `[data-framer-component-type="DeviceComponent"].no-device > * { width: 100% !important; height: 100% !important; }`,
          `[data-is-present="false"], [data-is-present="false"] * { pointer-events: none !important; }`,
          ...i,
          ...u(e),
          `.svgContainer svg { display: block; }`,
          `[data-reset="button"] {
        border-width: 0;
        padding: 0;
        background: none;
}`,
          ...o,
          d,
          `.framer-lightbox-container { opacity: 1 !important; pointer-events: auto !important; }`,
          ...UC,
          f,
        ];
      }),
      (GC = hs(() => WC(!1))),
      (KC = hs(() => WC(!0))),
      (qC = Pn()),
      (JC = f.createContext(!1)),
      (YC = class {
        sharedResizeObserver;
        callbacks = new WeakMap();
        constructor() {
          this.sharedResizeObserver = new ResizeObserver(this.updateResizedElements.bind(this));
        }
        updateResizedElements(e) {
          for (let t of e) {
            let e = this.callbacks.get(t.target);
            e && e(t.contentRect);
          }
        }
        observeElementWithCallback(e, t) {
          (this.sharedResizeObserver.observe(e), this.callbacks.set(e, t));
        }
        unobserve(e) {
          (this.sharedResizeObserver.unobserve(e), this.callbacks.delete(e));
        }
      }),
      (XC = Ln() ? new YC() : void 0),
      (ZC = `data-framer-size-compatibility-wrapper`),
      (QC = `0.000001px`),
      ($C = ` translateZ(${QC})`),
      (ew = zn() || Fn() || Bn()),
      (tw = (() => {
        class e extends k {
          static defaultProps = {};
          static applyWillChange(e, t, n) {
            e.willChangeTransform && (n ? Ks(t) : qs(t));
          }
          layerElement = null;
          setLayerElement = (e) => {
            this.layerElement = e;
          };
          shouldComponentUpdate(e, t) {
            return e._needsMeasure || this.state !== t || !Mt(this.props, e);
          }
          componentDidUpdate(e) {
            OS(this.props).clip &&
              OS(this.props).radius === 0 &&
              OS(e).radius !== 0 &&
              Ys(this.layerElement, `overflow`, `hidden`, !1);
          }
        }
        return e;
      })()),
      (nw = (e) => {
        let t = 0,
          n,
          r;
        if (e.length === 0) return t;
        for (n = 0; n < e.length; n++) ((r = e.charCodeAt(n)), (t = (t << 5) - t + r), (t |= 0));
        return t;
      }),
      (rw = {
        hueRotate: (e, t) => q.toHslString(q.hueRotate(q(e), t)),
        setAlpha: (e, t) => q.toRgbString(q.alpha(q(e), t)),
        getAlpha: (e) => {
          let t = Va(e);
          return t ? t.a : 1;
        },
        multiplyAlpha: (e, t) => q.toRgbString(q.multiplyAlpha(q(e), t)),
        toHexValue: (e) => q.toHex(q(e)).toUpperCase(),
        toHex: (e) => q.toHexString(q(e)).toUpperCase(),
        toRgb: (e) => q.toRgb(q(e)),
        toRgbString: (e) => q.toRgbString(q(e)),
        toHSV: (e) => q.toHsv(q(e)),
        toHSL: (e) => q.toHsl(q(e)),
        toHslString: (e) => q.toHslString(q(e)),
        toHsvString: (e) => q.toHsvString(q(e)),
        hsvToHSLString: (e) => q.toHslString(q(ka(e.h, e.s, e.v, e.a))),
        hsvToHexValue: (e) => q.toHex(q(ka(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToHex: (e) => q.toHexString(q(ka(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToRgbString: (e) => q.toRgbString(q(ka(e.h, e.s, e.v, e.a))),
        hsvToString: (e) => ka(e.h, e.s, e.v),
        rgbaToString: (e) => q.toRgbString(q(e)),
        rgbToHexValue: (e) => q.toHex(q(e)),
        rgbToHexString: (e) => q.toHexString(q(e)),
        hslToString: (e) => q.toHslString(q(e)),
        hslToRgbString: (e) => q.toRgbString(q(e)),
        toColorPickerSquare: (e) => q.toRgbString(q({ h: e, s: 1, l: 0.5, a: 1 })),
        isValid: (e) => q(e).isValid !== !1,
        equals: (e, t) =>
          q.isP3String(e) || q.isP3String(t)
            ? e === t
            : (typeof e == `string` && (e = q(e)),
              typeof t == `string` && (t = q(t)),
              q.equal(e, t)),
        toHexOrRgbaString: (e) => {
          let t = q(e);
          return t.a === 1 ? q.toHexString(t) : q.toRgbString(t);
        },
        toFormatString: (e) => (q.isP3String(e) ? e : q.toRgbString(q(e))),
      }),
      (iw = /var\(.+\)/u),
      (aw = new Map()),
      (ow = [`stops`]),
      (sw = [`start`, `end`]),
      (cw = [`angle`, `alpha`]),
      (lw = {
        isLinearGradient: (e) => B(e) && cw.every((t) => t in e) && (rc(e) || nc(e)),
        hash: (e) => e.angle ^ tc(e, e.alpha),
        toCSS: (e, t, n) => {
          let r = ec(e, e.alpha),
            i = t === void 0 ? e.angle : t;
          return `linear-gradient(${Math.round(i)}deg, ${r.map((e) => `${n?.(e.value) ?? e.value} ${e.position * 100}%`).join(`, `)})`;
        },
      }),
      (uw = [`widthFactor`, `heightFactor`, `centerAnchorX`, `centerAnchorY`, `alpha`]),
      (dw = {
        isRadialGradient: (e) => B(e) && uw.every((t) => t in e) && (rc(e) || nc(e)),
        hash: (e) =>
          e.centerAnchorX ^ e.centerAnchorY ^ e.widthFactor ^ e.heightFactor ^ tc(e, e.alpha),
        toCSS: (e, t) => {
          let { alpha: n, widthFactor: r, heightFactor: i, centerAnchorX: a, centerAnchorY: o } = e,
            s = ec(e, n),
            c = s.map((e, n) => {
              let r = s[n + 1],
                i = e.position === 1 && r?.position === 1 ? e.position - 1e-4 : e.position;
              return `${t?.(e.value) ?? e.value} ${i * 100}%`;
            });
          return `radial-gradient(${r * 100}% ${i * 100}% at ${a * 100}% ${o * 100}%, ${c.join(`, `)})`;
        },
      }),
      (fw = [
        `onClick`,
        `onDoubleClick`,
        `onMouse`,
        `onMouseDown`,
        `onMouseUp`,
        `onTapDown`,
        `onTap`,
        `onTapUp`,
        `onPointer`,
        `onPointerDown`,
        `onPointerUp`,
        `onTouch`,
        `onTouchDown`,
        `onTouchUp`,
      ]),
      (pw = new Set([...fw, ...fw.map((e) => `${e}Capture`)])),
      (mw = `overflow`),
      (hw = { x: 0, y: 0, width: 200, height: 200 }),
      (gw = new Set([
        `width`,
        `height`,
        `opacity`,
        `overflow`,
        `radius`,
        `background`,
        `color`,
        `x`,
        `y`,
        `z`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `rotateZ`,
        `scale`,
        `scaleX`,
        `scaleY`,
        `skew`,
        `skewX`,
        `skewY`,
        `originX`,
        `originY`,
        `originZ`,
      ])),
      (_w = D(function (e, t) {
        let { name: n, center: r, border: i, _border: a, __portal: o } = e,
          { props: s, children: c } = Is(e),
          u = mc(s),
          d = Rs(e),
          f = lc(e),
          p = N(null),
          m = t ?? p,
          h = {
            "data-framer-component-type": e.componentType ?? `Frame`,
            "data-framer-cursor": f,
            "data-framer-highlight": f === `pointer` || void 0,
            "data-layoutid": d,
            "data-framer-offset-parent-id": OS(e)[`data-framer-offset-parent-id`],
          };
        !hc(e) && n && (OS(h)[`data-framer-name`] = n);
        let [g, _] = pc(s),
          v = fc(s),
          y = fs(v),
          b = r && !(_ && !y && es(v)) ? r : void 0;
        (b ? (u.transformTemplate ||= Ls(r)) : (u.transformTemplate ||= void 0),
          Object.assign(h, Ps(b, s.style)),
          Ws(e, m));
        let x = Bo(e),
          S = gc(s, v, _, l(JC)),
          C = us(
            j(E, {
              children: [
                x
                  ? A(Io, {
                      alt: e.alt ?? ``,
                      image: x,
                      containerSize: _ ?? void 0,
                      nodeId: e.id && Fs(e.id),
                      layoutId: d,
                    })
                  : null,
                c,
                A(Ro, { ...a, border: i, layoutId: d }),
              ],
            }),
            S
          ),
          w = ms(e.as),
          T = ps(x);
        return (
          e.fitImageDimension &&
            T &&
            ((g[e.fitImageDimension] = `auto`), (g.aspectRatio = T.width / T.height)),
          j(w, { ...h, ...u, layoutId: d, style: g, ref: m, children: [C, o] })
        );
      })),
      (vw = Ms(
        D(function (e, t) {
          let { visible: n = !0 } = e;
          return n ? A(_w, { ...e, ref: t }) : null;
        })
      )),
      (yw = `__LAYOUT_TREE_ROOT`),
      (bw = f.createContext({
        schedulePromoteTree: () => {},
        scheduleProjectionDidUpdate: () => {},
        initLead: () => {},
      })),
      (xw = class extends k {
        shouldAnimate = !1;
        transition;
        lead;
        follow;
        scheduledPromotion = !1;
        scheduledDidUpdate = !1;
        getSnapshotBeforeUpdate() {
          if (!this.scheduledPromotion || !this.lead || !this.follow) return null;
          let e = this.lead?.layoutMaybeMutated && !this.shouldAnimate;
          return (
            this.lead.projectionNodes.forEach((t) => {
              t?.promote({
                needsReset: e,
                transition: this.shouldAnimate ? this.transition : void 0,
                preserveFollowOpacity: t.options.layoutId === yw && !this.follow?.isExiting,
              });
            }),
            this.shouldAnimate
              ? (this.follow.layoutMaybeMutated = !0)
              : this.scheduleProjectionDidUpdate(),
            (this.lead.layoutMaybeMutated = !1),
            (this.transition = void 0),
            (this.scheduledPromotion = !1),
            null
          );
        }
        componentDidUpdate() {
          if (!this.lead) return null;
          this.scheduledDidUpdate &&= (this.lead.rootProjectionNode?.root?.didUpdate(), !1);
        }
        scheduleProjectionDidUpdate = () => {
          this.scheduledDidUpdate = !0;
        };
        schedulePromoteTree = (e, t, n) => {
          ((this.follow = this.lead),
            (this.shouldAnimate = n),
            (this.lead = e),
            (this.transition = t),
            (this.scheduledPromotion = !0));
        };
        initLead = (e, t) => {
          ((this.follow = this.lead),
            (this.lead = e),
            this.follow && t && (this.follow.layoutMaybeMutated = !0));
        };
        sharedLayoutContext = {
          schedulePromoteTree: this.schedulePromoteTree,
          scheduleProjectionDidUpdate: this.scheduleProjectionDidUpdate,
          initLead: this.initLead,
        };
        render() {
          return A(bw.Provider, { value: this.sharedLayoutContext, children: this.props.children });
        }
      }),
      (Sw = { width: `100%`, height: `100%`, backgroundColor: `none` }),
      (Cw = class {
        sharedIntersectionObserver;
        callbacks = new WeakMap();
        constructor(e) {
          this.sharedIntersectionObserver = new IntersectionObserver(
            this.intersectionObserverCallback.bind(this),
            e
          );
        }
        intersectionObserverCallback(e, t) {
          for (let n of e) {
            let e = this.callbacks.get(n.target);
            e && e(n, t);
          }
        }
        observeElementWithCallback(e, t) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.observe(e), this.callbacks.set(e, t));
        }
        unobserve(e) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.unobserve(e), this.callbacks.delete(e));
        }
        get root() {
          return this.sharedIntersectionObserver?.root;
        }
      }),
      (ww = y(new Map())),
      (Tw = typeof IntersectionObserver > `u` ? Xv : Tc),
      (Ew = Array(100)
        .fill(void 0)
        .map((e, t) => t * 0.01)),
      (Dw = f.createContext(null)),
      (Ow = class extends k {
        layoutMaybeMutated = !1;
        projectionNodes = new Map();
        rootProjectionNode;
        isExiting;
        componentDidMount() {
          this.props.isLead &&
            this.props.sharedLayoutContext.initLead(this, !!this.props.animatesLayout);
        }
        shouldComponentUpdate(e) {
          let {
            isLead: t,
            isExiting: n,
            isOverlayed: r,
            animatesLayout: i,
            transition: a,
            sharedLayoutContext: o,
          } = e;
          if (((this.isExiting = n), t === void 0)) return !0;
          let s = !this.props.isLead && t,
            c = this.props.isExiting && !n,
            l = s || c,
            u = !!this.props.isLead && !t,
            d = this.props.isOverlayed !== r;
          return (
            (l || u) && this.projectionNodes.forEach((e) => e?.willUpdate()),
            l ? o.schedulePromoteTree(this, a, !!i) : d && o.scheduleProjectionDidUpdate(),
            !!l && !!i
          );
        }
        shouldPreserveFollowOpacity = (e) => e.options.layoutId === yw && !this.props.isExiting;
        switchLayoutGroupContext = {
          register: (e) => this.addChild(e),
          deregister: (e) => this.removeChild(e),
          transition:
            this.props.isLead !== void 0 && this.props.animatesLayout
              ? this.props.transition
              : void 0,
          shouldPreserveFollowOpacity: this.shouldPreserveFollowOpacity,
        };
        addChild(e) {
          let t = e.options.layoutId;
          t && (this.projectionNodes.set(t, e), this.setRootChild(e));
        }
        setRootChild(e) {
          if (!this.rootProjectionNode) return (this.rootProjectionNode = e);
          this.rootProjectionNode =
            this.rootProjectionNode.depth < e.depth ? this.rootProjectionNode : e;
        }
        removeChild(e) {
          let t = e.options.layoutId;
          t && this.projectionNodes.delete(t);
        }
        render() {
          return A(Je.Provider, {
            value: this.switchLayoutGroupContext,
            children: this.props.children,
          });
        }
      }),
      (kw = (e) => {
        let t = f.useContext(bw);
        return A(Ow, { ...e, sharedLayoutContext: t });
      }),
      (Aw = f.createContext(!0)),
      (jw = y({ register: () => {}, deregister: () => {} })),
      (Mw = ({ isCurrent: e, isOverlayed: t, children: n }) => {
        let r = Ac(),
          i = N({
            register: w(
              (e) => {
                if (r.has(e)) {
                  console.warn(`NavigationTargetWrapper: already registered`);
                  return;
                }
                r.set(e, void 0);
              },
              [r]
            ),
            deregister: w(
              (e) => {
                (r.get(e)?.(), r.delete(e));
              },
              [r]
            ),
          }).current;
        return (
          _(
            () => (
              r.forEach((n, i) => {
                let a = i(e, t);
                r.set(i, tt(a) ? a : void 0);
              }),
              () => {
                r.forEach((e, t) => {
                  e && (e(), r.set(t, void 0));
                });
              }
            ),
            [e, t, r]
          ),
          A(jw.Provider, { value: i, children: n })
        );
      }),
      (Nw = f.memo(function ({
        isLayeredContainer: e,
        isCurrent: t,
        isPrevious: n,
        isOverlayed: r = !1,
        visible: i,
        transitionProps: a,
        children: o,
        backdropColor: s,
        onTapBackdrop: c,
        backfaceVisible: u,
        exitBackfaceVisible: d,
        animation: f,
        exitAnimation: p,
        instant: m,
        initialProps: h,
        exitProps: g,
        position: v = { top: 0, right: 0, bottom: 0, left: 0 },
        withMagicMotion: y,
        index: b,
        areMagicMotionLayersPresent: x,
        id: S,
        isInitial: C,
      }) {
        let w = ne(),
          T = l(Le),
          { persistLayoutIdCache: E } = l(SS),
          D = N({
            wasCurrent: void 0,
            wasPrevious: !1,
            wasBeingRemoved: !1,
            wasReset: !0,
            origins: Nc({}, h, a),
          }),
          O = N(null),
          k = T !== null && !T.isPresent;
        (t && D.current.wasCurrent === void 0 && E(),
          _(() => {
            if (e || !w) return;
            if (k) {
              D.current = { ...D.current, wasBeingRemoved: k };
              return;
            }
            let { wasPrevious: r, wasCurrent: i } = D.current,
              o = (t && !i) || (!k && D.current.wasBeingRemoved && t),
              s = n && !r,
              c = Nc(D.current.origins, h, a),
              l = D.current.wasReset;
            (o || s
              ? (w.stop(), w.start({ zIndex: b, ...c, ...a }), (l = !1))
              : l === !1 && (w.stop(), w.set({ zIndex: b, ...Pw, opacity: 0 }), (l = !0)),
              (D.current = {
                wasCurrent: !!t,
                wasPrevious: !!n,
                wasBeingRemoved: !1,
                wasReset: l,
                origins: c,
              }));
          }, [t, n, k]));
        let M = m ? { type: !1 } : `velocity` in f ? { ...f, velocity: 0 } : f,
          ee = m ? { type: !1 } : p || f,
          P = { ...v };
        ((P.left === void 0 || P.right === void 0) && (P.width = `auto`),
          (P.top === void 0 || P.bottom === void 0) && (P.height = `auto`));
        let F = (Pc(a) || Pc(h)) && (e || t || n) ? 1200 : void 0,
          te = { ...Pw, ...D.current.origins },
          re = e
            ? {
                initial: { ...te, ...h },
                animate: { ...te, ...a, transition: M },
                exit: { ...te, ...g, transition: f },
              }
            : { animate: w, exit: { ...te, ...g, transition: ee } },
          I = !(k || x === !1),
          ie = !!t && I,
          ae = t && C;
        return j(vw, {
          "data-framer-component-type": `NavigationContainerWrapper`,
          width: `100%`,
          height: `100%`,
          style: {
            position: `absolute`,
            transformStyle: `flat`,
            backgroundColor: `transparent`,
            overflow: `hidden`,
            zIndex: e || k || (t && y) ? b : void 0,
            pointerEvents: void 0,
            visibility: i ? `visible` : `hidden`,
            perspective: F,
          },
          children: [
            e &&
              A(vw, {
                width: `100%`,
                height: `100%`,
                "data-framer-component-type": `NavigationContainerBackdrop`,
                transition: f,
                initial: { opacity: m && i ? 1 : 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                backgroundColor: s || `transparent`,
                onTap: k ? void 0 : c,
              }),
            A(vw, {
              ...P,
              ...re,
              transition: {
                default: M,
                originX: { type: !1 },
                originY: { type: !1 },
                originZ: { type: !1 },
              },
              backgroundColor: `transparent`,
              backfaceVisible: k ? d : u,
              "data-framer-component-type": `NavigationContainer`,
              "data-framer-is-current-navigation-target": !!t,
              style: { pointerEvents: void 0, opacity: ae || e || (t && y) ? 1 : 0 },
              "data-is-present": I ? void 0 : !1,
              ref: O,
              children: A(Dw.Provider, {
                value: O,
                children: A(Aw.Provider, {
                  value: ie,
                  children: A(Mw, {
                    isCurrent: ie,
                    isOverlayed: r,
                    children: A(kw, {
                      isLead: t,
                      animatesLayout: !!y,
                      transition: M,
                      isExiting: !I,
                      isOverlayed: r,
                      id: S,
                      children: o,
                    }),
                  }),
                }),
              }),
            }),
          ],
        });
      }, Mc)),
      (Pw = {
        x: 0,
        y: 0,
        z: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        skew: 0,
        skewX: 0,
        skewY: 0,
        originX: 0.5,
        originY: 0.5,
        originZ: 0,
        opacity: 1,
      }),
      (Fw = class {
        warning = () => {
          da(`The Navigator API is only available inside of Framer: https://www.framer.com/`);
        };
        goBack = () => this.warning();
        instant = () => this.warning();
        fade = () => this.warning();
        push = () => this.warning();
        modal = () => this.warning();
        overlay = () => this.warning();
        flip = () => this.warning();
        customTransition = () => this.warning();
        magicMotion = () => this.warning();
      }),
      (Iw = y(new Fw())),
      (Lw = {
        Fade: { exit: { opacity: 0 }, enter: { opacity: 0 } },
        PushLeft: { exit: { x: `-30%` }, enter: { x: `100%` } },
        PushRight: { exit: { x: `30%` }, enter: { x: `-100%` } },
        PushUp: { exit: { y: `-30%` }, enter: { y: `100%` } },
        PushDown: { exit: { y: `30%` }, enter: { y: `-100%` } },
        Instant: { animation: { type: !1 }, enter: { opacity: 0 } },
        Modal: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { center: !0 },
          enter: { opacity: 0, scale: 1.2 },
        },
        OverlayLeft: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { right: 0, top: 0, bottom: 0 },
          enter: { x: `100%` },
        },
        OverlayRight: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { left: 0, top: 0, bottom: 0 },
          enter: { x: `-100%` },
        },
        OverlayUp: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { bottom: 0, left: 0, right: 0 },
          enter: { y: `100%` },
        },
        OverlayDown: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { top: 0, left: 0, right: 0 },
          enter: { y: `-100%` },
        },
        FlipLeft: { backfaceVisible: !1, exit: { rotateY: -180 }, enter: { rotateY: 180 } },
        FlipRight: { backfaceVisible: !1, exit: { rotateY: 180 }, enter: { rotateY: -180 } },
        FlipUp: { backfaceVisible: !1, exit: { rotateX: 180 }, enter: { rotateX: -180 } },
        FlipDown: { backfaceVisible: !1, exit: { rotateX: -180 }, enter: { rotateX: 180 } },
        MagicMotion: { withMagicMotion: !0 },
      }),
      (Rw = () => ({
        current: -1,
        previous: -1,
        currentOverlay: -1,
        previousOverlay: -1,
        visualIndex: 0,
        overlayItemId: 0,
        historyItemId: 0,
        history: [],
        overlayStack: [],
        containers: {},
        containerIndex: {},
        containerVisualIndex: {},
        containerIsRemoved: {},
        transitionForContainer: {},
        previousTransition: null,
      })),
      (zw = uy(Pw)),
      (Bw = f.createContext(void 0)),
      (Vw = f.createContext(void 0)),
      (Hw = (() => {
        class e extends k {
          #e = null;
          state = Rw();
          static defaultProps = { enabled: !0 };
          static contextType = Bw;
          constructor(e) {
            super(e);
            let t = this.props.children;
            if (!t || !Uo(t) || !Ho(t)) return;
            let n = { ...Lw.Instant },
              r = {
                type: `add`,
                key: t.key?.toString() || `stack-${this.state.historyItemId + 1}`,
                transition: n,
                component: t,
              },
              i = Rc(this.state, r);
            i && (this.state = i);
          }
          componentDidMount() {
            let e = this.state.history[this.state.current];
            e && this.context?.(e.key);
          }
          UNSAFE_componentWillReceiveProps(e) {
            let t = e.children;
            if (!Uo(t) || !Ho(t)) return;
            let n = t.key?.toString();
            n &&
              (this.state.history.length === 0
                ? this.#i(t, Lw.Instant)
                : this.#r({ type: `update`, key: n, component: t }));
          }
          componentWillUnmount() {
            this.props.resetProjection?.();
          }
          #t(e) {
            let { current: t, previous: n, currentOverlay: r, previousOverlay: i } = this.state;
            return e.overCurrentContext
              ? { current: r, previous: i, history: this.state.overlayStack }
              : { current: t, previous: n, history: this.state.history };
          }
          #n() {
            return globalThis.event ? this.#e === globalThis.event.timeStamp : !1;
          }
          #r = (e) => {
            if (!this.props.enabled && this.state.history.length > 0) return;
            let t = Rc(this.state, e);
            if (!t) return;
            let { skipLayoutAnimation: n } = this.props,
              r = t.history[t.current],
              i =
                (e.type === `add` && e.transition.withMagicMotion) ||
                (e.type === `forward` && r?.transition.withMagicMotion) ||
                (e.type === `remove` && !!t.previousTransition),
              a = () => {
                (this.setState(t), r?.key && this.context?.(r.key));
              };
            n && !i ? n(a) : a();
          };
          #i(e, t, n) {
            if (
              this.#n() ||
              ((this.#e = globalThis.event?.timeStamp || null), !e || !Uo(e) || !Ho(e))
            )
              return;
            let r = { ...t, ...n };
            if (r.overCurrentContext)
              return this.#r({ type: `addOverlay`, transition: r, component: e });
            let i = e.key?.toString() || `stack-${this.state.historyItemId + 1}`;
            this.#r({ type: `add`, key: i, transition: r, component: e });
          }
          goBack = () => {
            if (!this.#n())
              return (
                (this.#e = globalThis.event?.timeStamp || null),
                this.state.currentOverlay === -1
                  ? this.#r({ type: `remove` })
                  : this.#r({ type: `removeOverlay` })
              );
          };
          instant(e) {
            this.#i(e, Lw.Instant, void 0);
          }
          fade(e, t) {
            this.#i(e, Lw.Fade, t);
          }
          push(e, t) {
            this.#i(e, Fc(t), t);
          }
          modal(e, t) {
            this.#i(e, Lw.Modal, t);
          }
          overlay(e, t) {
            this.#i(e, Ic(t), t);
          }
          flip(e, t) {
            this.#i(e, Lc(t), t);
          }
          magicMotion(e, t) {
            this.#i(e, Lw.MagicMotion, t);
          }
          customTransition(e, t) {
            this.#i(e, t);
          }
          render() {
            let e = this.#t({ overCurrentContext: !1 }),
              t = this.#t({ overCurrentContext: !0 }),
              n = $c(t),
              r = t.current > -1,
              i = this.state.history.length === 1,
              a = [];
            for (let [t, n] of Object.entries(this.state.containers)) {
              let o = this.state.containerIndex[t];
              V(o !== void 0, `Container's index must be registered`);
              let s = this.state.containerVisualIndex[t];
              V(s !== void 0, `Container's visual index must be registered`);
              let c = this.state.containerIsRemoved[t],
                l = this.state.history[o],
                u = this.state.transitionForContainer[t],
                d = o === this.state.current,
                f = o === this.state.previous,
                p = !d && c,
                m = l?.transition?.withMagicMotion || (d && !!this.state.previousTransition);
              a.push(
                A(
                  Nw,
                  {
                    id: t,
                    index: s,
                    isInitial: i,
                    isCurrent: d,
                    isPrevious: f,
                    isOverlayed: r,
                    visible: d || f,
                    position: l?.transition?.position,
                    instant: ll(o, e),
                    transitionProps: u,
                    animation: cl(o, e),
                    backfaceVisible: ol(o, e),
                    exitAnimation: l?.transition?.animation,
                    exitBackfaceVisible: l?.transition?.backfaceVisible,
                    exitProps: l?.transition?.enter,
                    withMagicMotion: m,
                    areMagicMotionLayersPresent: !p && void 0,
                    children: A(_c, { children: dl({ component: n, transition: l?.transition }) }),
                  },
                  t
                )
              );
            }
            let o = this.state.overlayStack.map((e, n) =>
              A(
                Nw,
                {
                  isLayeredContainer: !0,
                  isCurrent: n === this.state.currentOverlay,
                  position: e.transition.position,
                  initialProps: al(n, t),
                  transitionProps: sl(n, t),
                  instant: ll(n, t, !0),
                  animation: cl(n, t),
                  exitProps: e.transition.enter,
                  visible: ul(n, t),
                  backdropColor: rl(e.transition),
                  backfaceVisible: il(n, t),
                  onTapBackdrop: fl(e.transition, this.goBack),
                  index: this.state.current + 1 + n,
                  children: dl({ component: e.component, transition: e.transition }),
                },
                e.key
              )
            );
            return A(vw, {
              "data-framer-component-type": `NavigationRoot`,
              top: 0,
              left: 0,
              width: `100%`,
              height: `100%`,
              position: `relative`,
              style: {
                overflow: `hidden`,
                backgroundColor: `unset`,
                pointerEvents: void 0,
                ...this.props.style,
              },
              children: A(Iw.Provider, {
                value: this,
                children: j(Vw.Provider, {
                  value: i,
                  children: [
                    A(Nw, {
                      isLayeredContainer: !0,
                      position: void 0,
                      initialProps: {},
                      instant: !1,
                      transitionProps: el(n),
                      animation: tl(n),
                      backfaceVisible: nl(n),
                      visible: !0,
                      backdropColor: void 0,
                      onTapBackdrop: void 0,
                      index: 0,
                      children: A(mo, {
                        children: A(xw, {
                          children: A(ze, { presenceAffectsLayout: !1, children: a }),
                        }),
                      }),
                    }),
                    A(ze, { children: o }),
                  ],
                }),
              }),
            });
          }
        }
        return e;
      })()),
      (Uw = { stiffness: 500, damping: 50, restDelta: 1, type: `spring` }),
      (Ww = Ms(f.forwardRef(pl))),
      (Gw = ((e) => (
        (e.Boolean = `boolean`),
        (e.Number = `number`),
        (e.MotionValue = `motionvalue`),
        (e.Dimension = `dimension`),
        (e.String = `string`),
        (e.RichText = `richtext`),
        (e.FusedNumber = `fusednumber`),
        (e.Enum = `enum`),
        (e.SegmentedEnum = `segmentedenum`),
        (e.Color = `color`),
        (e.Image = `image`),
        (e.ResponsiveImage = `responsiveimage`),
        (e.File = `file`),
        (e.ComponentInstance = `componentinstance`),
        (e.Slot = `slot`),
        (e.Array = `array`),
        (e.EventHandler = `eventhandler`),
        (e.ChangeHandler = `changehandler`),
        (e.Transition = `transition`),
        (e.BoxShadow = `boxshadow`),
        (e.Link = `link`),
        (e.Date = `date`),
        (e.Object = `object`),
        (e.Font = `font`),
        (e.PageScope = `pagescope`),
        (e.ScrollSectionRef = `scrollsectionref`),
        (e.CustomCursor = `customcursor`),
        (e.Border = `border`),
        (e.Cursor = `cursor`),
        (e.Padding = `padding`),
        (e.BorderRadius = `borderradius`),
        (e.Gap = `gap`),
        (e.CollectionReference = `collectionreference`),
        (e.MultiCollectionReference = `multicollectionreference`),
        (e.TrackingId = `trackingid`),
        (e.VectorSetItem = `vectorsetitem`),
        (e.LinkRelValues = `linkrelvalues`),
        (e.Location = `location`),
        e
      ))(Gw || {})),
      (Kw = `optional`),
      (qw = `outputControls`),
      (Jw = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
      (Yw = Symbol(`private`)),
      (Xw = (() => {
        function e(e = {}, t = !1, n = !0) {
          let r = {
              [Yw]: {
                makeAnimatables: t,
                observeAnimatables: n,
                observers: new _x(),
                reset() {
                  for (let t in i)
                    if (Jw(i, t)) {
                      let n = Jw(e, t) ? OS(e)[t] : void 0;
                      n === void 0 ? delete i[t] : (i[t] = n);
                    }
                },
                transactions: new Set(),
              },
            },
            i = new Proxy(r, Qw);
          return (Object.assign(i, e), i);
        }
        return (
          (e.resetObject = (e) => e[Yw].reset()),
          (e.addObserver = (e, t) => e[Yw].observers.add(t)),
          e
        );
      })()),
      (Zw = class {
        set = (e, t, n, r) => {
          if (t === Yw) return !1;
          let i = e[Yw],
            a,
            o;
          if (
            (pa(n) ? ((a = n), (o = a.get())) : (o = n),
            i.makeAnimatables &&
              typeof n != `function` &&
              typeof n != `object` &&
              !a &&
              (a = vx(n)),
            i.observeAnimatables && a)
          ) {
            let e = i.transactions;
            a.onUpdate({
              update: (t, n) => {
                (n && e.add(n), i.observers.notify({ value: r }, n));
              },
              finish: (t) => {
                e.delete(t) && i.observers.finishTransaction(t);
              },
            });
          }
          let s = !1,
            c = !0,
            l = OS(e)[t];
          if (l !== void 0) {
            pa(l) ? ((c = l.get() !== o), l.set(o)) : ((c = l !== o), (OS(e)[t] = o));
            let n = typeof o == `object` && !!o;
            ((Array.isArray(o) || n) && (c = !0), (s = !0));
          } else (a && (n = a), (s = Reflect.set(e, t, n)));
          return (c && i.observers.notify({ value: r }), s);
        };
        get = (e, t, n) => {
          if (t === Yw) return OS(e)[t];
          let r = Reflect.get(e, t, n);
          return typeof r == `function` ? r.bind(n) : r;
        };
        deleteProperty(e, t) {
          let n = Reflect.deleteProperty(e, t);
          return (e[Yw].observers.notify({ value: e }), n);
        }
        ownKeys(e) {
          let t = Reflect.ownKeys(e),
            n = t.indexOf(Yw);
          return (n !== -1 && t.splice(n, 1), t);
        }
        getOwnPropertyDescriptor(e, t) {
          if (t !== Yw) return Reflect.getOwnPropertyDescriptor(e, t);
        }
      }),
      (Qw = new Zw()),
      ($w = `opacity`),
      (eT = (() => {
        function e(t = {}) {
          let n = Xw(t, !1, !1);
          return (e.addData(n), n);
        }
        return (
          (e._stores = []),
          (e.addData = (t) => {
            e._stores.push(t);
          }),
          (e.reset = () => {
            e._stores.forEach((e) => Xw.resetObject(e));
          }),
          (e.addObserver = (e, t) => Xw.addObserver(e, t)),
          e
        );
      })()),
      (tT = { update: 0 }),
      (nT = f.createContext({ update: NaN })),
      (rT = class extends k {
        observers = [];
        state = tT;
        taskAdded = !1;
        frameTask = () => {
          (this.setState({ update: this.state.update + 1 }), (this.taskAdded = !1));
        };
        observer = () => {
          this.taskAdded || ((this.taskAdded = !0), lS.addFrameTask(this.frameTask));
        };
        componentWillUnmount() {
          (this.observers.map((e) => e()), eT.reset());
        }
        render() {
          let { children: e } = this.props;
          return (
            this.observers.map((e) => e()),
            (this.observers = []),
            eT._stores.forEach((e) => {
              let t = eT.addObserver(e, this.observer);
              this.observers.push(t);
            }),
            A(nT.Provider, { value: { ...this.state }, children: e })
          );
        }
      }),
      (iT = `__framer__`),
      (aT = iT.length),
      (oT = f.createContext(void 0)),
      (sT = f.createContext(void 0)),
      (cT = `ssr-variant`),
      (lT = `ssr-variant-group-separator`),
      (uT = f.forwardRef(function (e, t) {
        let n = Fl(t),
          r = f.useContext(sT),
          i = f.useSyncExternalStore(ty, ry, ny),
          a = _o(() => (i ? (Ln() ? 1 : 2) : 0)),
          o = f.useContext(oT);
        return si(() => {
          let { breakpoint: t, overrides: i, children: s, ...c } = e;
          if (!o)
            return (
              console.warn(`PropertyOverrides is missing GeneratedComponentContext`),
              n(s, c)
            );
          let { primaryVariantId: l, variantClassNames: u } = o,
            d = r?.primaryVariantId === l ? r?.variants : void 0;
          switch (a) {
            case 0:
              return n(s, Ul(t, c, i));
            case 1:
              return Rl(i, s, c, u, l, d, n, t);
            case 2:
              return Rl(i, s, c, u, l, d, Pl, void 0);
            default:
              H(a);
          }
        }, [o, r, n, e]);
      })),
      (dT = aC(uT, `.${cT} { display: contents }`, `PropertyOverrides`)),
      (fT = `default`),
      (pT = new Set([fT])),
      (mT = class {
        entries = new Map();
        set(e, t, n, r) {
          switch (t) {
            case `transformTemplate`:
              (V(typeof n == `string`, `transformTemplate must be a string, received: ${n}`),
                this.setHash(e, r, { transformTemplate: n, legacy: !0 }));
              break;
            case `initial`:
            case `animate`:
              (V(typeof n == `object`, `${t} must be a valid object, received: ${n}`),
                this.setHash(e, r, { [t]: n, legacy: !0 }));
              break;
            default:
              break;
          }
        }
        setHash(e, t = fT, n) {
          let r = this.entries.get(e) ?? {},
            i = r[t] ?? {};
          ((r[t] = n === null ? null : { ...i, ...n }), this.entries.set(e, r));
        }
        #e = {};
        variantHash(e, t) {
          if (e === t?.primaryVariantId) return fT;
          let n = this.#e[e];
          if (n) return n;
          let r = t?.variantClassNames[e];
          return r ? (this.#e[e] = zl(r)) : fT;
        }
        setAll(e, t = pT, n, r) {
          if (n === null) {
            for (let n of t) this.setHash(e, this.variantHash(n, r), null);
            return;
          }
          let i = tt(n.transformTemplate) ? n.transformTemplate?.({}, gT) : void 0,
            a = n.__framer__presenceInitial ?? n.initial,
            o = n.__framer__presenceAnimate ?? n.animate,
            s = {
              initial: B(a) ? a : void 0,
              animate: B(o) ? o : void 0,
              transformTemplate: z(i) ? i : void 0,
            };
          for (let n of t) this.setHash(e, this.variantHash(n, r), s);
        }
        clear() {
          this.entries.clear();
        }
        toObject() {
          return Object.fromEntries(this.entries);
        }
      }),
      (hT = new mT()),
      (gT = `__Appear_Animation_Transform__`),
      (_T = `data-framer-appear-id`),
      (vT = `data-framer-appear-animation`),
      (yT = (e) => {
        if (bo())
          return {
            animate: Gl(e.animate) ? e.animate : void 0,
            initial: Gl(e.initial) ? e.initial : void 0,
            exit: void 0,
          };
      }),
      (bT = [
        `opacity`,
        `x`,
        `y`,
        `scale`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `skewX`,
        `skewY`,
        `transformPerspective`,
      ]),
      (xT = (e) => ({
        x: me(e?.x ?? 0),
        y: me(e?.y ?? 0),
        opacity: me(e?.opacity ?? 1),
        scale: me(e?.scale ?? 1),
        rotate: me(e?.rotate ?? 0),
        rotateX: me(e?.rotateX ?? 0),
        rotateY: me(e?.rotateY ?? 0),
        skewX: me(e?.skewX ?? 0),
        skewY: me(e?.skewY ?? 0),
        transformPerspective: me(e?.transformPerspective ?? 0),
      })),
      (ST = {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        skewY: 0,
        transformPerspective: 0,
      }),
      (CT = Object.freeze({ willChange: `transform` })),
      (wT = Object.freeze({})),
      (TT = new Set([
        `loopEffectEnabled`,
        `loopTransition`,
        `loop`,
        `loopRepeatType`,
        `loopRepeatDelay`,
        `loopPauseOffscreen`,
      ])),
      (ET = () => {
        let e = N();
        return (
          _(
            () => () => {
              clearTimeout(e.current);
            },
            []
          ),
          async (t) =>
            new Promise((n) => {
              e.current = setTimeout(() => {
                n(!0);
              }, t * 1e3);
            })
        );
      }),
      (DT = new Set([`speed`, `adjustPosition`, `offset`, `parallaxTransformEnabled`])),
      (OT = new Set([`presenceInitial`, `presenceAnimate`, `presenceExit`])),
      (kT = 1),
      (AT = 4),
      (jT = new Set([
        `threshold`,
        `animateOnce`,
        `opacity`,
        `targetOpacity`,
        `x`,
        `y`,
        `scale`,
        `transition`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `perspective`,
        `enter`,
        `exit`,
        `animate`,
        `styleAppearEffectEnabled`,
        `targets`,
        `scrollDirection`,
      ])),
      (MT = [`animate`, `animate`]),
      (NT = { inputRange: [], outputRange: [] }),
      (PT = new Set([
        `transformViewportThreshold`,
        `styleTransformEffectEnabled`,
        `transformTargets`,
        `spring`,
        `transformTrigger`,
      ])),
      (FT = (e, t) => {
        let n = e?.[0]?.target;
        return t ? { opacity: n?.opacity ?? 1 } : n;
      }),
      (IT = () => ({
        opacity: [],
        x: [],
        y: [],
        scale: [],
        rotate: [],
        rotateX: [],
        rotateY: [],
        skewX: [],
        skewY: [],
        transformPerspective: [],
      })),
      (LT = [0, 1]),
      (RT = { parallax: DT, styleAppear: jT, styleTransform: PT, loop: TT, presence: OT }),
      (zT = uy(RT)),
      (BT = (e) => e.reduce((e, t) => (e += t), 0)),
      (VT = (e) => e.reduce((e, t) => (e *= t), 1)),
      (HT = `current`),
      (UT = (e) =>
        f.forwardRef((t, n) => {
          let r = !Xe(e);
          if (t.__withFX) {
            let i = { ...t };
            return (
              r || Reflect.deleteProperty(i, `__withFX`),
              A(e, { ...i, animate: void 0, initial: void 0, exit: void 0, ref: n })
            );
          }
          let i = yT(t);
          if (i) return A(e, { ...mu(t).forwardedProps, ...i, ref: n });
          let {
              parallax: a = {},
              styleAppear: o = {},
              styleTransform: s = {},
              presence: c = {},
              loop: l = {},
              forwardedProps: u,
              targetOpacityValue: d,
              withPerspective: p,
              inSmartComponent: m = !1,
            } = mu(t),
            h = Sc(n),
            { values: g, style: _ } = eu(c, h, m, t.style, t[te]),
            { values: v, style: y } = Xl(a, h, t.style?.visibility),
            { values: b, style: x } = fu(s, h),
            { values: S, style: C } = cu(o, h),
            { values: w, style: T } = Jl(l, h),
            E = f.useMemo(() => {
              let e = new De(d ?? 1);
              return {
                scale: [S.scale, w.scale, g.scale, b.scale],
                opacity: [S.opacity, w.opacity, g.opacity, e, b.opacity],
                x: [S.x, w.x, g.x, b.x],
                y: [S.y, w.y, v.y, g.y, b.y],
                rotate: [S.rotate, w.rotate, g.rotate, b.rotate],
                rotateX: [S.rotateX, w.rotateX, g.rotateX, b.rotateX],
                rotateY: [S.rotateY, w.rotateY, g.rotateY, b.rotateY],
                skewX: [S.skewX, w.skewX, g.skewX, b.skewX],
                skewY: [S.skewY, w.skewY, g.skewY, b.skewY],
                transformPerspective: [b.transformPerspective, S.transformPerspective],
              };
            }, [d, b, v, S, w, g]);
          gu(t.style, E);
          let D = Be(E.scale, VT),
            O = Be(E.opacity, VT),
            k = Be(E.x, BT),
            j = Be(E.y, BT),
            M = Be(E.rotate, BT),
            N = Be(E.rotateX, BT),
            ee = Be(E.rotateY, BT),
            P = Be(E.skewX, BT),
            F = Be(E.skewY, BT),
            ne = Be(E.transformPerspective, BT),
            { drag: re, dragConstraints: I } = u;
          Bs(re && hu(I) ? I : void 0);
          let ie = {
            opacity: O,
            scale: D,
            x: k,
            y: j,
            rotate: M,
            rotateX: N,
            rotateY: ee,
            skewX: P,
            skewY: F,
          };
          ot(p) && (ie.transformPerspective = ne);
          let ae = _u(t.animate) ? t.animate : void 0,
            oe = _u(t.initial) ? t.initial : void 0,
            se = _u(t.exit) ? t.exit : void 0,
            ce = m && !c.presenceInitial ? { initial: oe, animate: ae, exit: se } : {},
            le = r ? { __withFX: !0 } : {};
          return A(e, {
            ...u,
            ...ce,
            ...le,
            style: { ...t.style, ...y, ...x, ...T, ...ie, ...C, ..._ },
            values: g,
            ref: h,
          });
        })),
      (WT = y({})),
      (GT = f.createContext({})),
      (KT = f.forwardRef(function ({ width: e, height: t, y: n, children: r, ...i }, a) {
        let o = f.useMemo(() => ({ width: e, height: t, y: n }), [e, t, n]),
          s = Fl(a);
        return A(GT.Provider, { value: o, children: s(r, i) });
      })),
      (qT = (e) => f.forwardRef((t, n) => A(e, { ...xu(t), ref: n }))),
      (JT = {}),
      (YT = () => JT),
      (XT = (e) => {
        JT = e;
      }),
      (ZT = !1),
      (QT = class extends k {
        state = { error: void 0 };
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e, t) {
          if (!Su(e)) return;
          let n = t?.componentStack;
          console.error(
            `Caught an error in SynchronousSuspenseErrorBoundary:

`,
            e,
            `

Component stack:
`,
            n,
            `

This error indicates a state update wasn’t wrapped with \`startTransition\`. Some of the UI might flash as a result. ` +
              mt(
                `If you are the author of this website, update external components and check recently added custom code or code overrides.`
              )
          );
          let r = e instanceof Error && typeof e.stack == `string` ? e.stack : void 0;
          gn(`published_site_load_recoverable_error`, {
            message: String(e),
            stack: r,
            componentStack: r ? void 0 : n,
          });
        }
        render() {
          let e = this.state.error;
          if (e === void 0) return this.props.children;
          if (!Su(e)) throw e;
          return ((ZT = !0), this.props.children);
        }
      }),
      ($T = m === void 0 ? null : new Promise(() => {})),
      (eE = A(Cu, {})),
      (tE = (() => {
        let e = y(!1);
        return ((e.displayName = `DisableSuspenseSuspenseThatPreservesDomContext`), e);
      })()),
      (nE = A(Tu, {})),
      (rE = class extends k {
        state = { hasError: !1 };
        static getDerivedStateFromError() {
          return { hasError: !0 };
        }
        componentDidCatch(e, t) {
          (Du(this.props.getErrorMessage(), t?.componentStack), Eu(e, t));
        }
        render() {
          let { children: e, fallback: t = nE } = this.props,
            { hasError: n } = this.state;
          return n ? t : e;
        }
      }),
      (iE = class extends k {
        state = { hasError: !1 };
        componentDidCatch(e, t) {
          let n = t?.componentStack;
          (console.error(
            `Error in component (see previous log). This component has been hidden. Please check any custom code or code overrides to fix.`,
            n
          ),
            this.setState({ hasError: !0 }),
            Eu(e, t));
        }
        render() {
          let { children: e } = this.props,
            { hasError: t } = this.state;
          return t ? null : e;
        }
      }),
      (aE = f.createContext(void 0)),
      (oE = `code-crash:`),
      (sE = qT(
        f.forwardRef(function (
          {
            children: e,
            layoutId: t,
            as: n,
            scopeId: r,
            nodeId: i,
            isAuthoredByUser: a,
            isModuleExternal: o,
            inComponentSlot: s,
            rendersWithMotion: c,
            __withFX: l,
            ...u
          },
          d
        ) {
          let p = _o(() => (t ? `${t}-container` : void 0)),
            m = ms(n),
            h = Vu(
              f.Children.map(e, (e) =>
                f.isValidElement(e) ? f.cloneElement(e, { layoutId: t ?? e.props.layoutId }) : e
              ),
              r,
              i,
              a,
              o,
              s
            );
          return A(m, {
            layoutId: p,
            ...u,
            ref: d,
            children: A(JC.Provider, {
              value: !0,
              children: A(Bb.Provider, {
                value: i ?? null,
                children: A(go, {
                  enabled: !1,
                  children: A(Ne, { id: t ?? ``, inherit: u.layout ? !0 : `id`, children: h }),
                }),
              }),
            }),
          });
        })
      )),
      (cE = f.forwardRef(function (e, t) {
        let {
            as: n,
            children: r,
            scopeId: i,
            nodeId: a,
            isAuthoredByUser: o,
            rendersWithMotion: s,
            isModuleExternal: c,
            inComponentSlot: l,
            ...u
          } = e,
          d = Vu(r, i, a, o, c, l),
          f = e.as ?? `div`;
        if (e.rendersWithMotion) {
          let n = ms(f);
          return A(Bb.Provider, {
            value: a ?? null,
            children: A(n, { ...u, ref: t, style: e.style, children: d }),
          });
        } else {
          let n = f,
            { layoutId: r, layoutDependency: i, ...o } = u;
          return A(Bb.Provider, {
            value: a ?? null,
            children: A(n, { ...o, ref: t, style: e.style, children: d }),
          });
        }
      })),
      (uE = new Set()),
      (dE = y({ onRegisterCursors: () => () => {}, registerCursors: () => {} })),
      (fE = `framer-cursor-none`),
      (pE = `framer-pointer-events-none`),
      (mE = n(function ({ children: e }) {
        let t = _o(() => {
            let e = new Set(),
              t = {},
              n = new Map();
            return {
              onRegisterCursors: (n) => (n(t), e.add(n), () => e.delete(n)),
              registerCursors: (r, i) => {
                (n.set(i, Object.keys(r)), (t = qu(n, t, r)));
                for (let n of e) n(t);
                return () => {
                  n.delete(i);
                };
              },
            };
          }),
          n = he();
        return j(dE.Provider, { value: t, children: [e, !n && A(vE, {})] });
      })),
      (hE = aC(
        mE,
        [
          `.${fE}, .${fE} * { cursor: none !important; }`,
          `.${pE}, .${pE} * { pointer-events: none !important; }`,
        ],
        `framer-lib-cursors-host`
      )),
      (gE = { position: `fixed`, top: 0, left: 0, zIndex: 13, pointerEvents: `none` }),
      (_E = `data-framer-portal-id`),
      (vE = n(function () {
        let { onRegisterCursors: e } = l(dE),
          t = Ku(!1),
          n = Ue(0),
          r = Ue(0),
          i = Ue(0),
          a = N(null),
          o = N({ cursors: {}, cursorHash: void 0 }),
          s = zs();
        (_(() => {
          if (!t) return;
          let e = 0,
            c = 0;
          function l() {
            (n.set(e), r.set(c), je(i, 1, { type: `tween`, duration: 0.2 }));
          }
          let u = () => {
            if (at(o.current.cursors)) return;
            let t = Zu(e, c);
            t !== o.current.cursorHash && ((o.current.cursorHash = t), R.update(() => s()));
          };
          function d(t) {
            if (t.pointerType === `touch`) {
              Ye(u);
              return;
            }
            (R.read(u, !0), (e = t.clientX), (c = t.clientY), R.update(l));
          }
          function f(e) {
            if (e.target === a.current || !a.current) return;
            let t = new PointerEvent(e.type, {
              bubbles: !0,
              cancelable: e.cancelable,
              pointerType: e.pointerType,
              pointerId: e.pointerId,
              composed: e.composed,
              isPrimary: e.isPrimary,
              buttons: e.buttons,
              button: e.button,
            });
            R.update(() => {
              a.current?.dispatchEvent(t);
            });
          }
          return (
            K.addEventListener(`pointermove`, d),
            document.addEventListener(`pointerdown`, f),
            document.addEventListener(`pointerup`, f),
            R.read(u, !0),
            () => {
              (K.removeEventListener(`pointermove`, d),
                document.removeEventListener(`pointerdown`, f),
                document.removeEventListener(`pointerup`, f),
                Ye(u));
            }
          );
        }, [i, n, r, s, t]),
          _(() => {
            if (!t) return;
            function e() {
              je(i, 0, { type: `tween`, duration: 0.2 });
            }
            return (
              document.addEventListener(`mouseleave`, e),
              K.addEventListener(`blur`, e),
              () => {
                (document.removeEventListener(`mouseleave`, e), K.removeEventListener(`blur`, e));
              }
            );
          }, [i, t]),
          T(() => {
            function t(e) {
              ((o.current.cursors = e),
                (o.current.cursorHash = at(e) ? null : Zu(n.get(), r.get())),
                s());
            }
            let i = e(t);
            return () => {
              (i(), document.body.classList.toggle(fE, !1));
            };
          }, [n, r, e, s]));
        let { cursors: c, cursorHash: u } = o.current,
          d = u ? c[u] : null,
          f = Ju(d);
        T(() => {
          t && document.body.classList.toggle(fE, f);
        }, [f, t]);
        let p = d?.component,
          m = d?.transition ?? { duration: 0 },
          h = m.duration === void 0 ? m : { ...m, duration: m.duration * 1e3 },
          g = qe(n, h),
          v = qe(r, h),
          y = Be(() => g.get() + (d?.offset?.x ?? 0)),
          b = Be(() => v.get() + (d?.offset?.y ?? 0)),
          S = d?.alignment,
          C = d?.placement,
          E = w((e, t) => `translate(${Xu(C, S)}) ${t}`, [S, C]);
        return !t || !d || !p
          ? null
          : A(x, {
              children: A(p, {
                transformTemplate: E,
                style: { ...gE, x: y, y: b, opacity: i },
                globalTapTarget: !0,
                variant: d?.variant,
                ref: a,
                className: pE,
              }),
            });
      })),
      (yE = `webPageId`),
      (bE = class {
        collectedLinks = new Map();
        nestingInfo = new Map();
        clear() {
          (this.collectedLinks.clear(), this.nestingInfo.clear());
        }
        getLinks() {
          let e = new Map();
          for (let [t, n] of this.nestingInfo) {
            let r = this.collectedLinks.get(t);
            V(r, `Outer link not found: ${t}`);
            let i = Array.from(n).map((e) => {
              let t = this.collectedLinks.get(e);
              return (V(t, `Inner link not found: ${e}`), t);
            });
            e.set(r, i);
          }
          return e;
        }
        collectNestedLink(e, t) {
          if ((Zv && !Bn()) || !e.nodeId || !t.nodeId) return;
          (this.collectedLinks.set(ed(e), e), this.collectedLinks.set(ed(t), t));
          let n = this.nestingInfo.get(ed(e)) ?? new Set();
          (n.add(ed(t)), this.nestingInfo.set(ed(e), n));
        }
      }),
      (xE = new bE()),
      (SE = `element`),
      (CE = `collection`),
      (wE = `collectionItemId`),
      (TE = `pathVariables`),
      (EE = `framer/page-link,`),
      (DE = y(void 0)),
      (OE = `--text-selection-color`),
      (kE = `--text-selection-background-color`),
      (AE = aC(vd, (e, t) => _d(t?.triggerId), `InjectSelectionStyle`)),
      (jE = {
        isClockwise: (e) => jE.signedArea(e) <= 0,
        signedArea: (e) => {
          let t = 0,
            n = e.length;
          for (let r = 0; r < n; r++) {
            let i = e[r],
              a = e[(r + 1) % n];
            !i || !a || (t += i.x * -a.y - a.x * -i.y);
          }
          return (1 / 2) * t;
        },
        containsPoint: (e, t) => {
          let n;
          for (let r = 0; r < e.length; r++) {
            if (va.isEqual(e[r], t)) return !0;
            let i = e[r]?.x ?? 0,
              a = e[r]?.y ?? 0,
              o = (r + 1) % e.length;
            if (va.isEqual(e[o], t)) return !0;
            let s = e[o]?.x ?? 0,
              c = e[o]?.y ?? 0,
              l = (t.x - i) * (c - a) - (t.y - a) * (s - i);
            if (l === 0) continue;
            let u = l > 0;
            if (((n ??= u), n !== u)) return !1;
          }
          return !0;
        },
        intersects: (e, t) => {
          if (e.length < 1 || t.length < 1) return !1;
          let n = Y.boundingRectFromPoints(e),
            r = Y.boundingRectFromPoints(t);
          if (!Y.intersects(n, r)) return !1;
          let i = [],
            a = e.length;
          e.forEach((t, n) => {
            let r = e[(n + 1) % a];
            r && i.push(WS(t, r));
          });
          let o = [],
            s = t.length;
          t.forEach((e, n) => {
            let r = t[(n + 1) % s];
            r && o.push(WS(e, r));
          });
          for (let e of i) for (let t of o) if (WS.intersection(e, t, !0)) return !0;
          return !!(jE.containsPoint(t, e[0]) || jE.containsPoint(e, t[0]));
        },
        contains: (e, t) => {
          for (let n = 0; n < t.length; n++) if (!jE.containsPoint(e, t[n])) return !1;
          return !0;
        },
        clipToRect: (e, t) => {
          let n = Y.edges(t),
            r = new Set(),
            i = e.length,
            a = [],
            o = [];
          for (let s = 0; s < i; s++) {
            let c = e[s],
              l = e[(s + 1) % i];
            if (Y.containsPoint(t, c)) {
              let e = yd(c);
              if ((r.add(e), o.push(c), Y.containsPoint(t, l))) continue;
            }
            let u = WS(c, l);
            n.forEach((e) => {
              let t = WS.intersection(u, e, !0);
              if (!t) return;
              let n = yd(t);
              r.has(n) || (r.add(n), a.push(t));
            });
          }
          return a.length === 0
            ? o
            : (Y.points(t).forEach((t) => {
                jE.containsPoint(e, t) && (r.add(yd(t)), a.push(t));
              }),
              va.sortClockwise([...o, ...a]));
        },
      }),
      (ME = 5),
      (NE = 4),
      (PE = (() => {
        let e = f.createContext(new Set());
        return ((e.displayName = `FloatingStackingContext`), e);
      })()),
      (FE = `overlay`),
      (IE = `template-overlay`),
      (LE = f.forwardRef(function ({ Component: e, ...t }, n) {
        return e ? A(e, { ...t, ref: n }) : null;
      })),
      (RE = class extends k {
        state = { error: void 0 };
        message = `Made UI non-interactive due to an error.`;
        messageFatal = `Fatal error.`;
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e) {
          if (
            ((m.__framer_hadFatalError = !0),
            `cause` in e && (e = e.cause),
            console.error(mt(Qv ? this.message : this.messageFatal, e)),
            Math.random() > 0.5)
          )
            return;
          let t = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
          gn(`published_site_load_error`, { message: String(e), stack: t });
        }
        render() {
          let e = this.state.error;
          if (!e) return this.props.children;
          let t = `cause` in e ? e.cause : e,
            n = /-->/gu,
            r = (Qv && document.getElementById(`main`)?.innerHTML) || ``;
          return A(`div`, {
            style: { display: `contents` },
            suppressHydrationWarning: !0,
            dangerouslySetInnerHTML: {
              __html:
                `<!-- DOM replaced by GracefullyDegradingErrorBoundary due to "${t.message.replace(n, `--!>`)}". ${mt()}: --><!-- Stack: ${e.stack?.replace(n, `--!>`)} -->` +
                r,
            },
          });
        }
      }),
      (BE = /:([a-z]\w*)/gi),
      (VE = y(void 0)),
      (HE = new Map()),
      (UE = 500),
      (WE = 500),
      (KE = !1),
      (qE = 500),
      (JE = 0.9),
      (YE = 1.7),
      (XE = 4),
      (ZE = 1 / 0),
      (QE = new WeakMap()),
      ($E = new Set()),
      (eD = new Map()),
      (tD = !Cb || typeof IntersectionObserver > `u` ? null : ff()),
      (nD = qd(
        D(function (
          {
            children: e,
            href: t,
            openInNewTab: n,
            smoothScroll: r,
            clickTrackingId: i,
            relValues: a,
            preserveParams: o,
            nodeId: s,
            scopeId: c,
            motionChild: l,
            ...u
          },
          f
        ) {
          let p = Ft(),
            m = Lt(),
            h = Zd(),
            { activeLocale: g, locales: _ } = ar(),
            v = yf(),
            y = cr(),
            b = td(),
            x = bf({ nodeId: s, clickTrackingId: i, router: p, href: t, activeLocale: g }),
            C = d(() => {
              if (!t) return {};
              let e = $u(t) ? t : cd(t);
              if (!e) return {};
              if (z(e))
                return Af(
                  e,
                  p,
                  m,
                  {
                    openInNewTab: n,
                    trackLinkClick: x,
                    rel: a?.join(` `),
                    preserveParams: o,
                    smoothScroll: r,
                  },
                  y,
                  g?.id,
                  _,
                  h
                );
              let { unresolvedPathSlugs: i, unresolvedHashSlugs: s } = e,
                c = v(i, s, g);
              if (ft(c)) throw c;
              let {
                  routeId: l,
                  href: u,
                  elementId: d,
                  pathVariables: f,
                  locale: b,
                } = Jd(p, m, e, g, c, h),
                S = mf(n, !0),
                C = S === `_blank`,
                w = kf(u, C, p.siteCanonicalURL),
                T = { pathVariables: f, locale: b },
                E = wf(u, w, (e) =>
                  Sf(
                    p,
                    l,
                    () =>
                      y(l, T, {
                        priority: `user-blocking`,
                        yieldBeforePreload: !1,
                        shouldLoadRouteData: !C,
                      }),
                    d,
                    f,
                    r,
                    e
                  )
                );
              return {
                href: u,
                target: S,
                onClick: Cf(u, x, E),
                "data-framer-page-link-current": (m && Qd(m, e, h)) || void 0,
                navigate: E,
                preload: () =>
                  y(l, T, {
                    priority: `background`,
                    yieldBeforePreload: !0,
                    shouldLoadRouteData: !C,
                  }),
                _routeId: l,
                _pathVariables: f,
                _locale: b,
                _navigationUrl: w,
              };
            }, [t, p, g, h, n, m, r, x, a, _, o, v, y]),
            w = Sc(S(e) && `ref` in e ? e.ref : void 0),
            {
              navigate: T,
              preload: E,
              _routeId: D,
              _pathVariables: O,
              _locale: k,
              _navigationUrl: A,
              ...j
            } = C;
          Cc(
            w,
            (e) => {
              if (!(e === null || !D || !E || !A || b))
                return tD?.(e, E, `${D}:${k?.id}:${JSON.stringify(O)}`, A);
            },
            [E, D, O, k, A, b]
          );
          let M = !!T;
          return dd(
            Fl(f).cloneAsArray(e, (e) => jf(e, { ...u, ...Nf(j, l, M) }, w)),
            c,
            s,
            t,
            C,
            w
          );
        })
      )),
      (rD = `framer`),
      (iD = 3),
      (aD = 30),
      (oD = 1e4),
      (sD = `__framer`),
      (cD = `3`),
      (lD = [
        `website`,
        `company`,
        `message`,
        `subject`,
        `title`,
        `description`,
        `feedback`,
        `notes`,
        `details`,
        `remarks`,
        `comments`,
      ]),
      (uD = Date.now()),
      (dD = {
        name: 0,
        value: 1,
        setAttribute: 2,
        valueProperty: 3,
        isInputEventTrusted: 4,
        inputChangeTimeSinceModuleLoad: 5,
        wasFilledBeforeHydration: 6,
      }),
      (fD = {
        fieldData: 0,
        fieldCount: 1,
        fieldFilledCount: 2,
        hpVersion: 3,
        siteId: 4,
        timeToSubmissionSinceModuleLoad: 5,
      }),
      (pD = () => ((Date.now() - uD) / 1e3).toFixed(2)),
      (mD = ({ inputStateRef: e }) => {
        let { inputRef: t, originalName: n } = e;
        return (
          f.useLayoutEffect(() => {
            let n = t.current;
            if (!n) return;
            let r = e.methodsUsed;
            n.value && (r.wasFilledBeforeHydration = !0);
          }, [t, e]),
          f.useEffect(() => {
            let n = t.current;
            if (!n) return;
            let r = e.methodsUsed,
              i = Element.prototype.setAttribute,
              a = i.bind(n);
            n.setAttribute = function (e, t) {
              (e === `value` && ((r.setAttribute = !0), (r.inputChangeTimeSinceModuleLoad = pD())),
                a(e, t));
            };
            let o = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, `value`);
            o &&
              Object.defineProperty(n, "value", {
                configurable: !0,
                enumerable: !0,
                get: function () {
                  return o.get?.call(this) ?? ``;
                },
                set: function (e) {
                  ((r.valueProperty = !0),
                    (r.inputChangeTimeSinceModuleLoad = pD()),
                    o.set?.call(this, e));
                },
              });
            let s = (e) => {
              ((r.isInputEventTrusted = e.isTrusted), (r.inputChangeTimeSinceModuleLoad = pD()));
            };
            return (
              n.addEventListener(`input`, s),
              () => {
                ((n.setAttribute = i.bind(n)),
                  o && Object.defineProperty(n, "value", o),
                  n.removeEventListener(`input`, s));
              }
            );
          }, [t, e]),
          A(`input`, {
            ref: t,
            type: `text`,
            name: n,
            suppressHydrationWarning: !0,
            tabIndex: -1,
            autoComplete: `one-time-code`,
            "aria-hidden": `true`,
            style: { position: `absolute`, transform: `scale(0)` },
            defaultValue: ``,
            "data-1p-ignore": !0,
            "data-lpignore": `true`,
            "data-form-type": `other`,
            "data-bwignore": !0,
          })
        );
      }),
      (hD = { state: `pending` }),
      (gD = { state: `success` }),
      (_D = { state: `incomplete` }),
      (vD = { state: `complete` }),
      (yD = { state: `error` }),
      (bD = f.createContext(void 0)),
      (xD = f.forwardRef(function (
        {
          action: e,
          children: t,
          redirectUrl: n,
          onSuccess: r,
          onError: i,
          onLoading: a,
          submitTrackingId: o,
          nodeId: c,
          ...u
        },
        d
      ) {
        let p = f.useRef(null),
          m = se(d, p),
          {
            states: h,
            convertHoneypotFieldsForSubmission: g,
            replaceHoneypotWithMetadata: _,
          } = Hf(),
          v = Ft(),
          y = Lt(),
          b = Zd(),
          x = Dn(),
          [S, C] = f.useReducer(Kf, _D),
          { activeLocale: w, locales: T } = ar(),
          E = l(bD),
          D = f.useRef({ onSuccess: r, onError: i, onLoading: a });
        D.current = { onSuccess: r, onError: i, onLoading: a };
        let O = f.useRef(!1);
        async function k(e) {
          if (z(e)) {
            let t = Yd(v, e, b, T);
            if (!t) {
              Yf(e, p);
              return;
            }
            let { routeId: n, elementId: r, pathVariables: i } = t;
            v.navigate?.(n, r, i);
            return;
          }
          V(
            $u(e),
            () => `Expected link to be either a LinkToWebPage or a string: ${JSON.stringify(e)}`
          );
          let t = await _f(e.unresolvedPathSlugs, e.unresolvedHashSlugs, w, x),
            { routeId: n, elementId: r, pathVariables: i } = Jd(v, y, e, w, t, b);
          v.navigate?.(n, r, i);
        }
        let M = (e) => {
          (e.preventDefault(), N(e.currentTarget));
        };
        async function N(t) {
          if (!e || !E || O.current) return;
          ((O.current = !0), g());
          let r = new FormData(t),
            i = Rf(t);
          (await gb({ priority: `user-visible`, continueAfter: `paint` }),
            _(r),
            s(() => C({ type: `submit` })),
            Vf(r, K.document));
          for (let [e, t] of r) t instanceof File && r.delete(e);
          try {
            (D.current.onLoading?.(),
              Wf({ router: v, nodeId: c, submitTrackingId: o, activeLocale: w }),
              await Zf(e, r, i, E),
              s(() => C({ type: `success` })),
              D.current.onSuccess?.(),
              n && (await k(n)));
          } catch (e) {
            (s(() => C({ type: `error` })), D.current.onError?.(), console.error(e));
          }
          O.current = !1;
        }
        let ee = (e) => {
            let { target: t, currentTarget: n, key: r } = e;
            t instanceof HTMLTextAreaElement ||
              (r === `Enter` && n.checkValidity() && (e.preventDefault(), M(e)));
          },
          P = async (e) => {
            let t = e.currentTarget;
            (await gb({ priority: `background`, continueAfter: `paint` }),
              s(() => C({ type: Xf(t) ? `incomplete` : `complete` })));
          };
        ki(p, (e) => void N(e));
        let F = f.useMemo(() => t(S), [t, S]);
        return j(I.form, {
          ...u,
          method: `post`,
          "data-framer-form": ``,
          onSubmit: qf(S) ? M : Jf,
          onKeyDown: ee,
          onChange: P,
          ref: m,
          children: [
            F,
            A(Uf, { states: h }),
            A(`script`, { dangerouslySetInnerHTML: { __html: Oi() } }),
            j(`noscript`, {
              children: [
                A(`style`, {
                  children: `[data-framer-form] input[name=framer-noscript] { position: absolute; transform: scale(0); }`,
                }),
                A(`input`, {
                  required: !0,
                  pattern: `(?!)`,
                  name: `framer-noscript`,
                  tabIndex: -1,
                  "aria-label": `Enable JavaScript to submit this form`,
                  title: `Enable JavaScript to submit this form`,
                }),
                A(`p`, { children: `Enable JavaScript to submit this form.` }),
              ],
            }),
          ],
        });
      })),
      (SD = `__framer_force_showing_editorbar_since`),
      (CD = class extends k {
        state = { error: void 0 };
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        render() {
          return this.state.error ? null : this.props.children;
        }
      }),
      (wD = () => {
        try {
          return !!localStorage[SD];
        } catch {
          return !1;
        }
      }),
      (TD = () => !wD()),
      (ED = (() => {
        let e = y(void 0);
        return ((e.displayName = `TriggerStateContext`), e);
      })()),
      (DD = null),
      (OD = null),
      ey(ip),
      (kD = (e, t, n, r, i, a) => {
        let o = l(bD),
          s = N(),
          c = Dn(),
          u = N(!0);
        return (
          _(() => {
            function l() {
              (!DD || !OD) && ip();
              let s = n ? new URL(n, K.location.href) : K.location,
                l = {
                  version: By,
                  abTestId: e?.abTestId,
                  framerSiteId: o ?? null,
                  webPageId: e?.abTestingVariantId ?? t,
                  routePath: e?.path || `/`,
                  collectionItemId: null,
                  framerLocale: i?.code || null,
                  referrer: null,
                  url: s.href,
                  hostname: s.hostname,
                  pathname: s.pathname,
                  search: s.search || null,
                  hash: s.hash || null,
                  timezone: DD,
                  locale: OD,
                },
                d = u.current && a !== void 0 ? a : void 0;
              return e?.collectionId && r
                ? (async () => {
                    let t = d ?? null;
                    if (d === void 0) {
                      let n = e.collectionId && c?.get(e.collectionId),
                        [a] = Object.values(r);
                      if (n && z(a)) {
                        let e = n.getRecordIdBySlug(a, i || void 0);
                        t = (ft(e) ? await e : e) ?? null;
                      }
                    }
                    return { ...l, collectionItemId: t };
                  })()
                : l;
            }
            (async () => {
              let e = (s.current = l()),
                t = e instanceof Promise ? await e : e;
              ((s.current = t),
                u.current ? (u.current = !1) : gn(`published_site_pageview`, t, `eager`));
            })();
            let d = async (e) => {
              if (e.persisted) {
                let e = (s.current = l()),
                  t = e instanceof Promise ? await e : e;
                ((s.current = t), gn(`published_site_pageview`, t, `eager`));
              }
            };
            return (
              m.addEventListener(`pageshow`, d),
              () => {
                m.removeEventListener(`pageshow`, d);
              }
            );
          }, [e, t, n, r, i, o, c, a]),
          s
        );
      }),
      (AD = 0),
      (jD = 500),
      (MD = 200),
      (ND = `main`),
      (PD = `framerGeneratedPage`),
      (FD = `<!-- Start of headStart -->`),
      (ID = `<!-- End of headStart -->`),
      (LD = `<!-- Start of headEnd -->`),
      (RD = `<!-- End of headEnd -->`),
      (zD = `<!-- Start of bodyStart -->`),
      (BD = `<!-- End of bodyStart -->`),
      (VD = `<!-- Start of bodyEnd -->`),
      (HD = `<!-- End of bodyEnd -->`),
      (UD = f.createContext(void 0)),
      (WD = { status: `loading`, data: void 0 }),
      (GD = 5e3),
      (KD = () => {}),
      (qD = class e {
        static cacheKey = `framer-fetch-client-cache`;
        responseValues = new Map();
        #e = new Map();
        #t = new Set();
        #n = new Map();
        #r = new Map();
        #i = new Map();
        #a = new Map();
        unmount() {
          for (let [e, t] of this.#a) (clearInterval(t), this.#a.delete(e));
        }
        stopQueryRefetching(e) {
          let t = Zp(e),
            n = this.#a.get(t);
          n && (clearInterval(n), this.#a.delete(t));
        }
        startQueryRefetching(e) {
          let t = Zp(e),
            n = this.#a.get(t),
            r = this.#n.get(t);
          if (n || !r) return;
          let i = Math.min(tm(r), 2 ** 31 - 1),
            a = K.setInterval(() => {
              if (document.visibilityState === `hidden`) return;
              let n = this.#r.get(t);
              !r || !n || this.fetchWithCache({ ...e, cacheDuration: r });
            }, i);
          this.#a.set(t, a);
        }
        hydrateCache() {
          try {
            let t = localStorage.getItem(e.cacheKey);
            if (!t) return;
            let n = JSON.parse(t);
            if (typeof n != `object`) throw Error(`Invalid cache data`);
            for (let e in n) {
              let t = n[e];
              if (!Array.isArray(t) || t.length !== 3) throw Error(`Invalid cache data`);
              let [r, i, a] = t;
              nm(r, i) ||
                (this.#r.set(e, r),
                this.#n.set(e, i),
                this.responseValues.set(e, { status: `success`, data: a }));
            }
          } catch {
            try {
              localStorage.removeItem(e.cacheKey);
            } catch {}
          }
        }
        setResponseValue(e, t) {
          (this.responseValues.set(e, t), this.persistCache());
          let n = this.#e.get(e);
          if (n) for (let e of n) e();
        }
        persistCache = Al(() => {
          let t = {};
          for (let [e, n] of this.responseValues) {
            if (!n || n.status !== `success`) continue;
            let r = this.#n.get(e);
            if (!r || r === 0) continue;
            let i = this.#r.get(e);
            i && ((i && nm(i, r)) || (t[e] = [i, r, n.data]));
          }
          try {
            localStorage.setItem(e.cacheKey, JSON.stringify(t));
          } catch {}
        }, 500);
        async prefetch(e) {
          if (!Ln() || !rd(e.url, !1)) return;
          let t = Zp(e);
          (this.#t.add(t), await this.fetchWithCache(e));
          let n = this.getValue(t);
          if (!n || n.status === `loading`) throw Error(`Unexpected result status for prefetch`);
          let r = this.#e.get(t);
          for (let e of r ?? []) e();
          let i = em(n, e);
          return (e.resultOutputType === `image` && z(i) && (await Jp(i).catch(KD)), i);
        }
        async fetchWithCache(e) {
          if (!Ln()) return;
          let t = Zp(e),
            n = this.#i.get(t);
          if (n) return n;
          let r = this.#r.get(t),
            i = r && nm(r, e.cacheDuration);
          if (this.responseValues.has(t) && !i) return;
          this.responseValues.get(t) || this.setResponseValue(t, WD);
          let a = (async () => {
            try {
              let n = await fetch(e.url, { method: `GET`, credentials: e.credentials });
              if (!n.ok) {
                this.setResponseValue(t, {
                  status: `error`,
                  error: Error(`Invalid Response Status`),
                  data: void 0,
                });
                return;
              }
              let r = await n.json();
              (this.setResponseValue(t, { status: `success`, data: r }),
                this.#r.set(t, Date.now()));
            } catch (e) {
              this.setResponseValue(t, { status: `error`, error: e, data: void 0 });
            }
          })();
          return (
            this.#i.set(t, a),
            a.finally(() => {
              this.#i.delete(t);
            }),
            a
          );
        }
        getValue(e, t = !1) {
          if (!(t && !this.#t.has(e))) return this.responseValues.get(e);
        }
        subscribe(e, t, n = !1) {
          let { url: r, cacheDuration: i } = e;
          if (!rd(r, !1)) return KD;
          let a = Zp(e),
            o = this.#n.get(a);
          ((!o || i < o) && this.#n.set(a, i),
            n || (this.startQueryRefetching(e), this.fetchWithCache(e)));
          let s = this.#e.get(a) ?? new Set();
          return (
            s.add(t),
            this.#e.set(a, s),
            () => {
              let n = this.#e.get(a);
              n && (n.delete(t), n.size === 0 && (this.#e.delete(a), this.stopQueryRefetching(e)));
            }
          );
        }
      }),
      (JD = y(void 0)),
      (YD = y(!0)),
      (XD = ({ children: e, client: t }) => {
        let [n] = M(() => t ?? new qD()),
          [r, i] = M(!0);
        return (
          _(
            () => (
              n.hydrateCache(),
              s(() => {
                i(!1);
              }),
              () => n.unmount()
            ),
            [n]
          ),
          A(YD.Provider, { value: r, children: A(JD.Provider, { value: n, children: e }) })
        );
      }),
      (ZD = (() => {
        let e = y(void 0);
        return ((e.displayName = `ServerDatabaseClientContext`), e);
      })()),
      (Ke.WillChange = Oe),
      (QD = qd(
        D(function ({ links: e, children: t, ...n }, r) {
          return Fl(r)(t(am((t) => e.map(t), [e])), n);
        })
      )),
      ($D = { priority: void 0, canYield: !0 }),
      (eO = {
        cast(e, t) {
          switch (t.type) {
            case `array`:
              return wm(e, t);
            case `boolean`:
              return Em(e);
            case `color`:
              return km(e);
            case `date`:
              return jm(e);
            case `enum`:
              return Nm(e);
            case `file`:
              return Fm(e);
            case `link`:
              return Lm(e);
            case `number`:
              return zm(e);
            case `object`:
              return Hm(e, t);
            case `responsiveimage`:
              return Wm(e);
            case `richtext`:
              return Km(e);
            case `string`:
              return Xm(e);
            case `vectorsetitem`:
              return Jm(e);
            case `unknown`:
              return e;
            default:
              H(t, `Unsupported cast`);
          }
        },
        parse(e) {
          return nt(e)
            ? { type: `boolean`, value: e }
            : lt(e)
              ? { type: `date`, value: e.toISOString() }
              : rt(e)
                ? { type: `number`, value: e }
                : z(e)
                  ? { type: `string`, value: e }
                  : it(e)
                    ? { type: `array`, value: e.map(eO.parse) }
                    : null;
        },
        equal(e, t, n) {
          return e?.type === t?.type && Qm(e, t, n) === 0;
        },
        lessThan(e, t, n) {
          return e?.type === t?.type && Qm(e, t, n) < 0;
        },
        lessThanOrEqual(e, t, n) {
          return e?.type === t?.type && Qm(e, t, n) <= 0;
        },
        greaterThan(e, t, n) {
          return e?.type === t?.type && Qm(e, t, n) > 0;
        },
        greaterThanOrEqual(e, t, n) {
          return e?.type === t?.type && Qm(e, t, n) >= 0;
        },
        in(e, t, n) {
          return t?.type === `array` && t.value.some((t) => eO.equal(t, e, n));
        },
        indexOf(e, t, n) {
          return e?.type === `array` ? e.value.findIndex((e) => eO.equal(e, t, n)) : -1;
        },
        contains(e, t, n) {
          let r = Zm(e),
            i = Zm(t);
          return st(r) || st(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.includes(i));
        },
        startsWith(e, t, n) {
          let r = Zm(e),
            i = Zm(t);
          return st(r) || st(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.startsWith(i));
        },
        endsWith(e, t, n) {
          let r = Zm(e),
            i = Zm(t);
          return st(r) || st(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.endsWith(i));
        },
        length(e) {
          switch (e?.type) {
            case `array`:
              return e.value.length;
          }
          return 0;
        },
        stringify(e) {
          if (e === null) return `null`;
          switch (e.type) {
            case `array`:
              return `[${e.value.map(eO.stringify).join(`, `)}]`;
            case `boolean`:
            case `number`:
              return String(e.value);
            case `string`:
              return `'${e.value}'`;
            case `enum`:
              return `'${e.value}' /* Enum */`;
            case `color`:
              return `'${e.value}' /* Color */`;
            case `date`:
              return `'${e.value}' /* Date */`;
            case `richtext`:
              return `RichText`;
            case `vectorsetitem`:
              return `VectorSetItem`;
            case `responsiveimage`:
              return `ResponsiveImage`;
            case `file`:
              return `File`;
            case `link`:
              return z(e.value) ? `'${e.value}' /* Link */` : `Link`;
            case `object`:
              return `Object`;
            default:
              H(e);
          }
        },
      }),
      (tO = { type: `unknown`, isNullable: !0 }),
      (nO = class {
        constructor(e, t) {
          ((this.collection = e), (this.locale = t));
          let n = Sl(e);
          V(n, `Collection does not have properties`);
          let r = { id: { type: `string`, isNullable: !1 } },
            i = Object.entries(n);
          for (let [e, t] of i) {
            if (!t) continue;
            let n = t.type;
            (V(n !== `array`, `Array properties are not supported`),
              V(n !== `object`, `Object properties are not supported`),
              (r[e] = { type: n, isNullable: !0 }));
          }
          this.schema = r;
        }
        collection;
        locale;
        schema;
        indexes = [];
        getDatabaseItem(e, t) {
          let n = {},
            r = Number(t);
          for (let t in this.schema) {
            let i = e[t];
            if (ct(i)) continue;
            let a = this.schema[t];
            if (!ot(a)) {
              if ((V(a.type !== `unknown`, `Invalid definition type`), a.type === `richtext`)) {
                n[t] = { type: a.type, value: { itemIndex: r, key: t } };
                continue;
              }
              n[t] = { type: a.type, value: i };
            }
          }
          return { pointer: t, data: n };
        }
        async resolveRichText(e) {
          let { itemIndex: t, key: n } = e,
            r = (await $m(this.collection, this.locale))[t]?.[n];
          return _y.is(r) ? r.readMaybeAsync() : r;
        }
        async scanItems(e) {
          let t = await $m(this.collection, this.locale),
            n = [];
          for (let r = 0; r < t.length; r++) {
            let i = um(e);
            i && (await i);
            let a = t[r];
            V(a, `Can't find collection item`);
            let o = String(r);
            n.push(this.getDatabaseItem(a, o));
          }
          return n;
        }
        async resolveItems(e, t) {
          let n = await $m(this.collection, this.locale),
            r = [];
          for (let i of e) {
            let e = um(t);
            e && (await e);
            let a = n[Number(i)];
            (V(a, `Can't find collection item`), r.push(this.getDatabaseItem(a, i)));
          }
          return r;
        }
        compareItems(e, t) {
          return Number(e.pointer) - Number(t.pointer);
        }
      }),
      (rO = new Map()),
      (iO = new WeakMap()),
      (aO = `$r_`),
      (oO = new Map()),
      (sO = class {
        collections;
        priority;
        constructor(e, t, n) {
          ((this.collections = fh(e, t)), (this.priority = oh(n)));
        }
        *resolveArrayValue(e) {
          return yield* hm(e.value.map((e) => this.resolveValue(e)));
        }
        *resolveObjectValue(e) {
          let t = {};
          for (let n in e.value) {
            let r = e.value[n];
            t[n] = this.resolveValue(r);
          }
          return yield* mm(t);
        }
        richTextCache = new WeakMap();
        loadRichTextValue(e) {
          let t = e.value;
          V(lh(t), `Rich text pointer must be wrapped`);
          let n = this.collections.get(t.collectionId);
          V(n, `Can't find collection for rich text pointer`);
          let r = this.richTextCache.get(n) ?? new Map();
          this.richTextCache.set(n, r);
          let i = r.get(t.pointer);
          if (i) return i;
          let a = n.resolveRichText(t.pointer);
          return (r.set(t.pointer, a), a);
        }
        preloadRichTextValue(e) {
          this.loadRichTextValue(e);
        }
        *resolveRichTextValue(e) {
          let t = this.loadRichTextValue(e);
          return dt(t) ? yield t : t;
        }
        vectorSetItemCache = new WeakMap();
        loadVectorSetItemValue(e) {
          let t = e.value;
          V(dh(t), `Vector set item pointer must be wrapped`);
          let n = this.collections.get(t.collectionId);
          (V(n, `Can't find collection for vector set item pointer`),
            V(n.resolveVectorSetItem, `Can't resolve vector set item pointer`));
          let r = this.vectorSetItemCache.get(n) ?? new Map();
          this.vectorSetItemCache.set(n, r);
          let i = r.get(t.pointer);
          if (i) return i;
          let a = n.resolveVectorSetItem(t.pointer);
          return (r.set(t.pointer, a), a);
        }
        preloadVectorSetItemValue(e) {
          this.loadVectorSetItemValue(e);
        }
        *resolveVectorSetItemValue(e) {
          let t = this.loadVectorSetItemValue(e);
          return dt(t) ? yield t : t;
        }
        *resolveValue(e) {
          switch (e?.type) {
            case `array`:
              return yield* this.resolveArrayValue(e);
            case `object`:
              return yield* this.resolveObjectValue(e);
            case `richtext`:
              return yield* this.resolveRichTextValue(e);
            case `vectorsetitem`:
              return yield* this.resolveVectorSetItemValue(e);
          }
          return e?.value ?? null;
        }
      }),
      (cO = `index`),
      (lO = class extends Set {
        merge(e) {
          for (let t of e) this.add(t);
        }
        equals(e) {
          if (this === e) return !0;
          if (this.size !== e.size) return !1;
          for (let t of this) if (!e.has(t)) return !1;
          return !0;
        }
        subsetOf(e) {
          if (this === e) return !0;
          if (this.size > e.size) return !1;
          for (let t of this) if (!e.has(t)) return !1;
          return !0;
        }
        getHash() {
          let e = [];
          for (let t of this) e.push(t.id);
          return (e.sort((e, t) => e - t), G(this.name, ...e));
        }
      }),
      (uO = class {
        constructor(e, t, n) {
          ((this.id = e), (this.name = t), (this.data = n));
        }
        id;
        name;
        data;
        indexes = new fO();
        fields = new Q();
        fieldByName = new Map();
        addNamedField(e, t) {
          (this.fields.add(t), this.fieldByName.set(e, t));
        }
        getFieldByName(e) {
          return this.fieldByName.get(e);
        }
      }),
      (dO = class {
        constructor(e, t, n, r, i, a) {
          ((this.id = e),
            (this.data = t),
            (this.collection = n),
            (this.lookupNodes = r),
            (this.constraint = i),
            (this.ordering = a));
          for (let e in t.schema) {
            let t = n.getFieldByName(e);
            t && this.resolvedFields.add(t);
          }
        }
        id;
        data;
        collection;
        lookupNodes;
        constraint;
        ordering;
        resolvedFields = new Q();
      }),
      (fO = class extends lO {
        name = `Indexes`;
      }),
      (pO = class {
        constructor(e, t, n, r) {
          ((this.id = e), (this.name = t), (this.definition = n), (this.collection = r));
        }
        id;
        name;
        definition;
        collection;
        getValue(e) {
          V(this.name, `Can only get value of field with a name`);
          let t = e.data[this.name];
          return t ? this.wrapPointers(t) : null;
        }
        wrapPointers(e) {
          switch (e?.type) {
            case `array`:
              return { type: `array`, value: e.value.map((e) => this.wrapPointers(e)) };
            case `object`: {
              let t = {};
              for (let n in e.value) t[n] = this.wrapPointers(e.value[n]);
              return { type: `object`, value: t };
            }
            case `richtext`:
              return (
                V(this.collection, `Rich text field must have a collection`),
                { type: `richtext`, value: ch(this.collection.data, e.value) }
              );
            case `vectorsetitem`:
              return (
                V(this.collection, `Vector set item field must have a collection`),
                { type: `vectorsetitem`, value: uh(this.collection.data, e.value) }
              );
          }
          return e;
        }
      }),
      (Q = class extends lO {
        name = `Fields`;
      }),
      (mO = class {
        constructor(e, t = `asc`) {
          ((this.field = e), (this.direction = t));
        }
        field;
        direction;
        getHash() {
          return G(`OrderingField`, this.field.id, this.direction);
        }
      }),
      (hO = class {
        fields = [];
        constructor(e) {
          e && this.merge(e);
        }
        get length() {
          return this.fields.length;
        }
        getHash() {
          return G(`Ordering`, ...this.fields);
        }
        push(e) {
          this.fields.push(e);
        }
        merge(e) {
          this.fields.push(...e.fields);
        }
        equals(e) {
          return this === e || (this.length === e.length && this.getHash() === e.getHash());
        }
        providedByFields(e) {
          for (let { field: t } of this.fields) if (!e.has(t) && t.name !== cO) return !1;
          return !0;
        }
      }),
      (gO = class {
        constructor(e, t) {
          ((this.ordering = e), (this.resolvedFields = t));
        }
        ordering;
        resolvedFields;
        getHash() {
          return G(`RequiredProps`, this.ordering, this.resolvedFields);
        }
        get isMinimal() {
          return this.ordering.length === 0 && this.resolvedFields.size === 0;
        }
        canProvide(e) {
          return this.canProvideOrdering(e) && this.canProvideResolvedFields(e);
        }
        canProvideOrdering(e) {
          return this.ordering.length === 0 || e.canProvideOrdering(this.ordering);
        }
        canProvideResolvedFields(e) {
          return this.resolvedFields.size === 0 || e.canProvideResolvedFields(this.resolvedFields);
        }
      }),
      (_O = class e {
        constructor(e) {
          this.parent = e;
        }
        parent;
        node;
        takeNode() {
          let e = this.node;
          return (V(e, `Node is missing`), (this.node = void 0), e);
        }
        setNode(e) {
          (V(!this.node, `Node already set`), (this.node = e));
        }
        ordering;
        setOrdering(e) {
          this.ordering = e;
        }
        fields = [];
        fieldsByName = new Map();
        push() {
          return new e(this);
        }
        replace() {
          return new e(this.parent);
        }
        addField(e) {
          this.fields.push(e);
          let t = this.fieldsByName.get(e.name);
          t ? t.push(e) : this.fieldsByName.set(e.name, [e]);
        }
        addFieldsFromScope(e) {
          for (let t of e.fields) this.fields.push(t);
          for (let [t, n] of e.fieldsByName) {
            let e = this.fieldsByName.get(t);
            e ? e.push(...n) : this.fieldsByName.set(t, n.slice());
          }
        }
        resolveField(e, t) {
          let n = this.fieldsByName.get(e);
          if (n) {
            let e;
            for (let r of n)
              if (!(t && r.collectionName !== t)) {
                if (e) throw Error(`Ambiguous fields`);
                e = r;
              }
            if (e) return e;
          }
          return this.parent?.resolveField(e, t);
        }
        has(e) {
          return this.fieldsByName.get(e.name)?.includes(e) ? !0 : (this.parent?.has(e) ?? !1);
        }
        getRequiredOrdering() {
          return this.ordering ?? new hO();
        }
        getRequiredResolvedFields() {
          let e = new Q();
          for (let { field: t } of this.fields) t.collection && e.add(t);
          return e;
        }
        getRequiredProps() {
          return new gO(this.getRequiredOrdering(), this.getRequiredResolvedFields());
        }
        getNamedFields() {
          let e = {};
          for (let { name: t, field: n } of this.fields) e[t] = n;
          return e;
        }
        getSingleField() {
          V(this.fields.length === 1, `Scope must contain exactly one field`);
          let e = this.fields[0];
          return (V(e, `Field must exist`), e.field);
        }
      }),
      (vO = 1e3),
      ($ = class e {
        constructor(e) {
          this.network = e;
        }
        network;
        static estimate(t, n) {
          let r = gh(),
            i = _h(),
            a = t * r + n / i;
          return new e(a);
        }
        static max(t, n) {
          let r = Math.max(t.network, n.network);
          return new e(r);
        }
        static compare(e, t) {
          return e.network < t.network ? -1 : +(e.network > t.network);
        }
        add(e) {
          return ((this.network += e.network), this);
        }
        toString() {
          return `${this.network}ms`;
        }
      }),
      (yO = class {
        pointers = new Map();
        values = new Map();
        getKey() {
          let e = [];
          for (let [t, n] of this.pointers) e.push(`${t.id}-${n}`);
          return e.sort().join(`-`);
        }
        addValue(e, t) {
          this.values.set(e, t);
        }
        getValue(e) {
          return this.values.get(e) ?? null;
        }
        mergeValues(e) {
          for (let [t, n] of e.values) this.addValue(t, n);
        }
        addPointer(e, t) {
          this.pointers.set(e, t);
        }
        getPointer(e) {
          return this.pointers.get(e);
        }
        mergePointers(e) {
          for (let [t, n] of e.pointers) this.addPointer(t, n);
        }
        merge(e) {
          (this.mergeValues(e), this.mergePointers(e));
        }
      }),
      (bO = class e {
        constructor(e, t = []) {
          ((this.fields = e), (this.tuples = t));
        }
        fields;
        tuples;
        push(e) {
          this.tuples.push(e);
        }
        filter(t) {
          let n = this.tuples.filter(t);
          return new e(this.fields, n);
        }
        map(t, n) {
          let r = this.tuples.map(n);
          return new e(t, r);
        }
        sort(t) {
          let n = Array.from(this.tuples).sort(t);
          return new e(this.fields, n);
        }
        slice(t, n) {
          let r = this.tuples.slice(t, n);
          return new e(this.fields, r);
        }
        union(t) {
          let n = new Q();
          for (let e of this.fields) t.fields.has(e) && n.add(e);
          let r = new Set(),
            i = new e(n);
          for (let e of this.tuples) {
            let t = e.getKey();
            (r.add(t), i.push(e));
          }
          for (let e of t.tuples) {
            let t = e.getKey();
            r.has(t) || i.push(e);
          }
          return i;
        }
        intersection(t) {
          let n = new Q();
          for (let e of this.fields) t.fields.has(e) && n.add(e);
          let r = new Set(),
            i = new e(n);
          for (let e of this.tuples) {
            let t = e.getKey();
            r.add(t);
          }
          for (let e of t.tuples) {
            let t = e.getKey();
            r.has(t) && i.push(e);
          }
          return i;
        }
      }),
      (xO = class {
        constructor(e) {
          this.isSynchronous = e;
        }
        isSynchronous;
      }),
      (SO = class extends xO {
        group;
        getGroup() {
          return (V(this.group, `Node must be in a group`), this.group);
        }
        setGroup(e) {
          (V(!this.group, `Node is already in a group`), (this.group = e));
        }
        evaluateSync() {
          return dm(this.evaluate(void 0));
        }
        evaluateAsync(e) {
          return fm(this.evaluate(void 0), void 0, e);
        }
      }),
      (CO = class {
        constructor(e, t) {
          ((this.input = e), (this.field = t));
        }
        input;
        field;
        getHash() {
          return G(`ProjectionField`, this.input, this.field.id);
        }
      }),
      (wO = class e extends SO {
        constructor(e, t, n) {
          let r = e.isSynchronous;
          for (let e of t) r &&= e.input.isSynchronous;
          (super(r),
            (this.input = e),
            (this.projections = t),
            (this.passthrough = n),
            (this.inputGroup = e.getGroup()));
        }
        input;
        projections;
        passthrough;
        inputGroup;
        getHash() {
          return G(`RelationalProject`, this.inputGroup.id, ...this.projections, this.passthrough);
        }
        getOutputFields() {
          let e = new Q();
          e.merge(this.passthrough);
          for (let t of this.projections) e.add(t.field);
          return e;
        }
        canProvideOrdering(e) {
          let t = new Q();
          for (let e of this.projections) t.add(e.field);
          for (let { field: n } of e.fields) if (t.has(n)) return !1;
          return !0;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Q(e.resolvedFields);
          for (let e of this.projections) (t.merge(e.input.referencedFields), t.delete(e.field));
          return new gO(e.ordering, t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = new $(0);
          for (let t of this.projections) {
            let n = t.input.optimize(e);
            i = $.max(i, n);
          }
          return new $(0).add($.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.projections.map((e) => new CO(e.input.getOptimized(), e.field));
          return new e(r, i, this.passthrough);
        }
        *evaluate(e) {
          let t = this.getOutputFields(),
            n = yield* this.input.evaluate(e),
            r = yield* hm(
              n.tuples.map((t) =>
                hm(
                  this.projections.map((n) => mm({ field: n.field, value: n.input.evaluate(e, t) }))
                )
              )
            );
          return n.map(t, (e, t) => {
            let n = new yO();
            n.mergePointers(e);
            for (let t of this.passthrough) {
              let r = e.getValue(t);
              n.addValue(t, r);
            }
            let i = r[t];
            V(i, `Projections must exist`);
            for (let { field: e, value: t } of i) n.addValue(e, t);
            return n;
          });
        }
      }),
      (TO = { type: 0 }),
      (EO = class extends xO {
        constructor(e, t, n) {
          (super(n),
            (this.referencedFields = e),
            (this.referencedOuterFields = t),
            (this.isSynchronous = n));
        }
        referencedFields;
        referencedOuterFields;
        isSynchronous;
        evaluateSync() {
          return dm(this.evaluate(void 0, void 0));
        }
        evaluateAsync() {
          return fm(this.evaluate(void 0, void 0));
        }
      }),
      (DO = { type: 0 }),
      (OO = class {
        constructor(e, t) {
          ((this.when = e), (this.then = t));
        }
        when;
        then;
        getHash() {
          return G(`CaseCondition`, this.when, this.then);
        }
      }),
      (kO = class e extends EO {
        constructor(e, t, n) {
          let r = new Q(),
            i = new Q(),
            a = !0;
          e &&
            (r.merge(e.referencedFields),
            i.merge(e.referencedOuterFields),
            (a &&= e.isSynchronous));
          for (let { when: e, then: n } of t)
            (r.merge(e.referencedFields),
              i.merge(e.referencedOuterFields),
              (a &&= e.isSynchronous),
              r.merge(n.referencedFields),
              i.merge(n.referencedOuterFields),
              (a &&= n.isSynchronous));
          (n &&
            (r.merge(n.referencedFields),
            i.merge(n.referencedOuterFields),
            (a &&= n.isSynchronous)),
            super(r, i, a),
            (this.input = e),
            (this.conditions = t),
            (this.otherwise = n));
        }
        input;
        conditions;
        otherwise;
        definition = { type: `unknown`, isNullable: !0 };
        getHash() {
          return G(`ScalarCase`, this.input, ...this.conditions, this.otherwise);
        }
        optimize(e) {
          this.input?.optimize(e);
          for (let t of this.conditions) (t.when.optimize(e), t.then.optimize(e));
          return (this.otherwise?.optimize(e), new $(0));
        }
        getOptimized() {
          let t = this.input?.getOptimized(),
            n = this.conditions.map((e) => new OO(e.when.getOptimized(), e.then.getOptimized())),
            r = this.otherwise?.getOptimized();
          return new e(t, n, r);
        }
        *evaluate(e, t) {
          let {
            input: n,
            conditions: r,
            otherwise: i,
          } = yield* mm({
            input: this.input?.evaluate(e, t) ?? null,
            conditions: hm(
              this.conditions.map((n) =>
                mm({ when: n.when.evaluate(e, t), then: n.then.evaluate(e, t) })
              )
            ),
            otherwise: this.otherwise?.evaluate(e, t) ?? null,
          });
          if (this.input) {
            for (let { when: e, then: t } of r) if (eO.equal(n, e, DO)) return t;
          } else for (let { when: e, then: t } of r) if (Dm(e)) return t;
          return i;
        }
      }),
      (AO = class {
        constructor(e, t, n) {
          ((this.normalizer = e), (this.query = t), (this.locale = n));
        }
        normalizer;
        query;
        locale;
        collectionId = 0;
        indexId = 0;
        fieldId = 0;
        subqueries = [];
        build() {
          let e = new _O();
          return this.buildQuery(e, this.query);
        }
        buildQuery(e, t) {
          let n = { type: `Select`, ...t };
          return this.buildSelect(e, n);
        }
        buildSelect(e, t) {
          let n = this.buildFrom(e, t.from),
            r = n.getRequiredOrdering();
          if (t.where) {
            let e = n.takeNode(),
              r = this.buildExpression(n, t.where),
              i = this.normalizer.newRelationalFilter(e, r);
            n.setNode(i);
          }
          let i = [],
            a = new Q(),
            o;
          if (t.orderBy) {
            o = new hO();
            for (let e of t.orderBy)
              if (e.type === `Identifier`) {
                let t = n.resolveField(e.name, e.collection);
                if (ot(t)) continue;
                a.add(t.field);
                let r = new mO(t.field, e.direction);
                o.push(r);
              } else {
                let t = this.buildExpression(n, e),
                  r = new pO(hh(this.fieldId++), void 0, t.definition, void 0),
                  a = new CO(t, r);
                i.push(a);
                let s = new mO(r, e.direction);
                o.push(s);
              }
            o.merge(r);
          } else o = r;
          let s = this.buildSelectList(n, t.select, a, i);
          if ((s.setOrdering(o), t.offset)) {
            let n = s.takeNode(),
              r = this.buildExpression(e, t.offset),
              i = this.normalizer.newRelationalOffset(n, r, o);
            s.setNode(i);
          }
          if (t.limit) {
            let n = s.takeNode(),
              r = this.buildExpression(e, t.limit),
              i = this.normalizer.newRelationalLimit(n, r, o);
            s.setNode(i);
          }
          return s;
        }
        buildSelectList(e, t, n, r) {
          let i = e.push(),
            a = new Q(n),
            o = [...r];
          for (let n of t)
            if (n.type === `Identifier`) {
              let t = e.resolveField(n.name, n.collection);
              if (ot(t)) continue;
              (a.add(t.field), i.addField({ ...t, name: n.alias ?? t.name }));
            } else {
              let t = this.buildExpression(e, n);
              V(n.alias, `Subqueries should have an alias`);
              let r = hh(this.fieldId++),
                a = n.alias,
                s = new pO(r, a, t.definition, void 0),
                c = new CO(t, s);
              (o.push(c), i.addField({ field: s, name: a }));
            }
          let s = e.takeNode(),
            c = this.normalizer.newRelationalProject(s, o, a);
          return (i.setNode(c), i);
        }
        buildFrom(e, t) {
          switch (t.type) {
            case `Collection`:
              return this.buildCollection(e, t);
            case `LeftJoin`:
              return this.buildJoin(e, t);
            default:
              H(t, `Unsupported from type`);
          }
        }
        buildCollection(e, t) {
          let n = e.push(),
            r = rh(t.data, this.locale),
            i = t.alias,
            a = new uO(ph(this.collectionId++), i, r);
          for (let [e, t] of Object.entries(r.schema)) {
            let r = new pO(hh(this.fieldId++), e, t, a);
            (n.addField({ field: r, name: e, collectionName: i }), a.addNamedField(e, r));
          }
          {
            let e = new pO(hh(this.fieldId++), cO, { type: `number`, isNullable: !1 }, a);
            n.addField({ field: e, name: cO, collectionName: i });
            let t = new hO(),
              r = new mO(e);
            (t.push(r), n.setOrdering(t));
          }
          for (let e of r.indexes) {
            let t = [];
            for (let r of e.fields) {
              let e = this.buildExpression(n, r);
              t.push(e);
            }
            let r;
            e.where && (r = this.buildExpression(n, e.where));
            let i = new hO(),
              o = new dO(mh(this.indexId++), e, a, t, r, i);
            a.indexes.add(o);
          }
          let o = this.normalizer.newRelationalScan(a);
          return (n.setNode(o), n);
        }
        buildJoin(e, t) {
          let n = this.buildFrom(e, t.left),
            r = this.buildFrom(e, t.right),
            i = new hO(),
            a = n.getRequiredOrdering();
          i.merge(a);
          let o = r.getRequiredOrdering();
          i.merge(o);
          let s = e.push();
          (s.addFieldsFromScope(n), s.addFieldsFromScope(r), s.setOrdering(i));
          let c = this.buildExpression(s, t.constraint),
            l = n.takeNode(),
            u = r.takeNode(),
            d;
          switch (t.type) {
            case `LeftJoin`:
              d = this.normalizer.newRelationalLeftJoin(l, u, c);
              break;
            default:
              H(t.type, `Unsupported join type`);
          }
          return (s.setNode(d), s);
        }
        buildExpression(e, t) {
          switch (t.type) {
            case `Identifier`:
              return this.buildIdentifier(e, t);
            case `LiteralValue`:
              return this.buildLiteralValue(t);
            case `FunctionCall`:
              return this.buildFunctionCall(e, t);
            case `Case`:
              return this.buildCase(e, t);
            case `UnaryOperation`:
              return this.buildUnaryOperation(e, t);
            case `BinaryOperation`:
              return this.buildBinaryOperation(e, t);
            case `TypeCast`:
              return this.buildTypeCast(e, t);
            case `Select`:
              throw Error(`Subqueries are only supported inside subquery function calls`);
            default:
              H(t, `Unsupported expression`);
          }
        }
        buildIdentifier(e, t) {
          let n = e.resolveField(t.name, t.collection);
          if (n) {
            let e = !1;
            for (let t of this.subqueries)
              e
                ? t.referencedOuterFields.add(n.field)
                : ((e = t.inScope.has(n)), e && t.referencedFields.add(n.field));
            return this.normalizer.newScalarVariable(n.field, e);
          }
          return this.normalizer.newScalarConstant(tO, null);
        }
        buildLiteralValue(e) {
          let t = eO.parse(e.value);
          return this.normalizer.newScalarConstant(tO, t);
        }
        buildFunctionCall(e, t) {
          let n = (n) => {
              let r = t.arguments[n];
              return (V(r, `Missing argument`), this.buildExpression(e, r));
            },
            r = t.functionName;
          switch (r) {
            case `CONTAINS`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarContains(e, t);
            }
            case `STARTS_WITH`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarStartsWith(e, t);
            }
            case `ENDS_WITH`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarEndsWith(e, t);
            }
            case `LENGTH`: {
              let e = n(0);
              return this.normalizer.newScalarLength(e);
            }
            case `INDEX_OF`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarIndexOf(e, t);
            }
            case `ARRAY`: {
              let n = t.arguments[0];
              return (
                V(n, `Missing argument`),
                V(n.type === `Select`, `Subqueries require a select expression`),
                this.buildSubqueryArray(e, n)
              );
            }
            case `FLAT_ARRAY`: {
              let n = t.arguments[0];
              return (
                V(n, `Missing argument`),
                V(n.type === `Select`, `Subqueries require a select expression`),
                this.buildSubqueryFlatArray(e, n)
              );
            }
            case `INTERSECT`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarIntersection(e, t);
            }
            default:
              H(r, `Unsupported function name`);
          }
        }
        buildSubqueryArray(e, t) {
          try {
            let n = new jO(e);
            this.subqueries.push(n);
            let r = this.buildSelect(e, t),
              i = r.takeNode(),
              a = r.getNamedFields(),
              o = r.getRequiredOrdering(),
              s = n.referencedFields,
              c = n.referencedOuterFields;
            return this.normalizer.newScalarArray(i, a, o, s, c);
          } finally {
            this.subqueries.pop();
          }
        }
        buildSubqueryFlatArray(e, t) {
          try {
            let n = new jO(e);
            this.subqueries.push(n);
            let r = this.buildSelect(e, t),
              i = r.takeNode(),
              a = r.getSingleField(),
              o = r.getRequiredOrdering(),
              s = n.referencedFields,
              c = n.referencedOuterFields;
            return this.normalizer.newScalarFlatArray(i, a, o, s, c);
          } finally {
            this.subqueries.pop();
          }
        }
        buildCase(e, t) {
          let n;
          t.value && (n = this.buildExpression(e, t.value));
          let r = t.conditions.map(
              (t) => new OO(this.buildExpression(e, t.when), this.buildExpression(e, t.then))
            ),
            i;
          return (
            t.else && (i = this.buildExpression(e, t.else)),
            this.normalizer.newScalarCase(n, r, i)
          );
        }
        buildUnaryOperation(e, t) {
          let n = this.buildExpression(e, t.value);
          switch (t.operator) {
            case `not`:
              return this.normalizer.newScalarNot(n);
            default:
              H(t.operator, `Unsupported unary operator`);
          }
        }
        buildBinaryOperation(e, t) {
          let n = this.buildExpression(e, t.left),
            r = this.buildExpression(e, t.right);
          switch (t.operator) {
            case `and`:
              return this.normalizer.newScalarAnd(n, r);
            case `or`:
              return this.normalizer.newScalarOr(n, r);
            case `==`:
              return this.normalizer.newScalarEquals(n, r);
            case `!=`:
              return this.normalizer.newScalarNotEquals(n, r);
            case `<`:
              return this.normalizer.newScalarLessThan(n, r);
            case `<=`:
              return this.normalizer.newScalarLessThanOrEqual(n, r);
            case `>`:
              return this.normalizer.newScalarGreaterThan(n, r);
            case `>=`:
              return this.normalizer.newScalarGreaterThanOrEqual(n, r);
            case `in`:
              return this.normalizer.newScalarIn(n, r);
            default:
              H(t.operator, `Unsupported binary operator`);
          }
        }
        buildTypeCast(e, t) {
          let n = this.buildExpression(e, t.value);
          switch (t.dataType) {
            case `BOOLEAN`:
              return this.normalizer.newScalarCast(n, { type: `boolean`, isNullable: !0 });
            case `DATE`:
              return this.normalizer.newScalarCast(n, { type: `date`, isNullable: !0 });
            case `NUMBER`:
              return this.normalizer.newScalarCast(n, { type: `number`, isNullable: !0 });
            case `STRING`:
              return this.normalizer.newScalarCast(n, { type: `string`, isNullable: !0 });
            default:
              throw Error(`Unsupported data type`);
          }
        }
      }),
      (jO = class {
        constructor(e) {
          this.inScope = e;
        }
        inScope;
        referencedFields = new Q();
        referencedOuterFields = new Q();
      }),
      (MO = class e extends SO {
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.input = e),
            (this.predicate = t),
            (this.inputGroup = e.getGroup()));
        }
        input;
        predicate;
        inputGroup;
        getHash() {
          return G(`RelationalFilter`, this.inputGroup.id, this.predicate);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering() {
          return !0;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Q(e.resolvedFields);
          return (t.merge(this.predicate.referencedFields), new gO(e.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.predicate.optimize(e);
          return new $(0).add($.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.predicate.getOptimized();
          return new e(r, i);
        }
        *evaluate(e) {
          let t = yield* this.input.evaluate(e),
            n = yield* hm(t.tuples.map((t) => this.predicate.evaluate(e, t)));
          return t.filter((e, t) => Dm(n[t] ?? null));
        }
      }),
      (NO = class e extends SO {
        constructor(e, t) {
          (super(!1), (this.index = e), (this.query = t));
        }
        index;
        query;
        getHash() {
          return G(`RelationalIndexLookup`, this.index.id, ...this.query);
        }
        getOutputFields() {
          return this.index.collection.fields;
        }
        canProvideOrdering(e) {
          return e.equals(this.index.ordering);
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.index.resolvedFields);
        }
        optimize() {
          let e = this.query.every((e) => e.type === `All`);
          return $.estimate(1, e ? 100 * vO : 50 * vO);
        }
        getOptimized() {
          return new e(this.index, this.query);
        }
        *evaluate() {
          let e = this.index,
            t = e.collection,
            n = this.getOutputFields(),
            r = yield e.data.lookupItems(this.query, cm()),
            i = cm(),
            a = [];
          for (let n of r) {
            let r = um(i);
            r && (yield r);
            let o = new yO();
            for (let r of e.resolvedFields) {
              let e = r.getValue(n);
              (o.addPointer(t, n.pointer), o.addValue(r, e));
            }
            a.push(o);
          }
          return new bO(n, a);
        }
      }),
      (PO = class e extends SO {
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.left = e),
            (this.right = t),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        left;
        right;
        leftGroup;
        rightGroup;
        getHash() {
          return G(`RelationalIntersection`, this.leftGroup.id, this.rightGroup.id);
        }
        getOutputFields() {
          let e = new Q(),
            t = this.leftGroup.relational.outputFields,
            n = this.rightGroup.relational.outputFields;
          for (let r of t) n.has(r) && e.add(r);
          return e;
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e) {
          return new gO(new hO(), e.resolvedFields);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(t),
            a = e.optimizeGroup(this.rightGroup, i);
          return $.max(r, a);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(t),
            a = this.rightGroup.getOptimized(i);
          return new e(r, a);
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* mm({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          return t.intersection(n);
        }
      }),
      (FO = class e extends SO {
        constructor(e) {
          (super(!1), (this.collection = e));
        }
        collection;
        getHash() {
          return G(`RelationalScan`, this.collection.id);
        }
        getOutputFields() {
          return this.collection.fields;
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.collection.fields);
        }
        optimize() {
          return $.estimate(1, 200 * vO);
        }
        getOptimized() {
          return new e(this.collection);
        }
        *evaluate() {
          let e = this.collection,
            t = this.getOutputFields(),
            n = yield e.data.scanItems(cm()),
            r = cm(),
            i = [];
          for (let a of n) {
            let n = um(r);
            n && (yield n);
            let o = new yO();
            for (let n of t) {
              let t = n.getValue(a);
              (o.addPointer(e, a.pointer), o.addValue(n, t));
            }
            i.push(o);
          }
          return new bO(t, i);
        }
      }),
      (IO = class e extends SO {
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.left = e),
            (this.right = t),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        left;
        right;
        leftGroup;
        rightGroup;
        getHash() {
          return G(`RelationalUnion`, this.leftGroup.id, this.rightGroup.id);
        }
        getOutputFields() {
          let e = new Q(),
            t = this.leftGroup.relational.outputFields,
            n = this.rightGroup.relational.outputFields;
          for (let r of t) n.has(r) && e.add(r);
          return e;
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e) {
          return new gO(new hO(), e.resolvedFields);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(t),
            a = e.optimizeGroup(this.rightGroup, i);
          return $.max(r, a);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(t),
            a = this.rightGroup.getOptimized(i);
          return new e(r, a);
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* mm({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          return t.union(n);
        }
      }),
      (LO = class e extends EO {
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        getHash() {
          return G(`ScalarAnd`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* mm({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: Dm(n) && Dm(r) };
        }
      }),
      (RO = class extends EO {
        constructor(e, t) {
          let n = new Q(),
            r = new Q();
          (super(n, r, !0), (this.definition = e), (this.value = t));
        }
        definition;
        value;
        getHash() {
          return G(`ScalarConstant`, this.definition, this.value);
        }
        optimize() {
          return new $(0);
        }
        getOptimized() {
          return this;
        }
        *evaluate() {
          return this.value;
        }
      }),
      (zO = { type: 0 }),
      (BO = class e extends EO {
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        source;
        target;
        definition = { type: `boolean`, isNullable: !1 };
        getHash() {
          return G(`ScalarContains`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* mm({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: eO.contains(n, r, zO) };
        }
      }),
      (VO = { type: 0 }),
      (HO = class e extends EO {
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        source;
        target;
        definition = { type: `boolean`, isNullable: !1 };
        getHash() {
          return G(`ScalarEndsWith`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* mm({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: eO.endsWith(n, r, VO) };
        }
      }),
      (UO = class e extends EO {
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        getHash() {
          return G(`ScalarEquals`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* mm({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: eO.equal(n, r, TO) };
        }
      }),
      (WO = class e extends EO {
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        getHash() {
          return G(`ScalarGreaterThan`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* mm({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: eO.greaterThan(n, r, TO) };
        }
      }),
      (GO = class e extends EO {
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        getHash() {
          return G(`ScalarGreaterThanOrEqual`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* mm({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: eO.greaterThanOrEqual(n, r, TO) };
        }
      }),
      (KO = class e extends EO {
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        getHash() {
          return G(`ScalarLessThan`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* mm({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: eO.lessThan(n, r, TO) };
        }
      }),
      (qO = class e extends EO {
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        getHash() {
          return G(`ScalarLessThanOrEqual`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* mm({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: eO.lessThanOrEqual(n, r, TO) };
        }
      }),
      (JO = class e extends EO {
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        getHash() {
          return G(`ScalarNotEquals`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* mm({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: !eO.equal(n, r, TO) };
        }
      }),
      (YO = class e extends EO {
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        getHash() {
          return G(`ScalarOr`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* mm({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: Dm(n) || Dm(r) };
        }
      }),
      (XO = { type: 0 }),
      (ZO = class e extends EO {
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        source;
        target;
        definition = { type: `boolean`, isNullable: !1 };
        getHash() {
          return G(`ScalarStartsWith`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* mm({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: eO.startsWith(n, r, XO) };
        }
      }),
      (QO = class {
        constructor(e) {
          ((this.normalizer = e), (this.memo = e.memo));
        }
        normalizer;
        memo;
        explore(e) {
          let t = e.getGroup();
          if (e instanceof MO) {
            if (e.predicate instanceof LO) {
              let n = new PO(
                this.normalizer.newRelationalFilter(e.input, e.predicate.left),
                this.normalizer.newRelationalFilter(e.input, e.predicate.right)
              );
              this.memo.addRelational(n, t);
            }
            if (e.predicate instanceof YO) {
              let n = new IO(
                this.normalizer.newRelationalFilter(e.input, e.predicate.left),
                this.normalizer.newRelationalFilter(e.input, e.predicate.right)
              );
              this.memo.addRelational(n, t);
            }
          }
          if (e instanceof FO)
            for (let n of e.collection.indexes) {
              if (n.constraint) continue;
              let e = new NO(n, vh(n.lookupNodes.length));
              this.memo.addRelational(e, t);
            }
          if (e instanceof MO) {
            for (let n of e.inputGroup.nodes)
              if (n instanceof FO)
                for (let r of n.collection.indexes) {
                  if (
                    e.predicate instanceof UO &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof RO &&
                    r.data.supportedLookupTypes.includes(`Equals`)
                  ) {
                    let n = vh(r.lookupNodes.length);
                    n[0] = { type: `Equals`, value: e.predicate.right.value };
                    let i = new NO(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof JO &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof RO &&
                    r.data.supportedLookupTypes.includes(`NotEquals`)
                  ) {
                    let n = vh(r.lookupNodes.length);
                    n[0] = { type: `NotEquals`, value: e.predicate.right.value };
                    let i = new NO(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof KO &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof RO &&
                    r.data.supportedLookupTypes.includes(`LessThan`)
                  ) {
                    let n = vh(r.lookupNodes.length);
                    n[0] = { type: `LessThan`, value: e.predicate.right.value, inclusive: !1 };
                    let i = new NO(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof qO &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof RO &&
                    r.data.supportedLookupTypes.includes(`LessThan`)
                  ) {
                    let n = vh(r.lookupNodes.length);
                    n[0] = { type: `LessThan`, value: e.predicate.right.value, inclusive: !0 };
                    let i = new NO(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof WO &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof RO &&
                    r.data.supportedLookupTypes.includes(`GreaterThan`)
                  ) {
                    let n = vh(r.lookupNodes.length);
                    n[0] = { type: `GreaterThan`, value: e.predicate.right.value, inclusive: !1 };
                    let i = new NO(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof GO &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof RO &&
                    r.data.supportedLookupTypes.includes(`GreaterThan`)
                  ) {
                    let n = vh(r.lookupNodes.length);
                    n[0] = { type: `GreaterThan`, value: e.predicate.right.value, inclusive: !0 };
                    let i = new NO(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof BO &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof RO &&
                    r.data.supportedLookupTypes.includes(`Contains`)
                  ) {
                    let n = vh(r.lookupNodes.length);
                    n[0] = { type: `Contains`, value: e.predicate.target.value };
                    let i = new NO(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof ZO &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof RO &&
                    r.data.supportedLookupTypes.includes(`StartsWith`)
                  ) {
                    let n = vh(r.lookupNodes.length);
                    n[0] = { type: `StartsWith`, value: e.predicate.target.value };
                    let i = new NO(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof HO &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof RO &&
                    r.data.supportedLookupTypes.includes(`EndsWith`)
                  ) {
                    let n = vh(r.lookupNodes.length);
                    n[0] = { type: `EndsWith`, value: e.predicate.target.value };
                    let i = new NO(r, n);
                    this.memo.addRelational(i, t);
                  }
                }
          }
        }
      }),
      ($O = class {
        constructor(e, t) {
          ((this.id = e), (this.relational = t));
        }
        id;
        relational;
        nodes = [];
        winners = new Map();
        addNode(e) {
          (this.nodes.push(e), e.setGroup(this));
        }
        getWinner(e) {
          let t = e.getHash(),
            n = this.winners.get(t);
          if (n) return n;
          let r = new ek();
          return (this.winners.set(t, r), r);
        }
        getOptimized(e) {
          let t = this.getWinner(e);
          V(t.node, `Group not optimized`);
          let n = t.node.getOptimized(e);
          return (n.setGroup(this), n);
        }
      }),
      (ek = class {
        node;
        cost = new $(1 / 0);
        nodes = [];
        update(e, t) {
          (this.nodes.push(e), $.compare(t, this.cost) < 0 && ((this.node = e), (this.cost = t)));
        }
      }),
      (tk = class {
        constructor(e) {
          this.outputFields = e;
        }
        outputFields;
        isCompatible(e) {
          return this.outputFields.equals(e.outputFields);
        }
      }),
      (nk = class {
        nodes = new Map();
        groups = [];
        addGroup(e) {
          let t = new $O(yh(this.groups.length), e);
          return (this.groups.push(t), t);
        }
        addRelational(e, t) {
          let n = e.getHash(),
            r = this.nodes.get(n);
          if (r) return r;
          this.nodes.set(n, e);
          let i = new tk(e.getOutputFields());
          return (
            (t ??= this.addGroup(i)),
            t.addNode(e),
            V(i.isCompatible(t.relational), `Group has inconsistent relational props`),
            e
          );
        }
        addScalar(e) {
          let t = e.getHash();
          return this.nodes.get(t) || (this.nodes.set(t, e), e);
        }
      }),
      (rk = class e extends SO {
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous && n.isSynchronous),
            (this.left = e),
            (this.right = t),
            (this.constraint = n),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        left;
        right;
        constraint;
        leftGroup;
        rightGroup;
        getHash() {
          return G(`RelationalLeftJoin`, this.leftGroup.id, this.rightGroup.id, this.constraint);
        }
        getOutputFields() {
          let e = new Q();
          return (
            e.merge(this.leftGroup.relational.outputFields),
            e.merge(this.rightGroup.relational.outputFields),
            e
          );
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e, t) {
          let n = new Q(),
            r = e.relational.outputFields;
          for (let e of t.resolvedFields) r.has(e) && n.add(e);
          for (let e of this.constraint.referencedFields) r.has(e) && n.add(e);
          return new gO(new hO(), n);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(this.leftGroup, t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(this.rightGroup, t),
            a = e.optimizeGroup(this.rightGroup, i),
            o = this.constraint.optimize(e);
          return $.max($.max(r, a), o);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(this.leftGroup, t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(this.rightGroup, t),
            a = this.rightGroup.getOptimized(i),
            o = this.constraint.getOptimized();
          return new e(r, a, o);
        }
        *evaluateScalarEquals(e, t, n, r, i) {
          let a = new Map();
          for (let e of t.tuples) {
            let t = yield* r.evaluate(i, e),
              n = JSON.stringify(t?.value ?? null),
              o = a.get(n) ?? [];
            (o.push(e), a.set(n, o));
          }
          let o = new bO(this.getOutputFields());
          for (let t of e.tuples) {
            let e = yield* n.evaluate(i, t),
              r = JSON.stringify(e?.value ?? null),
              s = a.get(r) ?? [];
            if (s.length === 0) o.push(t);
            else
              for (let e of s) {
                let n = new yO();
                (n.merge(t), n.merge(e), o.push(n));
              }
          }
          return o;
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* mm({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          if (this.constraint instanceof UO) {
            if (
              this.constraint.left.referencedFields.subsetOf(
                this.leftGroup.relational.outputFields
              ) &&
              this.constraint.right.referencedFields.subsetOf(
                this.rightGroup.relational.outputFields
              )
            )
              return yield* this.evaluateScalarEquals(
                t,
                n,
                this.constraint.left,
                this.constraint.right,
                e
              );
            if (
              this.constraint.right.referencedFields.subsetOf(
                this.leftGroup.relational.outputFields
              ) &&
              this.constraint.left.referencedFields.subsetOf(
                this.rightGroup.relational.outputFields
              )
            )
              return yield* this.evaluateScalarEquals(
                t,
                n,
                this.constraint.right,
                this.constraint.left,
                e
              );
          }
          let r = new bO(this.getOutputFields());
          for (let i of t.tuples) {
            let t = !1;
            for (let a of n.tuples) {
              let n = new yO();
              (n.merge(i),
                n.merge(a),
                Dm(yield* this.constraint.evaluate(e, n)) && (r.push(n), (t = !0)));
            }
            t || r.push(i);
          }
          return r;
        }
      }),
      (ik = class e extends SO {
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.input = e),
            (this.limit = t),
            (this.ordering = n),
            (this.inputGroup = e.getGroup()));
        }
        input;
        limit;
        ordering;
        inputGroup;
        getHash() {
          return G(`RelationalLimit`, this.inputGroup.id, this.limit);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Q(e.resolvedFields);
          return (t.merge(this.limit.referencedFields), new gO(this.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.limit.optimize(e);
          return new $(0).add($.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.limit.getOptimized();
          return new e(r, i, this.ordering);
        }
        *evaluate(e) {
          let { input: t, limit: n } = yield* mm({
              input: this.input.evaluate(e),
              limit: this.limit.evaluate(e, void 0),
            }),
            r = Bm(n) ?? 1 / 0;
          return r === 1 / 0 ? t : t.slice(0, r);
        }
      }),
      (ak = class e extends SO {
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.input = e),
            (this.offset = t),
            (this.ordering = n),
            (this.inputGroup = e.getGroup()));
        }
        input;
        offset;
        ordering;
        inputGroup;
        getHash() {
          return G(`RelationalOffset`, this.inputGroup.id, this.offset);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Q(e.resolvedFields);
          return (t.merge(this.offset.referencedFields), new gO(this.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.offset.optimize(e);
          return new $(0).add($.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.offset.getOptimized();
          return new e(r, i, this.ordering);
        }
        *evaluate(e) {
          let { input: t, offset: n } = yield* mm({
              input: this.input.evaluate(e),
              offset: this.offset.evaluate(e, void 0),
            }),
            r = Bm(n) ?? 0;
          return r === 0 ? t : t.slice(r);
        }
      }),
      (ok = class e extends EO {
        constructor(e, t, n, r, i) {
          (super(r, i, e.isSynchronous),
            (this.input = e),
            (this.namedFields = t),
            (this.ordering = n),
            (this.referencedFields = r),
            (this.referencedOuterFields = i),
            (this.inputGroup = e.getGroup()));
          let a = {},
            o = Object.entries(t);
          for (let [e, t] of o) a[e] = t.definition;
          this.definition = {
            type: `array`,
            isNullable: !1,
            definition: { type: `object`, isNullable: !1, definitions: a },
          };
        }
        input;
        namedFields;
        ordering;
        referencedFields;
        referencedOuterFields;
        inputGroup;
        definition;
        getHash() {
          let e = {},
            t = Object.entries(this.namedFields);
          for (let [n, r] of t) e[n] = r.id;
          return G(
            `ScalarArray`,
            this.inputGroup.id,
            e,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        getInputRequiredProps() {
          let e = new Q(),
            t = Object.values(this.namedFields);
          for (let n of t) ot(n.collection) || e.add(n);
          return new gO(this.ordering, e);
        }
        optimize(e) {
          let t = this.getInputRequiredProps(),
            n = e.optimizeGroup(this.inputGroup, t);
          return new $(0).add(n);
        }
        getOptimized() {
          let t = this.getInputRequiredProps(),
            n = this.inputGroup.getOptimized(t);
          return new e(
            n,
            this.namedFields,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        *evaluate(e, t) {
          let n = new yO();
          (e && n.merge(e), t && n.merge(t));
          let r = yield* this.input.evaluate(n),
            i = Object.entries(this.namedFields);
          return {
            type: `array`,
            value: r.tuples.map((e) => {
              let t = {};
              for (let [n, r] of i) t[n] = e.getValue(r);
              return { type: `object`, value: t };
            }),
          };
        }
      }),
      (sk = class e extends EO {
        constructor(e, t) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous),
            (this.input = e),
            (this.definition = t),
            V(t.isNullable, `Unsupported non-nullable cast`));
        }
        input;
        definition;
        getHash() {
          return G(`ScalarCast`, this.input, this.definition);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t, this.definition);
        }
        *evaluate(e, t) {
          let n = yield* this.input.evaluate(e, t);
          return eO.cast(n, this.definition);
        }
      }),
      (ck = class e extends EO {
        constructor(e, t, n, r, i) {
          (super(r, i, e.isSynchronous),
            (this.input = e),
            (this.field = t),
            (this.ordering = n),
            (this.referencedFields = r),
            (this.referencedOuterFields = i),
            (this.inputGroup = e.getGroup()),
            (this.definition = { type: `array`, isNullable: !1, definition: t.definition }));
        }
        input;
        field;
        ordering;
        referencedFields;
        referencedOuterFields;
        inputGroup;
        definition;
        getHash() {
          return G(
            `ScalarFlatArray`,
            this.inputGroup.id,
            this.field.id,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        getInputRequiredProps() {
          let e = new Q();
          return (ot(this.field.collection) || e.add(this.field), new gO(this.ordering, e));
        }
        optimize(e) {
          let t = this.getInputRequiredProps(),
            n = e.optimizeGroup(this.inputGroup, t);
          return new $(0).add(n);
        }
        getOptimized() {
          let t = this.getInputRequiredProps(),
            n = this.inputGroup.getOptimized(t);
          return new e(
            n,
            this.field,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        *evaluate(e, t) {
          let n = new yO();
          return (
            e && n.merge(e),
            t && n.merge(t),
            {
              type: `array`,
              value: (yield* this.input.evaluate(n)).tuples.map((e) => e.getValue(this.field)),
            }
          );
        }
      }),
      (lk = { type: 0 }),
      (uk = class e extends EO {
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        getHash() {
          return G(`ScalarIn`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* mm({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: eO.in(n, r, lk) };
        }
      }),
      (dk = { type: 1 }),
      (fk = class e extends EO {
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        source;
        target;
        definition = { type: `number`, isNullable: !1 };
        getHash() {
          return G(`ScalarIndexOf`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* mm({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `number`, value: eO.indexOf(n, r, dk) };
        }
      }),
      (pk = class extends Error {}),
      (mk = class e extends EO {
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        left;
        right;
        definition = {
          type: `array`,
          definition: { type: `string`, isNullable: !1 },
          isNullable: !1,
        };
        getHash() {
          return G(`ScalarIntersection`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* mm({
              left: this.left.evaluate(e, t),
              right: this.right.evaluate(e, t),
            }),
            i = xh(n),
            a = xh(r),
            o = [],
            s = i.size < a.size ? i : a,
            c = s === i ? a : i;
          for (let e of s) c.has(e) && o.push({ type: `string`, value: e });
          return { type: `array`, value: o };
        }
      }),
      (hk = class e extends EO {
        constructor(e) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous), (this.input = e));
        }
        input;
        definition = { type: `number`, isNullable: !1 };
        getHash() {
          return G(`ScalarLength`, this.input);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t);
        }
        *evaluate(e, t) {
          let n = yield* this.input.evaluate(e, t);
          return { type: `number`, value: eO.length(n) };
        }
      }),
      (gk = class e extends EO {
        constructor(e) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous), (this.input = e));
        }
        input;
        definition = { type: `boolean`, isNullable: !1 };
        getHash() {
          return G(`ScalarNot`, this.input);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t);
        }
        *evaluate(e, t) {
          return { type: `boolean`, value: !Dm(yield* this.input.evaluate(e, t)) };
        }
      }),
      (_k = { type: 0 }),
      (vk = class e extends EO {
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        getHash() {
          return G(`ScalarNotIn`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* mm({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: !eO.in(n, r, _k) };
        }
      }),
      (yk = class extends EO {
        constructor(e, t) {
          V(e.name !== cO, `Invalid field name`);
          let n = new Q(),
            r = new Q();
          (t ? r.add(e) : n.add(e),
            super(n, r, !0),
            (this.field = e),
            (this.isOuterField = t),
            (this.definition = e.definition));
        }
        field;
        isOuterField;
        definition;
        getHash() {
          return G(`ScalarVariable`, this.field.id, this.isOuterField);
        }
        optimize() {
          return new $(0);
        }
        getOptimized() {
          return this;
        }
        *evaluate(e, t) {
          return this.isOuterField
            ? (V(e, `Context must exist`), e.getValue(this.field))
            : (V(t, `Tuple must exist`), t.getValue(this.field));
        }
      }),
      (bk = class {
        constructor(e) {
          this.memo = e;
        }
        memo;
        finishRelational(e) {
          return this.memo.addRelational(e);
        }
        newRelationalScan(e) {
          let t = new FO(e);
          return this.finishRelational(t);
        }
        newRelationalIndexLookup(e, t) {
          let n = new NO(e, t);
          return this.finishRelational(n);
        }
        newRelationalLeftJoin(e, t, n) {
          let r = new rk(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalRightJoin(e, t, n) {
          return this.newRelationalLeftJoin(t, e, n);
        }
        newRelationalFilter(e, t) {
          if (t instanceof RO && t.value?.type === `boolean` && t.value.value === !0) return e;
          if (e instanceof rk && t.referencedFields.subsetOf(e.leftGroup.relational.outputFields)) {
            let n = this.newRelationalFilter(e.left, t);
            return this.newRelationalLeftJoin(n, e.right, e.constraint);
          }
          let n = new MO(e, t);
          return this.finishRelational(n);
        }
        newRelationalProject(e, t, n) {
          let r = new wO(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalLimit(e, t, n) {
          if (
            e instanceof wO &&
            t.referencedFields.subsetOf(e.inputGroup.relational.outputFields) &&
            n.providedByFields(e.inputGroup.relational.outputFields)
          ) {
            let r = this.newRelationalLimit(e.input, t, n);
            return this.newRelationalProject(r, e.projections, e.passthrough);
          }
          let r = new ik(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalOffset(e, t, n) {
          let r = new ak(e, t, n);
          return this.finishRelational(r);
        }
        finishScalar(e) {
          if (
            !(e instanceof RO) &&
            e.isSynchronous &&
            e.referencedFields.size === 0 &&
            e.referencedOuterFields.size === 0
          ) {
            let t = e.evaluateSync();
            return this.newScalarConstant(e.definition, t);
          }
          return this.memo.addScalar(e);
        }
        removeUnknown(e, t) {
          if (e.definition.type !== `unknown` || t.type === `unknown`) return e;
          let n = { ...t, isNullable: !0 };
          return this.newScalarCast(e, n);
        }
        newScalarVariable(e, t) {
          let n = new yk(e, t);
          return this.finishScalar(n);
        }
        newScalarConstant(e, t) {
          let n = new RO(e, t);
          return this.finishScalar(n);
        }
        newScalarNot(e) {
          if (e instanceof gk)
            return e.input.definition.type === `boolean`
              ? e.input
              : this.newScalarCast(e.input, { type: `boolean`, isNullable: !0 });
          if (e instanceof UO) return this.newScalarNotEquals(e.left, e.right);
          if (e instanceof JO) return this.newScalarEquals(e.left, e.right);
          if (e instanceof KO) return this.newScalarGreaterThanOrEqual(e.left, e.right);
          if (e instanceof qO) return this.newScalarGreaterThan(e.left, e.right);
          if (e instanceof WO) return this.newScalarLessThanOrEqual(e.left, e.right);
          if (e instanceof GO) return this.newScalarLessThan(e.left, e.right);
          if (e instanceof LO) {
            let t = this.newScalarNot(e.left),
              n = this.newScalarNot(e.right);
            return this.newScalarOr(t, n);
          }
          if (e instanceof YO) {
            let t = this.newScalarNot(e.left),
              n = this.newScalarNot(e.right);
            return this.newScalarAnd(t, n);
          }
          let t = new gk(e);
          return this.finishScalar(t);
        }
        newScalarAnd(e, t) {
          if (t instanceof RO && t.value?.type === `boolean` && t.value.value === !0) return e;
          if (
            (e instanceof RO && e.value?.type === `boolean` && e.value.value === !0) ||
            (t instanceof RO && t.value?.type === `boolean` && t.value.value === !1)
          )
            return t;
          if (e instanceof RO && e.value?.type === `boolean` && e.value.value === !1) return e;
          let n = new LO(e, t);
          return this.finishScalar(n);
        }
        newScalarOr(e, t) {
          if (t instanceof RO && t.value?.type === `boolean` && t.value.value === !0) return t;
          if (
            (e instanceof RO && e.value?.type === `boolean` && e.value.value === !0) ||
            (t instanceof RO && t.value?.type === `boolean` && t.value.value === !1)
          )
            return e;
          if (e instanceof RO && e.value?.type === `boolean` && e.value.value === !1) return t;
          let n = new YO(e, t);
          return this.finishScalar(n);
        }
        newScalarEquals(e, t) {
          let n = e instanceof yk;
          if (t instanceof yk && !n) return this.newScalarEquals(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new UO(e, t);
          return this.finishScalar(r);
        }
        newScalarNotEquals(e, t) {
          let n = e instanceof yk;
          if (t instanceof yk && !n) return this.newScalarNotEquals(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new JO(e, t);
          return this.finishScalar(r);
        }
        newScalarLessThan(e, t) {
          let n = e instanceof yk;
          if (t instanceof yk && !n) return this.newScalarGreaterThan(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new KO(e, t);
          return this.finishScalar(r);
        }
        newScalarLessThanOrEqual(e, t) {
          let n = e instanceof yk;
          if (t instanceof yk && !n) return this.newScalarGreaterThanOrEqual(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new qO(e, t);
          return this.finishScalar(r);
        }
        newScalarGreaterThan(e, t) {
          let n = e instanceof yk;
          if (t instanceof yk && !n) return this.newScalarLessThan(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new WO(e, t);
          return this.finishScalar(r);
        }
        newScalarGreaterThanOrEqual(e, t) {
          let n = e instanceof yk;
          if (t instanceof yk && !n) return this.newScalarLessThanOrEqual(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new GO(e, t);
          return this.finishScalar(r);
        }
        newScalarIn(e, t) {
          t.definition.type === `array` && (e = this.removeUnknown(e, t.definition.definition));
          let n = { type: `array`, isNullable: !0, definition: e.definition };
          t = this.removeUnknown(t, n);
          let r = new uk(e, t);
          return this.finishScalar(r);
        }
        newScalarNotIn(e, t) {
          t.definition.type === `array` && (e = this.removeUnknown(e, t.definition.definition));
          let n = { type: `array`, isNullable: !0, definition: e.definition };
          t = this.removeUnknown(t, n);
          let r = new vk(e, t);
          return this.finishScalar(r);
        }
        newScalarCase(e, t, n) {
          if (e) {
            let n = [];
            for (let { when: r, then: i } of t) {
              let t = new OO(this.removeUnknown(r, e.definition), i);
              n.push(t);
            }
            t = n;
          }
          let r = new kO(e, t, n);
          return this.finishScalar(r);
        }
        newScalarContains(e, t) {
          let n = new BO(e, t);
          return this.finishScalar(n);
        }
        newScalarStartsWith(e, t) {
          let n = new ZO(e, t);
          return this.finishScalar(n);
        }
        newScalarEndsWith(e, t) {
          let n = new HO(e, t);
          return this.finishScalar(n);
        }
        newScalarLength(e) {
          let t = new hk(e);
          return this.finishScalar(t);
        }
        newScalarIndexOf(e, t) {
          let n = new fk(e, t);
          return this.finishScalar(n);
        }
        newScalarArray(e, t, n, r, i) {
          let a = new ok(e, t, n, r, i);
          return this.finishScalar(a);
        }
        newScalarFlatArray(e, t, n, r, i) {
          let a = new ck(e, t, n, r, i);
          return this.finishScalar(a);
        }
        newScalarIntersection(e, t) {
          let n = new mk(e, t);
          return this.finishScalar(n);
        }
        newScalarCast(e, t) {
          if (e.definition.type === t.type) return e;
          let n = new sk(e, t);
          return this.finishScalar(n);
        }
      }),
      (xk = class extends SO {}),
      (Sk = class e extends xk {
        constructor(e, t, n) {
          (super(!1),
            (this.input = e),
            (this.fields = t),
            (this.resolver = n),
            (this.inputGroup = e.getGroup()));
        }
        input;
        fields;
        resolver;
        inputGroup;
        getHash() {
          return G(`EnforcerResolve`, this.inputGroup.id, this.fields);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering() {
          return !0;
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.fields);
        }
        getInputRequiredProps(e) {
          let t = new Q();
          return new gO(e.ordering, t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n);
          return $.estimate(0, 100 * vO).add(r);
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n);
          return new e(r, this.fields, this.resolver);
        }
        *evaluate(e) {
          let t = yield* this.input.evaluate(e);
          V(this.fields.subsetOf(t.fields), `Fields can't be resolved`);
          let n = new Map();
          for (let e of this.fields) {
            V(e.collection, `Collection required to resolve field`);
            let t = n.get(e.collection);
            (t || ((t = new Q()), n.set(e.collection, t)), t.add(e));
          }
          for (let e of t.tuples) for (let t of this.fields) Sh(e.getValue(t), this.resolver);
          let r = yield Promise.all(
            Array.from(n).map(async ([e, n]) => {
              let r = [];
              for (let n of t.tuples) {
                let t = n.getPointer(e);
                t && r.push(t);
              }
              let i = await e.data.resolveItems(r, this.resolver.priority);
              return (
                V(i.length === r.length, `Invalid number of items`),
                { collection: e, fields: n, items: i, nextItemIndex: 0 }
              );
            })
          );
          return t.map(t.fields, (e) => {
            let t = new yO();
            t.merge(e);
            for (let n of r) {
              let { collection: r, fields: i, items: a } = n,
                o = e.getPointer(r);
              if (!o) continue;
              let s = a[n.nextItemIndex++];
              (V(s, `Item not found`), V(s.pointer === o, `Pointer mismatch`));
              for (let e of i) {
                let n = e.getValue(s);
                t.addValue(e, n);
              }
            }
            return t;
          });
        }
      }),
      (Ck = { type: 0 }),
      (wk = class e extends xk {
        constructor(e, t) {
          (super(e.isSynchronous),
            (this.input = e),
            (this.ordering = t),
            (this.inputGroup = e.getGroup()));
        }
        input;
        ordering;
        inputGroup;
        getHash() {
          return G(`EnforcerSort`, this.inputGroup.id, this.ordering);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Q(e.resolvedFields);
          for (let { field: e } of this.ordering.fields)
            e.name !== cO && (ot(e.collection) || t.add(e));
          return new gO(new hO(), t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n);
          return new $(0).add(r);
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n);
          return new e(r, this.ordering);
        }
        *evaluate(e) {
          return (yield* this.input.evaluate(e)).sort((e, t) => {
            for (let { field: n, direction: r } of this.ordering.fields) {
              let i = r === `asc`;
              if (n.name === cO) {
                let r = n.collection;
                V(r, `Collection required for sorting`);
                let a = e.getPointer(r);
                V(a, `Pointer required for sorting`);
                let o = { pointer: a, data: {} },
                  s = t.getPointer(r);
                V(s, `Pointer required for sorting`);
                let c = { pointer: s, data: {} },
                  l = r.data.compareItems(o, c);
                return i ? l : -l;
              }
              let a = e.getValue(n),
                o = t.getValue(n);
              if (!eO.equal(a, o, Ck)) {
                if (st(a) || eO.lessThan(a, o, Ck)) return i ? -1 : 1;
                if (st(o) || eO.greaterThan(a, o, Ck)) return i ? 1 : -1;
                throw Error(`Invalid comparison`);
              }
            }
            return 0;
          });
        }
      }),
      (Tk = class {
        constructor(e, t, n) {
          ((this.query = e), (this.locale = t), (this.resolver = n));
        }
        query;
        locale;
        resolver;
        memo = new nk();
        normalizer = new bk(this.memo);
        explorer = new QO(this.normalizer);
        optimize(e) {
          let t = new AO(this.normalizer, this.query, this.locale).build(),
            n = um(e);
          return n ? n.then(() => this.optimizeBuiltQuery(t)) : this.optimizeBuiltQuery(t);
        }
        optimizeBuiltQuery(e) {
          let t = e.takeNode().getGroup(),
            n = e.getRequiredProps();
          return (this.optimizeGroup(t, n), [t.getOptimized(n), e.getNamedFields()]);
        }
        optimizeGroup(e, t) {
          let n = e.getWinner(t);
          if (n.node) return n.cost;
          let r = e.nodes[0];
          (V(r, `Normalized node not found`), this.createEnforcer(n, r, t));
          for (let r of e.nodes) {
            if (t.canProvide(r)) {
              let e = r.optimize(this, t);
              n.update(r, e);
            }
            t.isMinimal && this.explorer.explore(r);
          }
          return n.cost;
        }
        createEnforcer(e, t, n) {
          if (n.resolvedFields.size > 0) {
            let r = new Sk(t, n.resolvedFields, this.resolver),
              i = r.optimize(this, n);
            e.update(r, i);
          }
          if (n.ordering.length > 0) {
            let r = new wk(t, n.ordering),
              i = r.optimize(this, n);
            e.update(r, i);
          }
        }
      }),
      (Ek = om(`query-engine`)),
      (Dk = class {
        async evalQuery(e, t, n, r) {
          Ek.enabled &&
            Ek.debug(`Query:
${Fh(e)}`);
          let i = new sO(e, t, r),
            a = new Tk(e, t, i),
            o = um(i.priority);
          o && (await o);
          let s = a.optimize(r),
            [c, l] = ft(s) ? await s : s,
            u = um(r);
          u && (await u);
          let d = await c.evaluateAsync(r),
            f = Object.entries(l),
            p = [],
            m = [];
          for (let e of d.tuples) {
            let t = um(r);
            t && (await t);
            let a = {},
              o = {};
            for (let [t, r] of f) {
              let s = e.getValue(r);
              ((a[t] = i.resolveValue(s)), n && (o[t] = s));
            }
            (n && p.push(o), m.push(mm(a, r)));
          }
          let h = pm(hm(m, r), r);
          return n ? [ft(h) ? await h : h, p] : h;
        }
        async serializeableQuery(e, t, n) {
          return this.evalQuery(e, t, !0, n);
        }
        async query(e, t, n) {
          return this.evalQuery(e, t, !1, n);
        }
        resolveSerializableQueryResult(e, t, n, r) {
          let i = new sO(t, n, r);
          return pm(
            hm(
              e.map((e) => {
                let t = {},
                  n;
                for (n in e) {
                  let r = e[n];
                  t[n] = i.resolveValue(r);
                }
                return mm(t);
              })
            ),
            void 0,
            !1
          );
        }
      }),
      (Ok = Hy.QueryCache),
      (kk = class {
        constructor(e, t = 1 / 0) {
          ((this.queryEngine = e), (this.maxSize = t));
        }
        queryEngine;
        maxSize;
        cache = new Map();
        serializedCache = Gy === void 0 ? void 0 : new Map();
        clear() {
          (this.cache.clear(), this.serializedCache?.clear());
        }
        prune() {
          if (!(this.cache.size <= this.maxSize))
            for (let [e, t] of this.cache) {
              if (this.cache.size <= this.maxSize) break;
              t.value.state !== `pending` &&
                (this.cache.delete(e), this.serializedCache?.delete(e));
            }
        }
        get(e, t, n) {
          let r = Rh(e, t),
            i = this.cache.get(r);
          if (i) {
            let a = sh(n) ?? `user-visible`,
              o = sh(i.priority);
            if (o === void 0 && n !== void 0 && i.value.state === `pending`)
              return (this.cache.delete(r), this.get(e, t, n));
            if (o !== void 0 && qn(a, o) && i.value.state === `pending`)
              return (this.cache.delete(r), this.get(e, t, a));
            if (
              (this.cache.delete(r),
              this.cache.set(r, i),
              Gy !== void 0 &&
                this.serializedCache !== void 0 &&
                !eh(r) &&
                i.value.state === `fulfilled`)
            ) {
              let e = this.serializedCache.get(r);
              e !== void 0 && Gy.set(Ok, r, e);
            }
            return i.value;
          }
          let a = new _y(() => {
            let i = eh(r),
              a = i ? void 0 : Sn(Ok, r);
            if (a)
              try {
                return this.queryEngine.resolveSerializableQueryResult(a, e, t);
              } catch (e) {
                bn(e, r);
              }
            return Gy !== void 0 && !i
              ? this.queryEngine
                  .serializeableQuery(e, t, n)
                  .then(([e, t]) => (this.serializedCache?.set(r, t), Gy.set(Ok, r, t), e))
              : this.queryEngine.query(e, t, n);
          });
          return (this.cache.set(r, { value: a, priority: n }), this.prune(), a);
        }
      }),
      (Ak = new kk(new Dk())),
      (jk = `style[data-framer-breakpoint-css]`),
      (Mk = `page`),
      (Nk = Symbol(`cycle`)),
      (Ik = new WeakMap()),
      (Lk = (() => {
        let e = y(null);
        return ((e.displayName = `TickerContext`), e);
      })()),
      (Rk = (() => {
        let e = y(void 0);
        return ((e.displayName = `TickerItemContext`), e);
      })()),
      (zk = (e, t, n, r, i) => ({
        sign: 1,
        direction: i,
        lengthProp: t,
        viewportLengthProp: n,
        paddingStartProp: r,
        measureItem: (n) => ({ start: n[e], end: n[e] + n[t] }),
        getCumulativeInset: (t) => {
          let n = 0,
            r = t;
          for (; r;) ((n += r[e]), (r = r.offsetParent));
          return n;
        },
      })),
      (Bk = zk(`offsetLeft`, `offsetWidth`, `innerWidth`, `paddingLeft`, `right`)),
      (Vk = zk(`offsetTop`, `offsetHeight`, `innerHeight`, `paddingTop`, `bottom`)),
      (Hk = {
        ...Bk,
        sign: -1,
        direction: `left`,
        paddingStartProp: `paddingRight`,
        measureItem: (e, t) => {
          let n = e.offsetWidth,
            r = Pg(e, t);
          return { start: r, end: r + n };
        },
        getCumulativeInset: (e) => {
          let t = 0,
            n = e;
          for (; n;) ((t += Pg(n, n.offsetParent)), (n = n.offsetParent));
          return t;
        },
      }),
      (Uk = { start: `flex-start`, end: `flex-end` }),
      (Wk = D(Wg)),
      (Gk = { start: 0, end: 0 }),
      (Kk = { display: `flex`, position: `relative` }),
      (qk = {
        display: `flex`,
        position: `relative`,
        willChange: `transform`,
        listStyleType: `none`,
        padding: 0,
        margin: 0,
        justifyContent: `flex-start`,
      }),
      (Jk = { duration: 0.2, ease: `linear` }),
      (Yk = (() => {
        let e = y(null);
        return ((e.displayName = `CarouselContext`), e);
      })()),
      (Xk = { type: `spring`, stiffness: 200, damping: 40 }),
      (Zk = { type: `spring`, stiffness: 80, damping: 10 }),
      (Qk = { height: `100%`, width: `100%` }),
      ($k = D(function (e, t) {
        let {
            children: n,
            carouselEffectStackDirection: r,
            carouselEffectAlign: i,
            carouselEffectGap: a,
            carouselEffectXOverflow: o,
            carouselEffectYOverflow: s,
            carouselEffectOverflow: c,
            carouselEffectLoop: l,
            carouselEffectAutoPlay: u,
            carouselEffectInterval: f,
            carouselEffectSnap: p,
            carouselEffectControls: m,
            as: h,
            ...g
          } = e,
          _ = xo(),
          v = r?.startsWith(`column`) ? `y` : `x`,
          y = (v === `x` ? (o ?? c ?? `visible`) : (s ?? c ?? `visible`)) === `visible`,
          b = s_(a, v),
          x = p === !0 ? `page` : p,
          S = Og(n);
        return A(
          d(() => I.create(h), [h]),
          {
            ...g,
            ref: t,
            children: j(i_, {
              axis: v,
              align: i ?? `center`,
              gap: b,
              isStatic: _,
              itemSize: `manual`,
              overflow: y,
              loop: l,
              snap: x,
              items: S,
              style: Qk,
              children: [u && A(o_, { intervalSeconds: f ?? 1.5 }), m],
            }),
          }
        );
      })),
      (eA = D(function (e, t) {
        let {
            children: n,
            as: r,
            tickerEffectVelocity: i,
            tickerEffectAlign: a,
            axis: o,
            directionModifier: s,
            hoverModifier: c,
            gap: l,
            overflow: u,
            playState: d,
            ...f
          } = e,
          p = r ?? I.div,
          m = xo(),
          h = (d === `paused` ? 0 : (i ?? 100)) * s;
        return A(Wk, {
          ref: t,
          as: p,
          ...f,
          gap: l,
          axis: o,
          align: a ?? `center`,
          isStatic: m,
          velocity: h,
          hoverFactor: c,
          itemSize: `manual`,
          overflow: u,
        });
      })),
      (tA = D(function (e, t) {
        let {
            children: n,
            as: r,
            tickerEffectVelocity: i,
            tickerEffectAlign: a,
            axis: o,
            directionModifier: s,
            hoverModifier: c,
            gap: l,
            overflow: u,
            playState: d,
            ...f
          } = e,
          p = r ?? I.div,
          m = sr() === `rtl` && o === `x` ? -1 : 1,
          h = (d === `paused` ? 0 : (i ?? 100)) * s * m,
          g = Ue(0),
          v = N(0),
          y = N(!1),
          b = N(!1),
          x = N(!1),
          S = (e) => {
            x.current &&
              e.target &&
              e.target !== e.currentTarget &&
              (e.preventDefault(), e.stopPropagation());
          };
        return (
          be((e, t) => {
            let n = Math.abs(g.getVelocity()),
              r = b.current ? h * c : h;
            if (performance.now() > v.current && (!y.current || n < Math.abs(r))) {
              let e = (t / 1e3) * r,
                n = g.get() - e;
              ((y.current &&= (g.stop(), !1)), g.set(n));
            }
          }),
          _(() => {
            d === `paused` && g.stop();
          }, [d, g]),
          A(Wk, {
            ref: t,
            as: p,
            ...f,
            gap: l,
            axis: o,
            align: a ?? `center`,
            itemSize: `manual`,
            overflow: u,
            _dragX: o === `x` ? g : void 0,
            _dragY: o === `y` ? g : void 0,
            offset: g,
            drag: o,
            dragMomentum: !0,
            onClickCapture: S,
            onDragStart: () => {
              x.current = !0;
            },
            onDragEnd: () => {
              ((v.current = performance.now()),
                (y.current = !0),
                setTimeout(() => {
                  x.current = !1;
                }, 5));
            },
            onMouseEnter: () => {
              b.current = !0;
            },
            onMouseLeave: () => {
              b.current = !1;
            },
          })
        );
      })),
      (nA = (() => {
        let e = y(void 0);
        return ((e.displayName = `TickerContext`), e);
      })()),
      (rA = ({ onPlayStateChange: e, children: t }) => {
        let n = d(
          () => ({ start: () => s(() => e(`running`)), stop: () => s(() => e(`paused`)) }),
          [e]
        );
        return A(nA.Provider, { value: n, children: t });
      }),
      (iA = D(function (e, t) {
        let {
            children: n,
            tickerEffectDraggable: r,
            tickerEffectStackDirection: i,
            tickerEffectXOverflow: a,
            tickerEffectYOverflow: o,
            tickerEffectOverflow: s,
            tickerEffectGap: c,
            tickerEffectDirectionModifier: l,
            tickerEffectHoverModifier: u,
            tickerEffectPosition: d,
            tickerEffectIsDataRepeater: f,
            style: p,
            ...m
          } = e,
          h = xo(),
          [g, _] = M(`running`),
          v = i?.startsWith(`column`) ? `y` : `x`,
          y = l === `reverse` ? -1 : 1,
          b = U(u) ? u / 100 : 1,
          x = (v === `x` ? (a ?? s ?? `visible`) : (o ?? s ?? `visible`)) === `visible`,
          S = c_(c, v),
          C = Og(n),
          w = { ...p, "--ticker-cms-total-children": f ? C.length : void 0, position: d };
        return h || !r
          ? A(rA, {
              onPlayStateChange: _,
              children: A(eA, {
                ...m,
                style: w,
                ref: t,
                axis: v,
                gap: S,
                overflow: x,
                directionModifier: y,
                hoverModifier: b,
                items: C,
                playState: g,
              }),
            })
          : A(rA, {
              onPlayStateChange: _,
              children: A(tA, {
                ...m,
                style: w,
                ref: t,
                axis: v,
                gap: S,
                overflow: x,
                directionModifier: y,
                hoverModifier: b,
                items: C,
                playState: g,
              }),
            });
      })),
      (aA = (e) => (t) => {
        let { carouselEffectProps: n, tickerEffectProps: r, domProps: i } = u_(t);
        return t.carouselEffectEnabled
          ? A($k, { ...n, ...i, as: e })
          : t.tickerEffectEnabled
            ? A(iA, { ...r, ...i, as: e })
            : A(e, { ...i });
      }),
      (oA = f.createContext(void 0)),
      (sA = () => f.useContext(oA)),
      (cA = (e) => e.target.value),
      (lA = {
        "data-1p-ignore": !0,
        "data-lpignore": !0,
        "data-form-type": `other`,
        autocomplete: `off`,
      }),
      (uA = D(function (e, t) {
        let {
            "aria-label": n,
            "aria-labelledby": r,
            "aria-describedby": i,
            autoFocus: a,
            className: o,
            inputName: c,
            max: l,
            min: u,
            placeholder: d,
            required: f,
            step: p,
            style: m,
            type: h,
            maxLength: g,
            value: _,
            defaultValue: v,
            autofillEnabled: y,
            onChange: b,
            onBlur: x,
            onInvalid: S,
            onFocus: C,
            onValid: T,
            onClear: E,
            ...D
          } = e,
          O = m_(_ ?? v, h),
          [k, M, N] = p_(O ?? ``, !0, b),
          ee = Fi(O),
          P = w(() => {
            (M(``), E && s(() => E()));
          }, [E, M]),
          F = Cs(T, S, N, x, C),
          te = w(
            (e) => {
              e.target === e.currentTarget && ee.current?.focus();
            },
            [ee]
          );
        if (h === `hidden`) return A(I.input, { type: `hidden`, name: c, defaultValue: v });
        let ne = y === !1 ? lA : void 0,
          re = !!k,
          ie = !!E && re,
          ae = jl(dA, gC, o, h === `text` && fA, h === `textarea` && pA);
        return j(I.div, {
          ref: t,
          onClick: te,
          style: m,
          className: ae,
          ...D,
          children: [
            h === `textarea`
              ? A(I.textarea, {
                  ref: ee,
                  ...ne,
                  ...F,
                  "aria-label": n,
                  "aria-labelledby": r,
                  "aria-describedby": i,
                  required: f,
                  autoFocus: a,
                  name: c,
                  placeholder: d,
                  className: hC,
                  value: k,
                  maxLength: g,
                })
              : A(I.input, {
                  ref: ee,
                  ...ne,
                  ...F,
                  "aria-label": n,
                  "aria-labelledby": r,
                  "aria-describedby": i,
                  type: h,
                  required: f,
                  autoFocus: a,
                  name: c,
                  placeholder: d,
                  className: jl(hC, !re && _C),
                  value: k,
                  min: u,
                  max: l,
                  step: p,
                  maxLength: g,
                }),
            ie &&
              A(`button`, {
                type: `button`,
                className: mA,
                onClick: P,
                "aria-label": `Clear`,
                children: A(h_, {}),
              }),
          ],
        });
      })),
      (dA = `framer-form-text-input`),
      (fA = `framer-form-text-input-type`),
      (pA = `framer-form-textarea-input-type`),
      (mA = `framer-form-text-input-clear`),
      (hA = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"><path d="m1.5 8 7-7M9 5.5l-3 3" stroke="%23999" stroke-width="1.5" stroke-linecap="round"></path></svg>`),
      (gA = `<svg xmlns="http://www.w3.org/2000/svg" transform="scale(-1, 1)" width="14" height="14"><path d="m1.5 8 7-7M9 5.5l-3 3" stroke="%23999" stroke-width="1.5" stroke-linecap="round"></path></svg>`),
      (_A = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill="rgb(153, 153, 153)" d="M3 5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2H3Z" opacity=".3"/><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-width="1.5" d="M3.25 5.25a2 2 0 0 1 2-2h5.5a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2h-5.5a2 2 0 0 1-2-2ZM3 6.75h9.5"/></svg>`),
      (vA = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-width="1.5" d="M2.5 8a5.5 5.5 0 1 1 11 0 5.5 5.5 0 1 1-11 0Z"/><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7.75 8.25v-3m0 3h2"/></svg>`),
      (yA = aC(
        uA,
        [
          ...yC,
          ...SC,
          ...bC,
          Z(`.${gC}`, {
            boxShadow: Z.variable(`--framer-input-box-shadow`),
            borderTopLeftRadius: Z.variable(`--framer-input-border-radius-top-left`),
            borderTopRightRadius: Z.variable(`--framer-input-border-radius-top-right`),
            borderBottomRightRadius: Z.variable(`--framer-input-border-radius-bottom-right`),
            borderBottomLeftRadius: Z.variable(`--framer-input-border-radius-bottom-left`),
            cornerShape: Z.variable(`--framer-input-corner-shape`),
            background: Z.variable(`--framer-input-background`),
            transition: Z.variable(`--framer-input-focused-transition`),
            transitionProperty: `background, box-shadow`,
          }),
          Z(`.${dA} .${hC}::placeholder`, {
            color: Z.variable(`--framer-input-placeholder-color`),
          }),
          Z(`.${dA}`, {
            display: `flex`,
            alignItems: `center`,
            padding: Z.variable(`--framer-input-padding`),
          }),
          Z(`.${dA} .${hC}`, { flex: 1, minWidth: 0, width: `auto`, padding: 0 }),
          Z(`.${dA}.${pA}`, { padding: 0 }),
          Z(`.${dA}.${pA} textarea.${hC}`, {
            width: `100%`,
            padding: Z.variable(`--framer-input-padding`),
          }),
          Z(`.${dA} .${hC}[type="date"], .${dA} .${hC}[type="time"]`, {
            "-webkit-appearance": `none`,
            appearance: `none`,
          }),
          Z(`.${dA} .${hC}::-webkit-date-and-time-value`, { textAlign: `start` }),
          Z(`.${dA} textarea`, {
            display: `flex`,
            resize: Z.variable(`--framer-textarea-resize`),
            overflowY: `auto`,
            minHeight: `inherit`,
            maxHeight: `inherit`,
            whiteSpace: `break-spaces`,
          }),
          Z(`.${dA} textarea::-webkit-resizer`, { background: `no-repeat ${pt(hA)}` }),
          Z(`.${dA}:dir(rtl) textarea::-webkit-resizer`, { background: `no-repeat ${pt(gA)}` }),
          Z(`.${dA} textarea::-webkit-scrollbar`, { cursor: `pointer`, background: `transparent` }),
          Z(`.${dA} textarea::-webkit-scrollbar-thumb:window-inactive`, { opacity: 0 }),
          Z(`.${dA} textarea::-webkit-scrollbar-corner`, {
            background: `none`,
            backgroundColor: `transparent`,
            outline: `none`,
          }),
          Z(`.${dA} .${hC}::-webkit-datetime-edit`, {
            height: Z.variable(`--framer-input-font-line-height`),
          }),
          Z(`.${dA} .${hC}.${_C}::-webkit-datetime-edit`, {
            color: Z.variable(`--framer-input-placeholder-color`),
            "-webkit-text-fill-color": Z.variable(`--framer-input-placeholder-color`),
            overflow: `visible`,
          }),
          Z(`.${dA}.${fA}::before`, {
            content: Z.variable(`--framer-input-icon-content`, `none`),
            display: `block`,
            flexShrink: 0,
            width: `${DC}px`,
            height: `${DC}px`,
            marginRight: `${EC}px`,
            ...OC,
            backgroundPosition: `center`,
            maskPosition: `center`,
            maskImage: Z.variable(`--framer-input-icon-mask-image`),
            backgroundImage: Z.variable(`--framer-input-icon-image`),
          }),
          Z(`.${dA} .${hC}[type="date"]::before, .${dA} .${hC}[type="time"]::before`, {
            ...kC,
            paddingLeft: `${TC}px`,
            maskPosition: `${TC}px center`,
            backgroundPosition: `${TC}px center`,
          }),
          Z(`.${dA} .${hC}[type="date"]::before`, {
            maskImage: Z.variable(`--framer-input-icon-mask-image`, pt(_A)),
            backgroundImage: Z.variable(`--framer-input-icon-image`),
          }),
          Z(`.${dA} .${hC}[type="time"]::before`, {
            maskImage: Z.variable(`--framer-input-icon-mask-image`, pt(vA)),
            backgroundImage: Z.variable(`--framer-input-icon-image`),
          }),
          Z(`.${dA} .${hC}::-webkit-calendar-picker-indicator`, {
            opacity: 0,
            position: `absolute`,
            right: 0,
            top: 0,
            bottom: 0,
            padding: Z.variable(`--framer-input-padding`),
            paddingTop: 0,
            paddingBottom: 0,
            width: `${DC}px`,
            height: `100%`,
          }),
          Z(`.${dA}:focus-within, .${dA}.${vC}`, {
            boxShadow: Z.variable(`--framer-input-focused-box-shadow`, `--framer-input-box-shadow`),
            background: Z.variable(
              `--framer-input-focused-background`,
              `--framer-input-background`
            ),
          }),
          Z(`.${dA}:focus-within::after, .${dA}.${vC}::after`, {
            borderColor: Z.variable(
              `--framer-input-focused-border-color`,
              `--framer-input-border-color`
            ),
            borderStyle: Z.variable(
              `--framer-input-focused-border-style`,
              `--framer-input-border-style`
            ),
            borderWidth: Z.variable(`--framer-input-focused-border-width`, xC),
          }),
          Z(`.${mA}`, {
            display: `flex`,
            order: 2,
            alignItems: `center`,
            justifyContent: `center`,
            flexShrink: 0,
            width: `${DC}px`,
            height: `${DC}px`,
            marginLeft: `${EC}px`,
            padding: 0,
            border: `none`,
            background: `transparent`,
            cursor: `pointer`,
            color: Z.variable(`--framer-input-placeholder-color`),
            transition: `color 0.15s ease`,
            outline: `none`,
          }),
          Z(`.${mA}:hover, .${mA}:focus-visible`, {
            color: Z.variable(`--framer-input-font-color`),
          }),
        ],
        `framer-lib-form-plain-text-input`
      )),
      (bA = {
        x: void 0,
        y: void 0,
        z: 0,
        translateX: void 0,
        translateY: void 0,
        translateZ: 0,
        rotate: void 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: void 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        skew: 0,
        skewX: 0,
        skewY: 0,
        originX: void 0,
        originY: void 0,
        originZ: void 0,
        perspective: 0,
        transformPerspective: 0,
      }),
      (xA = { opacity: 0 }),
      (SA = { opacity: 1 }),
      (CA = E_(
        f.forwardRef(function (e, t) {
          let {
              background: n,
              children: r,
              alt: i,
              draggable: a,
              fitImageDimension: o,
              style: c,
              ...l
            } = e,
            u = { ...c },
            p = d(() => ps(n), [n]),
            [m, h] = M();
          f.useEffect(() => {
            if (!n?.src || !o || p) return;
            let e = document.createElement(`img`);
            ((e.onload = () => {
              e.naturalWidth &&
                e.naturalHeight &&
                s(() => h({ width: e.naturalWidth, height: e.naturalHeight }));
            }),
              (e.src = n.src));
          }, [n?.src, o, p]);
          let g = p ?? m;
          return (
            o && g && ((u[o] = `auto`), (u.aspectRatio = g.width / g.height)),
            n && delete u.background,
            j(ms(e.as), {
              ...l,
              style: u,
              ref: t,
              draggable: a,
              children: [n && A(Io, { image: n, alt: i, draggable: a }), r],
            })
          );
        })
      )),
      (wA = f.memo(function ({
        trackCount: e,
        rowGap: t,
        parentIsDataRepeater: n = !1,
        itemsOrder: r,
        children: i,
      }) {
        let a = k_(i, n);
        r?.length && (a = O_(a, r));
        let o = A_(e, a),
          s = j_(t);
        return o.map((e, t) => A(`div`, { style: s, children: e }, M_(t)));
      })),
      (TA = (e) =>
        D(function (
          {
            columnMasonryLayoutEnabled: t,
            trackCount: n = 1,
            rowGap: r,
            parentIsDataRepeater: i,
            itemsOrder: a,
            children: o,
            style: s,
            ...c
          },
          l
        ) {
          return t
            ? A(e, {
                ref: l,
                style: { ...s, gridTemplateColumns: `repeat(${n}, 1fr)` },
                ...c,
                children: A(wA, {
                  trackCount: n,
                  rowGap: r,
                  parentIsDataRepeater: i,
                  itemsOrder: a,
                  children: o,
                }),
              })
            : A(e, { ref: l, style: s, ...c, children: o });
        })),
      (DA = !In() && typeof Document < `u` && typeof Document.parseHTMLUnsafe == `function`),
      (OA =
        /(<([a-z]+)(?:\s+(?!href[\s=])[^=\s]+=(?:'[^']*'|"[^"]*"))*)(?:(\s+href\s*=)(?:'([^']*)'|"([^"]*)"))?((?:\s+[^=\s]+=(?:'[^']*'|"[^"]*"))*>)/gi),
      (kA = `{{ text-placeholder }}`),
      (AA = `rich-text-wrapper`),
      (jA = Ms(
        D(function (e, t) {
          let {
              id: n,
              name: r,
              html: i,
              htmlFromDesign: a,
              text: o,
              textFromDesign: s,
              fonts: c = [],
              width: u,
              height: f,
              left: p,
              right: m,
              top: h,
              bottom: g,
              center: v,
              className: y,
              stylesPresetsClassName: b,
              visible: x = !0,
              opacity: S,
              rotation: C = 0,
              verticalAlignment: w = `top`,
              isEditable: T = !1,
              environment: E = J.current,
              withExternalLayout: D = !1,
              positionSticky: O,
              positionStickyTop: k,
              positionStickyRight: j,
              positionStickyBottom: M,
              positionStickyLeft: ee,
              __htmlStructure: P,
              __fromCanvasComponent: F = !1,
              _forwardedOverrideId: te,
              _forwardedOverrides: ne,
              _usesDOMRect: re,
              children: ie,
              ...ae
            } = e,
            oe = os(),
            se = Rs(e),
            ce = N(null),
            le = t ?? ce,
            { navigate: ue, getRoute: de } = Ft(),
            fe = Lt();
          (lr(e.preload ?? []), Ws(e, le));
          let pe = l(JC),
            me = td(),
            L = o,
            he = te ?? n;
          if (he && ne) {
            let e = ne[he];
            typeof e == `string` && (L = e);
          }
          let ge = ``;
          if (L) {
            let e = I_(L);
            ge = P ? P.replace(kA, e) : `<p>${e}</p>`;
          } else if (i) ge = i;
          else if (s) {
            let e = I_(s);
            ge = P ? P.replace(kA, e) : `<p>${e}</p>`;
          } else a && (ge = a);
          let _e = Zd(),
            ve = d(() => (me || !de || !fe ? ge : L_(ge, de, fe, _e)), [ge, de, fe, _e]);
          if (
            (_(() => {
              let e = le.current;
              if (e === null) return;
              function t(e) {
                let t = Gd(e.target, le.current);
                Un(e) ||
                  !ue ||
                  !t ||
                  t.getAttribute(`target`) === `_blank` ||
                  (sd(ue, t, _e) && e.preventDefault());
              }
              return (
                e.addEventListener(`click`, t),
                () => {
                  e.removeEventListener(`click`, t);
                }
              );
            }, [ue, _e]),
            B_(c, F, le),
            !x)
          )
            return null;
          let ye = T && E() === J.canvas,
            be = {
              outline: `none`,
              display: `flex`,
              flexDirection: `column`,
              justifyContent: z_(w),
              opacity: ye ? 0 : S,
              flexShrink: 0,
            },
            xe = J.hasRestrictions(),
            Se = rs(e, oe || 0, !1),
            Ce = re && (u === `auto` || f === `auto`),
            we = !!e.transformTemplate || !Se || !xe || F || Ce,
            Te = we ? (e.transformTemplate ?? Ls(v)) : void 0;
          if (!D) {
            if (Se && xe && !Ce) {
              let e = vx.getNumber(C).toFixed(4);
              ((be.transform = `translate(${Se.x}px, ${Se.y}px) rotate(${e}deg)`),
                (be.width = Se.width),
                (be.minWidth = Se.width),
                (be.height = Se.height));
            } else
              ((be.left = p),
                (be.right = m),
                (be.top = h),
                (be.bottom = g),
                (be.width = u),
                (be.height = f),
                (be.rotate = C));
            O
              ? (!me || pe) &&
                ((be.position = `sticky`),
                (be.willChange = `transform`),
                (be.top = k),
                (be.right = j),
                (be.bottom = M),
                (be.left = ee))
              : me && (e.positionFixed || e.positionAbsolute) && (be.position = `absolute`);
          }
          return (
            kl(e, be),
            El(e, be),
            Object.assign(be, e.style),
            A(I.div, {
              id: n,
              ref: le,
              ...P_(OS(ae)),
              ...Ps(we ? v : void 0, e.style),
              style: be,
              layoutId: se,
              "data-framer-name": r,
              "data-framer-component-type": `DeprecatedRichText`,
              "data-center": v,
              className: jl(y, b, AA),
              transformTemplate: Te,
              dangerouslySetInnerHTML: { __html: ve },
            })
          );
        })
      )),
      (MA = {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        skewY: 0,
        filter: `none`,
      }),
      (NA = RegExp(
        `\\p{Regional_Indicator}{2}|\\p{Emoji}\\p{Emoji_Modifier}?\\p{Variation_Selector}?(?:\\u{200d}\\p{Emoji}\\p{Emoji_Modifier}?\\p{Variation_Selector}?)*|.`,
        `gu`
      )),
      (PA = D(function (e, t) {
        return A(`svg`, { ...e, ref: t, children: e.children });
      })),
      (FA = I.create(PA)),
      (IA = D(function ({ viewBoxScale: e, viewBox: t, children: n, ...r }, i) {
        return A(FA, {
          ...r,
          ref: i,
          viewBox: t,
          children: A(I.foreignObject, {
            width: `100%`,
            height: `100%`,
            className: `framer-fit-text`,
            transform: `scale(${e})`,
            style: { overflow: `visible`, transformOrigin: `center center` },
            children: n,
          }),
        });
      })),
      (LA = []),
      (RA = `RichTextContainer`),
      (zA = D(function (e, t) {
        let {
            __fromCanvasComponent: n = !1,
            _forwardedOverrideId: r,
            _forwardedOverrides: i,
            _usesDOMRect: a,
            anchorLinkOffsetY: o,
            as: s,
            bottom: c,
            center: u,
            children: f,
            environment: p = J.current,
            fonts: m = LA,
            height: h,
            isEditable: g = !1,
            left: _,
            name: v,
            opacity: y,
            positionSticky: b,
            positionStickyBottom: x,
            positionStickyLeft: S,
            positionStickyRight: C,
            positionStickyTop: w,
            right: T,
            rotation: E = 0,
            style: D,
            _initialStyle: O,
            stylesPresetsClassNames: k,
            text: j,
            top: M,
            verticalAlignment: ee = `top`,
            visible: P = !0,
            width: F,
            withExternalLayout: te = !1,
            viewBox: ne,
            viewBoxScale: re = 1,
            effect: I,
            ...ie
          } = e,
          ae = os(),
          oe = p(),
          se = oe === J.canvas,
          ce = se || oe === J.export,
          le = l(JC),
          ue = Rs(e),
          de = N(null),
          fe = t ?? de;
        (Ws(e, fe), B_(m, n, fe));
        let pe = Y_(I, fe),
          me = d(() => {
            if (f) return nv(f, k, j, o, void 0, pe.getTokenizer());
          }, [f, k, j, o, pe]);
        if (!P) return null;
        let L = { opacity: g && se ? 0 : y },
          he = z_(ee);
        he !== NC.justifyContent && (L.justifyContent = he);
        let ge = {},
          _e = J.hasRestrictions(),
          ve = rs(e, ae || 0, !1),
          ye = a && (F === `auto` || h === `auto`),
          be = !!e.transformTemplate || !ve || !_e || n || ye,
          xe = be ? (e.transformTemplate ?? Ls(u)) : void 0;
        (te ||
          (ve && _e && !ye
            ? ((ge.x = ve.x + (rt(D?.x) ? D.x : 0)),
              (ge.y = ve.y + (rt(D?.y) ? D.y : 0)),
              (ge.left = 0),
              (ge.top = 0),
              (L.rotate = vx.getNumber(E)),
              (L.width = ve.width),
              (L.minWidth = ve.width),
              (L.height = ve.height))
            : ((L.left = _),
              (L.right = T),
              (L.top = M),
              (L.bottom = c),
              (L.width = F),
              (L.height = h),
              (L.rotate = E)),
          b
            ? (!ce || le) &&
              ((L.position = `sticky`),
              (L.willChange = `transform`),
              (L.top = w),
              (L.right = C),
              (L.bottom = x),
              (L.left = S))
            : se && (e.positionFixed || e.positionAbsolute) && (L.position = `absolute`)),
          kl(e, L),
          El(e, L),
          Object.assign(L, O, D, ge),
          ue && (ie.layout = `preserve-aspect`));
        let Se = ms(e.as),
          Ce = ie[`data-framer-name`] ?? v,
          we = P_(OS(ie)),
          Te = Ps(be ? u : void 0, D);
        return z(e.viewBox)
          ? e.as === void 0
            ? A(IA, {
                ...we,
                ...Te,
                ref: fe,
                style: L,
                layoutId: ue,
                viewBox: ne,
                viewBoxScale: re,
                transformTemplate: xe,
                "data-framer-name": Ce,
                "data-framer-component-type": RA,
                children: me,
              })
            : A(Se, {
                ...we,
                ...Te,
                ref: fe,
                style: L,
                layoutId: ue,
                transformTemplate: xe,
                "data-framer-name": Ce,
                "data-framer-component-type": RA,
                children: A(IA, {
                  viewBox: ne,
                  viewBoxScale: re,
                  style: { width: `100%`, height: `100%` },
                  children: me,
                }),
              })
          : A(Se, {
              ...we,
              ...Te,
              ref: fe,
              style: L,
              layoutId: ue,
              transformTemplate: xe,
              "data-framer-name": Ce,
              "data-framer-component-type": RA,
              children: me,
            });
      })),
      (BA = Ms(
        D(function ({ children: e, html: t, htmlFromDesign: n, ...r }, i) {
          let a = t || e || n;
          if (z(a)) {
            !r.stylesPresetsClassName &&
              B(r.stylesPresetsClassNames) &&
              (r.stylesPresetsClassName = Object.values(r.stylesPresetsClassNames).join(` `));
            let e = { [z(t) ? `html` : `htmlFromDesign`]: a };
            return A(jA, { ...r, ...e, ref: i });
          }
          if (!r.stylesPresetsClassNames && z(r.stylesPresetsClassName)) {
            let [e, t, n, i, a] = r.stylesPresetsClassName.split(` `);
            e === void 0 || t === void 0 || n === void 0 || i === void 0 || a === void 0
              ? console.warn(
                  `Encountered invalid stylesPresetsClassNames: ${r.stylesPresetsClassNames}`
                )
              : (r.stylesPresetsClassNames = { h1: e, h2: t, h3: n, p: i, a });
          }
          return A(zA, { ...r, ref: i, children: S(a) ? a : void 0 });
        })
      )),
      (VA = `framer/asset-reference,`),
      (HA = ({
        id: e,
        path: t,
        transform: n,
        repeat: r,
        width: i,
        height: a,
        offsetX: o,
        offsetY: s,
      }) => {
        let c = hv(t);
        return A(`pattern`, {
          id: e,
          width: r ? i : `100%`,
          height: r ? a : `100%`,
          patternContentUnits: r ? void 0 : `objectBoundingBox`,
          patternUnits: r ? `userSpaceOnUse` : void 0,
          x: r ? o : void 0,
          y: r ? s : void 0,
          children: A(
            `image`,
            {
              width: r ? i : 1,
              height: r ? a : 1,
              href: c,
              preserveAspectRatio: `none`,
              transform: r ? void 0 : n,
              x: r ? 0 : void 0,
              y: r ? 0 : void 0,
            },
            c
          ),
        });
      }),
      (UA = Ln()),
      (WA = class {
        constructor(e, t, n, r, i = 0) {
          ((this.id = e),
            (this.svg = t),
            (this.innerHTML = n),
            (this.viewBox = r),
            (this.count = i));
        }
        id;
        svg;
        innerHTML;
        viewBox;
        count;
      }),
      (GA = `position: absolute; overflow: hidden; bottom: 0; left: 0; width: 0; height: 0; z-index: 0; contain: strict`),
      (KA = class {
        entries = new Map();
        vectorSetItems = new Map();
        debugGetEntries() {
          return this.entries;
        }
        subscribe(e, t, n, r) {
          if (!e || e === ``) return ``;
          let i = this.entries.get(e);
          if (!i) {
            n ||= `svg${String(nw(e))}_${String(e.length)}`;
            let a = e,
              o,
              s = _v(e);
            (s &&
              (t && vv(s, n),
              (s.id = n),
              (o = Cv(s)),
              s.removeAttribute(`xmlns`),
              s.removeAttribute(`xlink`),
              s.removeAttribute(`xmlns:xlink`),
              (a = s.outerHTML)),
              (i = this.createDOMElementFor(a, n, o, r)),
              this.entries.set(e, i));
          }
          return ((i.count += 1), i.innerHTML);
        }
        getViewBox(e) {
          if (!(!e || e === ``)) return this.entries.get(e)?.viewBox;
        }
        unsubscribe(e) {
          if (!e || e === ``) return;
          let t = this.entries.get(e);
          t && (--t.count, !(t.count > 0) && setTimeout(() => this.maybeRemoveEntry(e), 5e3));
        }
        maybeRemoveEntry(e) {
          let t = this.entries.get(e);
          t && (t.count > 0 || (this.entries.delete(e), this.removeDOMElement(t)));
        }
        removeDOMElement(e) {
          UA && document?.getElementById(e.id)?.remove();
        }
        getOrCreateTemplateContainer() {
          let e = document.getElementById(`svg-templates`);
          if (e) return e;
          let t = document.createElement(`div`);
          return (
            (t.id = `svg-templates`),
            (t.ariaHidden = `true`),
            (t.style.cssText = GA),
            document.body.appendChild(t),
            t
          );
        }
        maybeAppendTemplate(e, t) {
          if (document.getElementById(e)) return;
          let n = document.createElement(`div`);
          n.innerHTML = t;
          let r = n.firstElementChild;
          r && ((r.id = e), this.getOrCreateTemplateContainer().appendChild(r));
        }
        createDOMElementFor(e, t, n, r) {
          UA && this.maybeAppendTemplate(t, e);
          let i = n ? `0 0 ${n.width} ${n.height}` : void 0,
            a = i ? ` viewBox="${i}"` : ``;
          return new WA(
            t,
            e,
            `<svg style="width:100%;height:100%;${r ? `overflow: visible;` : ``}"${a}><use href="#${t}"/></svg>`,
            i
          );
        }
        template(e, t) {
          return (
            this.vectorSetItems.get(e) ||
              (this.vectorSetItems.set(e, { svg: t, count: 0 }), !UA) ||
              this.maybeAppendTemplate(e, t),
            `#${e}`
          );
        }
        subscribeToTemplate(e) {
          let t = this.vectorSetItems.get(e);
          if (t)
            return (
              t.count++,
              () => {
                let t = this.vectorSetItems.get(e);
                t &&
                  (t.count--,
                  !(t.count > 0) &&
                    setTimeout(() => {
                      this.vectorSetItems.get(e)?.count ||
                        (this.vectorSetItems.delete(e),
                        UA && document?.getElementById(e)?.remove());
                    }, 5e3));
              }
            );
        }
        clear() {
          this.entries.clear();
        }
        generateTemplates() {
          let e = [];
          return (
            e.push(`<div id="svg-templates" style="${GA}" aria-hidden="true">`),
            this.entries.forEach((t) => e.push(t.svg)),
            this.vectorSetItems.forEach((t, n) => {
              let r = t.svg;
              e.push(r.includes(`id="${n}"`) ? r : r.replace(/^<svg/u, `<svg id="${n}"`));
            }),
            e.push(`</div>`),
            e.join(`
`)
          );
        }
      }),
      (qA = new KA()),
      (JA = {
        cm: 96 / 2.54,
        mm: 96 / 2.54 / 10,
        Q: 96 / 2.54 / 40,
        in: 96,
        pc: 96 / 6,
        pt: 96 / 72,
        px: 1,
        em: 16,
        ex: 8,
        ch: 8,
        rem: 16,
      }),
      (YA = D(function (e, t) {
        let n = os(),
          r = Rs(e),
          i = f.useRef(null),
          a = t ?? i,
          o = sA();
        return (
          Ws(e, i),
          A(ZA, { ...e, innerRef: a, parentSize: n, layoutId: r, providedWindow: o })
        );
      })),
      (XA = 5e4),
      (ZA = class e extends tw {
        static supportsConstraints = !0;
        static defaultSVGProps = {
          left: void 0,
          right: void 0,
          top: void 0,
          bottom: void 0,
          style: void 0,
          _constraints: { enabled: !0, aspectRatio: null },
          parentSize: 0,
          rotation: 0,
          visible: !0,
          svg: ``,
          shadows: [],
        };
        static defaultProps = { ...tw.defaultProps, ...e.defaultSVGProps };
        static frame(e) {
          return rs(e, e.parentSize || 0);
        }
        container = f.createRef();
        svgElement = null;
        setSVGElement = (e) => {
          ((this.svgElement = e), this.setLayerElement(e));
        };
        previouslyRenderedSVG = ``;
        get frame() {
          return rs(this.props, this.props.parentSize || 0);
        }
        unmountedSVG = ``;
        componentDidMount() {
          if (this.unmountedSVG) {
            let { svgContentId: e } = this.props,
              t = e ? `svg${e}` : null;
            (qA.subscribe(this.unmountedSVG, !e, t),
              (this.previouslyRenderedSVG = this.unmountedSVG));
          }
          this.props.svgContentId || Dv(this.container, this.props);
        }
        componentWillUnmount() {
          (qA.unsubscribe(this.previouslyRenderedSVG),
            (this.unmountedSVG = this.previouslyRenderedSVG),
            (this.previouslyRenderedSVG = ``));
        }
        componentDidUpdate(e) {
          if ((super.componentDidUpdate(e), this.props.svgContentId)) return;
          let { fill: t } = this.props;
          (US.isImageObject(t) &&
            US.isImageObject(e.fill) &&
            t.src !== e.fill.src &&
            Ys(this.svgElement, `fill`, null, !1),
            Dv(this.container, this.props));
        }
        collectLayout(e, t) {
          if (this.props.withExternalLayout) {
            ((t.width = `100%`), (t.height = `100%`), (t.aspectRatio = `inherit`));
            return;
          }
          let n = this.frame,
            {
              rotation: r,
              intrinsicWidth: i,
              intrinsicHeight: a,
              width: o,
              height: s,
            } = this.props,
            c = vx.getNumber(r);
          if (
            ((e.opacity = U(this.props.opacity) ? this.props.opacity : 1), J.hasRestrictions() && n)
          ) {
            (Object.assign(e, {
              transform: `translate(${n.x}px, ${n.y}px) rotate(${c.toFixed(4)}deg)`,
              width: `${n.width}px`,
              height: `${n.height}px`,
            }),
              es(this.props) && (e.position = `absolute`));
            let r = n.width / (i || 1),
              o = n.height / (a || 1);
            t.transformOrigin = `top left`;
            let { zoom: s, target: l } = uS;
            if (l === J.export) {
              let e = s > 1 ? s : 1;
              ((t.transform = `scale(${r * e}, ${o * e})`), (t.zoom = 1 / e));
            } else t.transform = `scale(${r}, ${o})`;
            i && a && ((t.width = i), (t.height = a));
            return;
          }
          let { left: l, right: u, top: d, bottom: f } = this.props;
          (Object.assign(e, {
            left: l,
            right: u,
            top: d,
            bottom: f,
            width: o,
            height: s,
            rotate: c,
          }),
            Object.assign(t, { left: 0, top: 0, bottom: 0, right: 0, position: `absolute` }));
        }
        render() {
          let {
            id: e,
            visible: t,
            style: n,
            fill: r,
            svg: i,
            intrinsicHeight: a,
            intrinsicWidth: o,
            title: s,
            description: c,
            layoutId: l,
            className: u,
            variants: d,
            withExternalLayout: f,
            innerRef: p,
            svgContentId: m,
            height: h,
            opacity: g,
            width: _,
            requiresOverflowVisible: v,
            ...y
          } = this.props;
          if (!f && (!t || !e)) return null;
          let b = e ?? l ?? `svg`,
            x = this.frame,
            S = x || { width: o || 100, height: a || 100 },
            C = { ...n, imageRendering: `pixelated`, flexShrink: 0 },
            w = {};
          (this.collectLayout(C, w),
            wl(this.props, C),
            kl(this.props, C),
            tw.applyWillChange(this.props, C, !1));
          let T = null;
          if (typeof r == `string` || q.isColorObject(r)) {
            let e = q.isColorObject(r) ? r.initialValue || q.toRgbString(r) : r;
            ((C.fill = e), (C.color = e));
          } else if (lw.isLinearGradient(r)) {
            let t = r,
              n = `${encodeURI(e || ``)}g${lw.hash(t)}`;
            C.fill = `url(#${n})`;
            let { stops: i, x1: a, x2: o, y1: s, y2: c } = sv(t, b);
            T = A(`svg`, {
              ref: this.setSVGElement,
              width: `100%`,
              height: `100%`,
              style: { position: `absolute` },
              role: `presentation`,
              children: A(`linearGradient`, {
                id: n,
                x1: a,
                x2: o,
                y1: s,
                y2: c,
                children: i.map((e, t) =>
                  A(`stop`, { offset: e.position, stopColor: e.color, stopOpacity: e.alpha }, t)
                ),
              }),
            });
          } else if (dw.isRadialGradient(r)) {
            let t = r,
              n = `${encodeURI(e || ``)}g${dw.hash(t)}`;
            C.fill = `url(#${n})`;
            let i = cv(t, b);
            T = A(`svg`, {
              ref: this.setSVGElement,
              width: `100%`,
              height: `100%`,
              style: { position: `absolute` },
              role: `presentation`,
              children: A(`radialGradient`, {
                id: n,
                cy: t.centerAnchorY,
                cx: t.centerAnchorX,
                r: t.widthFactor,
                children: i.stops.map((e, t) =>
                  A(`stop`, { offset: e.position, stopColor: e.color, stopOpacity: e.alpha }, t)
                ),
              }),
            });
          } else if (US.isImageObject(r)) {
            let e = pv(r, S, b);
            e &&
              ((C.fill = `url(#${e.id})`),
              (T = A(`svg`, {
                ref: this.setSVGElement,
                width: `100%`,
                height: `100%`,
                style: { position: `absolute` },
                role: `presentation`,
                children: A(`defs`, { children: A(HA, { ...e }) }),
              })));
          }
          let D = { "data-framer-component-type": `SVG` },
            O = !x;
          Object.assign(D, Ps(O ? this.props.center : void 0, this.props.style));
          let k =
              !v &&
              !T &&
              !C.fill &&
              !C.background &&
              !C.backgroundImage &&
              i.length < XA &&
              !wv(i) &&
              !Tv(i),
            M = null;
          if (k)
            ((C.backgroundSize = `100% 100%`),
              (C.backgroundImage = pt(i)),
              qA.unsubscribe(this.previouslyRenderedSVG),
              (this.previouslyRenderedSVG = ``));
          else {
            let e = m ? `svg${m}` : null,
              t = qA.subscribe(i, !m, e, v);
            (qA.unsubscribe(this.previouslyRenderedSVG),
              (this.previouslyRenderedSVG = i),
              Ev(C) && (C.overflow = `hidden`),
              (M = j(E, {
                children: [
                  T,
                  A(
                    `div`,
                    {
                      className: `svgContainer`,
                      style: w,
                      ref: this.container,
                      dangerouslySetInnerHTML: { __html: t },
                    },
                    US.isImageObject(r) ? r.src : ``
                  ),
                ],
              })));
          }
          let N = ms(this.props.as),
            { href: ee, target: P, rel: F, onClick: te, onTap: ne } = this.props,
            re = s || c;
          return A(N, {
            ...D,
            ...P_(OS(y)),
            layoutId: l,
            transformTemplate: O ? Ls(this.props.center) : void 0,
            id: e,
            ref: p,
            style: C,
            className: u,
            variants: d,
            tabIndex: this.props.tabIndex,
            role: re ? `img` : void 0,
            "aria-label": s,
            "aria-description": c,
            "aria-hidden": re ? void 0 : `true`,
            onTap: ne,
            onClick: te,
            href: ee,
            target: P,
            rel: F,
            children: M,
          });
        }
      }),
      (QA = Ms(YA)),
      ($A = 1e3),
      (ej = `Variable`),
      (tj = `explicitInter`),
      (De.prototype.addChild = function ({ transformer: e = (e) => e }) {
        let t = me(e(this.get()));
        return (this.onChange((n) => t.set(e(n))), t);
      }));
  });
//! Credit to Astro | MIT License
/**
 * @license Emotion v11.0.0
 * MIT License
 *
 * Copyright (c) Emotion team and other contributors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
/*! Bundled license information:

react-is/cjs/react-is.production.min.js:
(** @license React v16.13.1
* react-is.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*)
*/
export {
  Yi as $,
  cE as A,
  Wh as At,
  Kv as B,
  Wl as Bt,
  VE as C,
  td as Ct,
  QD as D,
  ua as Dt,
  J as E,
  ar as Et,
  eo as F,
  aC as Ft,
  iC as G,
  hT as H,
  aA as Ht,
  KC as I,
  Tg as It,
  Nv as J,
  Mv as K,
  sC as L,
  TA as Lt,
  jv as M,
  Ft as Mt,
  xl as N,
  gv as Nt,
  BA as O,
  Ml as Ot,
  xS as P,
  wg as Pt,
  Gy as Q,
  jl as R,
  UT as Rt,
  im as S,
  eg as St,
  Dk as T,
  or as Tt,
  _T as U,
  gb as Ut,
  vT as V,
  Hv as Vt,
  gT as W,
  Sl as X,
  Av as Y,
  Kh as Z,
  LE as _,
  gi as _t,
  vu as a,
  xE as at,
  fx as b,
  Lt as bt,
  Gw as c,
  Ak as ct,
  Vd as d,
  Uv as dt,
  _t as et,
  xD as f,
  Ud as ft,
  CA as g,
  Xh as gt,
  RE as h,
  Ii as ht,
  yu as i,
  Bi as it,
  Ov as j,
  Ut as jt,
  QA as k,
  cg as kt,
  eT as l,
  ig as lt,
  oT as m,
  qA as mt,
  Kd as n,
  bt as nt,
  KT as o,
  lo as ot,
  yA as p,
  XT as pt,
  Pv as q,
  q as r,
  cy as rt,
  sE as s,
  la as st,
  Hd as t,
  nj as tt,
  vo as u,
  Wv as ut,
  _y as v,
  bu as vt,
  dT as w,
  ug as wt,
  mr as x,
  Qu as xt,
  nD as y,
  Wt as yt,
  IS as z,
  f_ as zt,
};
//# sourceMappingURL=framer.BcVUB2lh.mjs.map
