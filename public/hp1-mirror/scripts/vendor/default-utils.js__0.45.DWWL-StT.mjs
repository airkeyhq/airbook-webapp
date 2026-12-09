import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { D as t, P as n, V as r, x as i } from "./react.ciJ6zqF6.mjs";
import { E as a, c as o, tt as s } from "./framer.BcVUB2lh.mjs";
var c,
  l,
  u,
  d = e(() => {
    (s(),
      (c = {
        position: `relative`,
        width: `100%`,
        height: `100%`,
        display: `flex`,
        justifyContent: `center`,
        alignItems: `center`,
      }),
      (l = {
        ...c,
        borderRadius: 6,
        background: `rgba(136, 85, 255, 0.3)`,
        color: `#85F`,
        border: `1px dashed #85F`,
        flexDirection: `column`,
      }),
      (u = {
        onClick: { type: o.EventHandler },
        onMouseEnter: { type: o.EventHandler },
        onMouseLeave: { type: o.EventHandler },
      }),
      o.Number,
      o.Boolean,
      o.String,
      o.Enum);
  }),
  f = e(() => {
    (s(), t());
  });
function p(e) {
  let t = i(null);
  return (t.current === null && (t.current = e()), t.current);
}
var m = e(() => {
    t();
  }),
  h = e(() => {
    s();
  }),
  g = e(() => {
    s();
  }),
  _ = e(() => {
    t();
  }),
  v = e(() => {
    s();
  }),
  y = e(() => {
    (r(), t());
  }),
  b = e(() => {
    (t(), g());
  }),
  x = e(() => {
    (t(), s(), g(), m());
  }),
  S = e(() => {
    (s(), t(), d());
  });
function C() {
  return n(() => a.current() === a.canvas, []);
}
var w = e(() => {
    (t(), s());
  }),
  T = e(() => {
    t();
  });
function E(e) {
  let {
    borderRadius: t,
    isMixedBorderRadius: r,
    topLeftRadius: i,
    topRightRadius: a,
    bottomRightRadius: o,
    bottomLeftRadius: s,
  } = e;
  return n(() => (r ? `${i}px ${a}px ${o}px ${s}px` : `${t}px`), [t, r, i, a, o, s]);
}
var D,
  O = e(() => {
    (t(),
      s(),
      (D = {
        borderRadius: {
          title: `Radius`,
          type: o.FusedNumber,
          toggleKey: `isMixedBorderRadius`,
          toggleTitles: [`Radius`, `Radius per corner`],
          valueKeys: [`topLeftRadius`, `topRightRadius`, `bottomRightRadius`, `bottomLeftRadius`],
          valueLabels: [`TL`, `TR`, `BR`, `BL`],
          min: 0,
        },
      }),
      o.FusedNumber);
  }),
  k = e(() => {
    (d(), f(), m(), h(), g(), _(), v(), y(), b(), x(), S(), w(), T(), O());
  }),
  A = e(() => {
    k();
  });
export {
  w as a,
  p as c,
  l as d,
  d as f,
  E as i,
  c as l,
  D as n,
  C as o,
  O as r,
  m as s,
  A as t,
  u,
};
//# sourceMappingURL=default-utils.js@_0.45.DWWL-StT.mjs.map
