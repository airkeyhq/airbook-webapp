import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  D as t,
  E as n,
  F as r,
  H as i,
  L as a,
  N as o,
  O as s,
  P as c,
  U as l,
  V as u,
  b as d,
  c as f,
  d as p,
  f as m,
  h,
  j as g,
  k as _,
  l as v,
  m as y,
  p as b,
  s as x,
  u as S,
  v as C,
  x as w,
  z as T,
} from "./react.ciJ6zqF6.mjs";
function E(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function D(e, t) {
  let n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
function ee([...e], t, n) {
  let r = t < 0 ? e.length + t : t;
  if (r >= 0 && r < e.length) {
    let r = n < 0 ? e.length + n : n,
      [i] = e.splice(t, 1);
    e.splice(r, 0, i);
  }
  return e;
}
function te(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
function ne(e, t, n, r) {
  return e === t && n === r
    ? P
    : (i) => {
        let a = 0,
          o = 1,
          s = i;
        for (let t = 0; ; t++) {
          (s >= a && s <= o) || (s = (a + o) / 2);
          let r = Ps(s, e, n) - i;
          if (r * r < 1e-28 || t === 40) break;
          (r > 0 ? (o = s) : (a = s), (s -= (r * 1e-7) / (Ps(s + 1e-7, e, n) - i - r)));
        }
        return Ps(s, t, r);
      };
}
function re(e, t) {
  return qs(e) ? e[Ns(0, e.length, t)] : e;
}
function ie() {
  Qs = void 0;
}
function ae(e) {
  return typeof e == `string` && e.split(`/*`)[0].includes(`var(--`);
}
function oe(e) {
  return e == null;
}
function se(e) {
  let t = ``,
    n = ``,
    r = ``,
    i = ``;
  return (
    e.length > 5
      ? ((t = e.substring(1, 3)),
        (n = e.substring(3, 5)),
        (r = e.substring(5, 7)),
        (i = e.substring(7, 9)))
      : ((t = e.substring(1, 2)),
        (n = e.substring(2, 3)),
        (r = e.substring(3, 4)),
        (i = e.substring(4, 5)),
        (t += t),
        (n += n),
        (r += r),
        (i += i)),
    {
      red: parseInt(t, 16),
      green: parseInt(n, 16),
      blue: parseInt(r, 16),
      alpha: i ? parseInt(i, 16) / 255 : 1,
    }
  );
}
function ce(e) {
  return isNaN(e) && typeof e == `string` && (Cc.test(e) || wc.test(e));
}
function le(e) {
  let t = e.toString();
  return Cc.test(t) || wc.test(t);
}
function ue(e) {
  let t = e.toString(),
    n = [],
    r = { color: [], number: [], var: [] },
    i = [],
    a = 0;
  return {
    values: n,
    split: t
      .replace(
        Ac,
        (e) => (
          H.test(e)
            ? (r.color.push(a), i.push(Ec), n.push(H.parse(e)))
            : e.startsWith(Oc)
              ? (r.var.push(a), i.push(Dc), n.push(e))
              : (r.number.push(a), i.push(Tc), n.push(parseFloat(e))),
          ++a,
          kc
        )
      )
      .split(kc),
    indexes: r,
    types: i,
  };
}
function de(e) {
  return ue(e).values;
}
function fe({ split: e, types: t }) {
  let n = e.length;
  return (r) => {
    let i = ``;
    for (let a = 0; a < n; a++)
      if (((i += e[a]), r[a] !== void 0)) {
        let e = t[a];
        e === Tc ? (i += sc(r[a])) : e === Ec ? (i += H.transform(r[a])) : (i += r[a]);
      }
    return i;
  };
}
function pe(e) {
  return fe(ue(e));
}
function me(e) {
  let t = ue(e);
  return fe(t)(t.values.map((e, n) => Mc(e, t.split[n])));
}
function he(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && --n,
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function ge({ hue: e, saturation: t, lightness: n, alpha: r }) {
  ((e /= 360), (t /= 100), (n /= 100));
  let i = 0,
    a = 0,
    o = 0;
  if (!t) i = a = o = n;
  else {
    let r = n < 0.5 ? n * (1 + t) : n + t - n * t,
      s = 2 * n - r;
    ((i = he(s, r, e + 1 / 3)), (a = he(s, r, e)), (o = he(s, r, e - 1 / 3)));
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(a * 255),
    blue: Math.round(o * 255),
    alpha: r,
  };
}
function _e(e, t) {
  return (n) => (n > 0 ? t : e);
}
function ve(e) {
  let t = Fc(e);
  if (!t) return (`${e}`, !1);
  let n = t.parse(e);
  return (t === xc && (n = ge(n)), n);
}
function ye(e, t) {
  return Lc.has(e) ? (n) => (n <= 0 ? e : t) : (n) => (n >= 1 ? t : e);
}
function be(e, t) {
  return (n) => W(e, t, n);
}
function xe(e) {
  return typeof e == `number`
    ? be
    : typeof e == `string`
      ? nc(e)
        ? _e
        : H.test(e)
          ? Ic
          : Rc
      : Array.isArray(e)
        ? Se
        : typeof e == `object`
          ? H.test(e)
            ? Ic
            : Ce
          : _e;
}
function Se(e, t) {
  let n = [...e],
    r = n.length,
    i = e.map((e, n) => xe(e)(e, t[n]));
  return (e) => {
    for (let t = 0; t < r; t++) n[t] = i[t](e);
    return n;
  };
}
function Ce(e, t) {
  let n = { ...e, ...t },
    r = {};
  for (let i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = xe(e[i])(e[i], t[i]));
  return (e) => {
    for (let t in r) n[t] = r[t](e);
    return n;
  };
}
function we(e, t) {
  let n = [],
    r = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < t.values.length; i++) {
    let a = t.types[i],
      o = e.indexes[a][r[a]];
    ((n[i] = e.values[o] ?? 0), r[a]++);
  }
  return n;
}
function Te(e, t) {
  let n = zc.exec(e);
  if (!n) return;
  let r = zc.exec(t);
  if (!r || n[2] !== r[2]) return;
  let i = n[2],
    a = parseFloat(n[1]),
    o = parseFloat(r[1]);
  return (e) => sc(W(a, o, e)) + i;
}
function Ee(e, t, n) {
  if (typeof e == `number` && typeof t == `number` && typeof n == `number`) return W(e, t, n);
  if (typeof e == `string` && typeof t == `string`) {
    let n = Te(e, t);
    if (n) return n;
  }
  return xe(e)(e, t);
}
function De(e) {
  let t = new Set(),
    n = new Set(),
    r = !1,
    i = !1,
    a = new Set(),
    o = { delta: 0, timestamp: 0, isProcessing: !1 };
  function s(t) {
    (a.has(t) && (n.add(t), e()), t(o));
  }
  let c = {
    schedule: (e, i = !1, o = !1) => {
      let s = o && r ? t : n;
      return (i && a.add(e), s.add(e), e);
    },
    cancel: (e) => {
      (n.delete(e), a.delete(e));
    },
    process: (e) => {
      if (((o = e), r)) {
        i = !0;
        return;
      }
      r = !0;
      let a = t;
      ((t = n), (n = a), t.forEach(s), t.clear(), (r = !1), i && ((i = !1), c.process(e)));
    },
  };
  return c;
}
function Oe(e, t, n = { delta: 0, timestamp: 0, isProcessing: !1 }) {
  let r = !1,
    i = !0,
    a = () => (r = !0),
    o = Bc.reduce((e, t) => ((e[t] = De(a)), e), {}),
    {
      setup: s,
      read: c,
      resolveKeyframes: l,
      preUpdate: u,
      update: d,
      preRender: f,
      render: p,
      postRender: m,
    } = o,
    h = () => {
      let a = N.useManualTiming,
        o = a ? n.timestamp : performance.now();
      ((r = !1),
        a || (n.delta = i ? 1e3 / 60 : Math.max(Math.min(o - n.timestamp, Vc), 1)),
        (n.timestamp = o),
        (n.isProcessing = !0),
        s.process(n),
        c.process(n),
        l.process(n),
        u.process(n),
        d.process(n),
        f.process(n),
        p.process(n),
        m.process(n),
        (n.isProcessing = !1),
        r && t && ((i = !1), e(h)));
    },
    g = () => {
      ((r = !0), (i = !0), n.isProcessing || e(h));
    };
  return {
    schedule: Bc.reduce((e, t) => {
      let n = o[t];
      return ((e[t] = (e, t = !1, i = !1) => (r || g(), n.schedule(e, t, i))), e);
    }, {}),
    cancel: (e) => {
      for (let t = 0; t < Bc.length; t++) o[Bc[t]].cancel(e);
    },
    state: n,
    steps: o,
  };
}
function ke(e, t = 50, n = Wc, r) {
  let i = 0,
    a = e.next(i);
  for (r?.push(a.value); !a.done && i < n;) ((i += t), (a = e.next(i)), r?.push(a.value));
  return i >= n ? 1 / 0 : i;
}
function Ae(e, t = 100, n) {
  let { keyframes: r, velocity: i } = e,
    a = r && r[r.length - 1] - r[0],
    o = n({ ...e, velocity: i && a ? (i * t) / a : i, keyframes: [0, t] }),
    s = Math.min(ke(o), Wc);
  return { type: `keyframes`, ease: (e) => o.next(s * e).value / t, duration: L(s) };
}
function je(e, t) {
  if (!(e > 1)) return 1;
  let n = Math.sqrt(e * e - 1),
    r = e - n,
    i = e + n,
    a = 2 * n * Math.exp(-t) * (1 + t);
  return (
    Ne(
      (e) => i * Math.exp(-r * e) - r * Math.exp(-i * e) - a,
      (e) => Math.exp(-i * e) - Math.exp(-r * e),
      t
    ) / t
  );
}
function Me(e, t) {
  return e * Math.sqrt(1 - t * t);
}
function Ne(e, t, n) {
  let r = n;
  for (let n = 1; n < Kc; n++) r -= e(r) / t(r);
  return r;
}
function Pe({ duration: e = q.duration, bounce: t = q.bounce }) {
  let n, r;
  q.maxDuration;
  let i = Gc(t);
  ((e = M(q.minDuration, q.maxDuration, L(e))),
    i < 1
      ? ((n = (t) => {
          let n = t * i,
            r = n * e,
            a = Me(t, i),
            o = Math.exp(-r);
          return qc - (n / a) * o;
        }),
        (r = (t) => {
          let r = t * i * e,
            a = i * i * t * t * e,
            o = Math.exp(-r),
            s = Me(t * t, i);
          return ((-n(t) + qc > 0 ? -1 : 1) * -a * o) / s;
        }))
      : ((n = (t) => {
          let n = Math.exp(-t * e),
            r = t * e + 1;
          return -qc + n * r;
        }),
        (r = (t) => Math.exp(-t * e) * (-t * (e * e)))));
  let a = 5 / e,
    o = Ne(n, r, a),
    s = o * je(i, o * e),
    c = s * s;
  return { stiffness: c, damping: i * 2 * Math.sqrt(c), duration: I(e) };
}
function Fe(e, t) {
  if (Jc(e, t)) return e;
}
function Ie(e) {
  let t = Fe(e.stiffness),
    n = Fe(e.damping, !0),
    r = Fe(e.mass),
    i = {
      ...e,
      stiffness: t ?? q.stiffness,
      damping: n ?? q.damping,
      mass: r ?? q.mass,
      isResolvedFromDuration: !1,
      isTimeDefined: (t ?? n ?? r) === void 0 && (e.duration !== void 0 || e.bounce !== void 0),
    };
  if (i.isTimeDefined) {
    if (e.visualDuration) {
      let t = Gc(e.bounce || 0),
        n = ((2 * Math.PI) / (e.visualDuration * 1.2)) * je(t, (2 * Math.PI) / 1.2);
      ((i.stiffness = n * n), (i.damping = 2 * t * Math.sqrt(i.stiffness)));
    } else (Object.assign(i, Pe(i)), (i.isResolvedFromDuration = !0));
    (!Jc(i.stiffness) || !Jc(i.damping, !0)) &&
      ((i.stiffness = q.stiffness), (i.damping = q.damping));
  }
  return i;
}
function Le(e = q.visualDuration, t = q.bounce) {
  let n = typeof e == `object` ? e : { visualDuration: e, keyframes: [0, 1], bounce: t },
    r = n.keyframes[0],
    i = n.keyframes[n.keyframes.length - 1],
    a = { done: !1, value: r },
    {
      stiffness: o,
      damping: s,
      mass: c,
      duration: l,
      isResolvedFromDuration: u,
      isTimeDefined: d,
    } = Ie({ ...n }),
    f = (e) => (d ? 0 : -L(e)),
    p = s / (2 * Math.sqrt(o * c)),
    m = L(Math.sqrt(o / c)),
    h = p * m,
    g = { target: i, delta: i - r, velocity: f(n.velocity || 0) || 0, restSpeed: 0, restDelta: 0 },
    _ = () => {
      let e = Math.abs(g.delta) < 5;
      ((g.restSpeed = n.restSpeed || (e ? q.restSpeed.granular : q.restSpeed.default)),
        (g.restDelta = n.restDelta || (e ? q.restDelta.granular : q.restDelta.default)));
    };
  _();
  let v, y, b;
  if (p < 1) {
    let e = Me(m, p),
      t = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
    b = () => {
      ((t.A = (g.velocity + h * g.delta) / e),
        (t.sinC = h * t.A + g.delta * e),
        (t.cosC = h * g.delta - t.A * e));
    };
    let n = (n) => {
      n !== t.t &&
        ((t.t = n),
        (t.env = Math.exp(-h * n)),
        (t.sin = Math.sin(e * n)),
        (t.cos = Math.cos(e * n)));
    };
    ((v = (e) => (n(e), g.target - t.env * (t.A * t.sin + g.delta * t.cos))),
      (y = (e) => (n(e), t.env * (t.sinC * t.sin + t.cosC * t.cos))));
  } else if (p === 1) {
    v = (e) => g.target - Math.exp(-m * e) * (g.delta + (g.velocity + m * g.delta) * e);
    let e = { C: 0 };
    ((b = () => {
      e.C = g.velocity + m * g.delta;
    }),
      (y = (t) => Math.exp(-m * t) * (m * e.C * t - g.velocity)));
  } else {
    let e = m * Math.sqrt(p * p - 1),
      t = h - e,
      n = h + e,
      r = d ? 1 / 0 : 300 / e,
      i = (e, t) => Math.exp(t > r ? -e * r - h * (t - r) : -e * t),
      a = { S: 0, F: 0 };
    ((b = () => {
      let t = (g.velocity + h * g.delta) / e;
      ((a.S = (g.delta + t) / 2), (a.F = (g.delta - t) / 2));
    }),
      (v = (e) => g.target - a.S * i(t, e) - a.F * i(n, e)),
      (y = (e) => t * a.S * i(t, e) + n * a.F * i(n, e)));
  }
  b();
  let x = (u && l) || null,
    S = {
      calculatedDuration: x,
      retarget: (e, t) => {
        ((g.target = e[e.length - 1]),
          (g.delta = g.target - e[0]),
          (g.velocity = f(t)),
          (n.restSpeed && n.restDelta) || _(),
          (S.calculatedDuration = x),
          (a.done = !1),
          b());
      },
      velocity: (e) => I(y(e)),
      next: (e) => {
        let t = v(e);
        if (u) a.done = e >= l;
        else {
          let n = I(y(e));
          a.done = Math.abs(n) <= g.restSpeed && Math.abs(g.target - t) <= g.restDelta;
        }
        return ((a.value = a.done ? g.target : t), a);
      },
      toString: () => {
        let e = Math.min(ke(S), Wc),
          t = Uc((t) => S.next(e * t).value, e, 30);
        return e + `ms ` + t;
      },
      toTransition: () => {},
    };
  return S;
}
function Re({
  keyframes: e,
  velocity: t = 0,
  power: n = 0.8,
  timeConstant: r = 325,
  bounceDamping: i = 10,
  bounceStiffness: a = 500,
  modifyTarget: o,
  min: s,
  max: c,
  restDelta: l = 0.5,
  restSpeed: u,
}) {
  let d = e[0],
    f = { done: !1, value: d },
    p = (e) => e < s || e > c,
    m = (e) => (s === void 0 ? c : c === void 0 || Math.abs(s - e) < Math.abs(c - e) ? s : c),
    h = n * t,
    g = d + h,
    _ = o === void 0 ? g : o(g);
  _ !== g && (h = _ - d);
  let v = (e) => -h * Math.exp(-e / r),
    y = (e) => {
      let t = v(e);
      ((f.done = Math.abs(t) <= l), (f.value = f.done ? _ : _ + t));
    },
    b,
    x,
    S = (e) => {
      p(f.value) &&
        ((b = e),
        (x = Le({
          keyframes: [f.value, m(f.value)],
          velocity: (-v(e) / r) * 1e3,
          damping: i,
          stiffness: a,
          restDelta: l,
          restSpeed: u,
        })));
    };
  return (
    S(0),
    {
      calculatedDuration: null,
      next: (e) => {
        let t = !1;
        return (
          !x && b === void 0 && ((t = !0), y(e), S(e)),
          b !== void 0 && e >= b ? x.next(e - b) : (!t && y(e), f)
        );
      },
    }
  );
}
function ze(e, t, n) {
  let r = [],
    i = n || N.mix || Ee,
    a = e.length - 1;
  for (let n = 0; n < a; n++) {
    let a = i(e[n], e[n + 1]);
    (t && (a = As(Array.isArray(t) ? t[n] || P : t, a)), r.push(a));
  }
  return r;
}
function Be(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
  let a = e.length;
  if ((t.length, a === 1)) return () => t[0];
  if (a === 2 && t[0] === t[1]) return () => t[1];
  let o = e[0] === e[1];
  e[0] > e[a - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
  let s = ze(t, r, i),
    c = s.length,
    l = (n) => {
      if (o && n < e[0]) return t[0];
      let r = 0;
      if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
      let i = F(e[r], e[r + 1], n);
      return s[r](i);
    };
  return n ? (t) => l(M(e[0], e[a - 1], t)) : l;
}
function Ve(e, t) {
  let n = e[e.length - 1];
  for (let r = 1; r <= t; r++) {
    let i = F(0, t, r);
    e.push(W(n, 1, i));
  }
}
function He(e) {
  let t = [0];
  return (Ve(t, e.length - 1), t);
}
function Ue(e, t) {
  return e.map((e) => e * t);
}
function We(e, t) {
  return e.map(() => t || Ks).splice(0, e.length - 1);
}
function Ge({ duration: e = 300, keyframes: t, times: n, ease: r = `easeInOut` }) {
  let i = qs(r) ? r.map(Zs) : Zs(r) || Ks,
    a = { done: !1, value: t[0] };
  if (t.length === 2 && !Array.isArray(i) && (!n || n.length !== 2 || (n[0] === 0 && n[1] === 1))) {
    let [n, r] = t,
      o = n === r ? void 0 : (N.mix || Ee)(n, r);
    return {
      calculatedDuration: e,
      next: (t) => ((a.value = o ? o(i(e > 0 ? M(0, 1, t / e) : 1)) : r), (a.done = t >= e), a),
    };
  }
  let o = Be(Ue(n && n.length === t.length ? n : He(t), e), t, {
    ease: Array.isArray(i) ? i : We(t, i),
  });
  return { calculatedDuration: e, next: (t) => ((a.value = o(t)), (a.done = t >= e), a) };
}
function Ke(e, { repeat: t, repeatType: n = `loop` }, r, i = 1) {
  let a = e.filter(Yc),
    o = i < 0 || (t && n !== `loop` && t % 2 == 1) ? 0 : a.length - 1;
  return !o || r === void 0 ? a[o] : r;
}
function qe(e, t, n) {
  let r = Math.max(t - Zc, 0);
  return Ms(n - e(r), t - r);
}
function Je(e, t, n = 0) {
  return t <= 0 ? n : e.velocity ? e.velocity(t) : qe((t) => e.next(t).value, t, e.next(t).value);
}
function Ye(e) {
  typeof e.type == `string` && (e.type = Qc[e.type]);
}
function Xe(e, t) {
  return {
    kind: e,
    animation: t,
    timestamp: z.now(),
    frameTimestamp: R.timestamp,
    frameIsProcessing: R.isProcessing,
  };
}
function Ze(e, t, n) {
  let r = globalThis.__MOTION_INSPECT__;
  if (r)
    try {
      r({ ...Xe(`animation-start`, e), options: n ? { ...t, ...n } : t });
    } catch {}
}
function Qe(e, t) {
  let n = globalThis.__MOTION_INSPECT__;
  if (n)
    try {
      n({ ...Xe(`layout-animation-start`, e), node: t });
    } catch {}
}
function $e(e) {
  return new il(e);
}
function et(e) {
  let [t, n] = e.slice(0, -1).split(`(`);
  if (t === `drop-shadow`) return e;
  let [r] = n.match(cc) || [];
  if (!r) return e;
  let i = n.replace(r, ``),
    a = +!!sl.has(t);
  return (r !== n && (a *= 100), t + `(` + a + i + `)`);
}
function tt(e, t) {
  let n = fl(e);
  return (pl.has(n) || (n = U), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0);
}
function nt(e) {
  for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
function rt(e) {
  return +!!e.includes(`scale`);
}
function it(e, t) {
  if (!e || e === `none`) return rt(t);
  let n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u),
    r,
    i;
  if (n) ((r = xl), (i = n));
  else {
    let t = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    ((r = gl), (i = t));
  }
  if (!i) return rt(t);
  let a = r[t],
    o = i[1].split(`,`).map(at);
  return typeof a == `function` ? a(o) : o[a];
}
function at(e) {
  return parseFloat(e.trim());
}
function ot(e) {
  let t = [];
  return (
    Tl.forEach((n) => {
      let r = e.getValue(n);
      if (r !== void 0) {
        let e = r.get(),
          i = +!!n.startsWith(`scale`);
        if (e === i) return;
        (t.push([n, e]), r.set(i));
      }
    }),
    t
  );
}
function st(e, t, n, r, i, a) {
  let o = parseFloat(e);
  if (!isNaN(o)) return o;
  let { min: s, max: c } = t()[n],
    l = c - s;
  return a === `border-box` ? l : l - parseFloat(r) - parseFloat(i);
}
function ct() {
  if (Al) {
    let e = [],
      t = new Set(),
      n = new Set();
    Ol.forEach((r) => {
      r.needsMeasurement && (e.push(r), t.add(r.element), El.has(r.name) && n.add(r.element));
    });
    let r = new Map();
    (n.forEach((e) => {
      let t = ot(e);
      t.length && (r.set(e, t), e.render());
    }),
      e.forEach((e) => e.measureInitialState()),
      t.forEach((e) => {
        e.render();
        let t = r.get(e);
        t &&
          t.forEach(([t, n]) => {
            e.getValue(t)?.set(n);
          });
      }),
      e.forEach((e) => e.measureEndState()),
      e.forEach((e) => {
        e.suspendedScrollY !== void 0 && l.scrollTo(0, e.suspendedScrollY);
      }));
  }
  ((Al = !1), (kl = !1), Ol.forEach((e) => e.complete(jl)), Ol.clear());
}
function lt() {
  Ol.forEach((e) => {
    (e.readKeyframes(), e.needsMeasurement && (Al = !0));
  });
}
function ut() {
  ((jl = !0), lt(), ct(), (jl = !1));
}
function dt(e, t, n) {
  if (typeof e == `string`) {
    if (Ds(e) || ks(e)) return parseFloat(e);
    if (!U.test(e) && U.test(n)) return tt(t, n);
  }
  return e ?? void 0;
}
function ft(e, t, n) {
  Nl(t) ? e.style.setProperty(t, n) : (e.style[t] = n);
}
function pt(e, t) {
  let n = te(e);
  return () => Pl[t] ?? n();
}
function mt(e, t) {
  if (e)
    return typeof e == `function`
      ? Ll()
        ? Uc(e, t)
        : `ease-out`
      : Js(e)
        ? Rl(e)
        : Array.isArray(e)
          ? e.map((e) => mt(e, t) || zl.easeOut)
          : zl[e];
}
function ht(
  e,
  t,
  n,
  {
    delay: r = 0,
    duration: i = 300,
    repeat: a = 0,
    repeatType: o = `loop`,
    ease: s = `easeOut`,
    times: c,
  } = {},
  l = void 0
) {
  let u = { [t]: n };
  c && (u.offset = c);
  let d = mt(s, i);
  Array.isArray(d) && (u.easing = d);
  let f = {
    delay: r,
    duration: i,
    easing: Array.isArray(d) ? `linear` : d,
    fill: `both`,
    iterations: a + 1,
    direction: o === `reverse` ? `alternate` : `normal`,
  };
  return (l && (f.pseudoElement = l), e.animate(u, f));
}
function gt(e) {
  return typeof e == `function` && `applyToOptions` in e;
}
function _t({ type: e, ...t }) {
  return gt(e) && Ll() ? e.applyToOptions(t) : ((t.duration ??= 300), (t.ease ??= `easeOut`), t);
}
function vt(e) {
  return e in Vl;
}
function yt(e) {
  typeof e.ease == `string` && vt(e.ease) && (e.ease = Vl[e.ease]);
}
function bt(e) {
  ((e.duration = 0), (e.type = `keyframes`));
}
function xt(e) {
  for (let t = 0; t < e.length; t++) if (typeof e[t] == `string` && Wl.test(e[t])) return !0;
  return !1;
}
function St(e) {
  let {
    motionValue: t,
    name: n,
    repeatDelay: r,
    repeatType: i,
    damping: a,
    type: o,
    keyframes: s,
  } = e;
  if (!n || !(Ul.has(n) || Gl.has(n))) return !1;
  let c = t?.owner?.current;
  if (!(c instanceof HTMLElement) && !(c instanceof SVGElement)) return !1;
  let { onUpdate: l, transformTemplate: u } = t.owner.getProps();
  return (
    Kl() &&
    (Ul.has(n) || (Gl.has(n) && xt(s))) &&
    (n !== `transform` || !u) &&
    !l &&
    !r &&
    i !== `mirror` &&
    a !== 0 &&
    o !== `inertia`
  );
}
function Ct(e, t, n) {
  let r = ``,
    i = !0;
  for (let a = 0; a < Yl; a++) {
    let o = Y[a],
      s = e[o];
    if (s === void 0) continue;
    let c = !0;
    if (typeof s == `number`) c = s === +!!o.startsWith(`scale`);
    else {
      let e = parseFloat(s);
      c = o.startsWith(`scale`) ? e === 1 : e === 0;
    }
    if (!c || n) {
      let e = ql(s, J[o]);
      if (!c) {
        i = !1;
        let t = Jl[o] || o;
        r += `${t}(${e}) `;
      }
      n && (t[o] = e);
    }
  }
  let a = e.pathRotation;
  return (
    a && ((i = !1), (r += `rotate(${ql(a, J.pathRotation)}) `)),
    (r = r.trim()),
    n ? (r = n(t, i ? `` : r)) : i && (r = `none`),
    r
  );
}
function wt(e) {
  let t = e[0];
  if (e.length === 1) return !0;
  for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function Tt(e, t, n, r) {
  let i = e[0];
  if (i === null) return !1;
  if (t === `display` || t === `visibility`) return !0;
  let a = e[e.length - 1],
    o = Xl(i, t),
    s = Xl(a, t);
  return !o || !s
    ? (o !== s && `${t}${i}${a}${o ? a : i}`, !1)
    : wt(e) || ((n === `spring` || gt(n)) && r);
}
function Et(e) {
  let t = ou(e),
    { onUpdate: n, transformTemplate: r } = t.getProps();
  return (
    !e.isHandoff &&
    !n &&
    !e.hasOnUpdate &&
    !r &&
    e.type !== `inertia` &&
    (cu(t, `transform`) || `none`) === `none` &&
    !cu(t, `pathRotation`) &&
    !t.projection?.isProjecting()
  );
}
function Dt(e) {
  let t = e.current,
    n = new Set(),
    r = new Map(),
    i = {},
    a = [],
    o = new Map(),
    s = [],
    c = !1,
    l = !1,
    u = !1,
    d = -1 / 0,
    f = (e) => {
      for (let t of n) if (t.name === e) return !0;
    },
    p = (t, n) => {
      let o = {};
      for (let s of t === void 0 ? Y : a) {
        let a = r.get(s),
          c = t === void 0 ? cu(e, s) : a ? a.sampleAt(n > t && !a.timing()[1] ? n : t) : i[s];
        c !== void 0 && (o[s] = c);
      }
      return o;
    },
    m = (e, t) => {
      let n = ``,
        r = p(e, t);
      for (let e in r) n += (Jl[e] || e) + `(` + ql(r[e], J[e]) + `) `;
      return n || `none`;
    },
    h = (e = p()) => {
      t.style.transform = Ct(e, {});
    },
    g = (e = !0) => {
      (e && h(), s.forEach(({ animation: e }) => e.cancel()), (s = []));
    },
    _ = (e, t, n = 1 / 0) => {
      let r = { animation: e, offset: t, end: n };
      ((e.startTime = z.now() + t),
        n < 1 / 0 &&
          (e.onfinish = () => {
            ((r.isDone = !0),
              s.some((e) => e.end === 1 / 0) && (e.cancel(), (s = s.filter((e) => e !== r))),
              E.schedule(!1));
          }),
        (e.oncancel = () => s.includes(r) && E.demote()),
        s.push(r));
    },
    v = (e, t, n) => {
      let r = (t, n) => Math.abs(e(n) - e(t)),
        i = r(t, n);
      for (; n - t > 0.01;) {
        let e = (t + n) / 2;
        r(t, e) > r(e, n) ? (n = e) : (t = e);
      }
      return r(t, n) > i / 2 ? [t, n] : [];
    },
    y = (e, t, n, r) => {
      let i = Math.min(Ql, Math.max(2, Math.ceil((n - t) / 10)));
      if (r.length * 4 > i) return;
      let a = au(t, n, i).concat(r).sort(iu),
        o = (e) => F(t, n, e),
        s,
        c;
      for (let t of e) {
        let e = a.map((e) => t.numberAt(e)),
          [n] = e,
          r = e[e.length - 1] - n,
          i = e.map((e) => (r ? (e - n) / r : e - n));
        if (!r) {
          if (i.some((e) => !(Math.abs(e) <= $l))) return;
        } else if (!s) ((s = i), (c = (e) => (t.numberAt(e) - n) / r));
        else if (i.some((e, t) => !(Math.abs(e - s[t]) <= $l))) return;
      }
      if (!s || s.every((e, t) => Math.abs(e - o(a[t])) <= $l)) return `linear`;
      let l = [],
        u = (e, t = c(e)) => l.push(rl(t) + ` ` + rl(o(e) * 100) + `%`);
      return (
        s.forEach((e, t) => {
          (t && Math.abs(e - s[t - 1]) > 0.2 && v(c, a[t - 1], a[t]).forEach((e) => u(e)),
            u(a[t], e));
        }),
        `linear(` + l + `)`
      );
    },
    b = (e, t, n, r) => {
      let i = [t],
        a = (t, n) =>
          e.every(
            (e) =>
              !(
                Math.abs(e.numberAt((t + n) / 2) - (e.numberAt(t) + e.numberAt(n)) / 2) >
                (e.name.startsWith(`scale`) ? tu : eu)
              )
          ),
        o = (t, n, r) => {
          if (n - t < 1 || a(t, n)) i.push(n);
          else if (r < 4) (o(t, (t + n) / 2, r + 1), o((t + n) / 2, n, r + 1));
          else {
            for (let r of e) i.push(...v((e) => r.numberAt(e), t, n));
            i.push(n);
          }
        },
        s = au(t, n, Math.ceil((n - t) / 100));
      for (let e of r) s.push(e, Math.min(e + 0.01, n));
      let c = t;
      for (let e of s.sort(iu)) (e > c && o(c, e, 0), (c = e));
      return i.sort(iu);
    },
    x = (e) => {
      let t;
      for (let n of e) {
        let e = n.tween();
        if (!e || t?.some((t, n) => (n < 2 ? Math.abs(e[n] - t) > 1 : e[n] !== t))) return;
        t = e;
      }
      return t;
    },
    S = (e, n, r, i = { fill: `both` }, a, o) => {
      let s = e.flatMap((e) => e.boundaries(n, r)),
        c = o || y(e, n, r, s),
        l = c ? [n, r] : b(e, n, r, s),
        u = l.map((e) => m(e, a)),
        d = { transform: u };
      return (
        c || (d.offset = l.map((e) => F(n, r, e))),
        u.every((e) => e === u[0]) && (h(p(n, a)), (d = null)),
        t.animate(d, { ...i, duration: r - n, easing: c || `linear` })
      );
    },
    C = (c) => {
      let l = c,
        u = 0,
        d = 0,
        f = [],
        p = [],
        m = new Set();
      (r.clear(), (o = new Map()));
      for (let e of n) {
        r.set(e.name, e);
        let [t, n] = e.timing(),
          i = t === 1 / 0;
        if ((o.set(e, [e.at(c), e.speed, i]), i)) {
          e.sync();
          continue;
        }
        if (e.speed < 0) return;
        if (n) {
          if (u) {
            let e = (t - d) / n;
            if (Math.abs(n - u) > 1 || Math.abs(e - Math.round(e)) * u > 1) return;
          } else ((u = n), (d = t));
          p.push(e);
        } else m.add(t);
        (f.push(e), (l = Math.max(l, t)));
      }
      ((i = {}),
        (a = Y.filter((t) => {
          if (r.has(t)) return !0;
          let n = (i[t] = cu(e, t));
          return n !== void 0 && parseFloat(n) !== +!!t.startsWith(`scale`);
        })),
        g(!1));
      let h = !u && x(f);
      try {
        if (h && h[1] > c) {
          let [e, t, n] = h;
          _(S(f, e, t, void 0, void 0, n), e - c, t - e);
        } else
          l > c &&
            (_(S(f, c, l), 0, l - c),
            m.forEach((e) => e < l - 1 && _(t.animate(null, { duration: e - c }), 0, e - c)));
        if (u) {
          let e = d + Math.floor((l - d) / u) * u;
          _(
            S(p, e, e + u, { iterations: 1 / 0, iterationStart: (l - e) / u, fill: `forwards` }, l),
            l - c
          );
        }
      } catch {
        return;
      }
      return (s.length || g(), !0);
    },
    w = (e) => {
      let t,
        r = 0;
      for (let i of n) {
        let n = o.get(i);
        if (!n) return !1;
        let [a, s, c] = n,
          l = i.at(e),
          u = i.timing()[0] === 1 / 0;
        if (c) {
          if (u && l === a) continue;
          return !1;
        }
        let d = (l - a) / s,
          f = u ? 0 : i.speed / s;
        if (t === void 0) ((t = d), (r = f));
        else if (Math.abs(d - t) > 1 || f !== r) return !1;
      }
      if (t === void 0) return !0;
      if (!s.length) return !1;
      for (let { offset: e, end: n, isDone: r } of s) {
        let i = t - e;
        if (n < 1 / 0 && (r ? i < n - 1 : i < 0 || i >= n)) return !1;
      }
      for (let { animation: n, offset: i, isDone: a } of s) {
        if (a) continue;
        let o = t - i;
        r ? ((n.playbackRate = r), (n.startTime = e - o / r)) : (n.pause(), (n.currentTime = o));
      }
      return !0;
    },
    T = () => {
      let r = z.now();
      if (
        (E.isJS ||
          ((E.isFinishing = !0),
          n.forEach((t) => {
            let [n, a] = t.timing();
            t.state === `running` &&
              t.speed > 0 &&
              !a &&
              n <= r + 1 &&
              (t.complete(), (i[t.name] = cu(e, t.name)), o.has(t) || (c = !0));
          }),
          (E.isFinishing = !1)),
        (l = !1),
        n.forEach(({ state: e }, t) => {
          (e === `idle` || e === `finished`) && n.delete(t);
        }),
        !n.size)
      ) {
        (Zl.delete(t), E.isJS || g());
        return;
      }
      for (let e of n) if (!e.canAccelerate) return E.demote(!0);
      E.isJS && ((E.isJS = !1), (c = !0), n.forEach((e) => e.js?.stop()));
      let a = c,
        s = u;
      if (((c = u = !1), a || !w(r))) {
        if (s) {
          if (r - d < nu) return E.demote();
          d = r;
        }
        if (!C(r)) return E.demote();
      }
    },
    E = {
      tracks: n,
      isJS: !1,
      isFinishing: !1,
      schedule(e, t) {
        ((c ||= e),
          (u ||= !!t),
          l || ((l = !0), R.isProcessing ? G.render(T, !1, !0) : queueMicrotask(T)));
      },
      check() {
        if (!E.isJS) {
          for (let t in i) if (cu(e, t) !== i[t] && !f(t)) return E.schedule(!0, !0);
        }
      },
      demote(e) {
        E.isJS ||
          (n.forEach((t) => {
            (t.isAccelerated() && t.sync(), e || (t.canAccelerate = !1));
          }),
          (E.isJS = !0),
          (o = new Map()),
          g(),
          n.forEach((e) => e.state === `running` && e.js?.start()));
      },
    };
  return (Zl.set(t, E), E);
}
function Ot(e, t) {
  let n = 0;
  for (let r = 0; r < e.length; r++) {
    let i = e[r][t];
    i !== null && i > n && (n = i);
  }
  return n;
}
function kt(e, t, n, r = 0, i = 1) {
  let a = Array.from(e)
      .sort((e, t) => e.sortNodePosition(t))
      .indexOf(t),
    o = e.size,
    s = (o - 1) * r;
  return typeof n == `function` ? n(a, o) : i === 1 ? a * r : s - a * r;
}
function O(e, t) {
  return new _u(e, t);
}
function At(e, t) {
  if (e?.inherit && t) {
    let { inherit: n, ...r } = e;
    return { ...t, ...r };
  }
  return e;
}
function jt(e, t) {
  let n = e?.[t] ?? e?.default ?? e;
  return n === e ? n : At(n, e);
}
function Mt(e) {
  for (let t in e) if (!Cu.has(t)) return !0;
  return !1;
}
function Nt(e) {
  let t = Tu.exec(e);
  if (!t) return [,];
  let [, n, r, i] = t;
  return [`--${n ?? r}`, i];
}
function Pt(e, t, n = 1) {
  `${e}`;
  let [r, i] = Nt(e);
  if (!r) return;
  let a = l.getComputedStyle(t).getPropertyValue(r);
  if (a) {
    let e = a.trim();
    return Ds(e) ? parseFloat(e) : e;
  }
  return nc(i) ? Pt(i, t, n + 1) : i;
}
function Ft(e) {
  let t = [{}, {}];
  return (
    e?.values.forEach((e, n) => {
      ((t[0][n] = e.get()), (t[1][n] = e.getVelocity()));
    }),
    t
  );
}
function It(e, t, n, r) {
  let i = (t) => (typeof t == `function` ? t(n === void 0 ? e.custom : n, ...Ft(r)) : t);
  return ((t = i(t)), typeof t == `string` && (t = e.variants && e.variants[t]), i(t));
}
function Lt(e, t, n) {
  return It(e.getProps(), t, n, e);
}
function Rt(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, O(n));
}
function zt(e) {
  return Ou(e) ? e[e.length - 1] || 0 : e;
}
function Bt(e, t) {
  let { transitionEnd: n = {}, transition: r = {}, ...i } = Lt(e, t) || {};
  i = { ...i, ...n };
  for (let t in i) Rt(e, t, zt(i[t]));
}
function Vt(e) {
  return !!(Z(e) && e.add);
}
function Ht(e, t) {
  let n = e.getValue(`willChange`);
  if (Vt(n)) return n.add(t);
  if (!n && N.WillChange) {
    let n = new N.WillChange(`auto`);
    (e.addValue(`willChange`, n), n.add(t));
  }
}
function Ut(e) {
  return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
function Wt(e) {
  return e.props[Au];
}
function Gt({ protectedKeys: e, needsAnimating: t }, n) {
  let r = n in e && !t[n];
  return ((t[n] = !1), r);
}
function Kt(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
  let { transition: a, transitionEnd: o, ...s } = t,
    c = e.getDefaultTransition();
  a = a ? At(a, c) : c;
  let u = a?.reduceMotion,
    d = a?.skipAnimations;
  r && (a = r);
  let f = [],
    p = i && e.animationState?.getState()[i],
    m = a?.path;
  m && m.animateVisualElement(e, s, a, n, f);
  for (let t in s) {
    let r = e.getValue(t, e.latestValues[t] ?? null),
      i = s[t];
    if (i === void 0 || (p && Gt(p, t))) continue;
    let o = { delay: n, ...jt(a || {}, t) };
    d && (o.skipAnimations = !0);
    let c = r.get();
    if (c !== void 0 && !r.isAnimating() && !Array.isArray(i) && i === c && !o.velocity) {
      G.update(() => r.set(i));
      continue;
    }
    let m = !1;
    if (ju && l.MotionHandoffAnimation) {
      let n = Wt(e);
      if (n) {
        let e = l.MotionHandoffAnimation(n, t, G);
        e !== null && ((o.startTime = e), (m = !0));
      }
    }
    Ht(e, t);
    let h = u ?? e.shouldReduceMotion;
    r.start(wu(t, r, i, h && Du.has(t) ? { type: !1 } : o, e, m));
    let g = r.animation;
    g && f.push(g);
  }
  if (o) {
    let t = () =>
      G.update(() => {
        o && Bt(e, o);
      });
    f.length ? Promise.all(f).then(t) : t();
  }
  return f;
}
function qt(e, t, n = {}) {
  let r = Lt(e, t, Eu(e, n.type)),
    i = n.transitionOverride || (r?.transition ?? (e.getDefaultTransition() || {})),
    a = () => Promise.all(r ? Kt(e, r, n) : []),
    o = (r = 0) => {
      let { variantChildren: a } = e,
        { delayChildren: o = 0, staggerChildren: s, staggerDirection: c } = i,
        l = [];
      return (
        a?.forEach((e) => {
          (e.notify(`AnimationStart`, t),
            l.push(
              qt(e, t, {
                ...n,
                delay: r + (typeof o == `function` ? 0 : o) + kt(a, e, o, s, c),
              }).then(() => e.notify(`AnimationComplete`, t))
            ));
        }),
        Promise.all(l)
      );
    },
    { when: s } = i;
  return s
    ? s === `beforeChildren`
      ? a().then(() => o())
      : o().then(a)
    : Promise.all([a(), o(n.delay)]);
}
function Jt(e, t, n = {}) {
  return (
    e.notify(`AnimationStart`, t),
    (Array.isArray(t)
      ? Promise.all(t.map((t) => qt(e, t, n)))
      : typeof t == `string`
        ? qt(e, t, n)
        : Promise.all(Kt(e, Lt(e, t, n.custom), n))
    ).then(() => {
      e.notify(`AnimationComplete`, t);
    })
  );
}
function Yt(e) {
  return typeof e == `number` ? e === 0 : e === null || e === `none` || e === `0` || ks(e);
}
function Xt(e, t, n) {
  let r = 0,
    i;
  for (; r < e.length && !i;) {
    let t = e[r];
    (typeof t == `string` && !Fu.has(t) && le(t) && (i = e[r]), r++);
  }
  if (i && n) for (let r of t) e[r] !== i && (e[r] = tt(n, i));
}
function Zt(e) {
  (typeof e.test == `function` && e.read, Qt(e), Ru.unshift(e));
}
function Qt(e) {
  D(Ru, e);
}
function $t(e) {
  return Ru.find((t) => t.test(e));
}
function en(e, t, n = {}, r) {
  let i = [],
    { velocity: a } = n,
    o = n.reduceMotion ?? r?.shouldReduceMotion;
  for (let s in t) {
    if (s === `transition` || s === `transitionEnd`) continue;
    let c = t[s];
    if (c === void 0) continue;
    let l = e(s),
      u = l.get();
    if (u !== void 0 && !l.isAnimating() && !Array.isArray(c) && c === u && !a) {
      G.update(() => l.set(c));
      continue;
    }
    (l.start(wu(s, l, c, o && Du.has(s) ? { type: !1 } : n, r)),
      l.animation && i.push(l.animation));
  }
  let { transitionEnd: s } = t;
  if (s) {
    let t = () =>
      G.update(() => {
        for (let t in s) e(t).set(s[t]);
      });
    i.length ? Promise.all(i).then(t) : t();
  }
  return i;
}
function tn(e, t, n, r, i) {
  return en(
    (r) => {
      let a = e.get(t, r);
      if (!a) {
        let o;
        if (!i) {
          let i = n[r];
          ((o = nn(i) ?? e.read(t, r, i)), `${r}`);
        }
        ((a = O(o, { owner: i })), e(t, { [r]: a }));
      }
      return a;
    },
    n,
    r,
    i
  );
}
function nn(e) {
  let t = Array.isArray(e) ? e[0] : void 0;
  return t === null ? void 0 : t;
}
function rn(e) {
  return Os(e) && `offsetHeight` in e && !(`ownerSVGElement` in e);
}
function an(e) {
  return Os(e) && `ownerSVGElement` in e;
}
function on(e, t, n) {
  if (e == null) return [];
  if (e instanceof EventTarget) return [e];
  if (typeof e == `string`) {
    let r = document;
    t && (r = t.current);
    let i = n?.[e] ?? r.querySelectorAll(e);
    return i ? Array.from(i) : [];
  }
  return Array.from(e).filter((e) => e != null);
}
function sn(e, { step: t, ...n } = {}) {
  let r = new WeakMap();
  return Object.assign(
    (n, i) => {
      let a = r.get(n) ?? new zu(t);
      r.set(n, a);
      let o = [];
      for (let t in i) {
        let r = i[t],
          s = e(n, a, t, r);
        o.push(s);
      }
      return () => {
        for (let e of o) e();
      };
    },
    n,
    { get: (e, t) => r.get(e)?.get(t), flush: (e) => r.get(e)?.flush(), state: (e) => r.get(e) }
  );
}
function cn(e) {
  let t = ``,
    { transformKeys: n = [], transformValues: r = {} } = e;
  for (let e = 0; e < n.length; e++) {
    let i = n[e],
      a = r[i].getCurrent();
    a !== void 0 &&
      (typeof a == `number` ? a : parseFloat(a)) !== +!!i.startsWith(`scale`) &&
      (t += (t && ` `) + (Bu[i] || (Bu[i] = (Jl[i] || i) + `(`)) + ql(a, al[i]) + `)`);
  }
  let i = e.get(`pathRotation`)?.get();
  return (i && (t += (t && ` `) + `rotate(` + ql(i, al.pathRotation) + `)`), t || `none`);
}
function ln(e, t, n) {
  let { style: r, vars: i, transformOrigin: a } = e,
    o = !1,
    s = !1;
  for (let e in t) {
    let n = t[e];
    if (X.has(e)) {
      o = !0;
      continue;
    } else if (ec(e)) {
      i[e] = n;
      continue;
    } else {
      let t = ql(n, J[e]);
      e.startsWith(`origin`) ? ((s = !0), (a[e] = t)) : (r[e] = t);
    }
  }
  if (
    (t.transform || (o || n ? (r.transform = Ct(t, e.transform, n)) : (r.transform &&= `none`)), s)
  ) {
    let { originX: e = `50%`, originY: t = `50%`, originZ: n = 0 } = a;
    r.transformOrigin = `${e} ${t} ${n}`;
  }
}
function un(e, t, n = 1, r = 0, i = !0) {
  e.pathLength = 1;
  let a = i ? qu : Ju;
  ((e[a.offset] = `${-r}`), (e[a.array] = `${t} ${n}`));
}
function dn(
  e,
  { attrX: t, attrY: n, attrScale: r, pathLength: i, pathSpacing: a = 1, pathOffset: o = 0, ...s },
  c,
  l,
  u
) {
  if ((ln(e, s, l), c)) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  ((e.attrs = e.style), (e.style = {}));
  let { attrs: d, style: f } = e;
  for (let e of Yu) d[e] !== void 0 && ((f[e] = d[e]), delete d[e]);
  ((f.transform || d.transformOrigin) &&
    ((f.transformOrigin = d.transformOrigin ?? `50% 50%`), delete d.transformOrigin),
    f.transform && ((f.transformBox = u?.transformBox ?? `fill-box`), delete d.transformBox),
    t !== void 0 && (d.x = t),
    n !== void 0 && (d.y = n),
    r !== void 0 && (d.scale = r),
    i !== void 0 && un(d, i, a, o, !1));
}
function fn(e, t) {
  if (!(t in e)) return !1;
  let n =
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) ||
    Object.getOwnPropertyDescriptor(e, t);
  return n && typeof n.set == `function`;
}
function pn(e, t, n, r) {
  return (
    G.render(() => e.setAttribute(`pathLength`, `1`)),
    n === `pathOffset`
      ? t.set(n, r, () => {
          let t = r.get();
          e.setAttribute(`stroke-dashoffset`, `${-t}`);
        })
      : (t.get(`stroke-dasharray`) ||
          t.set(`stroke-dasharray`, new _u(`1 1`), () => {
            let n = t.get(`pathLength`)?.get() ?? 1,
              r = t.get(`pathSpacing`)?.get();
            e.setAttribute(`stroke-dasharray`, `${n} ${r ?? 1 - Number(n)}`);
          }),
        t.set(n, r, void 0, t.get(`stroke-dasharray`)))
  );
}
function mn(e) {
  return e.replace(/^attr([A-Z])/, (e, t) => t.toLowerCase());
}
function hn({ top: e, left: t, right: n, bottom: r }) {
  return { x: { min: t, max: n }, y: { min: e, max: r } };
}
function gn({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function _n(e, t) {
  if (!t) return e;
  let n = t({ x: e.left, y: e.top }),
    r = t({ x: e.right, y: e.bottom });
  return { top: n.y, left: n.x, bottom: r.y, right: r.x };
}
function vn(e) {
  return e === void 0 || e === 1;
}
function yn({ scale: e, scaleX: t, scaleY: n }) {
  return !vn(e) || !vn(t) || !vn(n);
}
function bn(e) {
  return yn(e) || xn(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
}
function xn(e) {
  return Sn(e.x) || Sn(e.y);
}
function Sn(e) {
  return e && e !== `0%`;
}
function Cn(e, t, n) {
  return n + t * (e - n);
}
function wn(e, t, n, r, i) {
  return (i !== void 0 && (e = Cn(e, i, r)), Cn(e, n, r) + t);
}
function Tn(e, t = 0, n = 1, r, i) {
  ((e.min = wn(e.min, t, n, r, i)), (e.max = wn(e.max, t, n, r, i)));
}
function En(e, { x: t, y: n }) {
  (Tn(e.x, t.translate, t.scale, t.originPoint), Tn(e.y, n.translate, n.scale, n.originPoint));
}
function Dn(e, t, n, r = !1) {
  let i = n.length;
  if (!i) return;
  t.x = t.y = 1;
  let a, o;
  for (let s = 0; s < i; s++) {
    ((a = n[s]), (o = a.projectionDelta));
    let { visualElement: i } = a.options;
    (i && i.props.style && i.props.style.display === `contents`) ||
      (r &&
        a.options.layoutScroll &&
        a.scroll &&
        a !== a.root &&
        (k(e.x, -a.scroll.offset.x), k(e.y, -a.scroll.offset.y)),
      o && ((t.x *= o.x.scale), (t.y *= o.y.scale), En(e, o)),
      r && bn(a.latestValues) && An(e, a.latestValues, a.layout?.layoutBox));
  }
  (t.x < td && t.x > ed && (t.x = 1), t.y < td && t.y > ed && (t.y = 1));
}
function k(e, t) {
  ((e.min += t), (e.max += t));
}
function On(e, t, n, r, i = 0.5) {
  Tn(e, t, n, W(e.min, e.max, i), r);
}
function kn(e, t) {
  return typeof e == `string` ? (parseFloat(e) / 100) * (t.max - t.min) : e;
}
function An(e, t, n) {
  let r = n ?? e;
  (On(e.x, kn(t.x, r.x), t.scaleX, t.scale, t.originX),
    On(e.y, kn(t.y, r.y), t.scaleY, t.scale, t.originY));
}
function jn(e, t) {
  return hn(_n(e.getBoundingClientRect(), t));
}
function Mn(e, t, n) {
  let r = jn(e, n),
    { scroll: i } = t;
  return (i && (k(r.x, i.offset.x), k(r.y, i.offset.y)), r);
}
function Nn(e, t, n, r) {
  if (r) return en((e) => r.getValue(e, null), t, n, r);
  let i = rd(e);
  return tn(i, e, t, n, new id(i, e));
}
function Pn() {
  return Q.x || Q.y;
}
function Fn(e) {
  return e === `x` || e === `y`
    ? Q[e]
      ? null
      : ((Q[e] = !0),
        () => {
          Q[e] = !1;
        })
    : Q.x || Q.y
      ? null
      : ((Q.x = Q.y = !0),
        () => {
          Q.x = Q.y = !1;
        });
}
function In(e, t) {
  let n = on(e),
    r = new AbortController();
  return [n, { passive: !0, ...t, signal: r.signal }, () => r.abort()];
}
function Ln(e) {
  return !(e.pointerType === `touch` || Pn());
}
function Rn(e, t, n = {}) {
  let [r, i, a] = In(e, n);
  return (
    r.forEach((e) => {
      let n = !1,
        r = !1,
        a,
        o = () => {
          e.removeEventListener(`pointerleave`, d);
        },
        s = (e) => {
          ((a &&= (a(e), void 0)), o());
        },
        c = (e) => {
          ((n = !1),
            l.removeEventListener(`pointerup`, c),
            l.removeEventListener(`pointercancel`, c),
            r && ((r = !1), s(e)));
        },
        u = () => {
          ((n = !0),
            l.addEventListener(`pointerup`, c, i),
            l.addEventListener(`pointercancel`, c, i));
        },
        d = (e) => {
          if (e.pointerType !== `touch`) {
            if (n) {
              r = !0;
              return;
            }
            s(e);
          }
        };
      (e.addEventListener(
        `pointerenter`,
        (n) => {
          if (!Ln(n)) return;
          r = !1;
          let o = t(e, n);
          typeof o == `function` && ((a = o), e.addEventListener(`pointerleave`, d, i));
        },
        i
      ),
        e.addEventListener(`pointerdown`, u, i));
    }),
    a
  );
}
function zn(e) {
  return ud.has(e.tagName) || e.isContentEditable === !0;
}
function Bn(e) {
  return dd.has(e.tagName) || e.isContentEditable === !0;
}
function Vn(e) {
  return (t) => {
    t.key === `Enter` && e(t);
  };
}
function Hn(e, t) {
  e.dispatchEvent(new PointerEvent(`pointer` + t, { isPrimary: !0, bubbles: !0 }));
}
function Un(e) {
  return ld(e) && !Pn();
}
function Wn(e, t, n = {}) {
  let [r, i, a] = In(e, n),
    o = (e) => {
      let r = e.currentTarget;
      if (!Un(e) || md.has(e)) return;
      (fd.add(r), n.stopPropagation && md.add(e));
      let a = t(r, e),
        o = { ...i, capture: !0 },
        s = (e, t) => {
          (l.removeEventListener(`pointerup`, c, o),
            l.removeEventListener(`pointercancel`, u, o),
            fd.has(r) && fd.delete(r),
            Un(e) && typeof a == `function` && a(e, { success: t }));
        },
        c = (e) => {
          s(e, r === l || r === document || n.useGlobalTarget || cd(r, e.target));
        },
        u = (e) => {
          s(e, !1);
        };
      (l.addEventListener(`pointerup`, c, o), l.addEventListener(`pointercancel`, u, o));
    };
  return (
    r.forEach((e) => {
      ((n.useGlobalTarget ? l : e).addEventListener(`pointerdown`, o, i),
        rn(e) &&
          (e.addEventListener(`focus`, (e) => pd(e, i)),
          !zn(e) && !e.hasAttribute(`tabindex`) && (e.tabIndex = 0)));
    }),
    a
  );
}
function Gn({ target: e, borderBoxSize: t }) {
  hd.get(e)?.forEach((n) => {
    n(e, {
      get width() {
        return vd(e, t);
      },
      get height() {
        return yd(e, t);
      },
    });
  });
}
function Kn(e) {
  e.forEach(Gn);
}
function qn() {
  typeof ResizeObserver > `u` || (gd = new ResizeObserver(Kn));
}
function Jn(e, t) {
  gd || qn();
  let n = on(e);
  return (
    n.forEach((e) => {
      let n = hd.get(e);
      (n || ((n = new Set()), hd.set(e, n)), n.add(t), gd?.observe(e));
    }),
    () => {
      n.forEach((e) => {
        let n = hd.get(e);
        (n?.delete(t), n?.size || gd?.unobserve(e));
      });
    }
  );
}
function Yn() {
  ((xd = () => {
    let e = {
      get width() {
        return l.innerWidth;
      },
      get height() {
        return l.innerHeight;
      },
    };
    bd.forEach((t) => t(e));
  }),
    l.addEventListener(`resize`, xd));
}
function Xn(e) {
  return (
    bd.add(e),
    xd || Yn(),
    () => {
      (bd.delete(e),
        !bd.size &&
          typeof xd == `function` &&
          (l.removeEventListener(`resize`, xd), (xd = void 0)));
    }
  );
}
function Zn(e, t) {
  return typeof e == `function` ? Xn(e) : Jn(e, t);
}
function Qn(e) {
  return an(e) && e.tagName === `svg`;
}
function $n(e = 0.1, { startDelay: t = 0, from: n = 0, ease: r, grid: i } = {}) {
  let a = {};
  return (o, s) => {
    let c = a[s];
    if (!c) {
      let [e, t] = i || [1 / 0, 1],
        r = Math.min(e, s) - 1,
        o = Math.max(t, Math.ceil(s / e)) - 1,
        l = typeof n == `number`,
        u = n === `first` ? 0 : n === `last` ? 1 : 0.5,
        d = l ? n % e : r * u,
        f = l ? Math.floor(n / e) : o * u;
      c = a[s] = [];
      for (let t = 0; t < s; t++) {
        let i = t % e,
          a = Math.floor(t / e),
          s = Math.min(i, r - i),
          l = Math.min(a, o - a);
        if (n === `random`) {
          let e = (Math.random() * (t + 1)) | 0;
          ((c[t] = c[e]), (c[e] = t));
        } else c[t] = n === `edges` ? Math.min(r ? s : l, o ? l : s) : Math.hypot(i - d, a - f);
      }
      c.push(i ? Math.max(...c) : s);
    }
    let l = e * c[o],
      u = e * c[s];
    return (r && u && (l = Zs(r)(l / u) * u), t + l);
  };
}
function er(...e) {
  let t = !Array.isArray(e[0]),
    n = t ? 0 : -1,
    r = e[0 + n],
    i = e[1 + n],
    a = e[2 + n],
    o = e[3 + n],
    s = Be(i, a, o);
  return t ? s(r) : s;
}
function tr(e, t, n) {
  let r = e.get(),
    i = null,
    a,
    o = typeof r == `string` ? r.replace(/[\d.-]/g, ``) : void 0,
    s = (e) => a(o ? e + o : e),
    c = () => e.events.animationStart?.notify(),
    l = () => {
      ((i &&= (i.stop(), null)), (e.animation = void 0));
    };
  if (
    (e.attach((t, r) => {
      a = r;
      let o = Ed(t);
      if (i?.state === `running`) {
        i.setTarget(o, n.velocity);
        return;
      }
      let u = Ed(e.get()),
        d = i ? i.getGeneratorVelocity() : e.getVelocity();
      if ((l(), u === o)) return;
      let f = (i = new Td({
        keyframes: [u, o],
        velocity: d,
        restDelta: 0.001,
        restSpeed: 0.01,
        ...n,
        onUpdate: s,
        onPlay: c,
      }));
      ((e.animation = f),
        f.then(() => {
          i === f && ((i = null), (e.animation = void 0), e.events.animationComplete?.notify());
        }));
    }, l),
    Z(t))
  ) {
    let r = n.skipInitialAnimation === !0,
      i = (t) => {
        r ? ((r = !1), e.jump(nr(t, o), !1)) : e.set(nr(t, o));
      },
      a = t.on(`change`, i),
      s = t.get();
    Ed(s) - Ed(e.get()) && i(s);
    let c = e.on(`destroy`, a);
    return () => {
      (a(), c(), l());
    };
  }
  return l;
}
function nr(e, t) {
  return t ? e + t : e;
}
function rr(e, t, n) {
  let r = () => t.set(n()),
    i = () => G.preRender(r, !1, !0),
    a = e.map((e) => e.on(`change`, i));
  t.on(`destroy`, () => {
    (a.forEach((e) => e()), K(r));
  });
}
function ir(e) {
  let t = [];
  gu.current = t;
  let n = e();
  gu.current = void 0;
  let r = O(n);
  return (rr(t, r, e), r);
}
function ar(e, t, n) {
  return tr(e, t, { ...n, type: Le });
}
function or(e) {
  return typeof e == `object` && !!e && typeof e.start == `function`;
}
function sr(e) {
  return typeof e == `string` || Array.isArray(e);
}
function cr(e) {
  if (or(e.animate)) return !0;
  for (let t = 0; t < Md.length; t++) if (sr(e[Md[t]])) return !0;
  return !1;
}
function lr(e) {
  return !!(cr(e) || e.variants);
}
function ur(e, t, n) {
  for (let r in t) {
    let i = t[r],
      a = n[r];
    if (Z(i)) e.addValue(r, i);
    else if (Z(a)) e.addValue(r, O(i, { owner: e }));
    else if (a !== i)
      if (e.hasValue(r)) {
        let t = e.getValue(r);
        t.liveStyle === !0 ? t.jump(i) : t.hasAnimated || t.set(i);
      } else {
        let t = e.getStaticValue(r);
        e.addValue(r, O(t === void 0 ? i : t, { owner: e }));
      }
  }
  for (let r in n) t[r] === void 0 && e.removeValue(r);
  return t;
}
function dr() {
  if (((Pd.current = !0), Fd))
    if (l.matchMedia) {
      let e = l.matchMedia(`(prefers-reduced-motion)`),
        t = () => (Nd.current = e.matches);
      (e.addEventListener(`change`, t), t());
    } else Nd.current = !1;
}
function fr(e) {
  Ld = e;
}
function pr() {
  return Ld;
}
function mr(e, { style: t, vars: n }, r, i) {
  let a = e.style,
    o;
  for (o in t) a[o] = t[o];
  for (o in (i?.applyProjectionStyles(a, r), n)) a.setProperty(o, n[o]);
}
function hr(e) {
  for (let t in e) ((Vd[t] = e[t]), ec(t) && (Vd[t].isCSSVariable = !0));
}
function gr(e, { layout: t, layoutId: n }) {
  return (
    X.has(e) || e.startsWith(`origin`) || ((t || n !== void 0) && (!!Vd[e] || e === `opacity`))
  );
}
function _r(e, t, n) {
  let r = e.style,
    i = t?.style,
    a = {};
  if (!r) return a;
  for (let t in r)
    (Z(r[t]) || (i && Z(i[t])) || gr(t, e) || n?.getValue(t)?.liveStyle !== void 0) &&
      (a[t] = r[t]);
  return a;
}
function vr(e) {
  return l.getComputedStyle(e);
}
function yr(e, t, n, r) {
  mr(e, t, void 0, r);
  for (let n in t.attrs) e.setAttribute(Ud.has(n) ? n : Ut(n), t.attrs[n]);
}
function br(e, t, n) {
  let r = _r(e, t, n);
  for (let n in e)
    if (n !== `children` && (Z(e[n]) || Z(t[n]))) {
      let t = Y.indexOf(n) === -1 ? n : `attr` + n.charAt(0).toUpperCase() + n.substring(1);
      r[t] = e[n];
    }
  return r;
}
function xr(e, t) {
  if (!Array.isArray(t)) return !1;
  let n = t.length;
  if (n !== e.length) return !1;
  for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
  return !0;
}
function Sr(e) {
  let t = (t) => Promise.all(t.map(({ animation: t, options: n }) => Jt(e, t, n))),
    n = wr(),
    r = !0,
    i = !1;
  function a(a) {
    let { props: o, parent: s, manuallyAnimateOnMount: c } = e,
      l = r || i,
      u = [],
      d = new Set(),
      f = {},
      p = 1 / 0,
      m = e;
    do m = m.props.inherit !== !1 && m.parent;
    while (m && !m.isControllingVariants);
    if (
      (Kd.forEach((t, r) => {
        let i = n[t],
          h = o[t],
          g = m && m.props[t],
          _ = h === void 0 ? (sr(g) || g === !1 ? g : void 0) : h,
          v = sr(_),
          y = t === a ? i.isActive : null;
        y === !1 && (p = r);
        let b = v && h === void 0 && !(l && c);
        if (
          ((i.protectedKeys = { ...f }),
          (!i.isActive && y === null) || (!_ && !i.prevProp) || or(_) || typeof _ == `boolean`)
        )
          return;
        if (t === `exit` && i.isActive && y !== !0) {
          f = { ...f, ...i.prevResolvedValues };
          return;
        }
        let x = Cr(i.prevProp, _),
          S = x || (v && ((y && !b) || r > p)),
          C = !1,
          w = Array.isArray(_) ? _ : [_],
          T = {};
        if (y !== !1)
          for (let n of w) {
            let { transition: r, transitionEnd: i, ...a } = Lt(e, n, Eu(e, t)) || {};
            T = { ...T, ...a, ...i };
          }
        let { prevResolvedValues: E } = i;
        for (let t in { ...E, ...T }) {
          if (t in f) continue;
          let n = T[t],
            r = E[t],
            a = Array.isArray(n) && Array.isArray(r) ? !xr(n, r) || x : n !== r;
          if (a && n == null) d.add(t);
          else if (a || (n !== void 0 && d.has(t))) {
            ((S = !0), d.delete(t) && (C = !0), (i.needsAnimating[t] = !0));
            let n = e.getValue(t);
            n && (n.liveStyle = !1);
          } else i.protectedKeys[t] = !0;
        }
        if (
          ((i.prevProp = _),
          (i.prevResolvedValues = T),
          i.isActive && (f = { ...f, ...T }),
          S && (!(b && x) || C))
        )
          for (let n of w) {
            let r = { type: t };
            if (typeof n == `string` && l && c && s?.enteringChildren) {
              let t = Lt(s, n)?.transition?.delayChildren;
              r.delay = kt(s.enteringChildren, e, t);
            }
            u.push({ animation: n, options: r });
          }
      }),
      d.size)
    ) {
      let { initial: t } = o,
        n = {},
        r = typeof t != `boolean` && Lt(e, Array.isArray(t) ? t[0] : t, e.presenceContext?.custom);
      (r && r.transition && (n.transition = r.transition),
        d.forEach((i) => {
          let a = e.getValue(i);
          a && (a.liveStyle = !0);
          let s = r && !Array.isArray(t) ? r[i] : void 0,
            c = e.getBaseTargetFromProps(o, i);
          n[i] =
            (s === void 0
              ? c !== void 0 && !Z(c)
                ? c
                : e.initialValues[i] === void 0
                  ? e.baseTarget[i]
                  : void 0
              : s) ?? null;
        }),
        u.push({ animation: n }));
    }
    let h =
      (l && e.blockInitialAnimation) || (r && !c && (o.initial === !1 || o.initial === o.animate));
    return ((r = i = !1), !h && u.length ? t(u) : Promise.resolve());
  }
  function o(t, r) {
    if (n[t].isActive === r) return Promise.resolve();
    (e.variantChildren?.forEach((e) => e.animationState?.setActive(t, r)), (n[t].isActive = r));
    let i = a(t);
    for (let e in n) n[e].protectedKeys = {};
    return i;
  }
  return {
    animateChanges: a,
    setActive: o,
    setAnimateFunction: (n) => {
      t = n(e);
    },
    getState: () => n,
    reset: () => {
      ((n = wr()), (i = !0));
    },
  };
}
function Cr(e, t) {
  return typeof t == `string` ? t !== e : Array.isArray(t) ? !xr(t, e) : !1;
}
function wr() {
  let e = {};
  for (let t of jd)
    e[t] = {
      isActive: t === `animate`,
      protectedKeys: {},
      needsAnimating: {},
      prevResolvedValues: {},
    };
  return e;
}
function Tr(e, t) {
  ((e.min = t.min), (e.max = t.max));
}
function Er(e, t) {
  (Tr(e.x, t.x), Tr(e.y, t.y));
}
function Dr(e, t) {
  ((e.translate = t.translate),
    (e.scale = t.scale),
    (e.originPoint = t.originPoint),
    (e.origin = t.origin));
}
function A(e) {
  return e.max - e.min;
}
function Or(e, t, n) {
  return Math.abs(e - t) <= n;
}
function kr(e, t, n, r = 0.5) {
  ((e.origin = r),
    (e.originPoint = W(t.min, t.max, e.origin)),
    (e.scale = A(n) / A(t)),
    (e.translate = W(n.min, n.max, e.origin) - e.originPoint),
    ((e.scale >= Jd && e.scale <= Yd) || isNaN(e.scale)) && (e.scale = 1),
    ((e.translate >= Zd && e.translate <= Qd) || isNaN(e.translate)) && (e.translate = 0));
}
function Ar(e, t, n, r) {
  (kr(e.x, t.x, n.x, r ? r.originX : void 0), kr(e.y, t.y, n.y, r ? r.originY : void 0));
}
function jr(e, t, n, r = 0) {
  ((e.min = (r ? W(n.min, n.max, r) : n.min) + t.min), (e.max = e.min + A(t)));
}
function Mr(e, t, n, r) {
  (jr(e.x, t.x, n.x, r?.x), jr(e.y, t.y, n.y, r?.y));
}
function Nr(e, t, n, r = 0) {
  let i = r ? W(n.min, n.max, r) : n.min;
  ((e.min = t.min - i), (e.max = e.min + A(t)));
}
function Pr(e, t, n, r) {
  (Nr(e.x, t.x, n.x, r?.x), Nr(e.y, t.y, n.y, r?.y));
}
function Fr(e, t, n, r, i) {
  return ((e -= t), (e = Cn(e, 1 / n, r)), i !== void 0 && (e = Cn(e, 1 / i, r)), e);
}
function Ir(e, t = 0, n = 1, r = 0.5, i, a = e, o = e) {
  if (
    (B.test(t) && ((t = parseFloat(t)), (t = W(o.min, o.max, t / 100) - o.min)),
    typeof t != `number`)
  )
    return;
  let s = W(a.min, a.max, r);
  (e === a && (s -= t), (e.min = Fr(e.min, t, n, s, i)), (e.max = Fr(e.max, t, n, s, i)));
}
function Lr(e, t, [n, r, i], a, o) {
  Ir(e, t[n], t[r], t[i], t.scale, a, o);
}
function Rr(e, t, n, r) {
  (Lr(e.x, t, $d, n ? n.x : void 0, r ? r.x : void 0),
    Lr(e.y, t, ef, n ? n.y : void 0, r ? r.y : void 0));
}
function zr(e) {
  return e.translate === 0 && e.scale === 1;
}
function Br(e) {
  return zr(e.x) && zr(e.y);
}
function Vr(e, t) {
  return e.min === t.min && e.max === t.max;
}
function Hr(e, t) {
  return Vr(e.x, t.x) && Vr(e.y, t.y);
}
function Ur(e, t) {
  return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
}
function Wr(e, t) {
  return Ur(e.x, t.x) && Ur(e.y, t.y);
}
function Gr(e) {
  return A(e.x) / A(e.y);
}
function Kr(e, t) {
  return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
}
function qr(e) {
  return [e(`x`), e(`y`)];
}
function Jr(e, t) {
  return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
}
function Yr(e, t, n) {
  let r = ``,
    i = e.x.translate / t.x,
    a = e.y.translate / t.y,
    o = n?.z || 0;
  if (
    ((i || a || o) && (r = `translate3d(${i}px, ${a}px, ${o}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n)
  ) {
    let {
      transformPerspective: e,
      rotate: t,
      pathRotation: i,
      rotateX: a,
      rotateY: o,
      skewX: s,
      skewY: c,
    } = n;
    (e && (r = `perspective(${e}px) ${r}`),
      t && (r += `rotate(${t}deg) `),
      i && (r += `rotate(${i}deg) `),
      a && (r += `rotateX(${a}deg) `),
      o && (r += `rotateY(${o}deg) `),
      s && (r += `skewX(${s}deg) `),
      c && (r += `skewY(${c}deg) `));
  }
  let s = e.x.scale * t.x,
    c = e.y.scale * t.y;
  return ((s !== 1 || c !== 1) && (r += `scale(${s}, ${c})`), r || `none`);
}
function Xr(e, t, n, r, i, a) {
  i
    ? ((e.opacity = W(0, n.opacity ?? 1, of(r))), (e.opacityExit = W(t.opacity ?? 1, 0, sf(r))))
    : a && (e.opacity = W(t.opacity ?? 1, n.opacity ?? 1, r));
  for (let i = 0; i < rf; i++) {
    let a = Lu[i],
      o = Zr(t, a),
      s = Zr(n, a);
    (o === void 0 && s === void 0) ||
      ((o ||= 0),
      (s ||= 0),
      o === 0 || s === 0 || af(o) === af(s)
        ? ((e[a] = Math.max(W(Ed(o), Ed(s), r), 0)), (B.test(s) || B.test(o)) && (e[a] += `%`))
        : (e[a] = s));
  }
  (t.rotate || n.rotate) && (e.rotate = W(t.rotate || 0, n.rotate || 0, r));
}
function Zr(e, t) {
  return e[t] === void 0 ? e.borderRadius : e[t];
}
function Qr(e, t, n) {
  return (r) => (r < e ? 0 : r > t ? 1 : n(F(e, t, r)));
}
function $r(e, t, n) {
  let r = Z(e) ? e : O(e);
  return (r.start(wu(``, r, t, n)), r.animation);
}
function ei(e, t, n, r = { passive: !0 }) {
  return (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r));
}
function ti(e, t) {
  let n = z.now(),
    r = ({ timestamp: i }) => {
      let a = i - n;
      a >= t && (K(r), e(a - t));
    };
  return (G.setup(r, !0), () => K(r));
}
function ni(e) {
  return Z(e) ? e.get() : e;
}
function ri(e, t, n, r) {
  let { latestValues: i } = t;
  i[e] && ((n[e] = i[e]), t.setStaticValue(e, 0), r && (r[e] = 0));
}
function ii(e) {
  if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
  let { visualElement: t } = e.options;
  if (!t) return;
  let n = Wt(t);
  if (l.MotionHasOptimisedAnimation(n, `transform`)) {
    let { layout: t, layoutId: r } = e.options;
    l.MotionCancelOptimisedAnimation(n, `transform`, G, !(t || r));
  }
  let { parent: r } = e;
  r && !r.hasCheckedOptimisedAppear && ii(r);
}
function ai({
  attachResizeListener: e,
  defaultParent: t,
  measureScroll: n,
  checkIsScrollRoot: r,
  resetTransform: i,
}) {
  return class {
    constructor(e = {}, n = t?.()) {
      ((this.id = gf++),
        (this.animationId = 0),
        (this.animationCommitId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          ((this.projectionUpdateScheduled = !1),
            Sd.value && (pf.nodes = pf.calculatedTargetDeltas = pf.calculatedProjections = 0),
            this.nodes.forEach(ci),
            this.nodes.forEach(yi),
            this.nodes.forEach(bi),
            this.nodes.forEach(li),
            Sd.addProjectionMetrics && Sd.addProjectionMetrics(pf));
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = e),
        (this.root = n ? n.root || n : this),
        (this.path = n ? [...n.path, n] : []),
        (this.parent = n),
        (this.depth = n ? n.depth + 1 : 0));
      for (let e = 0; e < this.path.length; e++) this.path[e].shouldResetTransform = !0;
      this.root === this && (this.nodes = new lf());
    }
    addEventListener(e, t) {
      return (
        this.eventHandlers.has(e) || this.eventHandlers.set(e, new js()),
        this.eventHandlers.get(e).add(t)
      );
    }
    notifyListeners(e, ...t) {
      let n = this.eventHandlers.get(e);
      n && n.notify(...t);
    }
    hasListeners(e) {
      return this.eventHandlers.has(e);
    }
    mount(t) {
      if (this.instance) return;
      ((this.isSVG = an(t) && !Qn(t)), (this.instance = t));
      let { layoutId: n, layout: r, visualElement: i } = this.options;
      if (
        (i && !i.current && i.mount(t),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        this.root.hasTreeAnimated && (r || n) && (this.isLayoutDirty = !0),
        e)
      ) {
        let n,
          r = 0,
          i = () => (this.root.updateBlockedByResize = !1);
        (G.read(() => {
          r = l.innerWidth;
        }),
          e(t, () => {
            let e = l.innerWidth;
            e !== r &&
              ((r = e),
              (this.root.updateBlockedByResize = !0),
              n && n(),
              (n = ti(i, 250)),
              df.hasAnimatedSinceResize &&
                ((df.hasAnimatedSinceResize = !1), this.nodes.forEach(vi)));
          }));
      }
      (n && this.root.registerSharedNode(n, this),
        this.options.animate !== !1 &&
          i &&
          (n || r) &&
          this.addEventListener(
            `didUpdate`,
            ({ delta: e, hasLayoutChanged: t, hasRelativeLayoutChanged: n, layout: r }) => {
              if (this.isAnimationBlocked) {
                ((this.target = void 0), (this.relativeTarget = void 0));
                return;
              }
              let a = this.options.transition || i.getDefaultTransition() || vf,
                { onLayoutAnimationStart: o, onLayoutAnimationComplete: s } = i.getProps(),
                c = !this.targetLayout || !Wr(this.targetLayout, r),
                l = !t && n;
              if (
                this.options.layoutRoot ||
                this.resumeFrom ||
                l ||
                (t && (c || !this.currentAnimation))
              ) {
                this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0));
                let t = { ...jt(a, `layout`), onPlay: o, onComplete: s };
                ((i.shouldReduceMotion || this.options.layoutRoot) &&
                  ((t.delay = 0), (t.type = !1)),
                  this.startAnimation(t),
                  this.setAnimationOrigin(e, l, t.path));
              } else
                (t || vi(this),
                  this.isLead() && this.options.onExitComplete && this.options.onExitComplete());
              this.targetLayout = r;
            }
          ));
    }
    unmount() {
      (this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this));
      let e = this.getStack();
      (e && e.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        this.eventHandlers.clear(),
        K(this.updateProjection));
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0), this.nodes && this.nodes.forEach(xi), this.animationId++);
    }
    getTransformTemplate() {
      let { visualElement: e } = this.options;
      return e && e.getProps().transformTemplate;
    }
    willUpdate(e = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (l.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && ii(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      (_f(this), (this.isLayoutDirty = !0));
      for (let e = 0; e < this.path.length; e++) {
        let t = this.path[e];
        ((t.shouldResetTransform = !0),
          _f(t),
          (typeof t.latestValues.x == `string` || typeof t.latestValues.y == `string`) &&
            (t.isLayoutDirty = !0),
          t.updateScroll(`snapshot`),
          t.options.layoutRoot && t.willUpdate(!1),
          t.isAnimationBlocked && ((t.dragSnapshot ||= t.measure()), (this.dragAncestor = t)));
      }
      let { layoutId: t, layout: n } = this.options;
      if (t === void 0 && !n) return;
      let r = this.getTransformTemplate();
      ((this.prevTransformTemplateValue = r ? r(this.latestValues, ``) : void 0),
        this.updateSnapshot(),
        e && this.notifyListeners(`willUpdate`));
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        let e = this.updateBlockedByResize;
        (this.unblockUpdate(),
          (this.updateBlockedByResize = !1),
          this.clearAllSnapshots(),
          e && this.nodes.forEach(fi),
          this.nodes.forEach(di));
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(pi);
        return;
      }
      ((this.animationCommitId = this.animationId),
        this.isUpdating
          ? ((this.isUpdating = !1),
            this.nodes.forEach(hi),
            this.nodes.forEach(gi),
            this.nodes.forEach(_i),
            this.nodes.forEach(oi),
            this.nodes.forEach(si))
          : this.nodes.forEach(pi),
        this.clearAllSnapshots());
      let e = z.now();
      ((R.delta = M(0, 1e3 / 60, e - R.timestamp)),
        (R.timestamp = e),
        (R.isProcessing = !0),
        Hc.update.process(R),
        Hc.preRender.process(R),
        Hc.render.process(R),
        (R.isProcessing = !1));
    }
    didUpdate() {
      this.updateScheduled || ((this.updateScheduled = !0), od.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      (this.nodes.forEach(ui), this.sharedNodes.forEach(Si));
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0), G.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      G.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot ||
        !this.instance ||
        ((this.snapshot = this.measure()),
        this.snapshot &&
          !A(this.snapshot.measuredBox.x) &&
          !A(this.snapshot.measuredBox.y) &&
          (this.snapshot = void 0));
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let e = 0; e < this.path.length; e++) this.path[e].updateScroll();
      let e = this.layout;
      ((this.layout = this.measure(!1)),
        (this.layoutCorrected ||= $()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners(`measure`, this.layout.layoutBox));
      let { visualElement: t } = this.options;
      t && t.notify(`LayoutMeasure`, this.layout.layoutBox, e ? e.layoutBox : void 0);
    }
    updateScroll(e = `measure`) {
      let t = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === e &&
          (t = !1),
        t && this.instance)
      ) {
        let t = r(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: e,
          isRoot: t,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : t,
        };
      }
    }
    resetTransform() {
      if (!i) return;
      let e = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout;
      e && _f(this);
      let t = this.projectionDelta && !Br(this.projectionDelta),
        n = this.getTransformTemplate(),
        r = n ? n(this.latestValues, ``) : void 0,
        a = r !== this.prevTransformTemplateValue;
      e &&
        this.instance &&
        (t || bn(this.latestValues) || a) &&
        (i(this.instance, r), (this.shouldResetTransform = !1), this.scheduleRender());
    }
    measure(e = !0) {
      let t = this.measurePageBox(),
        n = this.removeElementScroll(t);
      return (
        e && (n = this.removeTransform(n)),
        Oi(n),
        {
          animationId: this.root.animationId,
          measuredBox: t,
          layoutBox: n,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      let { visualElement: e } = this.options;
      if (!e) return $();
      let t = e.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(Ai))) {
        let { scroll: e } = this.root;
        e && (k(t.x, e.offset.x), k(t.y, e.offset.y));
      }
      return t;
    }
    removeElementScroll(e) {
      let t = $();
      if ((Er(t, e), this.scroll?.wasRoot)) return t;
      for (let n = 0; n < this.path.length; n++) {
        let r = this.path[n],
          { scroll: i, options: a } = r;
        r !== this.root &&
          i &&
          a.layoutScroll &&
          (i.wasRoot && Er(t, e), k(t.x, i.offset.x), k(t.y, i.offset.y));
      }
      return t;
    }
    applyTransform(e, t = !1, n) {
      let r = n || $();
      Er(r, e);
      for (let e = 0; e < this.path.length; e++) {
        let n = this.path[e];
        (!t &&
          n.options.layoutScroll &&
          n.scroll &&
          n !== n.root &&
          (k(r.x, -n.scroll.offset.x), k(r.y, -n.scroll.offset.y)),
          bn(n.latestValues) && An(r, n.latestValues, n.layout?.layoutBox));
      }
      return (bn(this.latestValues) && An(r, this.latestValues, this.layout?.layoutBox), r);
    }
    removeTransform(e) {
      let t = $();
      Er(t, e);
      for (let e = 0; e < this.path.length; e++) {
        let n = this.path[e];
        if (!bn(n.latestValues)) continue;
        let r;
        (n.instance &&
          (yn(n.latestValues) && n.updateSnapshot(), (r = $()), Er(r, n.measurePageBox())),
          Rr(t, n.latestValues, n.snapshot?.layoutBox, r));
      }
      return (bn(this.latestValues) && Rr(t, this.latestValues), t);
    }
    setTargetDelta(e) {
      ((this.targetDelta = e), this.root.scheduleUpdateProjection(), (this.isProjectionDirty = !0));
    }
    setOptions(e) {
      this.options = { ...this.options, ...e, crossfade: e.crossfade === void 0 || e.crossfade };
    }
    clearMeasurements() {
      ((this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1));
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== R.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(e = !1) {
      let t = this.getLead();
      ((this.isProjectionDirty ||= t.isProjectionDirty),
        (this.isTransformDirty ||= t.isTransformDirty),
        (this.isSharedProjectionDirty ||= t.isSharedProjectionDirty));
      let n = !!this.resumingFrom || this !== t;
      if (!(
        e ||
        (n && this.isSharedProjectionDirty) ||
        this.isProjectionDirty ||
        this.parent?.isProjectionDirty ||
        this.attemptToResolveRelativeTarget ||
        this.root.updateBlockedByResize
      ))
        return;
      let { layout: r, layoutId: i } = this.options;
      if (!this.layout || !(r || i)) return;
      this.resolvedRelativeTargetAt = R.timestamp;
      let a = this.getClosestProjectingParent();
      (!this.targetDelta &&
        !this.relativeTarget &&
        (this.options.layoutAnchor !== !1 && a && a.layout
          ? this.createRelativeTarget(a, this.layout.layoutBox, a.layout.layoutBox)
          : this.removeRelativeTarget()),
        !(!this.relativeTarget && !this.targetDelta) &&
          (this.target || ((this.target = $()), (this.targetWithTransforms = $())),
          this.relativeTarget &&
          this.relativeTargetOrigin &&
          this.relativeParent &&
          this.relativeParent.target
            ? (this.forceRelativeParentToResolveTarget(),
              Mr(
                this.target,
                this.relativeTarget,
                this.relativeParent.target,
                this.options.layoutAnchor || void 0
              ))
            : this.targetDelta
              ? (this.resumingFrom
                  ? this.applyTransform(this.layout.layoutBox, !1, this.target)
                  : Er(this.target, this.layout.layoutBox),
                En(this.target, this.targetDelta))
              : Er(this.target, this.layout.layoutBox),
          this.attemptToResolveRelativeTarget &&
            ((this.attemptToResolveRelativeTarget = !1),
            this.options.layoutAnchor !== !1 &&
            a &&
            !!a.resumingFrom == !!this.resumingFrom &&
            !a.options.layoutScroll &&
            a.target &&
            this.animationProgress !== 1
              ? this.createRelativeTarget(a, this.target, a.target)
              : (this.relativeParent = this.relativeTarget = void 0)),
          Sd.value && pf.calculatedTargetDeltas++));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || yn(this.parent.latestValues) || xn(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    createRelativeTarget(e, t, n) {
      ((this.relativeParent = e),
        this.forceRelativeParentToResolveTarget(),
        (this.relativeTarget = $()),
        (this.relativeTargetOrigin = $()),
        Pr(this.relativeTargetOrigin, t, n, this.options.layoutAnchor || void 0),
        Er(this.relativeTarget, this.relativeTargetOrigin));
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      let e = this.getLead(),
        t = !!this.resumingFrom || this !== e,
        n = !0;
      if (
        ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (n = !1),
        t && (this.isSharedProjectionDirty || this.isTransformDirty) && (n = !1),
        this.resolvedRelativeTargetAt === R.timestamp && (n = !1),
        n)
      )
        return;
      let { layout: r, layoutId: i } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(r || i))
      )
        return;
      Er(this.layoutCorrected, this.layout.layoutBox);
      let a = this.treeScale.x,
        o = this.treeScale.y;
      (Dn(this.layoutCorrected, this.treeScale, this.path, t),
        e.layout &&
          !e.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((e.target = e.layout.layoutBox), (e.targetWithTransforms = $())));
      let { target: s } = e;
      if (!s) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      (!this.projectionDelta || !this.prevProjectionDelta
        ? this.createProjectionDeltas()
        : (Dr(this.prevProjectionDelta.x, this.projectionDelta.x),
          Dr(this.prevProjectionDelta.y, this.projectionDelta.y)),
        Ar(this.projectionDelta, this.layoutCorrected, s, this.latestValues),
        (this.treeScale.x !== a ||
          this.treeScale.y !== o ||
          !Kr(this.projectionDelta.x, this.prevProjectionDelta.x) ||
          !Kr(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
          ((this.hasProjected = !0),
          this.scheduleRender(),
          this.notifyListeners(`projectionUpdate`, s)),
        Sd.value && pf.calculatedProjections++);
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(e = !0) {
      if ((this.options.visualElement?.scheduleRender(), e)) {
        let e = this.getStack();
        e && e.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      ((this.prevProjectionDelta = Od()),
        (this.projectionDelta = Od()),
        (this.projectionDeltaWithTransform = Od()));
    }
    setAnimationOrigin(e, t = !1, n) {
      let r = this.snapshot,
        i = r ? r.latestValues : {},
        a = { ...this.latestValues },
        o = Od();
      ((!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !t));
      let s = $(),
        c = (r ? r.source : void 0) !== (this.layout ? this.layout.source : void 0),
        l = this.getStack(),
        u = !l || l.members.length <= 1,
        d = !!(c && !u && this.options.crossfade === !0 && !this.path.some(Ei));
      this.animationProgress = 0;
      let f,
        p = n?.interpolateProjection(e);
      ((this.mixTargetDelta = (t) => {
        let n = t / 1e3,
          r = p?.(n);
        (r
          ? ((o.x.translate = r.x),
            (o.x.scale = W(e.x.scale, 1, n)),
            (o.x.origin = e.x.origin),
            (o.x.originPoint = e.x.originPoint),
            (o.y.translate = r.y),
            (o.y.scale = W(e.y.scale, 1, n)),
            (o.y.origin = e.y.origin),
            (o.y.originPoint = e.y.originPoint))
          : (Ci(o.x, e.x, n), Ci(o.y, e.y, n)),
          this.setTargetDelta(o),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (Pr(
              s,
              this.layout.layoutBox,
              this.relativeParent.layout.layoutBox,
              this.options.layoutAnchor || void 0
            ),
            Ti(this.relativeTarget, this.relativeTargetOrigin, s, n),
            f && Hr(this.relativeTarget, f) && (this.isProjectionDirty = !1),
            (f ||= $()),
            Er(f, this.relativeTarget)),
          c && ((this.animationValues = a), Xr(a, i, this.latestValues, n, d, u)),
          r &&
            r.rotate !== void 0 &&
            ((this.animationValues ||= a), (this.animationValues.pathRotation = r.rotate)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = n));
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0));
    }
    startAnimation(e) {
      (this.notifyListeners(`animationStart`),
        this.currentAnimation?.stop(),
        this.resumingFrom?.currentAnimation?.stop(),
        (this.pendingAnimation &&= (K(this.pendingAnimation), void 0)),
        (this.pendingAnimation = G.update(() => {
          ((df.hasAnimatedSinceResize = !0),
            (this.motionValue ||= O(0)),
            this.motionValue.jump(0, !1),
            (this.currentAnimation = $r(this.motionValue, [0, 1e3], {
              ...e,
              velocity: 0,
              isSync: !0,
              onUpdate: (t) => {
                (this.mixTargetDelta(t), e.onUpdate && e.onUpdate(t));
              },
              onComplete: () => {
                (e.onComplete && e.onComplete(), this.completeAnimation());
              },
            })),
            Qe(this.currentAnimation, this),
            this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0));
        })));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      let e = this.getStack();
      (e && e.exitAnimationComplete(),
        (this.resumingFrom = this.currentAnimation = this.animationValues = void 0),
        this.notifyListeners(`animationComplete`));
    }
    finishAnimation() {
      (this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(hf), this.currentAnimation.stop()),
        this.completeAnimation());
    }
    applyTransformsToTarget() {
      let e = this.getLead(),
        { targetWithTransforms: t, layout: n, latestValues: r } = e,
        { target: i } = e;
      if (!(!t || !i || !n)) {
        if (
          this !== e &&
          this.layout &&
          n &&
          ki(this.options.animationType, this.layout.layoutBox, n.layoutBox)
        ) {
          i = this.target || $();
          let t = A(this.layout.layoutBox.x);
          ((i.x.min = e.target.x.min), (i.x.max = i.x.min + t));
          let n = A(this.layout.layoutBox.y);
          ((i.y.min = e.target.y.min), (i.y.max = i.y.min + n));
        }
        (Er(t, i), An(t, r), Ar(this.projectionDeltaWithTransform, this.layoutCorrected, t, r));
      }
    }
    registerSharedNode(e, t) {
      (this.sharedNodes.has(e) || this.sharedNodes.set(e, new uf()),
        this.sharedNodes.get(e).add(t));
      let n = t.options.initialPromotionConfig;
      t.promote({
        transition: n ? n.transition : void 0,
        preserveFollowOpacity:
          n && n.shouldPreserveFollowOpacity ? n.shouldPreserveFollowOpacity(t) : void 0,
      });
    }
    isLead() {
      let e = this.getStack();
      return !e || e.lead === this;
    }
    getLead() {
      let { layoutId: e } = this.options;
      return (e && this.getStack()?.lead) || this;
    }
    getPrevLead() {
      let { layoutId: e } = this.options;
      return e ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      let { layoutId: e } = this.options;
      if (e) return this.root.sharedNodes.get(e);
    }
    promote({ needsReset: e, transition: t, preserveFollowOpacity: n } = {}) {
      let r = this.getStack();
      (r && r.promote(this, n),
        e && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        t && this.setOptions({ transition: t }));
    }
    relegate() {
      let e = this.getStack();
      return e ? e.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      let { visualElement: e } = this.options;
      if (!e) return;
      let t = !1,
        { latestValues: n } = e;
      if (
        ((n.z || n.rotate || n.rotateX || n.rotateY || n.rotateZ || n.skewX || n.skewY) && (t = !0),
        !t)
      )
        return;
      let r = {};
      n.z && ri(`z`, e, r, this.animationValues);
      for (let t = 0; t < mf.length; t++)
        (ri(`rotate${mf[t]}`, e, r, this.animationValues),
          ri(`skew${mf[t]}`, e, r, this.animationValues));
      e.render();
      for (let t in r)
        (e.setStaticValue(t, r[t]), this.animationValues && (this.animationValues[t] = r[t]));
      e.scheduleRender();
    }
    applyProjectionStyles(e, t) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        e.visibility = `hidden`;
        return;
      }
      let n = this.getTransformTemplate();
      if (this.needsReset) {
        ((this.needsReset = !1),
          (e.visibility = ``),
          (e.opacity = ``),
          (e.pointerEvents = ni(t?.pointerEvents) || ``),
          (e.transform = n ? n(this.latestValues, ``) : `none`));
        return;
      }
      let r = this.getLead();
      if (!this.projectionDelta || !this.layout || !r.target) {
        (this.options.layoutId &&
          ((e.opacity = this.latestValues.opacity === void 0 ? 1 : this.latestValues.opacity),
          (e.pointerEvents = ni(t?.pointerEvents) || ``)),
          this.hasProjected &&
            !bn(this.latestValues) &&
            ((e.transform = n ? n({}, ``) : `none`), (this.hasProjected = !1)));
        return;
      }
      e.visibility = ``;
      let i = r.animationValues || r.latestValues;
      this.applyTransformsToTarget();
      let a = Yr(this.projectionDeltaWithTransform, this.treeScale, i);
      (n && (a = n(i, a)), (e.transform = a));
      let { x: o, y: s } = this.projectionDelta;
      ((e.transformOrigin = `${o.origin * 100}% ${s.origin * 100}% 0`),
        r.animationValues
          ? (e.opacity =
              r === this
                ? (i.opacity ?? this.latestValues.opacity ?? 1)
                : this.preserveOpacity
                  ? this.latestValues.opacity
                  : i.opacityExit)
          : (e.opacity =
              r === this
                ? i.opacity === void 0
                  ? ``
                  : i.opacity
                : i.opacityExit === void 0
                  ? 0
                  : i.opacityExit));
      for (let t in Vd) {
        if (i[t] === void 0) continue;
        let { correct: n, applyTo: o, isCSSVariable: s } = Vd[t],
          c = a === `none` ? i[t] : n(i[t], r);
        if (o) {
          let t = o.length;
          for (let n = 0; n < t; n++) e[o[n]] = c;
        } else s ? (this.options.visualElement.renderState.vars[t] = c) : (e[t] = c);
      }
      this.options.layoutId && (e.pointerEvents = r === this ? ni(t?.pointerEvents) || `` : `none`);
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = this.dragSnapshot = this.dragAncestor = void 0;
    }
    resetTree() {
      (this.root.nodes.forEach((e) => e.currentAnimation?.stop()),
        this.root.nodes.forEach(di),
        this.root.sharedNodes.clear());
    }
  };
}
function oi(e) {
  (e.updateLayout(), mi(e));
}
function si(e) {
  let t = e.resumeFrom?.snapshot || e.snapshot;
  if (e.isLead() && e.layout && t && e.hasListeners(`didUpdate`)) {
    let { layoutBox: n, measuredBox: r } = e.layout,
      { animationType: i } = e.options,
      a = t.source !== e.layout.source;
    if (i === `size`)
      qr((e) => {
        let r = a ? t.measuredBox[e] : t.layoutBox[e],
          i = A(r);
        ((r.min = n[e].min), (r.max = r.min + i));
      });
    else if (i === `x` || i === `y`) {
      let e = i === `x` ? `y` : `x`;
      Tr(a ? t.measuredBox[e] : t.layoutBox[e], n[e]);
    } else
      ki(i, t.layoutBox, n) &&
        qr((r) => {
          let i = a ? t.measuredBox[r] : t.layoutBox[r],
            o = A(n[r]);
          ((i.max = i.min + o),
            e.relativeTarget &&
              !e.currentAnimation &&
              ((e.isProjectionDirty = !0),
              (e.relativeTarget[r].max = e.relativeTarget[r].min + o)));
        });
    let o = Od();
    Ar(o, n, t.layoutBox);
    let s = Od();
    a ? Ar(s, e.applyTransform(r, !0), t.measuredBox) : Ar(s, n, t.layoutBox);
    let c = !Br(o),
      l = !1;
    if (!e.resumeFrom) {
      let r = e.getClosestProjectingParent();
      if (r && !r.resumeFrom) {
        let { snapshot: i, layout: a } = r;
        if (i && a) {
          let o = e.options.layoutAnchor || void 0,
            s = $();
          Pr(s, t.layoutBox, i.layoutBox, o);
          let c = $();
          (Pr(c, n, a.layoutBox, o),
            Wr(s, c) || (l = !0),
            r.options.layoutRoot &&
              ((e.relativeTarget = c), (e.relativeTargetOrigin = s), (e.relativeParent = r)));
        }
      }
    }
    e.notifyListeners(`didUpdate`, {
      layout: n,
      snapshot: t,
      delta: s,
      layoutDelta: o,
      hasLayoutChanged: c,
      hasRelativeLayoutChanged: l,
    });
  } else if (e.isLead()) {
    let { onExitComplete: t } = e.options;
    t && t();
  }
  e.options.transition = void 0;
}
function ci(e) {
  (Sd.value && pf.nodes++,
    e.parent &&
      (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
      (e.isSharedProjectionDirty ||= !!(
        e.isProjectionDirty ||
        e.parent.isProjectionDirty ||
        e.parent.isSharedProjectionDirty
      )),
      (e.isTransformDirty ||= e.parent.isTransformDirty)));
}
function li(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function ui(e) {
  e.clearSnapshot();
}
function di(e) {
  e.clearMeasurements();
}
function fi(e) {
  ((e.isLayoutDirty = !0), e.updateLayout());
}
function pi(e) {
  e.isLayoutDirty = !1;
}
function mi(e) {
  let { snapshot: t, dragAncestor: n } = e,
    r = n?.layout;
  if (!t || !r || e.resumeFrom || e.isAnimationBlocked) return;
  let i = n.dragSnapshot;
  qr((e) => k(t.layoutBox[e], r.layoutBox[e].min - i.layoutBox[e].min));
}
function hi(e) {
  e.isAnimationBlocked &&
    e.layout &&
    !e.isLayoutDirty &&
    ((e.snapshot = e.dragSnapshot || e.layout), (e.isLayoutDirty = !0));
}
function gi(e) {
  e.relativeTarget &&
    e.relativeParent?.isLayoutDirty &&
    (e.currentAnimation
      ? (e.isLayoutDirty = !0)
      : ((e.targetDelta = void 0), e.removeRelativeTarget()));
}
function _i(e) {
  let { visualElement: t } = e.options;
  (t && t.getProps().onBeforeLayoutMeasure && t.notify(`BeforeLayoutMeasure`), e.resetTransform());
}
function vi(e) {
  (e.finishAnimation(),
    (e.targetDelta = e.relativeTarget = e.target = void 0),
    (e.isProjectionDirty = !0));
}
function yi(e) {
  e.resolveTargetDelta();
}
function bi(e) {
  e.calcProjection();
}
function xi(e) {
  e.resetSkewAndRotation();
}
function Si(e) {
  e.removeLeadSnapshot();
}
function Ci(e, t, n) {
  ((e.translate = W(t.translate, 0, n)),
    (e.scale = W(t.scale, 1, n)),
    (e.origin = t.origin),
    (e.originPoint = t.originPoint));
}
function wi(e, t, n, r) {
  ((e.min = W(t.min, n.min, r)), (e.max = W(t.max, n.max, r)));
}
function Ti(e, t, n, r) {
  (wi(e.x, t.x, n.x, r), wi(e.y, t.y, n.y, r));
}
function Ei(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
function Di(e) {
  ((e.min = bf(e.min)), (e.max = bf(e.max)));
}
function Oi(e) {
  (Di(e.x), Di(e.y));
}
function ki(e, t, n) {
  return e === `position` || (e === `preserve-aspect` && !Or(Gr(t), Gr(n), 0.2));
}
function Ai(e) {
  return e !== e.root && e.scroll?.wasRoot;
}
function ji() {
  let e = new Set(),
    t = new WeakMap(),
    n = () => e.forEach(Sf);
  return {
    add: (r) => {
      (e.add(r), t.set(r, r.addEventListener(`willUpdate`, n)));
    },
    remove: (r) => {
      e.delete(r);
      let i = t.get(r);
      (i && (i(), t.delete(r)), n());
    },
    dirty: n,
  };
}
function Mi(e, t) {
  if (typeof e == `function`) return e(t);
  e != null && (e.current = t);
}
function Ni(...e) {
  return (t) => {
    let n = !1,
      r = e.map((e) => {
        let r = Mi(e, t);
        return (!n && typeof r == `function` && (n = !0), r);
      });
    if (n)
      return () => {
        for (let t = 0; t < r.length; t++) {
          let n = r[t];
          typeof n == `function` ? n() : Mi(e[t], null);
        }
      };
  };
}
function Pi(...e) {
  return g(Ni(...e), e);
}
function Fi({ children: e, isPresent: t, anchorX: i, anchorY: a, root: s, pop: c }) {
  let l = n(),
    u = w(null),
    d = w({ width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0, direction: `ltr` }),
    { nonce: f } = o(Tf),
    p = Pi(u, c === !1 ? void 0 : (e.props?.ref ?? e?.ref));
  return (
    r(() => {
      let { width: e, height: n, top: r, left: o, right: p, bottom: m, direction: h } = d.current;
      if (t || c === !1 || !u.current || !e || !n) return;
      let g = h === `rtl`,
        _ = i === `left` ? (g ? `right: ${p}` : `left: ${o}`) : g ? `left: ${o}` : `right: ${p}`,
        v = a === `bottom` ? `bottom: ${m}` : `top: ${r}`,
        y = u.current;
      y.dataset.motionPopId = l;
      let b = y.ownerDocument,
        x = b.createElement(`style`);
      f && (x.nonce = f);
      let S = s ?? b.head;
      return (
        S.appendChild(x),
        x.sheet &&
          x.sheet.insertRule(`
          [data-motion-pop-id="${l}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${n}px !important;
            ${_}px !important;
            ${v}px !important;
          }
        `),
        () => {
          (u.current?.removeAttribute(`data-motion-pop-id`), S.contains(x) && S.removeChild(x));
        }
      );
    }, [t]),
    x(Ef, {
      isPresent: t,
      childRef: u,
      sizeRef: d,
      pop: c,
      children: c === !1 ? e : T(e, { ref: p }),
    })
  );
}
function j(e) {
  let t = w(null);
  return (t.current === null && (t.current = e()), t.current);
}
function Ii() {
  return new Map();
}
function Li(e = !0) {
  let t = o(Es);
  if (t === null) return [!0, null];
  let { isPresent: r, onExitComplete: i, register: a } = t,
    s = n();
  d(() => {
    if (e) return a(s);
  }, [e]);
  let c = g(() => e && i && i(s), [s, i, e]);
  return !r && i ? [!1, c] : [!0];
}
function Ri(e) {
  let t = [];
  return (
    s.forEach(e, (e) => {
      h(e) && t.push(e);
    }),
    t
  );
}
function zi() {
  let e = w(!1);
  return (
    Ts(
      () => (
        (e.current = !0),
        () => {
          e.current = !1;
        }
      ),
      []
    ),
    e
  );
}
function Bi() {
  let e = zi(),
    [t, n] = C(0),
    r = g(() => {
      e.current && n(t + 1);
    }, [t]);
  return [g(() => G.postRender(r), [r]), t];
}
function Vi() {
  if (If) return;
  let e = {};
  for (let t in Ff) e[t] = { isEnabled: (e) => Ff[t].some((t) => !!e[t]) };
  (fr(e), (If = !0));
}
function Hi() {
  return (Vi(), pr());
}
function Ui(e) {
  let t = Hi();
  for (let n in e) t[n] = { ...t[n], ...e[n] };
  fr(t);
}
function Wi({ children: e, ...t }) {
  let n = o(Tf);
  ((t = { ...n, ...t }),
    (t.transition = At(t.transition, n.transition)),
    (t.isStatic = j(() => t.isStatic)));
  let r = c(
    () => t,
    [
      JSON.stringify(t.transition),
      t.transformPagePoint,
      t.reducedMotion,
      t.skipAnimations,
      t.isValidProp,
    ]
  );
  return x(Tf.Provider, { value: r, children: e });
}
function Gi(e) {
  return (
    e.startsWith(`while`) ||
    (e.startsWith(`drag`) && e !== `draggable`) ||
    e.startsWith(`layout`) ||
    e.startsWith(`onTap`) ||
    e.startsWith(`onPan`) ||
    e.startsWith(`onLayout`) ||
    Rf.has(e)
  );
}
function Ki(e, t) {
  return e.startsWith(`on`) ? !Gi(e) : (t?.(e) ?? !Gi(e));
}
function qi(e, t, n, r) {
  let i = {};
  for (let a in e)
    (a === `values` && typeof e.values == `object`) ||
      Z(e[a]) ||
      ((Ki(a, r) ||
        (n === !0 && Gi(a)) ||
        (!t && !Gi(a)) ||
        (e.draggable && a.startsWith(`onDrag`))) &&
        (i[a] = e[a]));
  return i;
}
function Ji({ scrapeMotionValuesFromProps: e, createRenderState: t }, n, r, i) {
  return { latestValues: Yi(n, r, i, e), renderState: t() };
}
function Yi(e, t, n, r) {
  let i = {},
    a = r(e, {});
  for (let e in a) i[e] = ni(a[e]);
  let { initial: o, animate: s } = e,
    c = cr(e),
    l = lr(e);
  t &&
    l &&
    !c &&
    e.inherit !== !1 &&
    (o === void 0 && (o = t.initial), s === void 0 && (s = t.animate));
  let u = n ? n.initial === !1 : !1;
  u ||= o === !1;
  let d = u ? s : o;
  if (d && typeof d != `boolean` && !or(d)) {
    let t = Array.isArray(d) ? d : [d];
    for (let n = 0; n < t.length; n++) {
      let r = It(e, t[n]);
      if (r) {
        let { transitionEnd: e, transition: t, ...n } = r;
        for (let e in n) {
          let t = n[e];
          if (Array.isArray(t)) {
            let e = u ? t.length - 1 : 0;
            t = t[e];
          }
          t !== null && (i[e] = t);
        }
        for (let t in e) i[t] = e[t];
      }
    }
  }
  return i;
}
function Xi(e, t) {
  if (cr(e)) {
    let { initial: t, animate: n } = e;
    return { initial: t === !1 || sr(t) ? t : void 0, animate: sr(n) ? n : void 0 };
  }
  return e.inherit === !1 ? {} : t;
}
function Zi(e) {
  let { initial: t, animate: n } = Xi(e, o(Lf));
  return c(() => ({ initial: t, animate: n }), [Qi(t), Qi(n)]);
}
function Qi(e) {
  return Array.isArray(e) ? e.join(` `) : e;
}
function $i(e, t, n) {
  for (let r in t) !Z(t[r]) && !gr(r, n) && (e[r] = t[r]);
}
function ea({ transformTemplate: e }, t) {
  return c(() => {
    let n = Vf();
    return (ln(n, t, e), Object.assign({}, n.vars, n.style));
  }, [t]);
}
function ta(e, t) {
  let n = e.style || {},
    r = {};
  return ($i(r, n, e), Object.assign(r, ea(e, t)), r);
}
function na(e, t) {
  let n = {},
    r = ta(e, t);
  return (
    e.drag &&
      e.dragListener !== !1 &&
      ((n.draggable = !1),
      (r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = `none`),
      (r.touchAction = e.drag === !0 ? `none` : `pan-${e.drag === `x` ? `y` : `x`}`)),
    e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0),
    (n.style = r),
    n
  );
}
function ra(e, t, n, r) {
  let i = c(() => {
    let n = Hf();
    return (dn(n, t, Wd(r), e.transformTemplate, e.style), { ...n.attrs, style: { ...n.style } });
  }, [t]);
  if (e.style) {
    let t = {};
    ($i(t, e.style, e), (i.style = { ...t, ...i.style }));
  }
  return i;
}
function ia(e) {
  return typeof e != `string` || e.includes(`-`) ? !1 : !!(Uf.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
function aa(e, t, n, { latestValues: r }, i, o = !1, s, l) {
  let u = ((s ?? ia(e)) ? ra : na)(t, r, i, e),
    d = qi(t, typeof e == `string`, o, l),
    f = e === a ? {} : { ...d, ...u, ref: n },
    { children: p } = t,
    h = c(() => (Z(p) ? p.get() : p), [p]);
  return m(e, { ...f, children: h });
}
function oa(e, t, n) {
  let i = w(n);
  r(() => {
    i.current = n;
  });
  let a = w(null);
  return g(
    (n) => {
      (n && e.onMount?.(n), t && (n ? t.mount(n) : t.unmount()));
      let r = i.current;
      if (typeof r == `function`)
        if (n) {
          let e = r(n);
          typeof e == `function` && (a.current = e);
        } else a.current ? (a.current(), (a.current = null)) : r(n);
      else r && (r.current = n);
    },
    [t]
  );
}
function sa(e) {
  return e && typeof e == `object` && Object.prototype.hasOwnProperty.call(e, `current`);
}
function ca(e, t, n, i, a, s) {
  let { visualElement: c } = o(Lf),
    u = o(Pf),
    f = o(Es),
    p = o(Tf),
    m = p.reducedMotion,
    h = p.skipAnimations,
    g = w(null),
    _ = w(!1);
  ((i ||= u.renderer),
    !g.current &&
      i &&
      ((g.current = i(e, {
        visualState: t,
        parent: c,
        props: n,
        presenceContext: f,
        blockInitialAnimation: f ? f.initial === !1 : !1,
        reducedMotionConfig: m,
        skipAnimations: h,
        isSVG: s,
      })),
      _.current && g.current && (g.current.manuallyAnimateOnMount = !0)));
  let v = g.current,
    y = o(Bf);
  v && !v.projection && a && (v.type === `html` || v.type === `svg`) && la(g.current, n, a, y);
  let b = w(!1);
  r(() => {
    v && b.current && v.update(n, f);
  });
  let x = n[Au],
    S = w(
      !!x && l !== void 0 && !l.MotionHandoffIsComplete?.(x) && l.MotionHasOptimisedAnimation?.(x)
    );
  return (
    Ts(() => {
      !_.current || !v || (v.animationState?.animateChanges(), (v.enteringChildren = void 0));
    }, []),
    Ts(() => {
      ((_.current = !0),
        v &&
          ((b.current = !0),
          (l.MotionIsMounted = !0),
          v.updateFeatures(),
          v.scheduleRenderMicrotask(),
          S.current && v.animationState && v.animationState.animateChanges()));
    }),
    d(() => {
      v &&
        (!S.current && v.animationState && v.animationState.animateChanges(),
        (S.current &&=
          (queueMicrotask(() => {
            l.MotionHandoffMarkAsComplete?.(x);
          }),
          !1)),
        (v.enteringChildren = void 0));
    }),
    v
  );
}
function la(e, t, n, r) {
  let {
    layoutId: i,
    layout: a,
    drag: o,
    dragConstraints: s,
    layoutScroll: c,
    layoutRoot: l,
    layoutAnchor: u,
    layoutCrossfade: d,
  } = t;
  ((e.projection = new n(e.latestValues, t[`data-framer-portal-id`] ? void 0 : ua(e.parent))),
    e.projection.setOptions({
      layoutId: i,
      layout: a,
      alwaysMeasureLayout: !!o || (s && sa(s)),
      visualElement: e,
      animationType: typeof a == `string` ? a : `both`,
      initialPromotionConfig: r,
      crossfade: d,
      layoutScroll: c,
      layoutRoot: l,
      layoutAnchor: u,
    }));
}
function ua(e) {
  if (e) return e.options.allowProjection === !1 ? ua(e.parent) : e.projection;
}
function da(e, { forwardMotionProps: t = !1, type: n } = {}, r, i) {
  r && Ui(r);
  let a = n ? n === `svg` : ia(e),
    s = a ? Gf : Wf;
  function c(n, c) {
    let u,
      d = { ...o(Tf), ...n, layoutId: fa(n) },
      { isStatic: f, isValidProp: p } = d,
      m = Zi(n),
      h = s(n, f);
    if (!f && l !== void 0) {
      pa(d, r);
      let t = ma(d);
      ((u = t.MeasureLayout), (m.visualElement = ca(e, h, d, i, t.ProjectionNode, a)));
    }
    return S(Lf.Provider, {
      value: m,
      children: [
        u && m.visualElement ? x(u, { visualElement: m.visualElement, ...d }) : null,
        aa(e, n, oa(h, m.visualElement, c), h, f, t, a, p),
      ],
    });
  }
  c.displayName = `motion.${typeof e == `string` ? e : `create(${e.displayName ?? e.name ?? ``})`}`;
  let u = y(c);
  return ((u[Kf] = e), u);
}
function fa({ layoutId: e }) {
  let t = o(Cs).id;
  return t && e !== void 0 ? t + `-` + e : e;
}
function pa(e, t) {
  o(Pf).strict;
}
function ma(e) {
  let { drag: t, layout: n } = Hi();
  if (!t && !n) return {};
  let r = { ...t, ...n };
  return {
    MeasureLayout: t?.isEnabled(e) || n?.isEnabled(e) ? r.MeasureLayout : void 0,
    ProjectionNode: r.ProjectionNode,
  };
}
function ha(e, t) {
  if (typeof Proxy > `u`) return da;
  let n = new Map(),
    r = (n, r) => da(n, r, e, t);
  return new Proxy((e, t) => r(e, t), {
    get: (i, a) => (a === `create` ? r : (n.has(a) || n.set(a, da(a, void 0, e, t)), n.get(a))),
  });
}
function ga(e) {
  return { point: { x: e.pageX, y: e.pageY } };
}
function _a(e, t, n, r) {
  return ei(e, t, Zf(n), r);
}
function va(e, t) {
  let n = Qf(e.x, t.x),
    r = Qf(e.y, t.y);
  return Math.sqrt(n ** 2 + r ** 2);
}
function ya(e, t) {
  return t ? { point: t(e.point) } : e;
}
function ba(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function xa({ point: e }, t) {
  return { point: e, delta: ba(e, Ca(t)), offset: ba(e, Sa(t)), velocity: wa(t, 0.1) };
}
function Sa(e) {
  return e[0];
}
function Ca(e) {
  return e[e.length - 1];
}
function wa(e, t) {
  if (e.length < 2) return { x: 0, y: 0 };
  let n = e.length - 1,
    r = null,
    i = Ca(e);
  for (; n >= 0 && ((r = e[n]), !(i.timestamp - r.timestamp > I(t)));) n--;
  if (!r) return { x: 0, y: 0 };
  r === e[0] && e.length > 2 && i.timestamp - r.timestamp > I(t) * 2 && (r = e[1]);
  let a = L(i.timestamp - r.timestamp);
  if (a === 0) return { x: 0, y: 0 };
  let o = { x: (i.x - r.x) / a, y: (i.y - r.y) / a };
  return (o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o);
}
function Ta(e, { min: t, max: n }, r) {
  return (
    t !== void 0 && e < t
      ? (e = r ? W(t, e, r.min) : Math.max(e, t))
      : n !== void 0 && e > n && (e = r ? W(n, e, r.max) : Math.min(e, n)),
    e
  );
}
function Ea(e, t, n) {
  return {
    min: t === void 0 ? void 0 : e.min + t,
    max: n === void 0 ? void 0 : e.max + n - (e.max - e.min),
  };
}
function Da(e, { top: t, left: n, bottom: r, right: i }) {
  return { x: Ea(e.x, n, i), y: Ea(e.y, t, r) };
}
function Oa(e, t) {
  let n = t.min - e.min,
    r = t.max - e.max;
  return (t.max - t.min < e.max - e.min && ([n, r] = [r, n]), { min: n, max: r });
}
function ka(e, t) {
  return { x: Oa(e.x, t.x), y: Oa(e.y, t.y) };
}
function Aa(e, t) {
  let n = 0.5,
    r = A(e),
    i = A(t);
  return (
    i > r ? (n = F(t.min, t.max - r, e.min)) : r > i && (n = F(e.min, e.max - i, t.min)),
    M(0, 1, n)
  );
}
function ja(e, t) {
  let n = {};
  return (
    t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
  );
}
function Ma(e = rp) {
  return (
    e === !1 ? (e = 0) : e === !0 && (e = rp),
    { x: Na(e, `left`, `right`), y: Na(e, `top`, `bottom`) }
  );
}
function Na(e, t, n) {
  return { min: Pa(e, t), max: Pa(e, n) };
}
function Pa(e, t) {
  return typeof e == `number` ? e : e[t] || 0;
}
function Fa(e) {
  let t = !0;
  return () => {
    if (t) {
      t = !1;
      return;
    }
    e();
  };
}
function Ia(e, t, n) {
  let r = Zn(e, Fa(n)),
    i = Zn(t, Fa(n));
  return () => {
    (r(), i());
  };
}
function La(e, t, n) {
  return (t === !0 || t === e) && (n === null || n === e);
}
function Ra(e, t = 10) {
  let n = null;
  return (Math.abs(e.y) > t ? (n = `y`) : Math.abs(e.x) > t && (n = `x`), n);
}
function za(e) {
  let [t, n] = Li(),
    r = o(Cs);
  return x(up, { ...e, layoutGroup: r, switchLayoutGroup: o(Bf), isPresent: t, safeToRemove: n });
}
function Ba(e, t, n) {
  let { props: r } = e;
  e.animationState && r.whileHover && e.animationState.setActive(`whileHover`, n === `Start`);
  let i = r[`onHover` + n];
  i && G.postRender(() => i(t, ga(t)));
}
function Va(e, t, n) {
  let { props: r } = e;
  if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
  e.animationState && r.whileTap && e.animationState.setActive(`whileTap`, n === `Start`);
  let i = r[`onTap` + (n === `End` ? `` : n)];
  i && G.postRender(() => i(t, ga(t)));
}
function Ha({ root: e, ...t }) {
  let n = e || document;
  gp.has(n) || gp.set(n, {});
  let r = gp.get(n),
    i = JSON.stringify(t);
  return (r[i] || (r[i] = new IntersectionObserver(vp, { root: e, ...t })), r[i]);
}
function Ua(e, t, n) {
  let r = Ha(t);
  return (
    hp.set(e, n),
    r.observe(e),
    () => {
      (hp.delete(e), r.unobserve(e));
    }
  );
}
function Wa({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
function Ga(e, t, n) {
  r(() => e.on(t, n), [e, t, n]);
}
function Ka(e, t) {
  let n = e === document.scrollingElement,
    r = (n && document.body) || e,
    i = kp.get(r);
  i || kp.set(r, (i = getComputedStyle(r)));
  let { writingMode: a, flexDirection: o } = i,
    s = (t === `x`) !== /^[vs]/.test(a);
  return (
    (s ? (i.direction === `rtl`) != (a === `sideways-lr`) : a.endsWith(`rl`)) !==
    (!n &&
      i.display.includes(`flex`) &&
      (s === (o[0] === `c`) ? i.flexWrap : o).endsWith(`reverse`))
  );
}
function qa(e, t, n, r) {
  let i = n[t],
    { length: a, position: o } = Op[t],
    s = i.current,
    c = n.time,
    l = e[`scroll${o}`];
  ((i.current = Ka(e, t) ? -l || 0 : l),
    (i.containerLength = e[`client${a}`]),
    (i.targetLength = e[`scroll${a}`]),
    (i.scrollLength = i.targetLength - i.containerLength),
    (i.offset.length = 0),
    (i.offset[0] = 0),
    (i.offset[1] = i.scrollLength),
    (i.progress = M(0, 1, F(0, i.scrollLength, i.current))));
  let u = r - c;
  i.velocity = u > Tp ? 0 : Ms(i.current - s, u);
}
function Ja(e, t, n) {
  for (let r in Op) qa(e, r, t, n);
  t.time = n;
}
function Ya(e, t, n = 0) {
  let r = 0;
  if ((e in Ap && (e = Ap[e]), typeof e == `string`)) {
    let t = parseFloat(e);
    e.endsWith(`px`)
      ? (r = t)
      : e.endsWith(`%`)
        ? (e = t / 100)
        : e.endsWith(`vw`)
          ? (r = (t / 100) * document.documentElement.clientWidth)
          : e.endsWith(`vh`)
            ? (r = (t / 100) * document.documentElement.clientHeight)
            : (e = t);
  }
  return (typeof e == `number` && (r = t * e), n + r);
}
function Xa(e, t, n, r) {
  let i = Array.isArray(e) ? e : jp,
    a = 0,
    o = 0;
  return (
    typeof e == `number`
      ? (i = [e, e])
      : typeof e == `string` &&
        ((e = e.trim()), (i = e.includes(` `) ? e.split(` `) : [e, Ap[e] ? e : `0`])),
    (a = Ya(i[0], n, r)),
    (o = Ya(i[1], t)),
    a - o
  );
}
function Za(e, t) {
  let n = e.length - 1;
  if (n < 1) return 0;
  let r = e[0] > e[n],
    i = (t) => e[r ? n - t : t];
  if (e[0] === e[1] && t < i(0)) return +!!r;
  let a = 0;
  for (; a < n - 1 && t >= i(a + 1);) a++;
  let o = (a + F(i(a), i(a + 1), t)) / n;
  return r ? 1 - o : o;
}
function Qa(e, t) {
  let { offset: n = Mp.All, axis: r = `y` } = t,
    i = e[r];
  i.offset.length = 0;
  let a = n.length;
  for (let e = 0; e < a; e++)
    i.offset[e] = Xa(n[e], i.containerLength, i.targetLength, i.targetOffset);
  i.progress = M(0, 1, Za(i.offset, i.current));
}
function $a(e, t) {
  let n = { x: 0, y: 0 },
    r = e;
  for (; r && r !== t;)
    if (rn(r)) ((n.x += r.offsetLeft), (n.y += r.offsetTop), (r = r.offsetParent));
    else if (r.tagName === `svg`) {
      let e = r.getBoundingClientRect();
      r = r.parentElement;
      let t = r.getBoundingClientRect();
      ((n.x += e.left - t.left), (n.y += e.top - t.top));
    } else if (r instanceof SVGGraphicsElement) {
      let { x: e, y: t } = r.getBBox();
      ((n.x += e), (n.y += t));
      let i = null,
        a = r.parentNode;
      for (; !i;) (a.tagName === `svg` && (i = a), (a = r.parentNode));
      r = i;
    } else break;
  return n;
}
function eo(e) {
  return `getBBox` in e && e.tagName !== `svg`
    ? e.getBBox()
    : { width: e.clientWidth, height: e.clientHeight };
}
function to(e, t, n, r = {}) {
  let { target: i } = r,
    a = i || r.offset;
  return {
    measure: (t) => {
      if (a) {
        n.time = t.time;
        for (let e in Op) {
          let r = e,
            { offset: i } = n[r];
          (Object.assign(n[r], t[r]), (n[r].offset = i));
        }
        if (i && i !== e) {
          let t = $a(i, e),
            r = eo(i);
          ((n.x.targetOffset = t.x),
            (n.y.targetOffset = t.y),
            (n.x.targetLength = r.width),
            (n.y.targetLength = r.height));
        }
        Qa(n, r);
      }
    },
    notify: (e) => t(a ? n : e),
  };
}
function no(e, { container: t = document.scrollingElement, trackContentSize: n = !1, ...r } = {}) {
  if (!t) return P;
  let i = Fp.get(t);
  i || ((i = new Set()), Fp.set(t, i));
  let a = to(t, e, Dp(), r);
  if ((i.add(a), !Np.has(t))) {
    let e = Dp(),
      n = () => {
        Ja(t, e, R.timestamp);
        for (let t of i) t.measure(e);
        G.preUpdate(r);
      },
      r = () => {
        for (let t of i) t.notify(e);
      },
      a = () => G.read(n);
    Np.set(t, a);
    let o = Lp(t);
    (l.addEventListener(`resize`, a),
      t !== document.documentElement && Pp.set(t, Zn(t, a)),
      o.addEventListener(`scroll`, a),
      a());
  }
  if (n && !Ip.has(t)) {
    let e = Np.get(t),
      n = { width: t.scrollWidth, height: t.scrollHeight },
      r = G.read(() => {
        let r = t.scrollWidth,
          i = t.scrollHeight;
        (n.width !== r || n.height !== i) && (e(), (n.width = r), (n.height = i));
      }, !0);
    Ip.set(t, r);
  }
  let o = Np.get(t);
  return (
    G.read(o, !1, !0),
    () => {
      K(o);
      let e = Fp.get(t);
      if (!e || (e.delete(a), e.size)) return;
      Fp.delete(t);
      let n = Np.get(t);
      (Np.delete(t),
        n &&
          (Lp(t).removeEventListener(`scroll`, n),
          Pp.get(t)?.(),
          l.removeEventListener(`resize`, n)));
      let r = Ip.get(t);
      r && (K(r), Ip.delete(t));
    }
  );
}
function ro(e) {
  return l === void 0 ? !1 : e ? Il() : Fl();
}
function io({ container: e, target: t, axis: n }) {
  let r = Rp.get(e);
  r || ((r = new Map()), Rp.set(e, r));
  let i = t ?? `self`,
    a = r.get(i);
  return (
    a || ((a = {}), r.set(i, a)),
    a[n] ||
      (a[n] = t
        ? new ViewTimeline({ subject: t, axis: n })
        : new ScrollTimeline({ source: e, axis: n }))
  );
}
function ao(e = Mp.All) {
  if (e.length !== 2) return;
  let [t, n] = e.map(zp),
    r = [Bp(t), Bp(n)],
    i = n[0] - t[0],
    a = t[1] - n[1];
  if (r[0] && r[1] && (i || a))
    return { points: r, a: i, b: a, cover: !t[0] && i === 1 && a === 1 };
}
function oo(e, t) {
  let { target: n, container: r, axis: i } = t,
    a = n && ao(t.offset),
    o = ro(n) && (n ? !!a : !t.offset),
    s = new Map(),
    c = new Set(),
    l,
    u = !1,
    d = (e, t) => {
      let [n, r] = a.points;
      (t.effect.updateTiming({
        direction: u ? (e === `normal` ? `reverse` : `alternate-reverse`) : e,
      }),
        Object.assign(t, { rangeStart: u ? r : n, rangeEnd: u ? n : r }),
        t.play());
    },
    f = [
      e.attachTimeline({
        get timeline() {
          return o ? io(t) : void 0;
        },
        onAttach:
          a &&
          ((e) => {
            let t = e.effect.getTiming().direction;
            (s.set(e, t), d(t, e));
          }),
        observe: (e) => (
          e.pause(),
          c.add(e),
          (l ||= no((e) => {
            c.forEach((t) => {
              t.time = t.iterationDuration * e[i].progress;
            });
          }, t)),
          () => c.delete(e)
        ),
      }),
    ];
  if (o && a) {
    let { a: e, b: t } = a,
      o = i === `y` ? `clientHeight` : `clientWidth`,
      c = () => {
        u !== (u = e * n[o] + t * r[o] < 0) && s.forEach(d);
      };
    (c(), e * t < 0 && f.push(Zn(c), Zn([n, r], c)));
  }
  return () => {
    (f.forEach((e) => e()), l?.());
  };
}
function so(e, { axis: t = `y`, source: n, container: r = document.scrollingElement, ...i } = {}) {
  if (!r) return P;
  let a = { axis: t, container: n || r, ...i };
  return typeof e == `function` ? no((n) => e(n[t].progress, n), a) : oo(e, a);
}
function co(e, t, n, r) {
  return {
    factory: (i) => {
      let a,
        o = () => {
          if (Hp(n) || Hp(r)) {
            od.read(o);
            return;
          }
          a = so(i, {
            ...t,
            axis: e,
            container: n?.current || void 0,
            target: r?.current || void 0,
          });
        };
      return (
        od.read(o),
        () => {
          (sd(o), a?.());
        }
      );
    },
    times: [0, 1],
    keyframes: [0, 1],
    ease: (e) => e,
    duration: 1,
  };
}
function lo(e, t) {
  return l === void 0 ? !1 : e ? Il() && !!ao(t) : Fl() && !t;
}
function uo({ container: e, target: t, ...n } = {}) {
  let r = j(Vp);
  lo(t, n.offset) &&
    ((r.scrollXProgress.accelerate = co(`x`, n, e, t)),
    (r.scrollYProgress.accelerate = co(`y`, n, e, t)));
  let i = w(null),
    a = w(!1),
    o = g(
      () => (
        (i.current = so(
          (e, { x: t, y: n }) => {
            (r.scrollX.set(t.current),
              r.scrollXProgress.set(t.progress),
              r.scrollY.set(n.current),
              r.scrollYProgress.set(n.progress));
          },
          { ...n, container: e?.current || void 0, target: t?.current || void 0 }
        )),
        () => {
          i.current?.();
        }
      ),
      [e, t, JSON.stringify(n.offset)]
    );
  return (
    Ts(() => {
      if (((a.current = !1), Hp(e) || Hp(t))) {
        a.current = !0;
        return;
      } else return o();
    }, [o]),
    d(() => {
      if (!a.current) return;
      let n,
        r = () => {
          let r = Hp(e),
            i = Hp(t);
          !r && !i && (n = o());
        };
      return (
        od.read(r),
        () => {
          (sd(r), n?.());
        }
      );
    }, [o]),
    r
  );
}
function fo(e) {
  let t = j(() => O(e)),
    { isStatic: n } = o(Tf);
  if (n) {
    let [, n] = C(e);
    d(() => t.on(`change`, n), []);
  }
  return t;
}
function po(e, t) {
  let n = fo(t()),
    r = () => n.set(t());
  return (
    r(),
    Ts(() => {
      let t = () => G.preRender(r, !1, !0),
        n = e.map((e) => e.on(`change`, t));
      return (
        r(),
        () => {
          (n.forEach((e) => e()), K(r));
        }
      );
    }),
    n
  );
}
function mo(e) {
  ((gu.current = []), e());
  let t = po(gu.current, e);
  return ((gu.current = void 0), t);
}
function ho(e, t, n, r) {
  if (typeof e == `function`) return mo(e);
  if (n !== void 0 && !Array.isArray(n) && typeof t != `function`) return _o(e, t, n, r);
  let i = typeof t == `function` ? t : er(t, n, r),
    a = Array.isArray(e) ? go(e, i) : go([e], ([e]) => i(e)),
    o = Array.isArray(e) ? void 0 : e.accelerate;
  if (o && !o.isTransformed && typeof t != `function` && Array.isArray(n) && r?.clamp !== !1) {
    let e = r?.ease;
    a.accelerate = {
      ...o,
      times: [0, ...t, 1],
      keyframes: [n[0], ...n, n[n.length - 1]],
      isTransformed: !0,
      ...(e ? { ease: Array.isArray(e) ? [e[0], ...e] : e } : {}),
    };
  }
  return a;
}
function go(e, t) {
  let n = j(() => []);
  return po(e, () => {
    n.length = 0;
    let r = e.length;
    for (let t = 0; t < r; t++) n[t] = e[t].get();
    return t(n);
  });
}
function _o(e, t, n, r) {
  let i = j(() => Object.keys(n)),
    a = j(() => ({}));
  for (let o of i) a[o] = ho(e, t, n[o], r);
  return a;
}
function vo(e, t, n) {
  let { isStatic: i } = o(Tf),
    a = () => (Z(e) ? e.get() : e);
  if (i) return ho(a);
  let s = fo(a());
  return (r(() => n(s, e, t), [s, JSON.stringify(t)]), s);
}
function yo(e, t = {}) {
  return vo(e, t, ar);
}
function bo(e) {
  let t = w(0),
    { isStatic: n } = o(Tf);
  d(() => {
    if (n) return;
    let r = ({ timestamp: n, delta: r }) => {
      ((t.current ||= n), e(n - t.current, r));
    };
    return (G.update(r, !0), () => K(r));
  }, [e]);
}
function xo() {
  !Pd.current && dr();
  let [e] = C(Nd.current);
  return e;
}
function So() {
  let e = xo(),
    { reducedMotion: t } = o(Tf);
  return t === `never` ? !1 : t === `always` || e;
}
function Co(e) {
  e.values.forEach((e) => e.stop());
}
function wo(e, t) {
  [...t].reverse().forEach((n) => {
    let r = e.getVariant(n);
    (r && Bt(e, r),
      e.variantChildren &&
        e.variantChildren.forEach((e) => {
          wo(e, t);
        }));
  });
}
function To(e, t) {
  if (Array.isArray(t)) return wo(e, t);
  if (typeof t == `string`) return wo(e, [t]);
  Bt(e, t);
}
function Eo() {
  let e = new Set(),
    t = {
      subscribe(t) {
        return (e.add(t), () => void e.delete(t));
      },
      start(t, n) {
        let r = [];
        return (
          e.forEach((e) => {
            r.push(Jt(e, t, { transitionOverride: n }));
          }),
          Promise.all(r)
        );
      },
      set(t) {
        return e.forEach((e) => {
          To(e, t);
        });
      },
      stop() {
        e.forEach((e) => {
          Co(e);
        });
      },
      mount() {
        return () => {
          t.stop();
        };
      },
    };
  return t;
}
function Do(e) {
  return typeof e == `object` && !Array.isArray(e);
}
function Oo(e, t, n, r) {
  return e == null
    ? []
    : typeof e == `string` && Do(t)
      ? on(e, n, r)
      : e instanceof NodeList
        ? Array.from(e)
        : Array.isArray(e)
          ? e.filter((e) => e != null)
          : [e];
}
function ko(e, t, n) {
  return e * (t + 1) + n * t;
}
function Ao(e, t, n, r) {
  return typeof t == `number`
    ? t
    : t.startsWith(`-`) || t.startsWith(`+`)
      ? Math.max(0, e + parseFloat(t))
      : t === `<`
        ? n
        : t.startsWith(`<`)
          ? Math.max(0, n + parseFloat(t.slice(1)))
          : (r.get(t) ?? e);
}
function jo(e, t, n) {
  for (let r = 0; r < e.length; r++) {
    let i = e[r];
    i.at > t && i.at < n && (D(e, i), r--);
  }
}
function Mo(e, t, n, r, i, a) {
  jo(e, i, a);
  for (let o = 0; o < t.length; o++) e.push({ value: t[o], at: W(i, a, r[o]), easing: re(n, o) });
}
function No(e, t, n = 0) {
  let r = t + 1 + t * n;
  for (let t = 0; t < e.length; t++) e[t] = e[t] / r;
}
function Po(e, t) {
  return e.at === t.at ? (e.value === null ? 1 : t.value === null ? -1 : 0) : e.at - t.at;
}
function Fo(e, { defaultTransition: t = {}, ...n } = {}, r, i) {
  let a = t.duration || 0.3,
    o = new Map(),
    s = new Map(),
    c = {},
    l = new Map(),
    u = 0,
    d = 0,
    f = 0;
  for (let n = 0; n < e.length; n++) {
    let o = e[n];
    if (typeof o == `string`) {
      l.set(o, d);
      continue;
    } else if (!Array.isArray(o)) {
      l.set(o.name, Ao(d, o.at, u, l));
      continue;
    }
    let [p, m, h = {}] = o;
    h.at !== void 0 && (d = Ao(d, h.at, u, l));
    let g = 0,
      _ = (e, n, r, o = 0, s = 0) => {
        let c = Ro(e),
          {
            delay: l = 0,
            times: u = He(c),
            type: p = t.type || `keyframes`,
            repeat: m,
            repeatType: h,
            repeatDelay: _ = 0,
            ...v
          } = n,
          { ease: y = t.ease || `easeOut`, duration: b } = n,
          x = typeof l == `function` ? l(o, s) : l,
          S = c.length,
          C = gt(p) ? p : i?.[p || `keyframes`];
        if (S <= 2 && C) {
          let e = 100;
          if (S === 2 && qp(c)) {
            let t = c[1] - c[0];
            e = Math.abs(t);
          }
          let n = { ...t, ...v };
          b !== void 0 && (n.duration = I(b));
          let r = Ae(n, e, C);
          ((y = r.ease), (b = r.duration));
        }
        b ??= a;
        let w = d + x;
        u.length === 1 && u[0] === 0 && (u[1] = 1);
        let T = u.length - c.length;
        if ((T > 0 && Ve(u, T), c.length === 1 && c.unshift(null), m && `${m}${Gp}`, m && m < Gp)) {
          let e = b > 0 ? _ / b : 0;
          b = ko(b, m, _);
          let t = [...c],
            n = [...u];
          y = Array.isArray(y) ? [...y] : [y];
          let r = [...y],
            i = h === `reverse` || h === `mirror`,
            a = t,
            o = r;
          i &&
            ((a = [...t].reverse()),
            h === `reverse` &&
              (o = [...r].reverse().map((e) => (typeof e == `function` ? Is(e) : e))));
          for (let s = 0; s < m; s++) {
            let l = i && s % 2 == 0,
              d = l ? a : t,
              f = l ? o : r,
              p = (s + 1) * (1 + e);
            (e > 0 && (c.push(c[c.length - 1]), u.push(p), y.push(`linear`)), c.push(...d));
            for (let e = 0; e < d.length; e++)
              (u.push(n[e] + p), y.push(e === 0 ? `linear` : re(f, e - 1)));
          }
          No(u, m, e);
        }
        let E = w + b;
        (Mo(r, c, y, u, w, E), (g = Math.max(x + b, g)), (f = Math.max(E, f)));
      };
    if (Z(p)) {
      let e = Io(p, s);
      _(m, h, Lo(`default`, e));
    } else {
      let e = Oo(p, m, r, c),
        t = e.length;
      for (let n = 0; n < t; n++) {
        ((m = m), (h = h));
        let r = e[n],
          i = Io(r, s);
        for (let e in m) _(m[e], zo(h, e), Lo(e, i), n, t);
      }
    }
    ((u = d), (d += g));
  }
  return (
    s.forEach((e, r) => {
      for (let i in e) {
        let a = e[i];
        a.sort(Po);
        let s = [],
          c = [],
          l = [];
        for (let e = 0; e < a.length; e++) {
          let { at: t, value: n, easing: r } = a[e];
          (s.push(n), c.push(F(0, f, t)), l.push(r || `easeOut`));
        }
        (c[0] !== 0 && (c.unshift(0), s.unshift(s[0]), l.unshift(Wp)),
          c[c.length - 1] !== 1 && (c.push(1), s.push(null)),
          o.has(r) || o.set(r, { keyframes: {}, transition: {} }));
        let u = o.get(r);
        u.keyframes[i] = s;
        let { type: d, ...p } = t;
        u.transition[i] = { ...p, duration: f, ease: l, times: c, ...n };
      }
    }),
    o
  );
}
function Io(e, t) {
  return (!t.has(e) && t.set(e, {}), t.get(e));
}
function Lo(e, t) {
  return (t[e] || (t[e] = []), t[e]);
}
function Ro(e) {
  return Array.isArray(e) ? e : [e];
}
function zo(e, t) {
  return e && e[t] ? { ...e, ...e[t] } : { ...e };
}
function Bo(e, t) {
  return Z(e) || typeof e == `number` || (typeof e == `string` && !Do(t));
}
function Vo(e, t, n, r) {
  let i = [];
  if (Bo(e, t)) i.push($r(e, (Do(t) && t.default) || t, n && (n.default || n)));
  else {
    if (e == null) return i;
    let a = Oo(e, t, r),
      o = a.length;
    for (let e = 0; e < o; e++) {
      let r = a[e],
        s = { ...n };
      (`delay` in s && typeof s.delay == `function` && (s.delay = s.delay(e, o)),
        r instanceof Element
          ? i.push(...Nn(r, t, s, Ad.get(r)))
          : i.push(...tn($t(r) ?? ad, r, t, s)));
    }
  }
  return i;
}
function Ho(e, t, n) {
  let r = [];
  return (
    Fo(
      e.map((e) => {
        if (Array.isArray(e) && typeof e[0] == `function`) {
          let t = e[0],
            n = O(0);
          return (
            n.on(`change`, t),
            e.length === 1 ? [n, [0, 1]] : e.length === 2 ? [n, [0, 1], e[1]] : [n, e[1], e[2]]
          );
        }
        return e;
      }),
      t,
      n,
      { spring: Le }
    ).forEach(({ keyframes: e, transition: t }, n) => {
      r.push(...Vo(n, e, t));
    }),
    r
  );
}
function Uo(e) {
  return Array.isArray(e) && e.some(Array.isArray);
}
function Wo(e = {}) {
  let { scope: t, reduceMotion: n, skipAnimations: r } = e;
  function i(e, i, a) {
    let o = [],
      s,
      c = {};
    if ((n !== void 0 && (c.reduceMotion = n), r !== void 0 && (c.skipAnimations = r), Uo(e))) {
      let { onComplete: n, ...r } = i || {};
      (typeof n == `function` && (s = n), (o = Ho(e, { ...c, ...r }, t)));
    } else {
      let { onComplete: n, ...r } = a || {};
      (typeof n == `function` && (s = n), (o = Vo(e, i, { ...c, ...r }, t)));
    }
    let l = new pu(o);
    return (
      s && l.finished.then(s),
      t &&
        (t.animations.push(l),
        l.finished.then(() => {
          D(t.animations, l);
        })),
      l
    );
  }
  return i;
}
function Go() {
  let e = j(Eo);
  return (Ts(e.mount, []), e);
}
function Ko(e) {
  return typeof e == `object` && !!e && Kf in e;
}
function qo(e) {
  if (Ko(e)) return e[Kf];
}
function Jo() {
  return Yo;
}
function Yo(e) {
  Cf.current && ((Cf.current.isUpdating = !1), Cf.current.blockUpdate(), e && e());
}
function Xo() {
  return g(() => {
    let e = Cf.current;
    e && e.resetTree();
  }, []);
}
function Zo(e, t, { root: n, margin: r, amount: i = `some` } = {}) {
  let a = on(e),
    o = new WeakMap(),
    s = new IntersectionObserver(
      (e) => {
        e.forEach((e) => {
          let n = o.get(e.target);
          if (e.isIntersecting !== !!n)
            if (e.isIntersecting) {
              let n = t(e.target, e);
              typeof n == `function` ? o.set(e.target, n) : s.unobserve(e.target);
            } else typeof n == `function` && (n(e), o.delete(e.target));
        });
      },
      { root: n, rootMargin: r, threshold: typeof i == `number` ? i : Xp[i] }
    );
  return (a.forEach((e) => s.observe(e)), () => s.disconnect());
}
function Qo(e, { root: t, margin: n, amount: r, once: i = !1, initial: a = !1 } = {}) {
  let [o, s] = C(a);
  return (
    d(() => {
      if (!e.current || (i && o)) return;
      let a = () => (s(!0), i ? void 0 : () => s(!1)),
        c = { root: (t && t.current) || void 0, margin: n, amount: r };
      return Zo(e.current, a, c);
    }, [t, e, n, i, r]),
    o
  );
}
function $o() {
  let [e, t] = Bi(),
    n = Jo(),
    r = w(-1);
  return (
    d(() => {
      G.postRender(() =>
        G.postRender(() => {
          t === r.current && (N.instantAnimations = !1);
        })
      );
    }, [t]),
    (i) => {
      n(() => {
        ((N.instantAnimations = !0), e(), i(), (r.current = t + 1));
      });
    }
  );
}
function es() {
  let [e, t] = C(!0);
  return (
    d(() => {
      let e = () => t(!document.hidden);
      return (
        document.hidden && e(),
        document.addEventListener(`visibilitychange`, e),
        () => {
          document.removeEventListener(`visibilitychange`, e);
        }
      );
    }, []),
    e
  );
}
function ts(e, t, n, r, i, a = `ltr`) {
  let o = e.findIndex((e) => e.value === t);
  if (o === -1) return e;
  if (i === `xy`) {
    let { layout: t } = e[o],
      r = { x: W(t.x.min, t.x.max, 0.5) + n.x, y: W(t.y.min, t.y.max, 0.5) + n.y },
      i = ns(e),
      s = i.find((t) => t.items.includes(e[o])),
      c = i.reduce((e, t) => (rs(r.y, t) < rs(r.y, e) ? t : e));
    if (c !== s) return is(e, o, r.x, c, a);
    let l = as(r, t),
      u = -1,
      d = l;
    return (
      e.forEach((e, t) => {
        if (t === o) return;
        let n = as(r, e.layout);
        n < d && ((u = t), (d = n));
      }),
      u === -1 ? e : ee(e, o, o + Math.sign(u - o))
    );
  }
  if (!r[i]) return e;
  let s = r[i] > 0 ? 1 : -1,
    c = e[o + s];
  if (!c) return e;
  let l = e[o].layout[i],
    u = c.layout[i],
    d = W(u.min, u.max, 0.5);
  return (s === 1 && l.max + n[i] > d) || (s === -1 && l.min + n[i] < d) ? ee(e, o, o + s) : e;
}
function ns(e) {
  let t = [];
  return (
    e.forEach((e) => {
      let { min: n, max: r } = e.layout.y,
        i = t[t.length - 1];
      !i || n >= i.max || r <= i.min
        ? t.push({ items: [e], min: n, max: r })
        : (i.items.push(e), (i.min = Math.min(i.min, n)), (i.max = Math.max(i.max, r)));
    }),
    t
  );
}
function rs(e, t) {
  return e < t.min ? t.min - e : e > t.max ? e - t.max : 0;
}
function is(e, t, n, r, i) {
  let a = e.filter((e, n) => n !== t),
    o = r.items.find((e) => {
      let t = W(e.layout.x.min, e.layout.x.max, 0.5);
      return i === `ltr` ? n < t : n > t;
    }),
    s = o ? a.indexOf(o) : a.indexOf(r.items[r.items.length - 1]) + 1,
    c = [...a];
  return (c.splice(s, 0, e[t]), c.every((t, n) => t === e[n]) ? e : c);
}
function as(e, t) {
  let n = Math.max(t.x.min - e.x, 0, e.x - t.x.max),
    r = Math.max(t.y.min - e.y, 0, e.y - t.y.max);
  return n * n + r * r;
}
function os(e) {
  let t = !1,
    n = !1;
  for (let r = 0; r < e.length; r++)
    for (let i = r + 1; i < e.length; i++)
      if (((t ||= em(e[r].x, e[i].x)), (n ||= em(e[r].y, e[i].y)), t && n)) return `xy`;
  return t ? `x` : `y`;
}
function ss(
  {
    children: e,
    as: t = `ul`,
    axis: n,
    onReorder: r,
    values: i,
    onPointerDownCapture: a,
    onClickCapture: o,
    ...s
  },
  c
) {
  let l = j(() => Cp[t]),
    u = w(new Map()),
    [f, p] = C(`y`),
    m = w(!1),
    h = w(!1),
    g = w(null),
    _ = n || f,
    v = new Set(i);
  u.current.forEach((e, t) => {
    v.has(t) || u.current.delete(t);
  });
  let y = {
    axis: _,
    groupRef: g,
    hasReordered: h,
    registerItem: (e, t) => {
      if ((u.current.set(e, t), !n)) {
        let e = os(
          i.flatMap((e) => {
            let t = u.current.get(e);
            return t ? [t] : [];
          })
        );
        e !== f && p(e);
      }
    },
    updateOrder: (e, t, n) => {
      if (m.current) return;
      let a = i.flatMap((e) => {
          let t = u.current.get(e);
          return t ? [{ value: e, layout: t }] : [];
        }),
        o =
          g.current?.ownerDocument.defaultView?.getComputedStyle(g.current).direction === `rtl`
            ? `rtl`
            : `ltr`,
        s = ts(a, e, t, n, _, o);
      if (a !== s) {
        ((m.current = !0), (h.current = !0));
        let e = [...i],
          t = a.map(({ value: e }) => i.indexOf(e));
        (s.forEach(({ value: n }, r) => {
          e[t[r]] = n;
        }),
          r(e));
      }
    },
  };
  d(() => {
    m.current = !1;
  }, [i]);
  let b = (e) => {
      ((g.current = e), typeof c == `function` ? c(e) : c && (c.current = e));
    },
    S = { overflowAnchor: `none`, ...s.style };
  return x(l, {
    ...s,
    style: S,
    ref: b,
    onPointerDownCapture: (e) => {
      ((h.current = !1), a?.(e));
    },
    onClickCapture: (e) => {
      (h.current && e.detail && ((h.current = !1), e.stopPropagation(), e.preventDefault()),
        o?.(e));
    },
    ignoreStrict: !0,
    children: x($p.Provider, { value: y, children: e }),
  });
}
function cs() {
  if (sm) {
    let e = us(sm, `y`);
    e && (om.delete(e), am.delete(e));
    let t = us(sm, `x`);
    (t && t !== e && (om.delete(t), am.delete(t)), (sm = null));
  }
}
function ls(e, t) {
  let n = getComputedStyle(e),
    r = t === `x` ? n.overflowX : n.overflowY,
    i = e === document.body || e === document.documentElement;
  return im.has(r) || i;
}
function us(e, t) {
  let n = e?.parentElement;
  for (; n;) {
    if (ls(n, t)) return n;
    n = n.parentElement;
  }
  return null;
}
function ds(e, t, n) {
  let r = t.getBoundingClientRect(),
    i = n === `x` ? Math.max(0, r.left) : Math.max(0, r.top),
    a = n === `x` ? Math.min(l.innerWidth, r.right) : Math.min(l.innerHeight, r.bottom),
    o = e - i,
    s = a - e;
  if (o < nm) {
    let e = 1 - o / nm;
    return { amount: -rm * e * e, edge: `start` };
  } else if (s < nm) {
    let e = 1 - s / nm;
    return { amount: rm * e * e, edge: `end` };
  }
  return { amount: 0, edge: null };
}
function fs(e, t, n, r) {
  if (!e) return;
  sm = e;
  let i = us(e, n);
  if (!i) return;
  let { amount: a, edge: o } = ds(t - (n === `x` ? l.scrollX : l.scrollY), i, n);
  if (o === null) {
    (om.delete(i), am.delete(i));
    return;
  }
  let s = om.get(i),
    c = i === document.body || i === document.documentElement;
  if (s !== o) {
    if (!((o === `start` && r < 0) || (o === `end` && r > 0))) return;
    om.set(i, o);
    let e =
      n === `x`
        ? i.scrollWidth - (c ? l.innerWidth : i.clientWidth)
        : i.scrollHeight - (c ? l.innerHeight : i.clientHeight);
    am.set(i, e);
  }
  if (a > 0) {
    let e = am.get(i);
    if ((n === `x` ? (c ? l.scrollX : i.scrollLeft) : c ? l.scrollY : i.scrollTop) >= e) return;
  }
  n === `x`
    ? c
      ? l.scrollBy({ left: a })
      : (i.scrollLeft += a)
    : c
      ? l.scrollBy({ top: a })
      : (i.scrollTop += a);
}
function ps(e, t = 0) {
  return Z(e) ? e : fo(t);
}
function ms(
  {
    children: e,
    style: t = {},
    value: n,
    as: r = `li`,
    onDrag: i,
    onDragEnd: a,
    layout: s = !0,
    ...c
  },
  l
) {
  let u = j(() => Cp[r]),
    d = o($p),
    f = { x: ps(t.x), y: ps(t.y) },
    p = ho([f.x, f.y], ([e, t]) => (e || t ? 1 : `unset`)),
    { axis: m, registerItem: h, updateOrder: g, groupRef: _, hasReordered: v } = d;
  return x(u, {
    drag: m === `xy` || m,
    ...c,
    dragSnapToOrigin: !0,
    style: { ...t, x: f.x, y: f.y, zIndex: p },
    layout: s,
    onDrag: (e, t) => {
      let { velocity: r, point: a } = t,
        o = { x: f.x.get(), y: f.y.get() };
      g(n, o, r);
      let s = m === `xy` ? (Math.abs(r.x) > Math.abs(r.y) ? `x` : `y`) : m;
      (fs(_.current, a[s], s, r[s]), i && i(e, t));
    },
    onDragEnd: (e, t) => {
      ((v.current = !1), cs(), a && a(e, t));
    },
    onLayoutMeasure: (e) => {
      h(n, e);
    },
    ref: l,
    ignoreStrict: !0,
    children: e,
  });
}
var hs,
  gs,
  _s,
  vs,
  ys,
  bs,
  xs,
  Ss,
  Cs,
  ws,
  Ts,
  Es,
  M,
  N,
  Ds,
  Os,
  ks,
  P,
  As,
  F,
  js,
  I,
  L,
  Ms,
  Ns,
  Ps,
  Fs,
  Is,
  Ls,
  Rs,
  zs,
  Bs,
  Vs,
  Hs,
  Us,
  Ws,
  Gs,
  Ks,
  qs,
  Js,
  Ys,
  Xs,
  Zs,
  R,
  Qs,
  z,
  $s,
  ec,
  tc,
  nc,
  rc,
  ic,
  ac,
  oc,
  sc,
  cc,
  lc,
  uc,
  dc,
  fc,
  pc,
  mc,
  hc,
  gc,
  _c,
  B,
  V,
  vc,
  yc,
  bc,
  xc,
  H,
  Sc,
  Cc,
  wc,
  Tc,
  Ec,
  Dc,
  Oc,
  kc,
  Ac,
  jc,
  Mc,
  U,
  W,
  Nc,
  Pc,
  Fc,
  Ic,
  Lc,
  Rc,
  zc,
  Bc,
  Vc,
  G,
  K,
  Hc,
  Uc,
  Wc,
  q,
  Gc,
  Kc,
  qc,
  Jc,
  Yc,
  Xc,
  Zc,
  Qc,
  $c,
  el,
  tl,
  nl,
  rl,
  il,
  al,
  ol,
  J,
  sl,
  cl,
  ll,
  ul,
  dl,
  fl,
  pl,
  ml,
  hl,
  gl,
  _l,
  vl,
  yl,
  bl,
  xl,
  Sl,
  Y,
  X,
  Cl,
  wl,
  Tl,
  El,
  Dl,
  Ol,
  kl,
  Al,
  jl,
  Ml,
  Nl,
  Pl,
  Fl,
  Il,
  Ll,
  Rl,
  zl,
  Bl,
  Vl,
  Hl,
  Ul,
  Wl,
  Gl,
  Kl,
  ql,
  Jl,
  Yl,
  Xl,
  Zl,
  Ql,
  $l,
  eu,
  tu,
  nu,
  ru,
  iu,
  au,
  ou,
  su,
  cu,
  lu,
  uu,
  du,
  fu,
  pu,
  mu,
  hu,
  gu,
  _u,
  vu,
  yu,
  bu,
  xu,
  Su,
  Cu,
  wu,
  Tu,
  Eu,
  Du,
  Ou,
  Z,
  ku,
  Au,
  ju,
  Mu,
  Nu,
  Pu,
  Fu,
  Iu,
  Lu,
  Ru,
  zu,
  Bu,
  Vu,
  Hu,
  Uu,
  Wu,
  Gu,
  Ku,
  qu,
  Ju,
  Yu,
  Xu,
  Zu,
  Qu,
  $u,
  ed,
  td,
  nd,
  rd,
  id,
  ad,
  od,
  sd,
  Q,
  cd,
  ld,
  ud,
  dd,
  fd,
  pd,
  md,
  hd,
  gd,
  _d,
  vd,
  yd,
  bd,
  xd,
  Sd,
  Cd,
  wd,
  Td,
  Ed,
  Dd,
  Od,
  kd,
  $,
  Ad,
  jd,
  Md,
  Nd,
  Pd,
  Fd,
  Id,
  Ld,
  Rd,
  zd,
  Bd,
  Vd,
  Hd,
  Ud,
  Wd,
  Gd,
  Kd,
  qd,
  Jd,
  Yd,
  Xd,
  Zd,
  Qd,
  $d,
  ef,
  tf,
  nf,
  rf,
  af,
  of,
  sf,
  cf,
  lf,
  uf,
  df,
  ff,
  pf,
  mf,
  hf,
  gf,
  _f,
  vf,
  yf,
  bf,
  xf,
  Sf,
  Cf,
  wf,
  Tf,
  Ef,
  Df,
  Of,
  kf,
  Af,
  jf,
  Mf,
  Nf,
  Pf,
  Ff,
  If,
  Lf,
  Rf,
  zf,
  Bf,
  Vf,
  Hf,
  Uf,
  Wf,
  Gf,
  Kf,
  qf,
  Jf,
  Yf,
  Xf,
  Zf,
  Qf,
  $f,
  ep,
  tp,
  np,
  rp,
  ip,
  ap,
  op,
  sp,
  cp,
  lp,
  up,
  dp,
  fp,
  pp,
  mp,
  hp,
  gp,
  _p,
  vp,
  yp,
  bp,
  xp,
  Sp,
  Cp,
  wp,
  Tp,
  Ep,
  Dp,
  Op,
  kp,
  Ap,
  jp,
  Mp,
  Np,
  Pp,
  Fp,
  Ip,
  Lp,
  Rp,
  zp,
  Bp,
  Vp,
  Hp,
  Up,
  Wp,
  Gp,
  Kp,
  qp,
  Jp,
  Yp,
  Xp,
  Zp,
  Qp,
  $p,
  em,
  tm,
  nm,
  rm,
  im,
  am,
  om,
  sm,
  cm,
  lm = e(() => {
    (u(),
      t(),
      f(),
      (hs = Object.defineProperty),
      (gs = Object.getOwnPropertyNames),
      (_s = (e, t) => ((t = Symbol[e]) ? t : Symbol.for(`Symbol.` + e))),
      (vs = (e) => {
        throw TypeError(e);
      }),
      (ys = (e, t) =>
        function () {
          try {
            return (t || (0, e[gs(e)[0]])((t = { exports: {} }).exports, t), t.exports);
          } catch (e) {
            throw ((t = 0), e);
          }
        }),
      (bs = (e, t) => {
        for (var n in t) hs(e, n, { get: t[n], enumerable: !0 });
      }),
      (xs = (e, t, n) => {
        if (t != null) {
          typeof t != `object` && typeof t != `function` && vs(`Object expected`);
          var r, i;
          (n && (r = t[_s(`asyncDispose`)]),
            r === void 0 && ((r = t[_s(`dispose`)]), n && (i = r)),
            typeof r != `function` && vs(`Object not disposable`),
            i &&
              (r = function () {
                try {
                  i.call(this);
                } catch (e) {
                  return Promise.reject(e);
                }
              }),
            e.push([n, r, t]));
        } else n && e.push([n]);
        return t;
      }),
      (Ss = (e, t, n) => {
        var r =
            typeof SuppressedError == `function`
              ? SuppressedError
              : function (e, t, n, r) {
                  return (
                    (r = Error(n)),
                    (r.name = `SuppressedError`),
                    (r.error = e),
                    (r.suppressed = t),
                    r
                  );
                },
          i = (e) =>
            (t = n ? new r(e, t, `An error was suppressed during disposal`) : ((n = !0), e)),
          a = (r) => {
            for (; (r = e.pop());)
              try {
                var o = r[1] && r[1].call(r[2]);
                if (r[0]) return Promise.resolve(o).then(a, (e) => (i(e), a()));
              } catch (e) {
                i(e);
              }
            if (n) throw t;
          };
        return a();
      }),
      (Cs = p({})),
      (ws = l !== void 0),
      (Ts = ws ? _ : d),
      (Es = p(null)),
      (M = (e, t, n) => (n > t ? t : n < e ? e : n)),
      (N = {}),
      (Ds = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e)),
      (Os = (e) => typeof e == `object` && !!e),
      (ks = (e) => /^0[^.\s]+$/u.test(e)),
      (P = (e) => e),
      (As = (...e) => e.reduce((e, t) => (n) => t(e(n)))),
      (F = (e, t, n) => {
        let r = t - e;
        return r ? (n - e) / r : 1;
      }),
      (js = class {
        constructor() {
          this.subscriptions = [];
        }
        add(e) {
          return (E(this.subscriptions, e), () => this.remove(e));
        }
        remove(e) {
          D(this.subscriptions, e);
        }
        notify(e, t, n) {
          let r = this.subscriptions.length;
          if (r)
            if (r === 1) this.subscriptions[0](e, t, n);
            else
              for (let i = 0; i < r; i++) {
                let r = this.subscriptions[i];
                r && r(e, t, n);
              }
        }
        getSize() {
          return this.subscriptions.length;
        }
        clear() {
          this.subscriptions.length = 0;
        }
      }),
      (I = (e) => e * 1e3),
      (L = (e) => e / 1e3),
      (Ms = (e, t) => (t ? (1e3 / t) * e : 0)),
      (Ns = (e, t, n) => {
        let r = t - e;
        return ((((n - e) % r) + r) % r) + e;
      }),
      (Ps = (e, t, n) => e * (3 * (1 - e) * ((1 - e) * t + e * n) + e * e)),
      (Fs = (e) => (t) => (t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2)),
      (Is = (e) => (t) => 1 - e(1 - t)),
      (Ls = ne(0.33, 1.53, 0.69, 0.99)),
      (Rs = Is(Ls)),
      (zs = Fs(Rs)),
      (Bs = (e) => (e >= 1 ? 1 : (e *= 2) < 1 ? 0.5 * Rs(e) : 0.5 * (2 - 2 ** (-10 * (e - 1))))),
      (Vs = (e) => 1 - Math.sin(Math.acos(e))),
      (Hs = Is(Vs)),
      (Us = Fs(Vs)),
      (Ws = ne(0.42, 0, 1, 1)),
      (Gs = ne(0, 0, 0.58, 1)),
      (Ks = ne(0.42, 0, 0.58, 1)),
      (qs = (e) => Array.isArray(e) && typeof e[0] != `number`),
      (Js = (e) => Array.isArray(e) && typeof e[0] == `number`),
      (Ys = {
        linear: P,
        easeIn: Ws,
        easeInOut: Ks,
        easeOut: Gs,
        circIn: Vs,
        circInOut: Us,
        circOut: Hs,
        backIn: Rs,
        backInOut: zs,
        backOut: Ls,
        anticipate: Bs,
      }),
      (Xs = (e) => typeof e == `string`),
      (Zs = (e) => {
        if (Js(e)) {
          e.length;
          let [t, n, r, i] = e;
          return ne(t, n, r, i);
        } else if (Xs(e)) return (Ys[e], `${e}`, Ys[e]);
        return e;
      }),
      (R = { delta: 0, timestamp: 0, isProcessing: !1 }),
      (z = {
        now: () => (
          Qs === void 0 &&
            z.set(R.isProcessing || N.useManualTiming ? R.timestamp : performance.now()),
          Qs
        ),
        set: (e) => {
          ((Qs = e), queueMicrotask(ie));
        },
      }),
      ($s = (e) => (t) => typeof t == `string` && t.startsWith(e)),
      (ec = $s(`--`)),
      (tc = $s(`var(--`)),
      (nc = (e) => (tc(e) ? rc.test(e.split(`/*`)[0].trim()) : !1)),
      (rc = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu),
      (ic = { test: (e) => typeof e == `number`, parse: parseFloat, transform: (e) => e }),
      (ac = { ...ic, transform: (e) => M(0, 1, e) }),
      (oc = { ...ic, default: 1 }),
      (sc = (e) => Math.round(e * 1e5) / 1e5),
      (cc = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu),
      (lc =
        /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu),
      (uc = (e, t) => (n) =>
        !!(
          (typeof n == `string` && lc.test(n) && n.startsWith(e)) ||
          (t && !oe(n) && Object.prototype.hasOwnProperty.call(n, t))
        )),
      (dc = (e, t, n) => (r) => {
        if (typeof r != `string`) return r;
        let [i, a, o, s] = r.match(cc);
        return {
          [e]: parseFloat(i),
          [t]: parseFloat(a),
          [n]: parseFloat(o),
          alpha: s === void 0 ? 1 : parseFloat(s),
        };
      }),
      (fc = (e) => M(0, 255, e)),
      (pc = { ...ic, transform: (e) => Math.round(fc(e)) }),
      (mc = {
        test: uc(`rgb`, `red`),
        parse: dc(`red`, `green`, `blue`),
        transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) =>
          `rgba(` +
          pc.transform(e) +
          `, ` +
          pc.transform(t) +
          `, ` +
          pc.transform(n) +
          `, ` +
          sc(ac.transform(r)) +
          `)`,
      }),
      (hc = { test: uc(`#`), parse: se, transform: mc.transform }),
      (gc = (e) => ({
        test: (t) => typeof t == `string` && t.endsWith(e) && t.split(` `).length === 1,
        parse: parseFloat,
        transform: (t) => `${t}${e}`,
      })),
      (_c = gc(`deg`)),
      (B = gc(`%`)),
      (V = gc(`px`)),
      (vc = gc(`vh`)),
      (yc = gc(`vw`)),
      (bc = { ...B, parse: (e) => B.parse(e) / 100, transform: (e) => B.transform(e * 100) }),
      (xc = {
        test: uc(`hsl`, `hue`),
        parse: dc(`hue`, `saturation`, `lightness`),
        transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) =>
          `hsla(` +
          Math.round(e) +
          `, ` +
          B.transform(sc(t)) +
          `, ` +
          B.transform(sc(n)) +
          `, ` +
          sc(ac.transform(r)) +
          `)`,
      }),
      (H = {
        test: (e) => mc.test(e) || hc.test(e) || xc.test(e),
        parse: (e) => (mc.test(e) ? mc.parse(e) : xc.test(e) ? xc.parse(e) : hc.parse(e)),
        transform: (e) =>
          typeof e == `string` ? e : e.hasOwnProperty(`red`) ? mc.transform(e) : xc.transform(e),
        getAnimatableNone: (e) => {
          let t = H.parse(e);
          return ((t.alpha = 0), H.transform(t));
        },
      }),
      (Sc =
        /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu),
      (Cc = new RegExp(cc.source)),
      (wc = new RegExp(Sc.source, `i`)),
      (Tc = `number`),
      (Ec = `color`),
      (Dc = `var`),
      (Oc = `var(`),
      (kc = "${}"),
      (Ac =
        /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?![a-z]*\()/giu),
      (jc = (e) => (typeof e == `number` ? 0 : H.test(e) ? H.getAnimatableNone(e) : e)),
      (Mc = (e, t) => (typeof e == `number` ? (t?.trim().endsWith(`/`) ? e : 0) : jc(e))),
      (U = { test: ce, parse: de, createTransformer: pe, getAnimatableNone: me }),
      (W = (e, t, n) => e + (t - e) * n),
      (Nc = (e, t, n) => {
        let r = e * e,
          i = n * (t * t - r) + r;
        return i < 0 ? 0 : Math.sqrt(i);
      }),
      (Pc = [hc, mc, xc]),
      (Fc = (e) => Pc.find((t) => t.test(e))),
      (Ic = (e, t) => {
        let n = ve(e),
          r = ve(t);
        if (!n || !r) return _e(e, t);
        let i = { ...n };
        return (e) => (
          (i.red = Nc(n.red, r.red, e)),
          (i.green = Nc(n.green, r.green, e)),
          (i.blue = Nc(n.blue, r.blue, e)),
          (i.alpha = W(n.alpha, r.alpha, e)),
          mc.transform(i)
        );
      }),
      (Lc = new Set([`none`, `hidden`])),
      (Rc = (e, t) => {
        let n = U.createTransformer(t),
          r = ue(e),
          i = ue(t);
        return r.indexes.var.length === i.indexes.var.length &&
          r.indexes.color.length === i.indexes.color.length &&
          r.indexes.number.length >= i.indexes.number.length
          ? (Lc.has(e) && !i.values.length) || (Lc.has(t) && !r.values.length)
            ? ye(e, t)
            : As(Se(we(r, i), i.values), n)
          : (`${e}${t}`, _e(e, t));
      }),
      (zc = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu),
      (Bc = [
        `setup`,
        `read`,
        `resolveKeyframes`,
        `preUpdate`,
        `update`,
        `preRender`,
        `render`,
        `postRender`,
      ]),
      (Vc = 40),
      ({
        schedule: G,
        cancel: K,
        steps: Hc,
      } = Oe(typeof requestAnimationFrame < `u` ? requestAnimationFrame : P, !0, R)),
      (Uc = (e, t, n = 10) => {
        let r = ``,
          i = Math.max(Math.round(t / n), 2);
        for (let t = 0; t < i; t++) r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + `, `;
        return `linear(${r.substring(0, r.length - 2)})`;
      }),
      (Wc = 2e4),
      (q = {
        stiffness: 100,
        damping: 10,
        mass: 1,
        duration: 800,
        bounce: 0.3,
        visualDuration: 0.3,
        restSpeed: { granular: 0.01, default: 2 },
        restDelta: { granular: 0.005, default: 0.5 },
        minDuration: 0.01,
        maxDuration: 10,
        minDamping: 0.05,
      }),
      (Gc = (e) => (e < 0 ? 1 / Math.max(1 + e, q.minDamping) : Math.max(1 - e, q.minDamping))),
      (Kc = 12),
      (qc = 0.001),
      (Jc = (e, t) => (t ? e >= 0 : e > 0) && e < 1 / 0),
      (Le.applyToOptions = (e) => {
        let t = Ae(e, 100, Le);
        return ((e.ease = t.ease), (e.duration = I(t.duration)), (e.type = `keyframes`), e);
      }),
      (Yc = (e) => e !== null),
      (Xc = (e) => {
        let t = ({ timestamp: t }) => e(t);
        return {
          start: (e = !0) => G.update(t, e),
          stop: () => K(t),
          now: () => (R.isProcessing ? R.timestamp : z.now()),
        };
      }),
      (Zc = 5),
      (Qc = { decay: Re, inertia: Re, tween: Ge, keyframes: Ge, spring: Le }),
      ($c = 40),
      (el = (e, t) => (t - e > $c && !N.useManualTiming ? t : e)),
      (tl = class {
        constructor() {
          this.isResolved = !1;
        }
        get finished() {
          return (
            (this._finished ||= this.isResolved
              ? Promise.resolve()
              : new Promise((e) => {
                  this._resolve = e;
                })),
            this._finished
          );
        }
        updateFinished() {
          ((this._finished = this._resolve = void 0), (this.isResolved = !1));
        }
        notifyFinished() {
          ((this.isResolved = !0), this._resolve?.());
        }
        then(e, t) {
          return this.finished.then(e, t);
        }
      }),
      (nl = (e) => e / 100),
      (rl = (e) => Math.round(e * 1e4) / 1e4),
      (il = class extends tl {
        constructor(e) {
          (super(),
            (this.state = `idle`),
            (this.startTime = null),
            (this.isStopped = !1),
            (this.currentTime = 0),
            (this.holdTime = null),
            (this.playbackSpeed = 1),
            (this.delayState = { done: !1, value: void 0 }),
            (this.stop = () => {
              let { motionValue: e } = this.options;
              (e && e.updatedAt !== z.now() && this.tick(z.now()),
                (this.isStopped = !0),
                this.state !== `idle` && (this.teardown(), this.options.onStop?.()));
            }),
            (this.options = e),
            this.initAnimation(),
            this.play(),
            e.autoplay === !1 && this.pause(),
            Ze(this, this.options));
        }
        initAnimation() {
          let { options: e } = this;
          Ye(e);
          let {
              type: t = Ge,
              repeat: n = 0,
              repeatDelay: r = 0,
              repeatType: i,
              velocity: a = 0,
            } = e,
            { keyframes: o } = e,
            s = t || Ge;
          s !== Ge &&
            typeof o[0] != `number` &&
            ((this.mixKeyframes = As(nl, Ee(o[0], o[1]))), (o = [0, 100]));
          let c = s(o === e.keyframes ? e : { ...e, keyframes: o });
          (i === `mirror` &&
            (this.mirroredGenerator = s({ ...e, keyframes: [...o].reverse(), velocity: -a })),
            c.calculatedDuration === null && (c.calculatedDuration = ke(c)));
          let { calculatedDuration: l } = c;
          ((this.calculatedDuration = l),
            (this.resolvedDuration = l + r),
            (this.totalDuration = this.resolvedDuration * (n + 1) - r),
            (this.generator = c));
        }
        updateTime(e) {
          let t = Math.round(e - this.startTime) * this.playbackSpeed;
          this.holdTime === null ? (this.currentTime = t) : (this.currentTime = this.holdTime);
        }
        tick(e, t = !1) {
          let { generator: n, totalDuration: r, calculatedDuration: i } = this;
          if (this.startTime === null) return n.next(0);
          let { delay: a = 0, keyframes: o, type: s, onUpdate: c, finalKeyframe: l } = this.options;
          (this.startTime === this.pendingStartTime && (this.startTime = el(this.startTime, e)),
            (this.pendingStartTime = void 0),
            this.speed > 0
              ? (this.startTime = Math.min(this.startTime, e))
              : this.speed < 0 && (this.startTime = Math.min(e - r / this.speed, this.startTime)),
            t ? (this.currentTime = e) : this.updateTime(e));
          let u = this.currentTime - a * (this.playbackSpeed >= 0 ? 1 : -1),
            d = this.playbackSpeed >= 0 ? u < 0 : u > r;
          ((this.currentTime = Math.max(u, 0)),
            this.state === `finished` && this.holdTime === null && (this.currentTime = r));
          let f = this.generate(this.currentTime, d),
            { done: p } = f;
          !d &&
            i !== null &&
            (p = this.playbackSpeed >= 0 ? this.currentTime >= r : this.currentTime <= 0);
          let m =
            this.holdTime === null &&
            (this.state === `finished` || (this.state === `running` && p));
          return (
            m && s !== Re && (f.value = Ke(o, this.options, l, this.speed)),
            c && c(f.value),
            m && this.finish(),
            f
          );
        }
        at(e) {
          return this.holdTime ?? rl((e - this.startTime) * this.playbackSpeed);
        }
        sampleAt(e, t) {
          let { options: n, totalDuration: r } = this,
            i = this.at(e) - (n.delay || 0);
          return i >= r && n.type !== Re
            ? Ke(n.keyframes, n, t ? void 0 : n.finalKeyframe)
            : this.generate(Math.max(i, 0), i < 0).value;
        }
        generate(e, t) {
          let {
              generator: n,
              totalDuration: r,
              mixKeyframes: i,
              mirroredGenerator: a,
              resolvedDuration: o,
            } = this,
            { keyframes: s, repeat: c, repeatType: l, repeatDelay: u } = this.options,
            d = e,
            f = n;
          if (c) {
            let t = Math.min(e, r) / o,
              n = Math.floor(t),
              i = t % 1;
            (!i && t >= 1 && (i = 1),
              i === 1 && n--,
              (n = Math.min(n, c + 1)),
              n % 2 &&
                (l === `reverse` ? ((i = 1 - i), u && (i -= u / o)) : l === `mirror` && (f = a)),
              (d = M(0, 1, i) * o));
          }
          let p;
          return (
            t ? ((this.delayState.value = s[0]), (p = this.delayState)) : (p = f.next(d)),
            i && !t && (p.value = i(p.value)),
            p
          );
        }
        then(e, t) {
          return this.finished.then(e, t);
        }
        get duration() {
          return L(this.calculatedDuration);
        }
        get iterationDuration() {
          let { delay: e = 0 } = this.options || {};
          return this.duration + L(e);
        }
        get time() {
          return L(this.currentTime);
        }
        set time(e) {
          ((e = I(e)),
            (this.currentTime = e),
            this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0
              ? (this.holdTime = e)
              : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed),
            this.driver
              ? this.driver.start(!1)
              : ((this.startTime = 0), (this.state = `paused`), (this.holdTime = e), this.tick(e)));
        }
        getGeneratorVelocity() {
          return Je(this.generator, this.currentTime, this.options.velocity);
        }
        get speed() {
          return this.playbackSpeed;
        }
        set speed(e) {
          let t = this.playbackSpeed !== e;
          (t && this.driver && this.updateTime(z.now()),
            (this.playbackSpeed = e),
            t && this.driver && (this.time = L(this.currentTime)));
        }
        play() {
          if (this.isStopped) return;
          let { driver: e = Xc, startTime: t } = this.options;
          ((this.driver ||= e((e) => this.tick(e))), this.options.onPlay?.());
          let n = this.driver.now();
          (this.state === `finished`
            ? (this.updateFinished(), (this.startTime = n))
            : this.holdTime === null
              ? (this.startTime ||= t ?? (this.pendingStartTime = n))
              : (this.startTime = n - this.holdTime / (this.playbackSpeed || 1)),
            this.state === `finished` &&
              this.speed < 0 &&
              (this.startTime += this.calculatedDuration),
            (this.holdTime = null),
            (this.state = `running`),
            this.driver.start());
        }
        pause() {
          ((this.state = `paused`), this.updateTime(z.now()), (this.holdTime = this.currentTime));
        }
        complete() {
          (this.state !== `running` && this.play(),
            (this.state = `finished`),
            (this.holdTime = null));
        }
        finish() {
          (this.notifyFinished(),
            this.teardown(),
            (this.state = `finished`),
            this.options.onComplete?.());
        }
        cancel() {
          ((this.holdTime = null),
            (this.startTime = 0),
            this.tick(0),
            this.teardown(),
            this.options.onCancel?.());
        }
        teardown() {
          ((this.state = `idle`), this.stopDriver(), (this.startTime = this.holdTime = null));
        }
        stopDriver() {
          this.driver &&= (this.driver.stop(), void 0);
        }
        sample(e) {
          return ((this.startTime = 0), this.tick(e, !0));
        }
        attachTimeline(e) {
          return (
            this.options.allowFlatten &&
              ((this.options.type = `keyframes`),
              (this.options.ease = `linear`),
              this.initAnimation()),
            this.driver?.stop(),
            e.observe(this)
          );
        }
      }),
      (al = {
        rotate: _c,
        pathRotation: _c,
        rotateX: _c,
        rotateY: _c,
        rotateZ: _c,
        scale: oc,
        scaleX: oc,
        scaleY: oc,
        scaleZ: oc,
        skew: _c,
        skewX: _c,
        skewY: _c,
        distance: V,
        translateX: V,
        translateY: V,
        translateZ: V,
        x: V,
        y: V,
        z: V,
        perspective: V,
        transformPerspective: V,
        opacity: ac,
        originX: bc,
        originY: bc,
        originZ: V,
      }),
      (ol = { ...ic, transform: Math.round }),
      (J = {
        borderWidth: V,
        borderTopWidth: V,
        borderRightWidth: V,
        borderBottomWidth: V,
        borderLeftWidth: V,
        borderRadius: V,
        borderTopLeftRadius: V,
        borderTopRightRadius: V,
        borderBottomRightRadius: V,
        borderBottomLeftRadius: V,
        width: V,
        maxWidth: V,
        height: V,
        maxHeight: V,
        top: V,
        right: V,
        bottom: V,
        left: V,
        inset: V,
        insetBlock: V,
        insetBlockStart: V,
        insetBlockEnd: V,
        insetInline: V,
        insetInlineStart: V,
        insetInlineEnd: V,
        padding: V,
        paddingTop: V,
        paddingRight: V,
        paddingBottom: V,
        paddingLeft: V,
        paddingBlock: V,
        paddingBlockStart: V,
        paddingBlockEnd: V,
        paddingInline: V,
        paddingInlineStart: V,
        paddingInlineEnd: V,
        margin: V,
        marginTop: V,
        marginRight: V,
        marginBottom: V,
        marginLeft: V,
        marginBlock: V,
        marginBlockStart: V,
        marginBlockEnd: V,
        marginInline: V,
        marginInlineStart: V,
        marginInlineEnd: V,
        fontSize: V,
        backgroundPositionX: V,
        backgroundPositionY: V,
        ...al,
        zIndex: ol,
        fillOpacity: ac,
        strokeOpacity: ac,
        numOctaves: ol,
      }),
      (sl = new Set([`brightness`, `contrast`, `saturate`, `opacity`])),
      (cl = /\b([a-z-]*)\(.*?\)/gu),
      (ll = {
        ...U,
        getAnimatableNone: (e) => {
          let t = e.match(cl);
          return t ? t.map(et).join(` `) : e;
        },
      }),
      (ul = {
        ...U,
        getAnimatableNone: (e) => {
          let t = U.parse(e);
          return U.createTransformer(e)(
            t.map((e) => (typeof e == `number` ? 0 : typeof e == `object` ? { ...e, alpha: 1 } : e))
          );
        },
      }),
      (dl = {
        ...J,
        color: H,
        backgroundColor: H,
        outlineColor: H,
        fill: H,
        stroke: H,
        borderColor: H,
        borderTopColor: H,
        borderRightColor: H,
        borderBottomColor: H,
        borderLeftColor: H,
        filter: ll,
        WebkitFilter: ll,
        mask: ul,
        WebkitMask: ul,
      }),
      (fl = (e) => dl[e]),
      (pl = new Set([ll, ul])),
      (ml = (e) => (e * 180) / Math.PI),
      (hl = (e) => _l(ml(Math.atan2(e[1], e[0])))),
      (gl = {
        x: 4,
        y: 5,
        translateX: 4,
        translateY: 5,
        scaleX: 0,
        scaleY: 3,
        scaleZ: () => 1,
        scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
        rotate: hl,
        rotateZ: hl,
        skewX: (e) => ml(Math.atan(e[1])),
        skewY: (e) => ml(Math.atan(e[2])),
        skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2,
      }),
      (_l = (e) => ((e %= 360), e < 0 && (e += 360), e)),
      (vl = hl),
      (yl = (e) => Math.hypot(e[0], e[1])),
      (bl = (e) => Math.hypot(e[4], e[5])),
      (xl = {
        x: 12,
        y: 13,
        z: 14,
        translateX: 12,
        translateY: 13,
        translateZ: 14,
        scaleX: yl,
        scaleY: bl,
        scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
        scale: (e) => (yl(e) + bl(e)) / 2,
        rotateX: (e) => _l(ml(Math.atan2(e[6], e[5]))),
        rotateY: (e) => _l(ml(Math.atan2(-e[2], e[0]))),
        rotateZ: vl,
        rotate: vl,
        skewX: (e) => ml(Math.atan(e[4])),
        skewY: (e) => ml(Math.atan(e[1])),
        skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2,
      }),
      (Sl = (e, t) => {
        let { transform: n = `none` } = getComputedStyle(e);
        return it(n, t);
      }),
      (Y = [
        `transformPerspective`,
        `x`,
        `y`,
        `z`,
        `translateX`,
        `translateY`,
        `translateZ`,
        `scale`,
        `scaleX`,
        `scaleY`,
        `scaleZ`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `rotateZ`,
        `skew`,
        `skewX`,
        `skewY`,
      ]),
      (X = new Set([...Y, `pathRotation`])),
      (Cl = (e) => e === ic || e === V),
      (wl = new Set([`x`, `y`, `z`])),
      (Tl = Y.filter((e) => !wl.has(e))),
      (El = new Set([`bottom`, `right`])),
      (Dl = {
        width: ({ width: e, paddingLeft: t = `0`, paddingRight: n = `0`, boxSizing: r }, i) =>
          st(e, i, `x`, t, n, r),
        height: ({ height: e, paddingTop: t = `0`, paddingBottom: n = `0`, boxSizing: r }, i) =>
          st(e, i, `y`, t, n, r),
        top: ({ top: e }) => parseFloat(e),
        left: ({ left: e }) => parseFloat(e),
        bottom: ({ top: e }, t) => {
          let { y: n } = t();
          return parseFloat(e) + (n.max - n.min);
        },
        right: ({ left: e }, t) => {
          let { x: n } = t();
          return parseFloat(e) + (n.max - n.min);
        },
        x: ({ transform: e }) => it(e, `x`),
        y: ({ transform: e }) => it(e, `y`),
      }),
      (Dl.translateX = Dl.x),
      (Dl.translateY = Dl.y),
      (Ol = new Set()),
      (kl = !1),
      (Al = !1),
      (jl = !1),
      (Ml = class {
        constructor(e, t, n, r, i, a = !1) {
          ((this.state = `pending`),
            (this.isAsync = !1),
            (this.needsMeasurement = !1),
            (this.unresolvedKeyframes = [...e]),
            (this.onComplete = t),
            (this.name = n),
            (this.motionValue = r),
            (this.element = i),
            (this.isAsync = a));
        }
        scheduleResolve() {
          ((this.state = `scheduled`),
            this.isAsync
              ? (Ol.add(this), kl || ((kl = !0), G.read(lt), G.resolveKeyframes(ct)))
              : (this.readKeyframes(), this.complete()));
        }
        readKeyframes() {
          let { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
          if (e[0] === null) {
            let i = r?.get(),
              a = e[e.length - 1];
            if (i !== void 0) e[0] = i;
            else if (n && t) {
              let r = dt(n.readValue(t, a), t, a);
              r !== void 0 && (e[0] = r);
            }
            (e[0] === void 0 && (e[0] = a), r && i === void 0 && r.set(e[0]));
          }
          nt(e);
        }
        setFinalKeyframe() {}
        measureInitialState() {}
        renderEndStyles() {}
        measureEndState() {}
        complete(e = !1) {
          ((this.state = `complete`),
            this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e),
            Ol.delete(this));
        }
        cancel() {
          this.state === `scheduled` && (Ol.delete(this), (this.state = `pending`));
        }
        resume() {
          this.state === `pending` && this.scheduleResolve();
        }
      }),
      (Nl = (e) => e.startsWith(`--`)),
      (Pl = {}),
      (Fl = pt(() => l.ScrollTimeline !== void 0, `scrollTimeline`)),
      (Il = pt(() => l.ViewTimeline !== void 0, `viewTimeline`)),
      (Ll = pt(() => {
        try {
          document.createElement(`div`).animate({ opacity: 0 }, { easing: `linear(0, 1)` });
        } catch {
          return !1;
        }
        return !0;
      }, `linearEasing`)),
      (Rl = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`),
      (zl = {
        linear: `linear`,
        ease: `ease`,
        easeIn: `ease-in`,
        easeOut: `ease-out`,
        easeInOut: `ease-in-out`,
        circIn: Rl([0, 0.65, 0.55, 1]),
        circOut: Rl([0.55, 0, 1, 0.45]),
        backIn: Rl([0.31, 0.01, 0.66, -0.59]),
        backOut: Rl([0.33, 1.53, 0.69, 0.99]),
      }),
      (Bl = class extends tl {
        constructor(e) {
          if (
            (super(),
            (this.finishedTime = null),
            (this.isStopped = !1),
            (this.manualStartTime = null),
            !e)
          )
            return;
          let {
            element: t,
            name: n,
            keyframes: r,
            pseudoElement: i,
            allowFlatten: a = !1,
            finalKeyframe: o,
            onComplete: s,
          } = e;
          ((this.isPseudoElement = !!i), (this.allowFlatten = a), (this.options = e), e.type);
          let c = _t(e);
          ((this.animation = ht(t, n, r, c, i)),
            c.autoplay === !1 && this.animation.pause(),
            (this.animation.onfinish = () => {
              if (((this.finishedTime = this.time), !i)) {
                let e = Ke(r, this.options, o, this.speed);
                (this.updateMotionValue && this.updateMotionValue(e),
                  ft(t, n, e),
                  this.animation.cancel());
              }
              (s?.(), this.notifyFinished());
            }),
            Ze(this, e, c));
        }
        play() {
          this.isStopped ||
            ((this.manualStartTime = null),
            this.animation.play(),
            this.state === `finished` && this.updateFinished());
        }
        pause() {
          this.animation.pause();
        }
        complete() {
          this.animation.finish?.();
        }
        cancel() {
          try {
            this.animation.cancel();
          } catch {}
        }
        stop() {
          if (this.isStopped) return;
          this.isStopped = !0;
          let { state: e } = this;
          e === `idle` ||
            e === `finished` ||
            (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
            this.isPseudoElement || this.cancel());
        }
        commitStyles() {
          let e = this.options?.element;
          !this.isPseudoElement && e?.isConnected && this.animation.commitStyles?.();
        }
        get duration() {
          let e = this.animation.effect?.getComputedTiming?.().duration || 0;
          return L(Number(e));
        }
        get iterationDuration() {
          let { delay: e = 0 } = this.options || {};
          return this.duration + L(e);
        }
        get time() {
          return L(Number(this.animation.currentTime) || 0);
        }
        set time(e) {
          let t = this.finishedTime !== null;
          ((this.manualStartTime = null),
            (this.finishedTime = null),
            (this.animation.currentTime = I(e)),
            t && this.animation.pause());
        }
        get speed() {
          return this.animation.playbackRate;
        }
        set speed(e) {
          (e < 0 && (this.finishedTime = null), (this.animation.playbackRate = e));
        }
        get state() {
          return this.finishedTime === null ? this.animation.playState : `finished`;
        }
        get startTime() {
          return this.manualStartTime ?? Number(this.animation.startTime);
        }
        set startTime(e) {
          this.manualStartTime = this.animation.startTime = e;
        }
        attachTimeline({ timeline: e, onAttach: t, observe: n }) {
          return (
            this.allowFlatten && this.animation.effect?.updateTiming({ easing: `linear` }),
            (this.animation.onfinish = null),
            e && Fl() ? ((this.animation.timeline = e), t?.(this.animation), P) : n(this)
          );
        }
      }),
      (Vl = { anticipate: Bs, backInOut: zs, circInOut: Us }),
      (Hl = class extends Bl {
        constructor(e) {
          (yt(e),
            Ye(e),
            super(e),
            e.startTime !== void 0 && e.autoplay !== !1 && (this.startTime = e.startTime),
            (this.options = e));
        }
        elapsed() {
          return this.state === `running`
            ? (z.now() - this.startTime) * this.speed
            : this.time * 1e3;
        }
        sample(e) {
          if (!this.sampler) {
            let {
              motionValue: e,
              onUpdate: t,
              onComplete: n,
              onPlay: r,
              onStop: i,
              element: a,
              ...o
            } = this.options;
            ((this.sampler = new il({ ...o, autoplay: !1 })), this.sampler.stop());
          }
          return this.sampler.sample(Math.max(0, e)).value;
        }
        liveValue() {
          let { state: e } = this;
          if (e === `running` || e === `paused`) return this.sample(this.elapsed());
        }
        updateMotionValue(e) {
          let { motionValue: t, element: n, name: r } = this.options;
          if (!t) return;
          if (e !== void 0) {
            t.set(e);
            return;
          }
          let { speed: i } = this,
            a = this.elapsed(),
            o = this.state === `running` && i ? M(0, 10, a) : 0,
            s = this.sample(a);
          (n && r && ft(n, r, s),
            t.setWithVelocity(this.sample(a - o * Math.sign(i)), s, o / Math.abs(i || 1)));
        }
      }),
      (Ul = new Set([`opacity`, `clipPath`, `filter`, `transform`, `backgroundColor`])),
      (Wl = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/),
      (Gl = new Set([
        `color`,
        `backgroundColor`,
        `outlineColor`,
        `fill`,
        `stroke`,
        `borderColor`,
        `borderTopColor`,
        `borderRightColor`,
        `borderBottomColor`,
        `borderLeftColor`,
      ])),
      (Kl = te(() => Object.hasOwnProperty.call(Element.prototype, `animate`))),
      (ql = (e, t) => (t && typeof e == `number` ? t.transform(e) : e)),
      (Jl = {
        x: `translateX`,
        y: `translateY`,
        z: `translateZ`,
        transformPerspective: `perspective`,
      }),
      (Yl = Y.length),
      (Xl = (e, t) =>
        t !== `zIndex` &&
        !!(
          typeof e == `number` ||
          Array.isArray(e) ||
          (typeof e == `string` && (U.test(e) || e === `0`) && !e.startsWith(`url(`))
        )),
      (Zl = new WeakMap()),
      (Ql = 200),
      ($l = 0.001),
      (eu = 0.1),
      (tu = 0.001),
      (nu = 100),
      (ru = (e) => /^(linear|ease(In|Out|InOut))$/.test(e)),
      (iu = (e, t) => e - t),
      (au = (e, t, n) => {
        let r = [];
        for (let i = 0; i <= n; i++) r.push(W(e, t, i / n));
        return r;
      }),
      (ou = (e) => e.motionValue.owner),
      (su = (e) => Zl.get(e)),
      (cu = (e, t) => (e.latestValues ? e.latestValues[t] : e.getValue(t)?.get())),
      (lu = ({ name: e, motionValue: t }) =>
        e && Y.includes(e) && t?.owner?.current instanceof HTMLElement && Kl() && Ll()),
      (uu = class extends il {
        constructor(e) {
          let t = ou(e).current,
            { driver: n = Xc } = e,
            r = Et(e);
          ((e.driver = (e) => {
            let r = n(e);
            return {
              js: r,
              now: r.now,
              start: (e = !0) => {
                let n = su(t);
                !n || n.isJS ? r.start(e) : n.schedule(!1, !e);
              },
              stop: () => {
                r.stop();
                let e = su(t);
                e?.schedule(!e.isFinishing);
              },
            };
          }),
            super(e),
            (this.canAccelerate = r));
          let { stop: i } = this;
          this.stop = () => {
            (this.isAccelerated() && this.sync(), i());
          };
        }
        get group() {
          return su(ou(this.options).current);
        }
        get js() {
          return this.driver?.js;
        }
        get name() {
          return this.options.name;
        }
        timing() {
          let { startTime: e, speed: t, totalDuration: n } = this,
            { delay: r = 0, repeatType: i } = this.options;
          return this.holdTime === null
            ? n === 1 / 0
              ? [e + r / t, (this.resolvedDuration * (i === `loop` ? 1 : 2)) / t || 1]
              : [e + (r + n) / t, 0]
            : [1 / 0, 0];
        }
        isAccelerated() {
          let { group: e, state: t } = this;
          return (
            e?.tracks.has(this) &&
            !e.isJS &&
            this.canAccelerate &&
            (t === `running` || t === `paused`)
          );
        }
        liveValue() {
          return this.isAccelerated() ? this.sampleAt(z.now()) : void 0;
        }
        tween() {
          let { keyframes: e, type: t, ease: n, times: r, repeat: i, delay: a = 0 } = this.options,
            o = Js(n) ? Rl(n) : ru(n) && zl[n];
          if (o && !i && !r && e.length === 2 && t === Ge && this.holdTime === null) {
            let e = this.startTime + a / this.speed;
            return [e, e + this.resolvedDuration / this.speed, o];
          }
        }
        boundaries(e, t) {
          let { startTime: n, speed: r, resolvedDuration: i, options: a } = this,
            {
              delay: o = 0,
              repeat: s = 0,
              repeatDelay: c = 0,
              repeatType: l,
              times: u,
              keyframes: d,
              type: f,
            } = a,
            p = (f || Ge) === Ge ? u || He(d) : [0, 1],
            m = n + o / r,
            h = [];
          if (this.holdTime !== null || !(i > 0)) return h;
          for (let n = Math.max(0, Math.floor(((e - m) * r) / i)); n <= s; n++) {
            let a = m + (n * i) / r;
            if (a > t) break;
            for (let o of p) {
              let s = a + ((n % 2 && l && l !== `loop` ? 1 - o : o) * (i - c)) / r;
              s > e && s < t && h.push(s);
            }
          }
          return h;
        }
        numberAt(e) {
          return parseFloat(this.sampleAt(e, !0));
        }
        sync() {
          let e = z.now();
          this.options.motionValue.setWithVelocity(
            this.sampleAt(e - 10, !0),
            this.sampleAt(e, !0),
            10
          );
        }
        play() {
          this.isStopped || ((this.group || Dt(ou(this.options))).tracks.add(this), super.play());
        }
        pause() {
          (super.pause(), this.isAccelerated() && (this.sync(), this.group.schedule(!1)));
        }
        complete() {
          super.complete();
          let { group: e } = this;
          e && !e.isJS && this.canAccelerate && this.tick(z.now());
        }
        get time() {
          return this.isAccelerated()
            ? L(M(0, this.totalDuration, this.at(z.now()) - (this.options.delay || 0)))
            : super.time;
        }
        set time(e) {
          super.time = e;
        }
        attachTimeline(e) {
          return ((this.canAccelerate = !1), this.group?.demote(!0), super.attachTimeline(e));
        }
      }),
      (du = class extends tl {
        constructor(e) {
          (super(),
            (this.stop = () => {
              (this._animation && (this._animation.stop(), this.stopTimeline?.()),
                this.keyframeResolver?.cancel());
            }),
            (this.createdAt = z.now()));
          let { keyframes: t, name: n, motionValue: r, element: i } = e,
            a = e;
          ((a.autoplay ??= !0),
            (a.delay ??= 0),
            (a.type ??= `keyframes`),
            (a.repeat ??= 0),
            (a.repeatDelay ??= 0),
            (a.repeatType ??= `loop`));
          let o = i?.KeyframeResolver || Ml;
          ((this.keyframeResolver = new o(
            t,
            (e, t, n) => this.onKeyframesResolved(e, t, a, !n),
            n,
            r,
            i
          )),
            this.keyframeResolver?.scheduleResolve());
        }
        onKeyframesResolved(e, t, n, r) {
          this.keyframeResolver = void 0;
          let { name: i, type: a, velocity: o, delay: s, isHandoff: c, onUpdate: l } = n;
          this.resolvedAt = z.now();
          let u = !0;
          Tt(e, i, a, o) ||
            ((u = !1),
            (N.instantAnimations || !s) && l?.(Ke(e, n, t)),
            (e[0] = e[e.length - 1]),
            bt(n),
            (n.repeat = 0));
          let { onComplete: d } = n;
          ((n.finalKeyframe = t),
            (n.keyframes = e),
            (n.onComplete = () => {
              (d?.(), this.notifyFinished());
            }));
          let f = u && !c && St(n),
            p = !f && lu(n);
          r &&
            (f || p || this.resolvedAt !== this.createdAt) &&
            (n.startTime ??= el(this.createdAt, this.resolvedAt));
          let m;
          if (f) {
            n.element = n.motionValue?.owner?.current;
            try {
              m = new Hl(n);
            } catch {
              m = new il(n);
            }
          } else m = p ? new uu(n) : new il(n);
          ((this.pendingTimeline &&=
            ((this.stopTimeline = m.attachTimeline(this.pendingTimeline)), void 0)),
            (this._animation = m));
        }
        get finished() {
          return this._animation ? this._animation.finished : super.finished;
        }
        then(e, t) {
          return this.finished.finally(e).then(() => {});
        }
        liveValue() {
          return this._animation?.liveValue?.();
        }
        get animation() {
          return (this._animation || (this.keyframeResolver?.resume(), ut()), this._animation);
        }
        get duration() {
          return this.animation.duration;
        }
        get iterationDuration() {
          return this.animation.iterationDuration;
        }
        get time() {
          return this.animation.time;
        }
        set time(e) {
          this.animation.time = e;
        }
        get speed() {
          return this.animation.speed;
        }
        get state() {
          return this.animation.state;
        }
        set speed(e) {
          this.animation.speed = e;
        }
        get startTime() {
          return this.animation.startTime;
        }
        attachTimeline(e) {
          return (
            this._animation
              ? (this.stopTimeline = this.animation.attachTimeline(e))
              : (this.pendingTimeline = e),
            () => this.stop()
          );
        }
        play() {
          this.animation.play();
        }
        pause() {
          this.animation.pause();
        }
        complete() {
          this.animation.complete();
        }
        cancel() {
          (this._animation && this.animation.cancel(), this.keyframeResolver?.cancel());
        }
      }),
      (fu = class {
        constructor(e) {
          ((this.stop = () => this.runAll(`stop`)), (this.animations = e.filter(Boolean)));
        }
        get finished() {
          return Promise.all(this.animations.map((e) => e.finished));
        }
        getAll(e) {
          return this.animations[0][e];
        }
        setAll(e, t) {
          for (let n = 0; n < this.animations.length; n++) this.animations[n][e] = t;
        }
        attachTimeline(e) {
          let t = this.animations.map((t) => t.attachTimeline(e));
          return () => {
            t.forEach((e, t) => {
              (e && e(), this.animations[t].stop());
            });
          };
        }
        get time() {
          return this.getAll(`time`);
        }
        set time(e) {
          this.setAll(`time`, e);
        }
        get speed() {
          return this.getAll(`speed`);
        }
        set speed(e) {
          this.setAll(`speed`, e);
        }
        get state() {
          return this.getAll(`state`);
        }
        get startTime() {
          return this.getAll(`startTime`);
        }
        get duration() {
          return Ot(this.animations, `duration`);
        }
        get iterationDuration() {
          return Ot(this.animations, `iterationDuration`);
        }
        runAll(e) {
          this.animations.forEach((t) => t[e]());
        }
        play() {
          this.runAll(`play`);
        }
        pause() {
          this.runAll(`pause`);
        }
        cancel() {
          this.runAll(`cancel`);
        }
        complete() {
          this.runAll(`complete`);
        }
      }),
      (pu = class extends fu {
        then(e, t) {
          return this.finished.finally(e).then(() => {});
        }
      }),
      (mu = 30),
      (hu = (e) => !isNaN(parseFloat(e))),
      (gu = { current: void 0 }),
      (_u = class {
        constructor(e, t = {}) {
          ((this.canTrackVelocity = null),
            (this.events = {}),
            (this.updateAndNotify = (e) => {
              let t = z.now();
              if (
                (this.updatedAt !== t && this.setPrevFrameValue(),
                (this.prev = this.current),
                this.setCurrent(e),
                this.current !== this.prev && (this.notifyChange(), this.dependents))
              )
                for (let e of this.dependents) e.dirty();
            }),
            (this.hasAnimated = !1),
            this.setCurrent(e),
            (this.owner = t.owner));
        }
        setCurrent(e) {
          ((this.current = e),
            (this.updatedAt = z.now()),
            this.canTrackVelocity === null &&
              e !== void 0 &&
              (this.canTrackVelocity = hu(this.current)));
        }
        setPrevFrameValue(e = this.current) {
          ((this.prevFrameValue = e), (this.prevUpdatedAt = this.updatedAt));
        }
        onChange(e) {
          return this.on(`change`, e);
        }
        on(e, t) {
          var n;
          return e === `change`
            ? this.onChangeSubscribe(t)
            : ((n = this.events)[e] || (n[e] = new js())).add(t);
        }
        onChangeSubscribe(e) {
          let { events: t } = this;
          return (
            !t.change && !this.changeSubscriber
              ? (this.changeSubscriber = e)
              : (t.change ||
                  ((t.change = new js()),
                  t.change.add(this.changeSubscriber),
                  (this.changeSubscriber = void 0)),
                t.change.add(e)),
            () => {
              (this.changeSubscriber === e ? (this.changeSubscriber = void 0) : t.change?.remove(e),
                this.stopIfUnobserved());
            }
          );
        }
        stopIfUnobserved() {
          G.read(() => {
            !this.changeSubscriber && !this.events.change?.getSize() && this.stop();
          });
        }
        clearListeners() {
          this.changeSubscriber = void 0;
          for (let e in this.events) this.events[e].clear();
        }
        attach(e, t) {
          ((this.passiveEffect = e), (this.stopPassiveEffect = t));
        }
        set(e) {
          this.passiveEffect
            ? this.passiveEffect(e, this.updateAndNotify)
            : this.updateAndNotify(e);
        }
        setWithVelocity(e, t, n) {
          (this.set(t),
            (this.prev = void 0),
            (this.prevFrameValue = e),
            (this.prevUpdatedAt = this.updatedAt - n));
        }
        jump(e, t = !0) {
          (this.updateAndNotify(e),
            (this.prev = e),
            (this.prevUpdatedAt = this.prevFrameValue = void 0),
            t && this.stop(),
            this.stopPassiveEffect && this.stopPassiveEffect());
        }
        dirty() {
          this.notifyChange();
        }
        notifyChange() {
          let { current: e, changeSubscriber: t } = this;
          t ? t(e) : this.events.change?.notify(e);
        }
        addDependent(e) {
          ((this.dependents ||= new Set()), this.dependents.add(e));
        }
        removeDependent(e) {
          this.dependents && this.dependents.delete(e);
        }
        get() {
          gu.current && gu.current.push(this);
          let e = this.animation?.liveValue?.();
          return e === void 0 ? this.current : e;
        }
        getCurrent() {
          return this.current;
        }
        getPrevious() {
          return this.prev;
        }
        getVelocity() {
          let e = z.now();
          if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > mu)
            return 0;
          let t = Math.min(this.updatedAt - this.prevUpdatedAt, mu);
          return Ms(parseFloat(this.current) - parseFloat(this.prevFrameValue), t);
        }
        start(e) {
          return (
            this.stop(),
            new Promise((t) => {
              this.hasAnimated = !0;
              let n = !1,
                r;
              ((r = e(() => {
                ((n = !0),
                  this.events.animationComplete?.notify(),
                  this.animation === r && this.clearAnimation(),
                  t());
              })),
                n || (this.animation = r),
                this.events.animationStart?.notify());
            })
          );
        }
        stop() {
          (this.animation &&
            (this.animation.stop(),
            this.events.animationCancel && this.events.animationCancel.notify()),
            this.clearAnimation());
        }
        isAnimating() {
          return !!this.animation;
        }
        clearAnimation() {
          this.animation = void 0;
        }
        destroy() {
          (this.dependents?.clear(),
            this.events.destroy?.notify(),
            this.clearListeners(),
            this.stop(),
            this.stopPassiveEffect && this.stopPassiveEffect());
        }
      }),
      (vu = { type: `spring`, stiffness: 500, damping: 25, restSpeed: 10 }),
      (yu = (e) => ({
        type: `spring`,
        stiffness: 550,
        damping: e === 0 ? 2 * Math.sqrt(550) : 30,
        restSpeed: 10,
      })),
      (bu = { type: `keyframes`, duration: 0.8 }),
      (xu = { type: `keyframes`, ease: [0.25, 0.1, 0.35, 1], duration: 0.3 }),
      (Su = (e, { keyframes: t }) =>
        t.length > 2 ? bu : X.has(e) ? (e.startsWith(`scale`) ? yu(t[1]) : vu) : xu),
      (Cu = new Set([
        `when`,
        `delay`,
        `delayChildren`,
        `staggerChildren`,
        `staggerDirection`,
        `repeat`,
        `repeatType`,
        `repeatDelay`,
        `from`,
        `elapsed`,
      ])),
      (wu =
        (e, t, n, r = {}, i, a) =>
        (o) => {
          let s = jt(r, e) || {},
            c = s.delay || r.delay || 0,
            { elapsed: l = 0 } = r;
          l -= I(c);
          let u = {
            keyframes: Array.isArray(n) ? n : [null, n],
            ease: `easeOut`,
            velocity: t.getVelocity(),
            ...s,
            delay: -l,
            onUpdate: (e) => {
              (t.set(e), s.onUpdate && s.onUpdate(e));
            },
            onComplete: () => {
              (o(), s.onComplete && s.onComplete());
            },
            name: e,
            motionValue: t,
            element: a ? void 0 : i,
            hasOnUpdate: !!s.onUpdate,
          };
          (Mt(s) || Object.assign(u, Su(e, u)),
            (u.duration &&= I(u.duration)),
            (u.repeatDelay &&= I(u.repeatDelay)),
            u.from !== void 0 && (u.keyframes[0] = u.from));
          let d = !1;
          if (
            ((u.type === !1 || (u.duration === 0 && !u.repeatDelay)) &&
              (bt(u), u.delay === 0 && (d = !0)),
            (N.instantAnimations ||
              N.skipAnimations ||
              i?.shouldSkipAnimations ||
              s.skipAnimations) &&
              ((d = !0), bt(u), (u.delay = 0)),
            (u.allowFlatten = !s.type && !s.ease),
            d && !a && t.get() !== void 0)
          ) {
            let e = Ke(u.keyframes, s);
            if (e !== void 0) {
              G.update(() => {
                (u.onUpdate(e), u.onComplete());
              });
              return;
            }
          }
          return s.isSync ? new il(u) : new du(u);
        }),
      (Tu = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u),
      (Eu = (e, t) => (t === `exit` ? e.presenceContext?.custom : void 0)),
      (Du = new Set([`width`, `height`, `top`, `left`, `right`, `bottom`, ...Y])),
      (Ou = (e) => Array.isArray(e)),
      (Z = (e) => !!(e && e.getVelocity)),
      (ku = `framerAppearId`),
      (Au = `data-` + Ut(ku)),
      (ju = l !== void 0),
      (Mu = (e) => (t) => t.test(e)),
      (Nu = [ic, V, B, _c, yc, vc, { test: (e) => e === `auto`, parse: (e) => e }]),
      (Pu = (e) => Nu.find(Mu(e))),
      (Fu = new Set([`auto`, `none`, `0`])),
      (Iu = class extends Ml {
        constructor(e, t, n, r, i) {
          super(e, t, n, r, i, !0);
        }
        scheduleResolve() {
          if (this.canReadNow() && (this.readKeyframes(), !this.needsMeasurement))
            return this.complete();
          super.scheduleResolve();
        }
        canReadNow() {
          let { unresolvedKeyframes: e, element: t, motionValue: n } = this,
            r = e[0] ?? n?.get();
          if (!t?.current || r === void 0) return !1;
          for (let t = 0; t < e.length; t++) if (ae(t ? e[t] : r)) return !1;
          return !0;
        }
        readKeyframes() {
          let { unresolvedKeyframes: e, element: t, name: n } = this;
          if (!t || !t.current) return;
          super.readKeyframes();
          for (let n = 0; n < e.length; n++) {
            let r = e[n];
            if (typeof r == `string` && ((r = r.trim()), nc(r))) {
              let i = Pt(r, t.current);
              (i !== void 0 && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r));
            }
          }
          if ((this.resolveNoneKeyframes(), !Du.has(n) || e.length !== 2)) return;
          let [r, i] = e;
          if (typeof r == `number` && typeof i == `number`) return;
          let a = Pu(r),
            o = Pu(i);
          if (ae(r) !== ae(i) && Dl[n]) {
            this.needsMeasurement = !0;
            return;
          }
          if (a !== o)
            if (Cl(a) && Cl(o))
              for (let t = 0; t < e.length; t++) {
                let n = e[t];
                typeof n == `string` && (e[t] = parseFloat(n));
              }
            else Dl[n] && (this.needsMeasurement = !0);
        }
        resolveNoneKeyframes() {
          let { unresolvedKeyframes: e, name: t } = this,
            n = [];
          for (let t = 0; t < e.length; t++) (e[t] === null || Yt(e[t])) && n.push(t);
          n.length && Xt(e, n, t);
        }
        measure() {
          let { element: e, name: t } = this;
          return Dl[t](l.getComputedStyle(e.current), () => e.measureViewportBox());
        }
        measureInitialState() {
          let { element: e, unresolvedKeyframes: t, name: n } = this;
          if (!e || !e.current) return;
          (n === `height` && (this.suspendedScrollY = l.pageYOffset),
            (this.measuredOrigin = this.measure()),
            (t[0] = this.measuredOrigin));
          let r = t[t.length - 1];
          r !== void 0 && this.motionValue?.jump(r, !1);
        }
        measureEndState() {
          let { element: e, unresolvedKeyframes: t } = this;
          if (!e || !e.current) return;
          this.motionValue?.jump(this.measuredOrigin, !1);
          let n = t.length - 1,
            r = t[n];
          ((t[n] = this.measure()),
            r !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = r),
            this.removedTransforms?.length &&
              this.removedTransforms.forEach(([t, n]) => {
                e.getValue(t).set(n);
              }),
            this.resolveNoneKeyframes());
        }
      }),
      (Lu = [
        `borderTopLeftRadius`,
        `borderTopRightRadius`,
        `borderBottomRightRadius`,
        `borderBottomLeftRadius`,
      ]),
      [...Lu],
      (Ru = []),
      (zu = class {
        constructor(e = G.render) {
          ((this.step = e),
            (this.values = new Map()),
            (this.pending = []),
            (this.numPending = 0),
            (this.flush = () => {
              let { pending: e, numPending: t } = this;
              this.numPending = 0;
              for (let n = 0; n < t; n++) e[n]();
            }));
        }
        set(e, t, n, r) {
          if ((this.values.get(e)?.onRemove(), r))
            for (let e of this.values.values()) e.value === r && (n = e.render);
          let i = () => n && this.schedule(n);
          t.get() !== void 0 && i();
          let a = t.on(`change`, i),
            o = () => {
              (a(),
                n && !r && this.cancel(n),
                this.values.get(e)?.onRemove === o && this.values.delete(e));
            };
          return (this.values.set(e, { value: t, render: r ? void 0 : n, onRemove: o }), o);
        }
        get(e) {
          return this.values.get(e)?.value;
        }
        release() {
          let e = new Map();
          return (
            this.values.forEach((t, n) => {
              (e.set(n, t.value), t.onRemove());
            }),
            (this.transformKeys = this.transformValues = void 0),
            e
          );
        }
        schedule(e) {
          let { pending: t, numPending: n } = this;
          for (let r = 0; r < n; r++) if (t[r] === e) return;
          (n || this.step(this.flush), (t[this.numPending++] = e));
        }
        cancel(e) {
          let { pending: t } = this;
          for (let n = 0; n < this.numPending; n++)
            if (t[n] === e) {
              t[n] = t[--this.numPending];
              return;
            }
        }
      }),
      (Bu = {}),
      (Vu = new Set([`originX`, `originY`, `originZ`])),
      (Hu = (e, t) => ql(e.get(t)?.get(), J[t])),
      (Uu = (e, t, n, r) => {
        let i, a;
        if (X.has(n)) {
          if (n !== `pathRotation`) {
            let e = (t.transformKeys ??= []);
            (((t.transformValues ??= {})[n] = r),
              e.includes(n) || (e.push(n), e.sort((e, t) => Y.indexOf(e) - Y.indexOf(t))));
          }
          (t.get(`transform`) ||
            (!rn(e) && !t.get(`transformBox`) && Uu(e, t, `transformBox`, new _u(`fill-box`)),
            t.set(`transform`, new _u(`none`), () => {
              (Zl.get(e)?.check(), (e.style.transform = cn(t)));
            })),
            (a = t.get(`transform`)));
        } else
          Vu.has(n)
            ? (t.get(`transformOrigin`) ||
                t.set(`transformOrigin`, new _u(``), () => {
                  let n = Hu(t, `originX`) ?? `50%`,
                    r = Hu(t, `originY`) ?? `50%`,
                    i = Hu(t, `originZ`) ?? 0;
                  e.style.transformOrigin = `${n} ${r} ${i}`;
                }),
              (a = t.get(`transformOrigin`)))
            : (i = Nl(n)
                ? () => {
                    e.style.setProperty(n, r.getCurrent());
                  }
                : () => {
                    e.style[n] = ql(r.getCurrent(), J[n]);
                  });
        return t.set(n, r, i, a);
      }),
      (Wu = (e) => rn(e) || an(e)),
      (Gu = (e, t) => {
        if (X.has(t)) return Sl(e, t);
        let n = getComputedStyle(e),
          r = Nl(t) ? n.getPropertyValue(t) : n[t];
        return (typeof r == `string` && r.trim()) || 0;
      }),
      (Ku = sn(Uu, { test: Wu, read: Gu })),
      (qu = { offset: `stroke-dashoffset`, array: `stroke-dasharray` }),
      (Ju = { offset: `strokeDashoffset`, array: `strokeDasharray` }),
      (Yu = [
        `transform`,
        `opacity`,
        `clipPath`,
        `filter`,
        `offsetDistance`,
        `offsetPath`,
        `offsetRotate`,
        `offsetAnchor`,
      ]),
      (Xu = (e, t, n, r, i = n) => {
        let a = fn(e, i);
        !a && (i.startsWith(`data`) || i.startsWith(`aria`)) && (i = Ut(i));
        let o = J[n] || J[i],
          s = a
            ? () => {
                e[i] = ql(r.get(), J[n]);
              }
            : () => {
                let t = ql(r.get(), o);
                t == null ? e.removeAttribute(i) : e.setAttribute(i, String(t));
              };
        return t.set(n, r, s);
      }),
      (Zu = (e, t, n, r) =>
        n.startsWith(`path`)
          ? pn(e, t, n, r)
          : n.startsWith(`attr`)
            ? Xu(e, t, n, r, mn(n))
            : (X.has(n) || Vu.has(n) || Nl(n) || n in e.style ? Uu : Xu)(e, t, n, r)),
      (Qu = (e, t) =>
        X.has(t)
          ? J[t]?.default || 0
          : Nl(t) || Yu.includes(t)
            ? Gu(e, t) || e.getAttribute(Ut(t)) || 0
            : ((t = mn(t)), e.getAttribute(Ut(t)) ?? e.getAttribute(t) ?? void 0)),
      ($u = sn(Zu, { test: an, read: Qu })),
      (ed = 0.999999999999),
      (td = 1.0000000000001),
      (nd = {}),
      (rd = (e) => (an(e) ? $u : Ku)),
      (id = class {
        constructor(e, t) {
          ((this.effect = e), (this.current = t), (this.KeyframeResolver = Iu));
        }
        getValue(e) {
          return this.effect.get(this.current, e);
        }
        readValue(e, t) {
          return this.effect.read(this.current, e, t);
        }
        render() {
          this.effect.flush(this.current);
        }
        measureViewportBox() {
          return jn(this.current);
        }
        getProps() {
          return nd;
        }
      }),
      (ad = sn(
        (e, t, n, r) =>
          t.set(n, r, () => {
            e[n] = r.get();
          }),
        {
          test: (e) => Os(e),
          read: (e, t) => {
            let n = e[t];
            return typeof n == `string` || typeof n == `number` ? n : void 0;
          },
        }
      )),
      ({ schedule: od, cancel: sd } = Oe(queueMicrotask, !1)),
      (Q = { x: !1, y: !1 }),
      (cd = (e, t) => (t ? e === t || cd(e, t.parentElement) : !1)),
      (ld = (e) =>
        e.pointerType === `mouse`
          ? typeof e.button != `number` || e.button <= 0
          : e.isPrimary !== !1),
      (ud = new Set([`BUTTON`, `INPUT`, `SELECT`, `TEXTAREA`, `A`])),
      (dd = new Set([`INPUT`, `SELECT`, `TEXTAREA`])),
      (fd = new WeakSet()),
      (pd = (e, t) => {
        let n = e.currentTarget;
        if (!n) return;
        let r = Vn(() => {
          if (fd.has(n)) return;
          Hn(n, `down`);
          let e = Vn(() => {
            Hn(n, `up`);
          });
          (n.addEventListener(`keyup`, e, t), n.addEventListener(`blur`, () => Hn(n, `cancel`), t));
        });
        (n.addEventListener(`keydown`, r, t),
          n.addEventListener(`blur`, () => n.removeEventListener(`keydown`, r), t));
      }),
      (md = new WeakSet()),
      (hd = new WeakMap()),
      (_d = (e, t, n) => (r, i) =>
        i && i[0] ? i[0][e + `Size`] : an(r) && `getBBox` in r ? r.getBBox()[t] : r[n]),
      (vd = _d(`inline`, `width`, `offsetWidth`)),
      (yd = _d(`block`, `height`, `offsetHeight`)),
      (bd = new Set()),
      (Sd = { value: null, addProjectionMetrics: null }),
      (Cd = new Set()),
      (wd = ({ timestamp: e }) => {
        Cd.forEach((t) => t.tick(e));
      }),
      (Td = class extends tl {
        constructor(e) {
          (super(),
            (this.state = `idle`),
            (this.startTime = 0),
            (this.currentTime = 0),
            (this.started = !1),
            (this.hasNextTarget = !1),
            (this.nextTarget = 0),
            (this.stop = () => {
              this.state !== `idle` && (this.teardown(), this.options.onStop?.());
            }),
            (this.options = e),
            (this.factory = e.type),
            (this.generator = this.factory(e)));
          let { driver: t } = e;
          (t && (this.driver = t((e) => this.tick(e))),
            (this.startTime = this.now()),
            (this.state = `running`),
            this.driver ? this.driver.start() : (Cd.size || G.update(wd, !0), Cd.add(this)));
        }
        setTarget(e, t) {
          ((this.nextTarget = e), (this.nextVelocity = t), (this.hasNextTarget = !0));
        }
        retarget(e, t) {
          let { options: n, generator: r } = this;
          ((n.keyframes = e),
            (n.velocity = t),
            (this.startTime = this.now()),
            (this.currentTime = 0),
            r.retarget ? r.retarget(e, t) : (this.generator = this.factory(n)));
        }
        tick(e) {
          let { options: t, hasNextTarget: n } = this,
            { delay: r = 0, onUpdate: i, onPlay: a } = t;
          this.started || (this.startTime = el(this.startTime, e));
          let o = Math.round(e - this.startTime) - r,
            s = (this.currentTime = Math.max(0, o)),
            c = this.generator.next(s),
            l = o < 0 ? t.keyframes[0] : c.value;
          if (n) {
            this.hasNextTarget = !1;
            let { keyframes: e } = t;
            ((e[0] = l),
              (e[1] = this.nextTarget),
              this.retarget(e, this.nextVelocity ?? this.getGeneratorVelocity()));
          }
          ((n || !this.started) && ((this.started = !0), a?.()),
            this.state === `running` &&
              (i?.(l),
              c.done &&
                o >= 0 &&
                !n &&
                !this.hasNextTarget &&
                this.state === `running` &&
                (this.notifyFinished(),
                this.teardown(),
                (this.state = `finished`),
                t.onComplete?.())));
        }
        getGeneratorVelocity() {
          return Je(this.generator, this.currentTime, this.options.velocity);
        }
        now() {
          return this.driver ? this.driver.now() : z.now();
        }
        teardown() {
          ((this.state = `idle`),
            this.driver ? this.driver.stop() : (Cd.delete(this), Cd.size || K(wd)));
        }
      }),
      (Ed = (e) => (typeof e == `number` ? e : parseFloat(e))),
      [...Nu],
      (Dd = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 })),
      (Od = () => ({ x: Dd(), y: Dd() })),
      (kd = () => ({ min: 0, max: 0 })),
      ($ = () => ({ x: kd(), y: kd() })),
      (Ad = new WeakMap()),
      (jd = [
        `animate`,
        `whileInView`,
        `whileFocus`,
        `whileHover`,
        `whileTap`,
        `whileDrag`,
        `exit`,
      ]),
      (Md = [`initial`, ...jd]),
      (Nd = { current: null }),
      (Pd = { current: !1 }),
      (Fd = l !== void 0),
      (Id = [
        `AnimationStart`,
        `AnimationComplete`,
        `Update`,
        `BeforeLayoutMeasure`,
        `LayoutMeasure`,
        `LayoutAnimationStart`,
        `LayoutAnimationComplete`,
      ]),
      (Ld = {}),
      (Rd = class {
        scrapeMotionValuesFromProps(e, t, n) {
          return {};
        }
        constructor(
          {
            parent: e,
            props: t,
            presenceContext: n,
            reducedMotionConfig: r,
            skipAnimations: i,
            blockInitialAnimation: a,
            visualState: o,
          },
          s = {}
        ) {
          ((this.current = null),
            (this.children = new Set()),
            (this.isVariantNode = !1),
            (this.isControllingVariants = !1),
            (this.shouldReduceMotion = null),
            (this.shouldSkipAnimations = !1),
            (this.values = new Map()),
            (this.KeyframeResolver = Ml),
            (this.features = {}),
            (this.valueSubscriptions = new Map()),
            (this.prevMotionValues = {}),
            (this.hasBeenMounted = !1),
            (this.events = {}),
            (this.propEventSubscriptions = {}),
            (this.notifyUpdate = () => this.notify(`Update`, this.latestValues)),
            (this.render = () => {
              this.current &&
                (this.triggerBuild(),
                this.renderInstance(
                  this.current,
                  this.renderState,
                  this.props.style,
                  this.projection
                ));
            }),
            (this.renderScheduledAt = 0),
            (this.scheduleRender = () => {
              let e = z.now();
              this.renderScheduledAt < e &&
                ((this.renderScheduledAt = e), G.render(this.render, !1, !0));
            }));
          let { latestValues: c, renderState: l } = o;
          ((this.latestValues = c),
            (this.baseTarget = { ...c }),
            (this.initialValues = t.initial ? { ...c } : {}),
            (this.renderState = l),
            (this.parent = e),
            (this.props = t),
            (this.presenceContext = n),
            (this.depth = e ? e.depth + 1 : 0),
            (this.reducedMotionConfig = r),
            (this.skipAnimationsConfig = i),
            (this.options = s),
            (this.blockInitialAnimation = !!a),
            (this.isControllingVariants = cr(t)),
            (this.isVariantNode = lr(t)),
            this.isVariantNode && (this.variantChildren = new Set()),
            (this.manuallyAnimateOnMount = !!(e && e.current)));
          let { willChange: u, ...d } = this.scrapeMotionValuesFromProps(t, {}, this);
          for (let e in d) {
            let t = d[e];
            c[e] !== void 0 && Z(t) && t.set(c[e]);
          }
        }
        mount(e) {
          if (this.hasBeenMounted)
            for (let e in this.initialValues)
              (this.values.get(e)?.jump(this.initialValues[e]),
                (this.latestValues[e] = this.initialValues[e]));
          if (
            ((this.current = e),
            Ad.set(e, this),
            this.projection && !this.projection.instance && this.projection.mount(e),
            this.isVariantNode && !this.isControllingVariants)
          ) {
            let e = this;
            do e = e.props.inherit !== !1 && e.parent;
            while (e && !e.isVariantNode);
            if (e) {
              let { variantChildren: t } = e;
              (t.add(this), (this.removeFromVariantTree = () => t.delete(this)));
            }
          }
          (this.values.forEach((e, t) => this.bindToMotionValue(t, e)),
            this.reducedMotionConfig === `never`
              ? (this.shouldReduceMotion = !1)
              : this.reducedMotionConfig === `always`
                ? (this.shouldReduceMotion = !0)
                : (Pd.current || dr(), (this.shouldReduceMotion = Nd.current)),
            (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
            this.parent?.addChild(this),
            this.update(this.props, this.presenceContext),
            (this.hasBeenMounted = !0));
        }
        unmount() {
          (this.projection && this.projection.unmount(),
            K(this.notifyUpdate),
            K(this.render),
            this.valueSubscriptions.forEach((e) => e()),
            this.valueSubscriptions.clear(),
            this.removeFromVariantTree && this.removeFromVariantTree(),
            this.parent?.removeChild(this));
          for (let e in this.events) this.events[e].clear();
          for (let e in this.features) {
            let t = this.features[e];
            t && (t.unmount(), (t.isMounted = !1));
          }
          this.current = null;
        }
        addChild(e) {
          (this.children.add(e),
            (this.enteringChildren ??= new Set()),
            this.enteringChildren.add(e));
        }
        removeChild(e) {
          (this.children.delete(e), this.enteringChildren && this.enteringChildren.delete(e));
        }
        bindToMotionValue(e, t) {
          if (
            (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(),
            t.accelerate && Ul.has(e) && this.current instanceof HTMLElement)
          ) {
            let { factory: n, keyframes: r, times: i, ease: a, duration: o } = t.accelerate,
              s = new Bl({
                element: this.current,
                name: e,
                keyframes: r,
                times: i,
                ease: a,
                duration: I(o),
              }),
              c = n(s);
            this.valueSubscriptions.set(e, () => {
              (c(), s.cancel());
            });
            return;
          }
          let n = X.has(e);
          n && this.onBindTransform && this.onBindTransform();
          let r = t.on(`change`, (t) => {
              ((this.latestValues[e] = t),
                this.props.onUpdate && G.preRender(this.notifyUpdate),
                n &&
                  (this.projection && (this.projection.isTransformDirty = !0),
                  Zl.get(this.current)?.check()),
                this.scheduleRender());
            }),
            i;
          (l !== void 0 && l.MotionCheckAppearSync && (i = l.MotionCheckAppearSync(this, e, t)),
            this.valueSubscriptions.set(e, () => {
              (r(), i && i());
            }));
        }
        sortNodePosition(e) {
          return !this.current ||
            !e.current ||
            !this.sortInstanceNodePosition ||
            this.type !== e.type
            ? 0
            : this.sortInstanceNodePosition(this.current, e.current);
        }
        updateFeatures() {
          let e = `animation`;
          for (e in Ld) {
            let t = Ld[e];
            if (!t) continue;
            let { isEnabled: n, Feature: r } = t;
            if (
              (!this.features[e] && r && n(this.props) && (this.features[e] = new r(this)),
              this.features[e])
            ) {
              let t = this.features[e];
              t.isMounted ? t.update() : (t.mount(), (t.isMounted = !0));
            }
          }
        }
        triggerBuild() {
          this.build(this.renderState, this.latestValues, this.props);
        }
        measureViewportBox() {
          return this.current ? this.measureInstanceViewportBox(this.current, this.props) : $();
        }
        getStaticValue(e) {
          return this.latestValues[e];
        }
        setStaticValue(e, t) {
          this.latestValues[e] = t;
        }
        update(e, t) {
          let { transformTemplate: n, onUpdate: r } = this.props;
          ((e.transformTemplate || n) && this.scheduleRender(),
            ((e.transformTemplate && !n) || (e.onUpdate && !r)) && Zl.get(this.current)?.demote(),
            (this.prevProps = this.props),
            (this.props = e),
            (this.prevPresenceContext = this.presenceContext),
            (this.presenceContext = t));
          for (let t = 0; t < Id.length; t++) {
            let n = Id[t];
            this.propEventSubscriptions[n] &&
              (this.propEventSubscriptions[n](), delete this.propEventSubscriptions[n]);
            let r = e[`on` + n];
            r && (this.propEventSubscriptions[n] = this.on(n, r));
          }
          ((this.prevMotionValues = ur(
            this,
            this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this),
            this.prevMotionValues
          )),
            this.handleChildMotionValue && this.handleChildMotionValue());
        }
        getProps() {
          return this.props;
        }
        getVariant(e) {
          return this.props.variants ? this.props.variants[e] : void 0;
        }
        getDefaultTransition() {
          return this.props.transition;
        }
        getTransformPagePoint() {
          return this.props.transformPagePoint;
        }
        addValue(e, t) {
          let n = this.values.get(e);
          if (t !== n) {
            (n && this.removeValue(e), this.bindToMotionValue(e, t), this.values.set(e, t));
            let r = t.get();
            r !== void 0 && (this.latestValues[e] = r);
          }
        }
        removeValue(e) {
          this.values.delete(e);
          let t = this.valueSubscriptions.get(e);
          (t && (t(), this.valueSubscriptions.delete(e)),
            delete this.latestValues[e],
            this.removeValueFromRenderState(e, this.renderState));
        }
        hasValue(e) {
          return this.values.has(e);
        }
        getValue(e, t) {
          if (this.props.values && this.props.values[e]) return this.props.values[e];
          let n = this.values.get(e);
          return (
            n === void 0 &&
              t !== void 0 &&
              ((n = O(t ?? this.getDefaultValue?.(e), { owner: this })), this.addValue(e, n)),
            n
          );
        }
        readValue(e, t) {
          let n =
            this.latestValues[e] !== void 0 || !this.current
              ? this.latestValues[e]
              : (this.getBaseTargetFromProps(this.props, e) ??
                this.readValueFromInstance(this.current, e, this.options));
          return (
            n != null &&
              (typeof n == `string` && (Ds(n) || ks(n))
                ? (n = parseFloat(n))
                : typeof n != `number` && !U.test(n) && U.test(t) && (n = tt(e, t)),
              this.setBaseTarget(e, Z(n) ? n.get() : n)),
            Z(n) ? n.get() : n
          );
        }
        setBaseTarget(e, t) {
          this.baseTarget[e] = t;
        }
        on(e, t) {
          return (this.events[e] || (this.events[e] = new js()), this.events[e].add(t));
        }
        notify(e, ...t) {
          this.events[e] && this.events[e].notify(...t);
        }
        scheduleRenderMicrotask() {
          od.render(this.render);
        }
      }),
      (zd = class extends Rd {
        constructor() {
          (super(...arguments), (this.KeyframeResolver = Iu));
        }
        sortInstanceNodePosition(e, t) {
          return e.compareDocumentPosition(t) & 2 ? 1 : -1;
        }
        getBaseTargetFromProps(e, t) {
          let n = e.style;
          return n ? n[t] : void 0;
        }
        removeValueFromRenderState(e, { vars: t, style: n }) {
          (delete t[e], delete n[e]);
        }
        handleChildMotionValue() {
          this.childSubscription && (this.childSubscription(), delete this.childSubscription);
          let { children: e } = this.props;
          Z(e) &&
            (this.childSubscription = e.on(`change`, (e) => {
              this.current && (this.current.textContent = `${e}`);
            }));
        }
      }),
      (Bd = class {
        constructor(e) {
          ((this.isMounted = !1), (this.node = e));
        }
        update() {}
      }),
      (Vd = {}),
      (Hd = class extends zd {
        constructor() {
          (super(...arguments), (this.type = `html`), (this.renderInstance = mr));
        }
        mount(e) {
          (e.style, super.mount(e));
        }
        readValueFromInstance(e, t) {
          if (X.has(t)) return this.projection?.isProjecting ? rt(t) : Sl(e, t);
          {
            let n = vr(e),
              r = (ec(t) ? n.getPropertyValue(t) : n[t]) || 0;
            return typeof r == `string` ? r.trim() : r;
          }
        }
        measureInstanceViewportBox(e, { transformPagePoint: t }) {
          return jn(e, t);
        }
        build(e, t, n) {
          ln(e, t, n.transformTemplate);
        }
        scrapeMotionValuesFromProps(e, t, n) {
          return _r(e, t, n);
        }
      }),
      (Ud = new Set([
        `baseFrequency`,
        `diffuseConstant`,
        `kernelMatrix`,
        `kernelUnitLength`,
        `keySplines`,
        `keyTimes`,
        `limitingConeAngle`,
        `markerHeight`,
        `markerWidth`,
        `numOctaves`,
        `targetX`,
        `targetY`,
        `surfaceScale`,
        `specularConstant`,
        `specularExponent`,
        `stdDeviation`,
        `tableValues`,
        `viewBox`,
        `gradientTransform`,
        `pathLength`,
        `startOffset`,
        `textLength`,
        `lengthAdjust`,
      ])),
      (Wd = (e) => typeof e == `string` && e.toLowerCase() === `svg`),
      (Gd = class extends zd {
        constructor() {
          (super(...arguments),
            (this.type = `svg`),
            (this.isSVGTag = !1),
            (this.measureInstanceViewportBox = $));
        }
        getBaseTargetFromProps(e, t) {
          return X.has(t) ? (super.getBaseTargetFromProps(e, t) ?? rt(t)) : e[t];
        }
        getDefaultValue(e) {
          return X.has(e) ? (this.latestValues[e] ?? rt(e)) : void 0;
        }
        readValueFromInstance(e, t) {
          if (X.has(t)) {
            let e = fl(t);
            return (e && e.default) || 0;
          }
          if (Yu.includes(t)) {
            let n = getComputedStyle(e)[t];
            if (typeof n == `string` && n) return n.trim();
          }
          return ((t = Ud.has(t) ? t : Ut(t)), e.getAttribute(t));
        }
        scrapeMotionValuesFromProps(e, t, n) {
          return br(e, t, n);
        }
        build(e, t, n) {
          dn(e, t, this.isSVGTag, n.transformTemplate, n.style);
        }
        renderInstance(e, t, n, r) {
          yr(e, t, n, r);
        }
        mount(e) {
          ((this.isSVGTag = Wd(e.tagName)), super.mount(e));
        }
      }),
      (Kd = [...jd].reverse()),
      Md.length,
      (qd = 1e-4),
      (Jd = 1 - qd),
      (Yd = 1 + qd),
      (Xd = 0.01),
      (Zd = 0 - Xd),
      (Qd = 0 + Xd),
      ($d = [`x`, `scaleX`, `originX`]),
      (ef = [`y`, `scaleY`, `originY`]),
      (tf = {
        correct: (e, t) => {
          if (!t.target) return e;
          if (typeof e == `string`)
            if (V.test(e)) e = parseFloat(e);
            else return e;
          return `${Jr(e, t.target.x)}% ${Jr(e, t.target.y)}%`;
        },
      }),
      (nf = {
        correct: (e, { treeScale: t, projectionDelta: n }) => {
          let r = e,
            i = U.parse(e);
          if (i.length > 5) return r;
          let a = U.createTransformer(e),
            o = typeof i[0] == `number` ? 0 : 1,
            s = n.x.scale * t.x,
            c = n.y.scale * t.y;
          ((i[0 + o] /= s), (i[1 + o] /= c));
          let l = W(s, c, 0.5);
          return (
            typeof i[2 + o] == `number` && (i[2 + o] /= l),
            typeof i[3 + o] == `number` && (i[3 + o] /= l),
            a(i)
          );
        },
      }),
      (rf = Lu.length),
      (af = (e) => typeof e == `number` || V.test(e)),
      (of = Qr(0, 0.5, Hs)),
      (sf = Qr(0.5, 0.95, P)),
      (cf = (e, t) => e.depth - t.depth),
      (lf = class {
        constructor() {
          ((this.children = []), (this.isDirty = !1));
        }
        add(e) {
          (E(this.children, e), (this.isDirty = !0));
        }
        remove(e) {
          (D(this.children, e), (this.isDirty = !0));
        }
        forEach(e) {
          (this.isDirty && this.children.sort(cf), (this.isDirty = !1), this.children.forEach(e));
        }
      }),
      (uf = class {
        constructor() {
          this.members = [];
        }
        add(e) {
          E(this.members, e);
          for (let t = this.members.length - 1; t >= 0; t--) {
            let n = this.members[t];
            if (n === e || n === this.lead || n === this.prevLead) continue;
            let r = n.instance;
            (!r || r.isConnected === !1) && !n.snapshot && (D(this.members, n), n.unmount());
          }
          e.scheduleRender();
        }
        remove(e) {
          if (
            (D(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead)
          ) {
            let e = this.members[this.members.length - 1];
            e && this.promote(e);
          }
        }
        relegate(e) {
          for (let t = this.members.indexOf(e) - 1; t >= 0; t--) {
            let e = this.members[t];
            if (e.isPresent !== !1 && e.instance?.isConnected !== !1) return (this.promote(e), !0);
          }
          return !1;
        }
        promote(e, t) {
          let n = this.lead;
          if (e !== n && ((this.prevLead = n), (this.lead = e), e.show(), n)) {
            (n.updateSnapshot(), e.scheduleRender());
            let { layoutDependency: r } = n.options,
              { layoutDependency: i } = e.options;
            ((r === void 0 || r !== i) &&
              ((e.resumeFrom = n),
              t && (n.preserveOpacity = !0),
              n.snapshot &&
                ((e.snapshot = n.snapshot),
                (e.snapshot.latestValues = n.animationValues || n.latestValues)),
              e.root?.isUpdating && (e.isLayoutDirty = !0)),
              e.options.crossfade === !1 && n.hide());
          }
        }
        exitAnimationComplete() {
          this.members.forEach((e) => {
            (e.options.onExitComplete?.(), e.resumingFrom?.options.onExitComplete?.());
          });
        }
        scheduleRender() {
          this.members.forEach((e) => e.instance && e.scheduleRender(!1));
        }
        removeLeadSnapshot() {
          this.lead?.snapshot && (this.lead.snapshot = void 0);
        }
      }),
      (df = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 }),
      (ff = {
        borderRadius: { ...tf, applyTo: [...Lu] },
        borderTopLeftRadius: tf,
        borderTopRightRadius: tf,
        borderBottomLeftRadius: tf,
        borderBottomRightRadius: tf,
        boxShadow: nf,
      }),
      Object.assign(Vd, { ...ff, ...Vd }),
      (pf = { nodes: 0, calculatedTargetDeltas: 0, calculatedProjections: 0 }),
      (mf = [``, `X`, `Y`, `Z`]),
      (hf = 1e3),
      (gf = 0),
      (_f = ({ instance: e }) => e && Zl.get(e)?.demote()),
      (vf = { duration: 0.45, ease: [0.4, 0, 0.1, 1] }),
      (yf = (e) => i !== void 0 && i.userAgent && i.userAgent.toLowerCase().includes(e)),
      (bf = yf(`applewebkit/`) && !yf(`chrome/`) ? Math.round : P),
      (xf = ai({
        attachResizeListener: (e, t) => ei(e, `resize`, t),
        measureScroll: () => ({
          x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
          y: document.documentElement.scrollTop || document.body?.scrollTop || 0,
        }),
        checkIsScrollRoot: () => !0,
      })),
      (Sf = (e) => !e.isLayoutDirty && e.willUpdate(!1)),
      (Cf = { current: void 0 }),
      (wf = ai({
        measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
        defaultParent: () => {
          if (!Cf.current) {
            let e = new xf({});
            (e.mount(l), e.setOptions({ layoutScroll: !0 }), (Cf.current = e));
          }
          return Cf.current;
        },
        resetTransform: (e, t) => {
          e.style.transform = t === void 0 ? `none` : t;
        },
        checkIsScrollRoot: (e) => l.getComputedStyle(e).position === `fixed`,
      })),
      Bc.reduce((e, t) => ((e[t] = (e) => K(e)), e), {}),
      (Tf = p({ transformPagePoint: (e) => e, isStatic: !1, reducedMotion: `never` })),
      (Ef = class extends b {
        getSnapshotBeforeUpdate(e) {
          let t = this.props.childRef.current;
          if (rn(t) && e.isPresent && !this.props.isPresent && this.props.pop !== !1) {
            let e = t.offsetParent,
              n = (rn(e) && e.offsetWidth) || 0,
              r = (rn(e) && e.offsetHeight) || 0,
              i = getComputedStyle(t),
              a = this.props.sizeRef.current;
            ((a.height = parseFloat(i.height)),
              (a.width = parseFloat(i.width)),
              (a.top = t.offsetTop),
              (a.left = t.offsetLeft),
              (a.right = n - a.width - a.left),
              (a.bottom = r - a.height - a.top),
              (a.direction = i.direction));
          }
          return null;
        }
        componentDidUpdate() {}
        render() {
          return this.props.children;
        }
      }),
      (Df = ({
        children: e,
        initial: t,
        isPresent: r,
        onExitComplete: i,
        custom: a,
        presenceAffectsLayout: o,
        mode: s,
        anchorX: l,
        anchorY: u,
        root: f,
      }) => {
        let p = j(Ii),
          m = n(),
          h = w(r),
          g = w(i);
        Ts(() => {
          ((h.current = r), (g.current = i));
        });
        let _ = !0,
          v = c(
            () => (
              (_ = !1),
              {
                id: m,
                initial: t,
                isPresent: r,
                custom: a,
                onExitComplete: (e) => {
                  p.set(e, !0);
                  for (let e of p.values()) if (!e) return;
                  i && i();
                },
                register: (e) => (
                  p.set(e, !1),
                  () => {
                    (p.delete(e), !h.current && !p.size && g.current?.());
                  }
                ),
              }
            ),
            [r, p, i]
          );
        return (
          o && _ && (v = { ...v }),
          c(() => {
            p.forEach((e, t) => p.set(t, !1));
          }, [r]),
          d(() => {
            !r && !p.size && i && i();
          }, [r]),
          (e = x(Fi, {
            pop: s === `popLayout`,
            isPresent: r,
            anchorX: l,
            anchorY: u,
            root: f,
            children: e,
          })),
          x(Es.Provider, { value: v, children: e })
        );
      }),
      (Of = (e) => e.key || ``),
      (kf = ({
        children: e,
        custom: t,
        initial: n = !0,
        onExitComplete: r,
        presenceAffectsLayout: i = !0,
        mode: a = `sync`,
        propagate: s = !1,
        anchorX: l = `left`,
        anchorY: u = `top`,
        root: d,
      }) => {
        let [f, p] = Li(s),
          m = c(() => Ri(e), [e]),
          h = s && !f ? [] : m.map(Of),
          g = w(!0),
          _ = j(() => new Map()),
          y = w(new Set()),
          [b, S] = C(m),
          [T, E] = C(m);
        (Ts(() => {
          s && !f && !T.length && p?.();
        }, [f, s, T.length, p]),
          Ts(() => {
            g.current = !1;
            for (let e = 0; e < T.length; e++) {
              let t = Of(T[e]);
              h.includes(t) ? (_.delete(t), y.current.delete(t)) : _.get(t) !== !0 && _.set(t, !1);
            }
          }, [T, h.length, h.join(`-`)]));
        let D = [];
        if (m !== b) {
          let e = [...m],
            t = 0;
          for (let n of T) {
            let r = h.indexOf(Of(n));
            r === -1 ? (e.splice(t++, 0, n), D.push(n)) : (t = r + D.length + 1);
          }
          return (
            D.every((e) => _.get(Of(e))) ? (e = m) : a === `wait` && (e = D),
            E(Ri(e)),
            S(m),
            null
          );
        }
        let { forceRender: ee } = o(Cs);
        return x(v, {
          children: T.map((e) => {
            let o = Of(e),
              c = s && !f ? !1 : m === T || h.includes(o);
            return x(
              Df,
              {
                isPresent: c,
                initial: !g.current || n ? void 0 : !1,
                custom: t,
                presenceAffectsLayout: i,
                mode: a,
                root: d,
                onExitComplete: c
                  ? void 0
                  : () => {
                      if (y.current.has(o)) return;
                      if (_.has(o)) (y.current.add(o), _.set(o, !0));
                      else return;
                      let e = !0;
                      (_.forEach((t) => {
                        t || (e = !1);
                      }),
                        e && (ee?.(), S([]), s && p?.(), r && r()));
                    },
                anchorX: l,
                anchorY: u,
                children: e,
              },
              o
            );
          }),
        });
      }),
      (Af = p(null)),
      (jf = (e) => e === !0),
      (Mf = (e) => jf(e === !0) || e === `id`),
      (Nf = ({ children: e, id: t, inherit: n = !0 }) => {
        let r = o(Cs),
          i = o(Af),
          [a, s] = Bi(),
          l = w(null),
          u = r.id || i;
        l.current === null &&
          (Mf(n) && u && (t = t ? u + `-` + t : u),
          (l.current = { id: t, group: (jf(n) && r.group) || ji() }));
        let d = c(() => ({ ...l.current, forceRender: a }), [s]);
        return x(Cs.Provider, { value: d, children: e });
      }),
      (Pf = p({ strict: !1 })),
      (Ff = {
        animation: [
          `animate`,
          `variants`,
          `whileHover`,
          `whileTap`,
          `exit`,
          `whileInView`,
          `whileFocus`,
          `whileDrag`,
        ],
        exit: [`exit`],
        drag: [`drag`, `dragControls`],
        focus: [`whileFocus`],
        hover: [`whileHover`, `onHoverStart`, `onHoverEnd`],
        tap: [`whileTap`, `onTap`, `onTapStart`, `onTapCancel`],
        pan: [`onPan`, `onPanStart`, `onPanSessionStart`, `onPanEnd`],
        inView: [`whileInView`, `onViewportEnter`, `onViewportLeave`],
        layout: [`layout`, `layoutId`],
      }),
      (If = !1),
      (Lf = p({})),
      (Rf = new Set(
        `animate.exit.variants.initial.style.values.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.propagate.ignoreStrict.viewport`.split(
          `.`
        )
      )),
      (zf = (e) => (t, n) => {
        let r = o(Lf),
          i = o(Es),
          a = () => Ji(e, t, r, i);
        return n ? a() : j(a);
      }),
      (Bf = p({})),
      (Vf = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} })),
      (Hf = () => ({ ...Vf(), attrs: {} })),
      (Uf = [
        `animate`,
        `circle`,
        `defs`,
        `desc`,
        `ellipse`,
        `g`,
        `image`,
        `line`,
        `filter`,
        `marker`,
        `mask`,
        `metadata`,
        `path`,
        `pattern`,
        `polygon`,
        `polyline`,
        `rect`,
        `stop`,
        `switch`,
        `symbol`,
        `svg`,
        `text`,
        `tspan`,
        `use`,
        `view`,
      ]),
      (Wf = zf({ scrapeMotionValuesFromProps: _r, createRenderState: Vf })),
      (Gf = zf({ scrapeMotionValuesFromProps: br, createRenderState: Hf })),
      (Kf = Symbol.for(`motionComponentSymbol`)),
      (qf = class extends Bd {
        constructor(e) {
          (super(e), (e.animationState ||= Sr(e)));
        }
        updateAnimationControlsSubscription() {
          let { animate: e } = this.node.getProps();
          or(e) && (this.unmountControls = e.subscribe(this.node));
        }
        mount() {
          this.updateAnimationControlsSubscription();
        }
        update() {
          let { animate: e } = this.node.getProps(),
            { animate: t } = this.node.prevProps || {};
          e !== t && this.updateAnimationControlsSubscription();
        }
        unmount() {
          (this.node.animationState.reset(), this.unmountControls?.());
        }
      }),
      (Jf = 0),
      (Yf = class extends Bd {
        constructor() {
          (super(...arguments), (this.id = Jf++));
        }
        update() {
          let { presenceContext: e, prevPresenceContext: t, animationState: n } = this.node;
          if (!e || !n) return;
          let { isPresent: r, onExitComplete: i } = e,
            a = t?.isPresent;
          if (r === a) return;
          if (r && a === !1) {
            if (this.exit === !0) {
              let { initial: e } = this.node.getProps();
              if (e && !Array.isArray(e)) {
                let { transition: t, transitionEnd: n, ...r } = Lt(this.node, e) || {};
                for (let e in r) this.node.getValue(e)?.jump(r[e]);
              }
              ((this.node.blockInitialAnimation = !1), n.reset(), n.animateChanges());
            } else n.setActive(`exit`, !1);
            this.exit = void 0;
            return;
          }
          let o = (this.exit = n.setActive(`exit`, !r));
          i &&
            !r &&
            o.then(() => {
              this.exit === o && ((this.exit = !0), i(this.id));
            });
        }
        mount() {
          let { register: e, onExitComplete: t } = this.node.presenceContext || {};
          (t && t(this.id), e && (this.unmount = e(this.id)));
        }
        unmount() {}
      }),
      (Xf = { animation: { Feature: qf }, exit: { Feature: Yf } }),
      (Zf = (e) => (t) => ld(t) && e(t, ga(t))),
      (Qf = (e, t) => Math.abs(e - t)),
      ($f = (e, t) => ((t.isSVG ?? ia(e)) ? new Gd(t) : new Hd(t, { allowProjection: e !== a }))),
      (ep = ({ current: e }) => (e ? e.ownerDocument.defaultView : null)),
      (tp = new Set([`auto`, `scroll`])),
      (np = class {
        constructor(
          e,
          t,
          {
            transformPagePoint: n,
            contextWindow: r = l,
            dragSnapToOrigin: i = !1,
            distanceThreshold: a = 3,
            element: o,
          } = {}
        ) {
          if (
            ((this.startEvent = null),
            (this.lastMoveEvent = null),
            (this.lastMoveEventInfo = null),
            (this.lastRawMoveEventInfo = null),
            (this.handlers = {}),
            (this.contextWindow = l),
            (this.scrollPositions = new Map()),
            (this.removeScrollListeners = null),
            (this.onElementScroll = (e) => {
              this.handleScroll(e.target);
            }),
            (this.onWindowScroll = () => {
              this.handleScroll(l);
            }),
            (this.updatePoint = () => {
              if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
              ((this.hasPendingMove = !1),
                this.lastRawMoveEventInfo &&
                  (this.lastMoveEventInfo = ya(
                    this.lastRawMoveEventInfo,
                    this.transformPagePoint
                  )));
              let e = xa(this.lastMoveEventInfo, this.history),
                t = this.startEvent !== null,
                n = va(e.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
              if (!t && !n) return;
              let { point: r } = e;
              this.history.push({ ...r, timestamp: z.now() });
              let { onStart: i, onMove: a } = this.handlers;
              (t || (i && i(this.lastMoveEvent, e), (this.startEvent = this.lastMoveEvent)),
                a && a(this.lastMoveEvent, e));
            }),
            (this.handlePointerMove = (e, t) => {
              ((this.lastMoveEvent = e),
                (this.lastRawMoveEventInfo = t),
                (this.lastMoveEventInfo = ya(t, this.transformPagePoint)),
                (this.hasPendingMove = !0),
                G.update(this.updatePoint, !0));
            }),
            (this.handlePointerUp = (e, t) => {
              (this.hasPendingMove && this.updatePoint(), this.end());
              let { onEnd: n, onSessionEnd: r, resumeAnimation: i } = this.handlers;
              if (
                ((this.dragSnapToOrigin || !this.startEvent) && i && i(),
                !(this.lastMoveEvent && this.lastMoveEventInfo))
              )
                return;
              let a = xa(
                e.type === `pointercancel`
                  ? this.lastMoveEventInfo
                  : ya(t, this.transformPagePoint),
                this.history
              );
              (this.startEvent && n && n(e, a), r && r(e, a));
            }),
            !ld(e))
          )
            return;
          ((this.dragSnapToOrigin = i),
            (this.handlers = t),
            (this.transformPagePoint = n),
            (this.distanceThreshold = a),
            (this.contextWindow = r || l));
          let s = ya(ga(e), this.transformPagePoint),
            { point: c } = s,
            { timestamp: u } = R;
          this.history = [{ ...c, timestamp: u }];
          let { onSessionStart: d } = t;
          d && d(e, xa(s, this.history));
          let f = { passive: !0, capture: !0 };
          ((this.removeListeners = As(
            _a(this.contextWindow, `pointermove`, this.handlePointerMove, f),
            _a(this.contextWindow, `pointerup`, this.handlePointerUp, f),
            _a(this.contextWindow, `pointercancel`, this.handlePointerUp, f)
          )),
            o && this.startScrollTracking(o));
        }
        startScrollTracking(e) {
          let t = e.parentElement;
          for (; t;) {
            let e = getComputedStyle(t);
            ((tp.has(e.overflowX) || tp.has(e.overflowY)) &&
              this.scrollPositions.set(t, { x: t.scrollLeft, y: t.scrollTop }),
              (t = t.parentElement));
          }
          (this.scrollPositions.set(l, { x: l.scrollX, y: l.scrollY }),
            l.addEventListener(`scroll`, this.onElementScroll, { capture: !0 }),
            l.addEventListener(`scroll`, this.onWindowScroll),
            (this.removeScrollListeners = () => {
              (l.removeEventListener(`scroll`, this.onElementScroll, { capture: !0 }),
                l.removeEventListener(`scroll`, this.onWindowScroll));
            }));
        }
        handleScroll(e) {
          let t = this.scrollPositions.get(e);
          if (!t) return;
          let n = e === l,
            r = n ? { x: l.scrollX, y: l.scrollY } : { x: e.scrollLeft, y: e.scrollTop },
            i = { x: r.x - t.x, y: r.y - t.y };
          (i.x === 0 && i.y === 0) ||
            (n
              ? this.lastMoveEventInfo &&
                ((this.lastMoveEventInfo.point.x += i.x), (this.lastMoveEventInfo.point.y += i.y))
              : this.history.length > 0 && ((this.history[0].x -= i.x), (this.history[0].y -= i.y)),
            this.scrollPositions.set(e, r),
            G.update(this.updatePoint, !0));
        }
        updateHandlers(e) {
          this.handlers = e;
        }
        end() {
          (this.removeListeners && this.removeListeners(),
            this.removeScrollListeners && this.removeScrollListeners(),
            this.scrollPositions.clear(),
            K(this.updatePoint));
        }
      }),
      (rp = 0.35),
      (ip = new WeakMap()),
      (ap = class {
        constructor(e) {
          ((this.openDragLock = null),
            (this.isDragging = !1),
            (this.currentDirection = null),
            (this.originPoint = { x: 0, y: 0 }),
            (this.constraints = !1),
            (this.hasMutatedConstraints = !1),
            (this.elastic = $()),
            (this.latestPointerEvent = null),
            (this.latestPanInfo = null),
            (this.visualElement = e));
        }
        start(e, { snapToCursor: t = !1, distanceThreshold: n } = {}) {
          let { presenceContext: r } = this.visualElement;
          if (r && r.isPresent === !1) return;
          let i = (e) => {
              (t && this.snapToCursor(e), this.stopAnimation());
            },
            a = (e, t) => {
              let { drag: n, dragPropagation: r, onDragStart: i } = this.getProps();
              if (
                n &&
                !r &&
                (this.openDragLock && this.openDragLock(),
                (this.openDragLock = Fn(n)),
                !this.openDragLock)
              )
                return;
              ((this.latestPointerEvent = e),
                (this.latestPanInfo = t),
                (this.isDragging = !0),
                (this.currentDirection = null),
                this.resolveConstraints(),
                this.visualElement.projection &&
                  ((this.visualElement.projection.isAnimationBlocked = !0),
                  (this.visualElement.projection.target = void 0)),
                qr((e) => {
                  let t = this.getAxisMotionValue(e).get() || 0;
                  if (B.test(t)) {
                    let { projection: n } = this.visualElement;
                    if (n && n.layout) {
                      let r = n.layout.layoutBox[e];
                      r && (t = A(r) * (parseFloat(t) / 100));
                    }
                  }
                  this.originPoint[e] = t;
                }),
                i && G.update(() => i(e, t), !1, !0),
                Ht(this.visualElement, `transform`));
              let { animationState: a } = this.visualElement;
              a && a.setActive(`whileDrag`, !0);
            },
            o = (e, t) => {
              ((this.latestPointerEvent = e), (this.latestPanInfo = t));
              let {
                dragPropagation: n,
                dragDirectionLock: r,
                onDirectionLock: i,
                onDrag: a,
              } = this.getProps();
              if (!n && !this.openDragLock) return;
              let { offset: o } = t;
              if (r && this.currentDirection === null) {
                ((this.currentDirection = Ra(o)),
                  this.currentDirection !== null && i && i(this.currentDirection));
                return;
              }
              (this.updateAxis(`x`, t.point, o),
                this.updateAxis(`y`, t.point, o),
                this.visualElement.render(),
                a && G.update(() => a(e, t), !1, !0));
            },
            s = (e, t) => {
              ((this.latestPointerEvent = e),
                (this.latestPanInfo = t),
                this.stop(e, t),
                (this.latestPointerEvent = null),
                (this.latestPanInfo = null));
            },
            c = () => {
              let { dragSnapToOrigin: e } = this.getProps();
              (e || this.constraints) && this.startAnimation({ x: 0, y: 0 });
            },
            { dragSnapToOrigin: l } = this.getProps();
          this.panSession = new np(
            e,
            { onSessionStart: i, onStart: a, onMove: o, onSessionEnd: s, resumeAnimation: c },
            {
              transformPagePoint: this.visualElement.getTransformPagePoint(),
              dragSnapToOrigin: l,
              distanceThreshold: n,
              contextWindow: ep(this.visualElement),
              element: this.visualElement.current,
            }
          );
        }
        stop(e, t) {
          let n = e || this.latestPointerEvent,
            r = t || this.latestPanInfo,
            i = this.isDragging;
          if ((this.cancel(), !i || !r || !n)) return;
          let { velocity: a } = r;
          this.startAnimation(a);
          let { onDragEnd: o } = this.getProps();
          o && G.postRender(() => o(n, r));
        }
        cancel() {
          this.isDragging = !1;
          let { projection: e, animationState: t } = this.visualElement;
          (e && (e.isAnimationBlocked = !1), this.endPanSession());
          let { dragPropagation: n } = this.getProps();
          (!n && this.openDragLock && (this.openDragLock(), (this.openDragLock = null)),
            t && t.setActive(`whileDrag`, !1));
        }
        endPanSession() {
          (this.panSession && this.panSession.end(), (this.panSession = void 0));
        }
        updateAxis(e, t, n) {
          let { drag: r } = this.getProps();
          if (!n || !La(e, r, this.currentDirection)) return;
          let i = this.getAxisMotionValue(e),
            a = this.originPoint[e] + n[e];
          (this.constraints &&
            this.constraints[e] &&
            (a = Ta(a, this.constraints[e], this.elastic[e])),
            i.set(a));
        }
        resolveConstraints() {
          let { dragConstraints: e, dragElastic: t } = this.getProps(),
            n =
              this.visualElement.projection && !this.visualElement.projection.layout
                ? this.visualElement.projection.measure(!1)
                : this.visualElement.projection?.layout,
            r = this.constraints;
          (e && sa(e)
            ? (this.constraints ||= this.resolveRefConstraints())
            : e && n
              ? (this.constraints = Da(n.layoutBox, e))
              : (this.constraints = !1),
            (this.elastic = Ma(t)),
            r !== this.constraints &&
              !sa(e) &&
              n &&
              this.constraints &&
              !this.hasMutatedConstraints &&
              qr((e) => {
                this.constraints !== !1 &&
                  this.getAxisMotionValue(e) &&
                  (this.constraints[e] = ja(n.layoutBox[e], this.constraints[e]));
              }));
        }
        resolveRefConstraints() {
          let { dragConstraints: e, onMeasureDragConstraints: t } = this.getProps();
          if (!e || !sa(e)) return !1;
          let n = e.current,
            { projection: r } = this.visualElement;
          if (!r || !r.layout) return !1;
          r.root && ((r.root.scroll = void 0), r.root.updateScroll());
          let i = Mn(n, r.root, this.visualElement.getTransformPagePoint()),
            a = ka(r.layout.layoutBox, i);
          if (t) {
            let e = t(gn(a));
            ((this.hasMutatedConstraints = !!e), e && (a = hn(e)));
          }
          return a;
        }
        startAnimation(e) {
          let {
              drag: t,
              dragMomentum: n,
              dragElastic: r,
              dragTransition: i,
              dragSnapToOrigin: a,
              onDragTransitionEnd: o,
            } = this.getProps(),
            s = this.constraints || {},
            c = qr((o) => {
              if (!La(o, t, this.currentDirection)) return;
              let c = (s && s[o]) || {};
              (a === !0 || a === o) && (c = { min: 0, max: 0 });
              let l = r ? 200 : 1e6,
                u = r ? 40 : 1e7,
                d = {
                  type: `inertia`,
                  velocity: n ? e[o] : 0,
                  bounceStiffness: l,
                  bounceDamping: u,
                  timeConstant: 750,
                  restDelta: 1,
                  restSpeed: 10,
                  ...i,
                  ...c,
                };
              return this.startAxisValueAnimation(o, d);
            });
          return Promise.all(c).then(o);
        }
        startAxisValueAnimation(e, t) {
          let n = this.getAxisMotionValue(e);
          return (Ht(this.visualElement, e), n.start(wu(e, n, 0, t, this.visualElement, !1)));
        }
        stopAnimation() {
          qr((e) => this.getAxisMotionValue(e).stop());
        }
        getAxisMotionValue(e) {
          let t = `_drag${e.toUpperCase()}`;
          return (
            this.visualElement.getProps()[t] ||
            this.visualElement.getValue(e, this.visualElement.latestValues[e] ?? 0)
          );
        }
        snapToCursor({ clientX: e, clientY: t }) {
          let { drag: n } = this.getProps(),
            r = { x: e, y: t },
            i = this.visualElement.getTransformPagePoint()?.(r) || r,
            a = this.visualElement.measureViewportBox();
          qr((e) => {
            if (!La(e, n, this.currentDirection)) return;
            let t = this.getAxisMotionValue(e),
              { min: r, max: o } = a[e];
            t.set((t.get() || 0) + i[e] - W(r, o, 0.5));
          });
        }
        scalePositionWithinConstraints() {
          if (!this.visualElement.current) return;
          let { drag: e, dragConstraints: t } = this.getProps(),
            { projection: n } = this.visualElement;
          if (!sa(t) || !n || !this.constraints) return;
          this.stopAnimation();
          let r = this.constraints,
            i = { x: 0, y: 0 };
          qr((e) => {
            let t = this.getAxisMotionValue(e).get();
            i[e] = Aa({ min: t, max: t }, r[e]);
          });
          let { transformTemplate: a } = this.visualElement.getProps();
          ((this.visualElement.current.style.transform = a ? a({}, ``) : `none`),
            n.root && n.root.updateScroll(),
            n.updateLayout(),
            (this.constraints = !1),
            this.resolveConstraints(),
            qr((t) => {
              let n = this.getAxisMotionValue(t);
              if (!La(t, e, null) || !n.get()) return;
              let { min: r, max: a } = this.constraints[t];
              n.set(W(r, a, i[t]));
            }),
            this.visualElement.render());
        }
        addListeners() {
          if (!this.visualElement.current) return;
          ip.set(this.visualElement, this);
          let e = this.visualElement.current,
            t = _a(e, `pointerdown`, (t) => {
              let { drag: n, dragListener: r = !0 } = this.getProps(),
                i = t.target,
                a = i !== e && Bn(i);
              n && r && !a && this.start(t);
            }),
            n,
            r = () => {
              let { dragConstraints: t } = this.getProps();
              sa(t) &&
                t.current &&
                ((this.constraints = this.resolveRefConstraints()),
                (n ||= Ia(e, t.current, () => this.scalePositionWithinConstraints())));
            },
            { projection: i } = this.visualElement,
            a = i.addEventListener(`measure`, r);
          (i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), G.read(r));
          let o = ei(l, `resize`, () => this.scalePositionWithinConstraints()),
            s = i.addEventListener(`didUpdate`, ({ delta: e, hasLayoutChanged: t }) => {
              this.isDragging &&
                t &&
                (qr((t) => {
                  let n = this.getAxisMotionValue(t);
                  n && ((this.originPoint[t] += e[t].translate), n.set(n.get() + e[t].translate));
                }),
                this.visualElement.render());
            });
          return () => {
            (o(), t(), a(), s && s(), n && n());
          };
        }
        getProps() {
          let e = this.visualElement.getProps(),
            {
              drag: t = !1,
              dragDirectionLock: n = !1,
              dragPropagation: r = !1,
              dragConstraints: i = !1,
              dragElastic: a = rp,
              dragMomentum: o = !0,
            } = e;
          return {
            ...e,
            drag: t,
            dragDirectionLock: n,
            dragPropagation: r,
            dragConstraints: i,
            dragElastic: a,
            dragMomentum: o,
          };
        }
      }),
      (op = class extends Bd {
        constructor(e) {
          (super(e),
            (this.removeGroupControls = P),
            (this.removeListeners = P),
            (this.controls = new ap(e)));
        }
        mount() {
          let { dragControls: e } = this.node.getProps();
          (e && (this.removeGroupControls = e.subscribe(this.controls)),
            (this.removeListeners = this.controls.addListeners() || P));
        }
        update() {
          let { dragControls: e } = this.node.getProps(),
            { dragControls: t } = this.node.prevProps || {};
          e !== t &&
            (this.removeGroupControls(),
            e && (this.removeGroupControls = e.subscribe(this.controls)));
        }
        unmount() {
          (this.removeGroupControls(),
            this.removeListeners(),
            this.controls.isDragging || this.controls.endPanSession());
        }
      }),
      (sp = (e) => (t, n) => {
        e && G.update(() => e(t, n), !1, !0);
      }),
      (cp = class extends Bd {
        constructor() {
          (super(...arguments), (this.removePointerDownListener = P));
        }
        onPointerDown(e) {
          this.session = new np(e, this.createPanHandlers(), {
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: ep(this.node),
          });
        }
        createPanHandlers() {
          let { onPanSessionStart: e, onPanStart: t, onPan: n, onPanEnd: r } = this.node.getProps();
          return {
            onSessionStart: sp(e),
            onStart: sp(t),
            onMove: sp(n),
            onEnd: (e, t) => {
              (delete this.session, r && G.postRender(() => r(e, t)));
            },
          };
        }
        mount() {
          this.removePointerDownListener = _a(this.node.current, `pointerdown`, (e) =>
            this.onPointerDown(e)
          );
        }
        update() {
          this.session && this.session.updateHandlers(this.createPanHandlers());
        }
        unmount() {
          (this.removePointerDownListener(), this.session && this.session.end());
        }
      }),
      (lp = !1),
      (up = class extends b {
        componentDidMount() {
          let { visualElement: e, layoutGroup: t, switchLayoutGroup: n, layoutId: r } = this.props,
            { projection: i } = e;
          (i &&
            (t.group && t.group.add(i),
            n && n.register && r && n.register(i),
            lp && i.root.didUpdate(),
            i.addEventListener(`animationComplete`, () => {
              this.safeToRemove();
            }),
            i.setOptions({
              ...i.options,
              layoutDependency: this.props.layoutDependency,
              onExitComplete: () => this.safeToRemove(),
            })),
            (df.hasEverUpdated = !0));
        }
        getSnapshotBeforeUpdate(e) {
          let { layoutDependency: t, visualElement: n, drag: r, isPresent: i } = this.props,
            { projection: a } = n;
          return a
            ? ((a.isPresent = i),
              e.layoutDependency !== t && a.setOptions({ ...a.options, layoutDependency: t }),
              (lp = !0),
              r || e.layoutDependency !== t || t === void 0 || e.isPresent !== i
                ? a.willUpdate()
                : this.safeToRemove(),
              e.isPresent !== i &&
                (i
                  ? a.promote()
                  : a.relegate() ||
                    G.postRender(() => {
                      let e = a.getStack();
                      (!e || !e.members.length) && this.safeToRemove();
                    })),
              null)
            : null;
        }
        componentDidUpdate() {
          let { visualElement: e, layoutAnchor: t } = this.props,
            { projection: n } = e;
          n &&
            ((n.options.layoutAnchor = t),
            n.root.didUpdate(),
            od.postRender(() => {
              !n.currentAnimation && n.isLead() && this.safeToRemove();
            }));
        }
        componentWillUnmount() {
          let { visualElement: e, layoutGroup: t, switchLayoutGroup: n } = this.props,
            { projection: r } = e;
          ((lp = !0),
            r &&
              (r.scheduleCheckAfterUnmount(),
              t && t.group && t.group.remove(r),
              n && n.deregister && n.deregister(r)));
        }
        safeToRemove() {
          let { safeToRemove: e } = this.props;
          e && e();
        }
        render() {
          return null;
        }
      }),
      (dp = { pan: { Feature: cp }, drag: { Feature: op, ProjectionNode: wf, MeasureLayout: za } }),
      (fp = class extends Bd {
        mount() {
          let { current: e } = this.node;
          e &&
            (this.unmount = Rn(
              e,
              (e, t) => (Ba(this.node, t, `Start`), (e) => Ba(this.node, e, `End`))
            ));
        }
        unmount() {}
      }),
      (pp = class extends Bd {
        constructor() {
          (super(...arguments), (this.isActive = !1));
        }
        onFocus() {
          let e = !1;
          try {
            e = this.node.current.matches(`:focus-visible`);
          } catch {
            e = !0;
          }
          !e ||
            !this.node.animationState ||
            (this.node.animationState.setActive(`whileFocus`, !0), (this.isActive = !0));
        }
        onBlur() {
          !this.isActive ||
            !this.node.animationState ||
            (this.node.animationState.setActive(`whileFocus`, !1), (this.isActive = !1));
        }
        mount() {
          this.unmount = As(
            ei(this.node.current, `focus`, () => this.onFocus()),
            ei(this.node.current, `blur`, () => this.onBlur())
          );
        }
        unmount() {}
      }),
      (mp = class extends Bd {
        mount() {
          let { current: e } = this.node;
          if (!e) return;
          let { globalTapTarget: t, propagate: n } = this.node.props;
          this.unmount = Wn(
            e,
            (e, t) => (
              Va(this.node, t, `Start`),
              (e, { success: t }) => Va(this.node, e, t ? `End` : `Cancel`)
            ),
            { useGlobalTarget: t, stopPropagation: n?.tap === !1 }
          );
        }
        unmount() {}
      }),
      (hp = new WeakMap()),
      (gp = new WeakMap()),
      (_p = (e) => {
        let t = hp.get(e.target);
        t && t(e);
      }),
      (vp = (e) => {
        e.forEach(_p);
      }),
      (yp = { some: 0, all: 1 }),
      (bp = class extends Bd {
        constructor() {
          (super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1));
        }
        startObserver() {
          this.stopObserver?.();
          let { viewport: e = {} } = this.node.getProps(),
            { root: t, margin: n, amount: r = `some`, once: i } = e,
            a = {
              root: t ? t.current : void 0,
              rootMargin: n,
              threshold: typeof r == `number` ? r : yp[r],
            },
            o = (e) => {
              let { isIntersecting: t } = e;
              if (this.isInView === t || ((this.isInView = t), i && !t && this.hasEnteredView))
                return;
              (t && (this.hasEnteredView = !0),
                this.node.animationState && this.node.animationState.setActive(`whileInView`, t));
              let { onViewportEnter: n, onViewportLeave: r } = this.node.getProps(),
                a = t ? n : r;
              a && a(e);
            };
          this.stopObserver = Ua(this.node.current, a, o);
        }
        mount() {
          this.startObserver();
        }
        update() {
          if (typeof IntersectionObserver > `u`) return;
          let { props: e, prevProps: t } = this.node;
          [`amount`, `margin`, `root`].some(Wa(e, t)) && this.startObserver();
        }
        unmount() {
          (this.stopObserver?.(), (this.hasEnteredView = !1), (this.isInView = !1));
        }
      }),
      (xp = {
        inView: { Feature: bp },
        tap: { Feature: mp },
        focus: { Feature: pp },
        hover: { Feature: fp },
      }),
      (Sp = { layout: { ProjectionNode: wf, MeasureLayout: za } }),
      (Cp = ha({ ...Xf, ...xp, ...dp, ...Sp }, $f)),
      (wp = { renderer: $f, ...Xf, ...xp }),
      { ...wp, ...dp, ...Sp },
      { ...Xf },
      (Tp = 50),
      (Ep = () => ({
        current: 0,
        offset: [],
        progress: 0,
        scrollLength: 0,
        targetOffset: 0,
        targetLength: 0,
        containerLength: 0,
        velocity: 0,
      })),
      (Dp = () => ({ time: 0, x: Ep(), y: Ep() })),
      (Op = { x: { length: `Width`, position: `Left` }, y: { length: `Height`, position: `Top` } }),
      (kp = new WeakMap()),
      (Ap = { start: 0, center: 0.5, end: 1 }),
      (jp = [0, 0]),
      (Mp = {
        All: [
          [0, 0],
          [1, 1],
        ],
      }),
      (Np = new WeakMap()),
      (Pp = new WeakMap()),
      (Fp = new WeakMap()),
      (Ip = new WeakMap()),
      (Lp = (e) => (e === document.scrollingElement ? l : e)),
      (Rp = new Map()),
      (zp = (e) => {
        if (/v/u.test(e)) return [];
        let t = Xa(e, 0, 0, 0);
        return [Xa(e, 0, 1, 0) - t, t - Xa(e, 1, 0, 0), t];
      }),
      (Bp = ([e, t, n]) =>
        !n && (t === 0 || t === 1) && `${t ? `entry` : `exit`}-crossing ${e * 100}%`),
      (Vp = () => ({ scrollX: O(0), scrollY: O(0), scrollXProgress: O(0), scrollYProgress: O(0) })),
      (Hp = (e) => (e ? !e.current : !1)),
      (Up = class extends _u {
        constructor() {
          (super(...arguments), (this.isEnabled = !1));
        }
        add(e) {
          (X.has(e) || Ul.has(e)) && ((this.isEnabled = !0), this.update());
        }
        update() {
          this.set(this.isEnabled ? `transform` : `auto`);
        }
      }),
      (Wp = `easeInOut`),
      (Gp = 20),
      (Kp = (e) => typeof e == `number`),
      (qp = (e) => e.every(Kp)),
      (Jp = Object.assign(Wo(), { addEffect: Zt, removeEffect: Qt })),
      (Yp = Go),
      (Xp = { some: 0, all: 1 }),
      (Zp = () => ({})),
      zf({ scrapeMotionValuesFromProps: Zp, createRenderState: Zp }),
      (Qp = {}),
      bs(Qp, { Group: () => tm, Item: () => cm }),
      ($p = p(null)),
      (em = (e, t) => e.max <= t.min || t.max <= e.min),
      (tm = y(ss)),
      (nm = 50),
      (rm = 25),
      (im = new Set([`auto`, `scroll`])),
      (am = new WeakMap()),
      (om = new WeakMap()),
      (sm = null),
      (cm = y(ms)));
  }),
  um = e(() => {
    lm();
  });
export {
  Xo as $,
  Au as A,
  Yp as B,
  Be as C,
  Cp as D,
  Gi as E,
  Le as F,
  $o as G,
  Pi as H,
  $n as I,
  Ga as J,
  Ts as K,
  er as L,
  Zn as M,
  ni as N,
  O,
  so as P,
  So as Q,
  ir as R,
  lm as S,
  Z as T,
  Qo as U,
  bo as V,
  Jo as W,
  Li as X,
  es as Y,
  xo as Z,
  $e as _,
  Wi as a,
  G as b,
  _u as c,
  Up as d,
  uo as et,
  Ss as f,
  Jp as g,
  hr as h,
  Nf as i,
  Ns as it,
  V as j,
  P as k,
  Es as l,
  xs as m,
  kf as n,
  ho as nt,
  Tf as o,
  ys as p,
  fo as q,
  il as r,
  Ad as rt,
  N as s,
  um as t,
  yo as tt,
  Bf as u,
  K as v,
  Ko as w,
  Zo as x,
  M as y,
  qo as z,
};
//# sourceMappingURL=motion.Cm8W7Vqs.mjs.map
