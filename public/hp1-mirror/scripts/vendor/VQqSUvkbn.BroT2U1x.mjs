import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { D as t, c as n, m as r, s as i } from "./react.ciJ6zqF6.mjs";
import { D as a } from "./motion.Cm8W7Vqs.mjs";
import { Ft as o, N as s, R as c, c as l, tt as u, z as d } from "./framer.BcVUB2lh.mjs";
var f,
  p,
  m,
  h,
  g = e(() => {
    (n(),
      u(),
      t(),
      (f = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g d="M 13 0 L 13 4 M 5 0 L 5 4 M 10 2 L 8 2 C 4.229 2 2.343 2 1.172 3.172 C 0 4.343 0 6.229 0 10 L 0 12 C 0 15.771 0 17.657 1.172 18.828 C 2.343 20 4.229 20 8 20 L 10 20 C 13.771 20 15.657 20 16.828 18.828 C 18 17.657 18 15.771 18 12 L 18 10 C 18 6.229 18 4.343 16.828 3.172 C 15.657 2 13.771 2 10 2 Z M 0 8 L 18 8 M 8.995 12 L 9.005 12 M 8.995 16 L 9.005 16 M 12.991 12 L 13 12 M 5 12 L 5.009 12 M 5 16 L 5.009 16" fill="transparent" height="20px" id="DKaKbjKxV" transform="translate(3 2)" width="18px"><path d="M 13 0 L 13 4 M 5 0 L 5 4 M 10 2 L 8 2 C 4.229 2 2.343 2 1.172 3.172 C 0 4.343 0 6.229 0 10 L 0 12 C 0 15.771 0 17.657 1.172 18.828 C 2.343 20 4.229 20 8 20 L 10 20 C 13.771 20 15.657 20 16.828 18.828 C 18 17.657 18 15.771 18 12 L 18 10 C 18 6.229 18 4.343 16.828 3.172 C 15.657 2 13.771 2 10 2 Z M 0 8 L 18 8" fill="transparent" height="20px" id="i6mzUQ6yJ" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" stroke="var(--90zfp4, rgb(20,27,52))" width="18px"/><path d="M 3.995 0 L 4.005 0 M 3.995 4 L 4.005 4 M 7.991 0 L 8 0 M 0 0 L 0.009 0 M 0 4 L 0.009 4" fill="transparent" height="4px" id="V_5KRDUmv" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--90zfp4, rgb(20,27,52))" transform="translate(5 12)" width="8.000000175476075px"/></g></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (p = r((e, t) => {
        let { animated: n, layoutId: r, children: o, ...s } = e;
        return n ? i(a.div, { ...s, layoutId: r, ref: t }) : i(`div`, { ...s, ref: t });
      })),
      (m = ({ color: e, height: t, id: n, width: r, ...i }) => ({
        ...i,
        Hln7OcF2l: e ?? i.Hln7OcF2l ?? `rgb(20, 27, 52)`,
      })),
      (h = o(
        r(function (e, t) {
          let { style: n, className: r, layoutId: a, variant: o, Hln7OcF2l: s, ...l } = m(e);
          return i(p, {
            ...l,
            className: c(`framer-DYK1p`, r),
            layoutId: a,
            ref: t,
            style: { "--90zfp4": s, ...n },
          });
        }),
        [
          `.framer-DYK1p { -webkit-mask: ${f}; aspect-ratio: 1; background-color: var(--90zfp4); mask: ${f}; width: 24px; }`,
        ],
        `framer-DYK1p`
      )),
      (h.displayName = `Scheduling`),
      s(h, {
        Hln7OcF2l: { defaultValue: `rgb(20, 27, 52)`, hidden: !1, title: `Color`, type: l.Color },
      }));
  }),
  _,
  v,
  y,
  b,
  x = e(() => {
    (n(),
      u(),
      t(),
      (_ = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g d="M 15.38 0.134 C 16.33 0.009 17.212 -0.038 17.947 0.034 C 18.647 0.101 19.38 0.29 19.847 0.793 C 20.301 1.281 20.449 2.016 20.488 2.715 C 20.529 3.452 20.456 4.332 20.307 5.28 C 20.007 7.18 19.387 9.467 18.642 11.66 C 17.896 13.852 17.016 15.985 16.184 17.575 C 15.77 18.366 15.353 19.05 14.957 19.545 C 14.76 19.791 14.547 20.017 14.321 20.185 C 14.107 20.344 13.794 20.515 13.418 20.499 C 12.814 20.472 12.355 20.141 12.018 19.703 C 11.694 19.283 11.438 18.715 11.212 18.058 C 10.757 16.739 10.329 14.795 9.778 12.289 C 9.66 11.751 9.561 11.569 9.472 11.472 C 9.386 11.379 9.222 11.272 8.715 11.13 C 8.305 11.015 7.621 10.886 6.745 10.704 C 5.894 10.528 4.903 10.31 3.962 10.029 C 3.03 9.751 2.092 9.396 1.373 8.926 C 0.668 8.465 0.006 7.778 0 6.806 C -0.002 6.436 0.171 6.128 0.336 5.912 C 0.509 5.686 0.739 5.472 0.991 5.275 C 1.497 4.879 2.194 4.466 2.996 4.059 C 4.609 3.239 6.763 2.383 8.973 1.672 C 11.18 0.962 13.478 0.383 15.381 0.134 Z M 17.803 1.526 C 17.226 1.471 16.469 1.504 15.576 1.621 C 13.795 1.855 11.59 2.405 9.432 3.1 C 7.275 3.794 5.199 4.621 3.676 5.395 C 2.91 5.785 2.312 6.147 1.916 6.457 C 1.717 6.613 1.595 6.737 1.528 6.823 L 1.505 6.857 C 1.531 7.068 1.693 7.343 2.195 7.671 C 2.731 8.022 3.504 8.327 4.391 8.591 C 5.268 8.853 6.205 9.061 7.049 9.235 C 7.867 9.405 8.645 9.552 9.12 9.685 C 9.676 9.841 10.188 10.037 10.571 10.451 C 10.951 10.861 11.117 11.39 11.244 11.967 C 11.804 14.513 12.21 16.352 12.63 17.567 C 12.84 18.177 13.033 18.563 13.206 18.788 C 13.261 18.87 13.335 18.937 13.422 18.983 L 13.427 18.98 C 13.509 18.919 13.631 18.801 13.787 18.607 C 14.095 18.222 14.459 17.634 14.855 16.879 C 15.641 15.376 16.493 13.32 17.222 11.177 C 17.951 9.032 18.544 6.834 18.825 5.047 C 18.966 4.151 19.024 3.387 18.991 2.797 C 18.956 2.171 18.826 1.897 18.748 1.813 C 18.671 1.73 18.415 1.585 17.803 1.526 Z M 12.739 6.239 C 12.926 6.038 13.207 5.955 13.473 6.023 C 13.739 6.091 13.946 6.299 14.014 6.564 C 14.082 6.83 13.999 7.112 13.799 7.299 L 10.299 10.799 C 10.112 10.999 9.83 11.082 9.564 11.014 C 9.299 10.946 9.091 10.739 9.023 10.473 C 8.955 10.207 9.038 9.926 9.239 9.739 Z" fill="transparent" height="20.49994957511337px" id="TVrqfDi26" width="20.499307930804278px"><path d="M 15.38 0.134 C 16.33 0.009 17.212 -0.038 17.947 0.034 C 18.647 0.101 19.38 0.29 19.847 0.793 C 20.301 1.281 20.449 2.016 20.488 2.715 C 20.529 3.452 20.456 4.332 20.307 5.28 C 20.007 7.18 19.387 9.467 18.642 11.66 C 17.896 13.852 17.016 15.985 16.184 17.575 C 15.77 18.366 15.353 19.05 14.957 19.545 C 14.76 19.791 14.547 20.017 14.321 20.185 C 14.107 20.344 13.794 20.515 13.418 20.499 C 12.814 20.472 12.355 20.141 12.018 19.703 C 11.694 19.283 11.438 18.715 11.212 18.058 C 10.757 16.739 10.329 14.795 9.778 12.289 C 9.66 11.751 9.561 11.569 9.472 11.472 C 9.386 11.379 9.222 11.272 8.715 11.13 C 8.305 11.015 7.621 10.886 6.745 10.704 C 5.894 10.528 4.903 10.31 3.962 10.029 C 3.03 9.751 2.092 9.396 1.373 8.926 C 0.668 8.465 0.006 7.778 0 6.806 C -0.002 6.436 0.171 6.128 0.336 5.912 C 0.509 5.686 0.739 5.472 0.991 5.275 C 1.497 4.879 2.194 4.466 2.996 4.059 C 4.609 3.239 6.763 2.383 8.973 1.672 C 11.18 0.962 13.478 0.383 15.381 0.134 Z M 17.803 1.526 C 17.226 1.471 16.469 1.504 15.576 1.621 C 13.795 1.855 11.59 2.405 9.432 3.1 C 7.275 3.794 5.199 4.621 3.676 5.395 C 2.91 5.785 2.312 6.147 1.916 6.457 C 1.717 6.613 1.595 6.737 1.528 6.823 L 1.505 6.857 C 1.531 7.068 1.693 7.343 2.195 7.671 C 2.731 8.022 3.504 8.327 4.391 8.591 C 5.268 8.853 6.205 9.061 7.049 9.235 C 7.867 9.405 8.645 9.552 9.12 9.685 C 9.676 9.841 10.188 10.037 10.571 10.451 C 10.951 10.861 11.117 11.39 11.244 11.967 C 11.804 14.513 12.21 16.352 12.63 17.567 C 12.84 18.177 13.033 18.563 13.206 18.788 C 13.261 18.87 13.335 18.937 13.422 18.983 L 13.427 18.98 C 13.509 18.919 13.631 18.801 13.787 18.607 C 14.095 18.222 14.459 17.634 14.855 16.879 C 15.641 15.376 16.493 13.32 17.222 11.177 C 17.951 9.032 18.544 6.834 18.825 5.047 C 18.966 4.151 19.024 3.387 18.991 2.797 C 18.956 2.171 18.826 1.897 18.748 1.813 C 18.671 1.73 18.415 1.585 17.803 1.526 Z" fill="var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26))" height="20.49994957511337px" id="SAL9jnNZ2" transform="translate(0 0)" width="20.499307930804164px"/><path d="M 3.739 0.239 C 3.926 0.038 4.207 -0.045 4.473 0.023 C 4.739 0.091 4.946 0.299 5.014 0.564 C 5.082 0.83 4.999 1.112 4.799 1.299 L 1.299 4.799 C 1.112 4.999 0.83 5.082 0.564 5.014 C 0.299 4.946 0.091 4.739 0.023 4.473 C -0.045 4.207 0.038 3.926 0.239 3.739 Z" fill="var(--token-5338dd7f-5820-494b-bf20-db32752d405b, rgb(26, 26, 26))" height="5.037456904746534px" id="B8WMiwcfC" transform="translate(9 6)" width="5.037456904746591px"/></g></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (v = r((e, t) => {
        let { animated: n, layoutId: r, children: o, ...s } = e;
        return n ? i(a.div, { ...s, layoutId: r, ref: t }) : i(`div`, { ...s, ref: t });
      })),
      (y = ({ color: e, height: t, id: n, width: r, ...i }) => ({
        ...i,
        Hln7OcF2l: e ?? i.Hln7OcF2l ?? `rgb(20, 27, 52)`,
      })),
      (b = o(
        r(function (e, t) {
          let { style: n, className: r, layoutId: a, variant: o, Hln7OcF2l: s, ...l } = y(e);
          return i(v, {
            ...l,
            className: c(`framer-dpluU`, r),
            layoutId: a,
            ref: t,
            style: { ...n },
          });
        }),
        [
          `.framer-dpluU { -webkit-mask: ${_}; aspect-ratio: 1; background-color: var(--token-5338dd7f-5820-494b-bf20-db32752d405b, #1a1a1a); mask: ${_}; width: 24px; }`,
        ],
        `framer-dpluU`
      )),
      (b.displayName = `Sent`),
      s(b, {
        Hln7OcF2l: { defaultValue: `rgb(20, 27, 52)`, hidden: !0, title: `Color`, type: l.Color },
      }));
  }),
  S,
  C,
  w,
  T,
  E = e(() => {
    (n(),
      u(),
      t(),
      (S = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g d="M 10.5 0 L 5.5 0 C 4.672 0 4 0.672 4 1.5 C 4 2.328 4.672 3 5.5 3 L 10.5 3 C 11.328 3 12 2.328 12 1.5 C 12 0.672 11.328 0 10.5 0 Z M 4 13 L 7.429 13 M 4 9 L 12 9 M 12 1.5 C 13.554 1.547 14.48 1.72 15.121 2.362 C 16.001 3.24 16.001 4.655 16.001 7.482 L 16.001 14 C 16.001 16.828 16.001 18.242 15.121 19.121 C 14.243 20 12.828 20 10.001 20 L 6.001 20 C 3.171 20 1.757 20 0.879 19.121 C 0 18.242 0 16.828 0 14 L 0 7.483 C 0 4.655 0 3.24 0.879 2.362 C 1.52 1.72 2.447 1.547 4 1.5" fill="transparent" height="20px" id="zjAWsm0lE" transform="translate(4 2)" width="16.00100000000001px"><path d="M 6.5 0 L 1.5 0 C 0.672 0 0 0.672 0 1.5 C 0 2.328 0.672 3 1.5 3 L 6.5 3 C 7.328 3 8 2.328 8 1.5 C 8 0.672 7.328 0 6.5 0 Z M 0 13 L 3.429 13 M 0 9 L 8 9" fill="transparent" height="13px" id="ZtCWLxxe4" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" stroke="var(--90zfp4, rgb(20,27,52))" transform="translate(4 0)" width="8px"/><path d="M 12 0 C 13.554 0.047 14.48 0.22 15.121 0.862 C 16.001 1.74 16.001 3.155 16.001 5.982 L 16.001 12.5 C 16.001 15.328 16.001 16.742 15.121 17.621 C 14.243 18.5 12.828 18.5 10.001 18.5 L 6.001 18.5 C 3.171 18.5 1.757 18.5 0.879 17.621 C 0 16.742 0 15.328 0 12.5 L 0 5.983 C 0 3.155 0 1.74 0.879 0.862 C 1.52 0.22 2.447 0.047 4 0" fill="transparent" height="18.5px" id="mTkGVEcfD" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" stroke="var(--90zfp4, rgb(20,27,52))" transform="translate(0 1.5)" width="16.001000000000005px"/></g></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (C = r((e, t) => {
        let { animated: n, layoutId: r, children: o, ...s } = e;
        return n ? i(a.div, { ...s, layoutId: r, ref: t }) : i(`div`, { ...s, ref: t });
      })),
      (w = ({ color: e, height: t, id: n, width: r, ...i }) => ({
        ...i,
        Hln7OcF2l: e ?? i.Hln7OcF2l ?? `rgb(20, 27, 52)`,
      })),
      (T = o(
        r(function (e, t) {
          let { style: n, className: r, layoutId: a, variant: o, Hln7OcF2l: s, ...l } = w(e);
          return i(C, {
            ...l,
            className: c(`framer-xWbzD`, r),
            layoutId: a,
            ref: t,
            style: { "--90zfp4": s, ...n },
          });
        }),
        [
          `.framer-xWbzD { -webkit-mask: ${S}; aspect-ratio: 1; background-color: var(--90zfp4); mask: ${S}; width: 24px; }`,
        ],
        `framer-xWbzD`
      )),
      (T.displayName = `Tasks`),
      s(T, {
        Hln7OcF2l: { defaultValue: `rgb(20, 27, 52)`, hidden: !1, title: `Color`, type: l.Color },
      }));
  }),
  D,
  O,
  k,
  A,
  j = e(() => {
    (n(),
      u(),
      t(),
      (D = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g d="M 0 16.646 L 0 6.054 C 0 3.2 0 1.774 0.879 0.887 C 1.757 0 3.172 0 6 0 L 10 0 C 12.828 0 14.243 0 15.121 0.887 C 16 1.773 16 3.2 16 6.054 L 16 16.646 C 16 18.157 16 18.913 15.538 19.211 C 14.783 19.697 13.616 18.677 13.029 18.307 C 12.544 18.001 12.302 17.849 12.032 17.84 C 11.742 17.83 11.495 17.977 10.971 18.307 L 9.06 19.512 C 8.544 19.837 8.287 20 8 20 C 7.713 20 7.456 19.837 6.94 19.512 L 5.03 18.307 C 4.544 18.001 4.302 17.849 4.033 17.84 C 3.742 17.83 3.495 17.977 2.971 18.307 C 2.384 18.677 1.217 19.697 0.461 19.211 C 0 18.913 0 18.158 0 16.646 Z M 12 4 L 4 4 M 6 8 L 4 8 M 10.5 7.875 C 9.672 7.875 9 8.463 9 9.188 C 9 9.912 9.672 10.5 10.5 10.5 C 11.328 10.5 12 11.088 12 11.813 C 12 12.537 11.328 13.125 10.5 13.125 M 10.5 7.875 C 11.153 7.875 11.709 8.24 11.915 8.75 M 10.5 7.875 L 10.5 7 M 10.5 13.125 C 9.847 13.125 9.291 12.76 9.085 12.25 M 10.5 13.125 L 10.5 14" fill="transparent" height="20px" id="QVWvNSdiU" transform="translate(4 2)" width="16px"><path d="M 0 16.646 L 0 6.054 C 0 3.2 0 1.774 0.879 0.887 C 1.757 0 3.172 0 6 0 L 10 0 C 12.828 0 14.243 0 15.121 0.887 C 16 1.773 16 3.2 16 6.054 L 16 16.646 C 16 18.157 16 18.913 15.538 19.211 C 14.783 19.697 13.616 18.677 13.029 18.307 C 12.544 18.001 12.302 17.849 12.032 17.84 C 11.742 17.83 11.495 17.977 10.971 18.307 L 9.06 19.512 C 8.544 19.837 8.287 20 8 20 C 7.713 20 7.456 19.837 6.94 19.512 L 5.03 18.307 C 4.544 18.001 4.302 17.849 4.033 17.84 C 3.742 17.83 3.495 17.977 2.971 18.307 C 2.384 18.677 1.217 19.697 0.461 19.211 C 0 18.913 0 18.158 0 16.646 Z M 12 4 L 4 4 M 6 8 L 4 8" fill="transparent" height="20px" id="Jd82_Ry5u" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" stroke="var(--90zfp4, rgb(20,27,52))" width="16px"/><path d="M 1.5 0.875 C 0.672 0.875 0 1.463 0 2.188 C 0 2.912 0.672 3.5 1.5 3.5 C 2.328 3.5 3 4.088 3 4.813 C 3 5.537 2.328 6.125 1.5 6.125 M 1.5 0.875 C 2.153 0.875 2.709 1.24 2.915 1.75 M 1.5 0.875 L 1.5 0 M 1.5 6.125 C 0.847 6.125 0.291 5.76 0.085 5.25 M 1.5 6.125 L 1.5 7" fill="transparent" height="7px" id="S3_N0CFns" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="miter" stroke-miterlimit="10" stroke-width="1.5" stroke="var(--90zfp4, rgb(20,27,52))" transform="translate(9 7)" width="3px"/></g></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (O = r((e, t) => {
        let { animated: n, layoutId: r, children: o, ...s } = e;
        return n ? i(a.div, { ...s, layoutId: r, ref: t }) : i(`div`, { ...s, ref: t });
      })),
      (k = ({ color: e, height: t, id: n, width: r, ...i }) => ({
        ...i,
        Hln7OcF2l: e ?? i.Hln7OcF2l ?? `rgb(20, 27, 52)`,
      })),
      (A = o(
        r(function (e, t) {
          let { style: n, className: r, layoutId: a, variant: o, Hln7OcF2l: s, ...l } = k(e);
          return i(O, {
            ...l,
            className: c(`framer-ETNok`, r),
            layoutId: a,
            ref: t,
            style: { "--90zfp4": s, ...n },
          });
        }),
        [
          `.framer-ETNok { -webkit-mask: ${D}; aspect-ratio: 1; background-color: var(--90zfp4); mask: ${D}; width: 24px; }`,
        ],
        `framer-ETNok`
      )),
      (A.displayName = `Invoice`),
      s(A, {
        Hln7OcF2l: { defaultValue: `rgb(20, 27, 52)`, hidden: !1, title: `Color`, type: l.Color },
      }));
  }),
  M,
  N,
  P,
  F,
  I = e(() => {
    (n(),
      u(),
      t(),
      (M = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g d="M 10.442 9.553 L 8.136 12.253 C 7.14 13.418 6.644 14 6 14 C 5.356 14 4.859 13.418 3.864 12.253 L 1.558 9.553 C 0.52 8.337 0 7.728 0 7 C 0 6.272 0.52 5.663 1.558 4.447 L 3.864 1.747 C 4.86 0.582 5.356 0 6 0 C 6.644 0 7.141 0.582 8.136 1.747 L 10.442 4.447 C 11.48 5.663 12 6.272 12 7 C 12 7.728 11.48 8.337 10.442 9.553 Z M 11 14 L 14.512 9.603 C 15.504 8.361 16 7.74 16 7 C 16 6.26 15.504 5.639 14.512 4.397 L 11 0 M 15 14 L 18.512 9.603 C 19.504 8.361 20 7.74 20 7 C 20 6.26 19.504 5.639 18.512 4.397 L 15 0" fill="transparent" height="14px" id="pDPACMOMn" transform="translate(2 5)" width="20px"><path d="M 10.442 9.553 L 8.136 12.253 C 7.14 13.418 6.644 14 6 14 C 5.356 14 4.859 13.418 3.864 12.253 L 1.558 9.553 C 0.52 8.337 0 7.728 0 7 C 0 6.272 0.52 5.663 1.558 4.447 L 3.864 1.747 C 4.86 0.582 5.356 0 6 0 C 6.644 0 7.141 0.582 8.136 1.747 L 10.442 4.447 C 11.48 5.663 12 6.272 12 7 C 12 7.728 11.48 8.337 10.442 9.553 Z" fill="transparent" height="14px" id="CN1sRFdRI" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" stroke="var(--90zfp4, rgb(20,27,52))" width="12px"/><path d="M 0 14 L 3.512 9.603 C 4.504 8.361 5 7.74 5 7 C 5 6.26 4.504 5.639 3.512 4.397 L 0 0" fill="transparent" height="14px" id="iIcX1S2bB" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" stroke="var(--90zfp4, rgb(20,27,52))" transform="translate(11 0)" width="5px"/><path d="M 0 14 L 3.512 9.603 C 4.504 8.361 5 7.74 5 7 C 5 6.26 4.504 5.639 3.512 4.397 L 0 0" fill="transparent" height="14px" id="fv511XWmm" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" stroke="var(--90zfp4, rgb(20,27,52))" transform="translate(15 0)" width="5px"/></g></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (N = r((e, t) => {
        let { animated: n, layoutId: r, children: o, ...s } = e;
        return n ? i(a.div, { ...s, layoutId: r, ref: t }) : i(`div`, { ...s, ref: t });
      })),
      (P = ({ color: e, height: t, id: n, width: r, ...i }) => ({
        ...i,
        Hln7OcF2l: e ?? i.Hln7OcF2l ?? `rgb(20, 27, 52)`,
      })),
      (F = o(
        r(function (e, t) {
          let { style: n, className: r, layoutId: a, variant: o, Hln7OcF2l: s, ...l } = P(e);
          return i(N, {
            ...l,
            className: c(`framer-9G9Xp`, r),
            layoutId: a,
            ref: t,
            style: { "--90zfp4": s, ...n },
          });
        }),
        [
          `.framer-9G9Xp { -webkit-mask: ${M}; aspect-ratio: 1; background-color: var(--90zfp4); mask: ${M}; width: 24px; }`,
        ],
        `framer-9G9Xp`
      )),
      (F.displayName = `CRM`),
      s(F, {
        Hln7OcF2l: { defaultValue: `rgb(20, 27, 52)`, hidden: !1, title: `Color`, type: l.Color },
      }));
  }),
  L,
  R,
  z,
  B = e(() => {
    (u(),
      d.loadFonts([`GF;Jost-500`, `Inter-Bold`, `Inter-BoldItalic`, `Inter-Italic`]),
      (L = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Jost`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `Jost`,
              url: `../../assets/fonts/92zPtBhPNqw79Ij1E865zBUv7myRJQVDPokMmuHL.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `https://framerusercontent.com/assets/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `https://framerusercontent.com/assets/CfMzU8w2e7tHgF4T4rATMPuWosA.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `https://framerusercontent.com/assets/867QObYax8ANsfX4TGEVU9YiCM.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `https://framerusercontent.com/assets/Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `https://framerusercontent.com/assets/cdAe8hgZ1cMyLu9g005pAW3xMo.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `https://framerusercontent.com/assets/DOfvtmE1UplCq161m6Hj8CSQYg.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `https://framerusercontent.com/assets/pKRFNWFoZl77qYCAIp84lN1h944.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `https://framerusercontent.com/assets/tKtBcDnBMevsEEJKdNGhhkLzYo.woff2`,
              weight: `400`,
            },
          ],
        },
      ]),
      (R = [
        `.framer-ase4V .framer-styles-preset-ks3flg:not(.rich-text-wrapper), .framer-ase4V .framer-styles-preset-ks3flg.rich-text-wrapper p { --framer-font-family: "Jost", "Jost Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: 0em; --framer-line-height: 1.4em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-5338dd7f-5820-494b-bf20-db32752d405b, #1a1a1a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (z = `framer-ase4V`));
  });
export {
  F as a,
  j as c,
  b as d,
  x as f,
  B as i,
  T as l,
  g as m,
  R as n,
  I as o,
  h as p,
  L as r,
  A as s,
  z as t,
  E as u,
};
//# sourceMappingURL=VQqSUvkbn.BroT2U1x.mjs.map
