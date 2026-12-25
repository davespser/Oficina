/*! fflate
MIT License

Copyright (c) 2026 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
function tt(e, t) {
  const n = [0];
  for (let a = 1; a < e.length; a++) n.push(n.at(-1) + Math.hypot(e[a][0] - e[a - 1][0], e[a][1] - e[a - 1][1]));
  const o = Math.max(0, Math.min(1, t)) * n.at(-1);
  let r = 1;
  for (; r < e.length - 1 && n[r] < o; ) r++;
  const s = (o - n[r - 1]) / Math.max(1e-9, n[r] - n[r - 1]);
  return e[r - 1].map((a, h) => a + (e[r][h] - a) * s);
}
const Qt = (e) => e.slice(1).reduce((t, n, o) => t + Math.hypot(n[0] - e[o][0], n[1] - e[o][1]), 0);
function yo(e, t) {
  let n = 0;
  const o = Qt(e), r = [];
  for (let a = 1; a < e.length; a++) {
    const h = e[a - 1], v = e[a], g = v[0] - h[0], m = v[1] - h[1], l = Math.hypot(g, m);
    for (let u = 1; u < t.length; u++) {
      const f = t[u - 1], c = t[u], d = c[0] - f[0], p = c[1] - f[1], b = g * p - m * d;
      if (Math.abs(b) < 1e-9) continue;
      const i = ((f[0] - h[0]) * p - (f[1] - h[1]) * d) / b, y = ((f[0] - h[0]) * m - (f[1] - h[1]) * g) / b;
      i >= -1e-8 && i <= 1 + 1e-8 && y >= -1e-8 && y <= 1 + 1e-8 && r.push((n + i * l) / o);
    }
    n += l;
  }
  const s = r.filter((a, h) => r.findIndex((v) => Math.abs(a - v) < 1e-7) === h);
  if (s.length !== 1) throw new RangeError("Each tier must cross every column exactly once");
  return s[0];
}
function Vn(e) {
  const t = !!(e.seams?.length || e.tiers?.length), n = e.seams?.length || (e.columns ?? 8), o = e.seams?.length ? e.seams : Array.from({ length: n }, (m, l) => [tt(e.waist, l / (n - 1)), tt(e.hem, l / (n - 1))]);
  if (t && o.some((m) => Qt(m) < 1)) throw new RangeError("Columns must have nonzero source length");
  const r = o.map((m) => [0, ...e.tiers?.length ? e.tiers.map((l) => yo(m, l)) : [0.5], 1]);
  for (const m of r) if (m.some((l, u) => u > 0 && l - m[u - 1] < 1e-3)) throw new RangeError("Tier intersections must be ordered from waist to hem, with nonzero links");
  const s = r[0].length - 1, a = t ? Math.max(2, Math.ceil(((e.rows ?? 5) - 1) / s)) : 0, h = t ? s * a + 1 : e.rows ?? 5, v = new Float64Array(h * n * 2), g = [];
  for (let m = 0; m < n; m++) {
    g[m] = [];
    for (let l = 0; l < h; l++) {
      const u = t ? Math.min(s - 1, Math.floor(l / a)) : 0, f = t ? (l - u * a) / a : l / (h - 1), c = t ? r[m][u] + (r[m][u + 1] - r[m][u]) * f : f;
      g[m].push(c), v.set(tt(o[m], c), (l * n + m) * 2);
    }
  }
  if (t) for (let m = 0; m < h - 1; m++) for (let l = 0; l < n - 1; l++) {
    const u = (m * n + l) * 2, f = u + 2, c = u + n * 2, d = c + 2, p = (b, i, y) => (v[i] - v[b]) * (v[y + 1] - v[b + 1]) - (v[i + 1] - v[b + 1]) * (v[y] - v[b]);
    if (p(u, f, d) <= 1e-6 || p(u, d, c) <= 1e-6) throw new RangeError("Columns must be ordered left to right without crossing");
  }
  return { custom: t, cols: n, rows: h, rest: v, seams: o, joints: r, fractions: g, lengths: o.map(Qt), top: o.map((m) => m[0]) };
}
const de = (e, t, n) => {
  (typeof e != "number" || !Number.isFinite(e)) && n.push(`${t}: expected a finite number`);
}, Me = (e, t, n) => {
  de(e, t, n), typeof e == "number" && e <= 0 && n.push(`${t}: must be positive`);
}, Ve = (e, t, n) => {
  de(e, t, n), typeof e == "number" && e < 0 && n.push(`${t}: must be nonnegative`);
}, vo = (e, t, n) => {
  Ve(e, t, n), typeof e == "number" && (!Number.isInteger(e) || e > 8) && n.push(`${t}: expected an integer from 0 to 8`);
}, _e = (e, t, n) => {
  Me(e, t, n), typeof e == "number" && !Number.isInteger(e) && n.push(`${t}: expected an integer`);
}, ut = (e, t, n) => {
  de(e, t, n), typeof e == "number" && !Number.isInteger(e) && n.push(`${t}: expected an integer`);
}, Et = (e, t, n) => {
  (typeof e != "string" || !e.trim()) && n.push(`${t}: expected a non-empty string`);
}, Re = (e, t = 0, n = 1 / 0) => (o, r, s) => {
  if (!Array.isArray(o)) {
    s.push(`${r}: expected an array`);
    return;
  }
  (o.length < t || o.length > n) && s.push(`${r}: expected ${t}..${n} items`), o.forEach((a, h) => e(a, `${r}[${h}]`, s));
}, be = Re(de, 2, 2), Te = (e, t, n) => {
  be(e, t, n), Array.isArray(e) && e.length === 2 && e[0] >= e[1] && n.push(`${t}: start must be less than end`);
}, ge = (e, t = []) => (n, o, r) => {
  if (!n || typeof n != "object" || Array.isArray(n)) {
    r.push(`${o}: expected an object`);
    return;
  }
  const s = n;
  for (const [a, h] of Object.entries(e))
    s[a] === void 0 && t.includes(a) || h(s[a], `${o}.${a}`, r);
}, wt = { cx: de, cy: de, rx: Me, ry: Me }, Ne = ge(wt), ot = Re(be, 3), Ce = Re(be, 2), rt = (e, t, n) => {
  de(e, t, n), typeof e == "number" && (e < 0 || e > 1) && n.push(`${t}: must be between 0 and 1`);
}, bo = (e) => ge({
  version: (t, n, o) => {
    t !== 1 && o.push(`${n}: only version 1 is supported`);
  },
  image: ge({ width: _e, height: _e }),
  head: ge({
    ...wt,
    shiftX: de,
    shiftY: de,
    pivotX: de,
    pivotY: de,
    maxRoll: de,
    weightBand: Te,
    turnBand: Te,
    weightOutline: ot,
    weightFeather: Me
  }, ["weightOutline", "weightFeather"]),
  body: ge({
    pivotX: de,
    pivotY: de,
    maxRoll: de,
    breathBand: Te,
    rollBand: Te,
    chest: Ne,
    shoulders: Re(Ne),
    hip: ge({ shift: de, band: Te })
  }, ["hip"]),
  face: ge({
    nose: Ne,
    mouth: Ne,
    eyeA: Ne,
    eyeB: Ne,
    earL: Ne,
    earR: Ne,
    brow: ge({ ...wt, band: Te }),
    jaw: ge({ ...wt, band: Te })
  }),
  buns: ge({ bunL: Ne, bunR: Ne }, ["bunL", "bunR"]),
  eyes: Re(ge({
    opening: ot,
    roi: ot,
    x0: de,
    x1: de,
    top: Re(de, 24, 24),
    bot: Re(de, 24, 24)
  }, e ? ["x0", "x1", "top", "bot"] : []), 2, 2),
  mouth: ge({
    cx: de,
    cy: de,
    angle: de,
    halfLen: Me,
    bow: de,
    area: ge({ ...wt, angle: de })
  }),
  cheeks: Re(be, 2, 2),
  strands: Re(ge({ name: Et, nodes: Ce, sigma: Me, k: Me, max: Me })),
  accessories: Re(ge({
    name: Et,
    pivot: be,
    tip: be,
    split: rt,
    box: Re(ut, 4, 4),
    color: ge({ redness: rt, minRed: de })
  })),
  hand: ge({
    outline: ot,
    jaw: Ce,
    jawRange: Te,
    background: ot,
    elbow: be,
    wrist: be,
    knuckle: be,
    contact: be,
    forearmShare: rt,
    armBand: Te,
    wristBand: Te,
    handBand: Te,
    fingerXBand: Te,
    fingerYBand: Te,
    pinBand: Te
  }),
  cloth: Re(ge({
    name: Et,
    outline: ot,
    waist: Ce,
    hem: Ce,
    columns: _e,
    rows: _e,
    stiffness: Me,
    damping: Me,
    max: Me,
    tierGain: Me,
    highModeDamping: Me,
    responseGain: Me,
    swing: Me,
    follow: rt,
    cohesion: vo,
    wind: Ve,
    behind: (t, n, o) => {
      typeof t != "boolean" && o.push(`${n}: expected a boolean`);
    },
    parent: Et,
    scale: Me,
    seams: Re(Ce, 0, 64),
    tiers: Re(Ce, 0, 8)
  }, ["tierGain", "highModeDamping", "seams", "tiers", "responseGain", "columns", "rows", "stiffness", "damping", "max", "swing", "follow", "cohesion", "wind", "behind", "parent", "scale"])),
  legs: ge({
    spine: rt,
    bob: Ve,
    twist: Ve,
    pelvis: be,
    shift: Ve,
    tilt: Ve,
    bend: Ve,
    band: Te,
    split: Ce,
    left: ge({ hip: be, knee: be, ankle: be }),
    right: ge({ hip: be, knee: be, ankle: be })
  }, ["spine", "bob", "twist"]),
  arms: ge({
    swing: Ve,
    bend: Ve,
    inward: rt,
    left: ge({ shoulder: be, elbow: be, wrist: be, split: Ce }),
    right: ge({ shoulder: be, elbow: be, wrist: be, split: Ce })
  }, ["swing", "bend", "inward"]),
  mesh: ge({
    baseCell: _e,
    fine: ge({
      x0: ut,
      x1: ut,
      y0: ut,
      y1: ut,
      cell: _e
    }),
    handCell: _e,
    tasselCell: _e,
    eyeBallCell: _e,
    eyeCell: _e,
    spriteCell: _e,
    clothCell: _e
  }, ["clothCell"]),
  view: ge({ padTop: de, padSide: de, gazeCenter: be, irisTravel: Me }, ["gazeCenter", "irisTravel"])
}, ["buns", "strands", "accessories", "hand", "cloth", "legs", "arms"]);
function Hn(e, t = {}) {
  const n = [];
  if (bo(t.draft ?? !1)(e, "rig", n), n.length) return n;
  const o = e;
  o.eyes.forEach((s, a) => {
    const h = ["x0", "x1", "top", "bot"];
    if (!(t.draft && h.every((v) => s[v] === void 0))) {
      if (h.some((v) => s[v] === void 0)) {
        n.push(`rig.eyes[${a}]: supply all x0/x1/top/bot fields or omit all in a draft`);
        return;
      }
      s.x0 >= s.x1 && n.push(`rig.eyes[${a}].x1: must exceed x0`), s.top.some((v, g) => v > s.bot[g]) && n.push(`rig.eyes[${a}].top: must not exceed bottom curve`);
    }
  }), (o.mesh.fine.x0 >= o.mesh.fine.x1 || o.mesh.fine.y0 >= o.mesh.fine.y1) && n.push("rig.mesh.fine: rectangle must have positive area"), (o.view.padTop <= -1 || o.view.padTop >= 1 || o.view.padSide <= -0.5) && n.push("rig.view: margins must leave a positive viewport");
  for (const [s, a] of (o.strands ?? []).entries())
    a.nodes.some((h, v) => v > 0 && h[0] === a.nodes[v - 1][0] && h[1] === a.nodes[v - 1][1]) && n.push(`rig.strands[${s}].nodes: consecutive nodes must differ`);
  for (const [s, a] of (o.accessories ?? []).entries())
    (a.box[0] < 0 || a.box[1] < 0 || a.box[2] > o.image.width || a.box[3] > o.image.height) && n.push(`rig.accessories[${s}].box: rectangle must stay inside the image`), (a.split <= 0 || a.split >= 1) && n.push(`rig.accessories[${s}].split: must be strictly between 0 and 1`), a.pivot.every((h, v) => h === a.tip[v]) && n.push(`rig.accessories[${s}].tip: must differ from pivot`), (a.box[0] >= a.box[2] || a.box[1] >= a.box[3]) && n.push(`rig.accessories[${s}].box: rectangle must have positive area`);
  const r = /* @__PURE__ */ new Set();
  if (o.legs) {
    (o.legs.twist ?? 0) > 15 && n.push("rig.legs.twist: must be between 0 and 15 degrees");
    const s = o.legs;
    for (const a of ["left", "right"]) {
      const h = s[a];
      s.band[0] < h.hip[1] && h.hip[1] < h.knee[1] && h.knee[1] < h.ankle[1] || n.push(`rig.legs.${a}: require band start < hip y < knee y < ankle y`);
    }
    s.split.some((a, h) => h > 0 && a[1] <= s.split[h - 1][1]) && n.push("rig.legs.split: y coordinates must increase");
  }
  if (o.arms) {
    (o.arms.swing ?? 4) > 10 && n.push("rig.arms.swing: must be between 0 and 10 degrees"), (o.arms.bend ?? 6) > 12 && n.push("rig.arms.bend: must be between 0 and 12 degrees");
    for (const s of ["left", "right"]) {
      const a = o.arms[s], h = `rig.arms.${s}`;
      a.shoulder[1] < a.elbow[1] && a.elbow[1] < a.wrist[1] || n.push(`${h}: require shoulder y < elbow y < wrist y`);
      for (const [v, g] of Object.entries({ shoulder: [a.shoulder], elbow: [a.elbow], wrist: [a.wrist], split: a.split }))
        g.some(([m, l]) => m < 0 || l < 0 || m >= o.image.width || l >= o.image.height) && n.push(`${h}.${v}: points must stay inside the image`);
      if (a.split.some((v, g) => g > 0 && v[1] <= a.split[g - 1][1]))
        n.push(`${h}.split: y coordinates must increase`);
      else {
        const v = (g) => {
          let m = 0;
          for (; m < a.split.length - 2 && g > a.split[m + 1][1]; ) m++;
          const l = a.split[m], u = a.split[m + 1], f = Math.max(0, Math.min(1, (g - l[1]) / (u[1] - l[1])));
          return l[0] + (u[0] - l[0]) * f;
        };
        [a.elbow, a.wrist].some(([g, m]) => s === "left" ? v(m) <= g : v(m) >= g) && n.push(`${h}.split: must lie on the body side of elbow and wrist`);
      }
    }
  }
  for (const [s, a] of (o.cloth ?? []).entries()) {
    if ((!/^[A-Za-z0-9_-]+$/.test(a.name) || r.has(a.name)) && n.push(`rig.cloth[${s}].name: must be a unique layer-safe name`), a.parent !== void 0 && !r.has(a.parent) && n.push(`rig.cloth[${s}].parent: must name an earlier cloth entry`), ((a.columns ?? 2) < 2 || (a.rows ?? 2) < 2) && n.push(`rig.cloth[${s}]: columns and rows must be at least 2`), a.seams?.length === 1 && n.push(`rig.cloth[${s}].seams: at least two columns required`), a.seams?.length || a.tiers?.length) {
      a.seams?.some((h) => h.some((v, g) => g > 0 && v[1] <= h[g - 1][1])) && n.push(`rig.cloth[${s}].seams: y must increase from waist to hem`);
      try {
        Vn(a);
      } catch (h) {
        n.push(`rig.cloth[${s}]: ${h instanceof Error ? h.message : String(h)}`);
      }
    }
    r.add(a.name);
  }
  return n;
}
function hn(e) {
  const t = Hn(e);
  if (t.length) throw new Error(`Invalid rig:
${t.join(`
`)}`);
  return structuredClone(e);
}
const wo = (e, t, n) => {
  const o = Math.min(1, Math.max(0, (n - e) / (t - e)));
  return o * o * (3 - 2 * o);
}, xo = 16;
function Zn(e) {
  const t = e?.weightOutline;
  if (!Array.isArray(t) || t.length < 3) return null;
  const n = Number.isFinite(e.weightFeather) && e.weightFeather > 0 ? e.weightFeather : xo;
  function o(r, s) {
    let a = !1, h = 1 / 0;
    for (let v = 0, g = t.length - 1; v < t.length; g = v++) {
      const [m, l] = t[g], [u, f] = t[v];
      l > s != f > s && r < m + (s - l) * (u - m) / (f - l) && (a = !a);
      const c = u - m, d = f - l, p = Math.min(1, Math.max(0, ((r - m) * c + (s - l) * d) / (c * c + d * d || 1)));
      h = Math.min(h, Math.hypot(r - m - c * p, s - l - d * p));
    }
    return a ? 0 : h;
  }
  return (r, s) => 1 - wo(0, n, o(r, s));
}
const st = (e, t, n) => Math.max(t, Math.min(n, e)), Be = (e, t, n) => {
  const o = st((n - e) / (t - e), 0, 1);
  return o * o * (3 - 2 * o);
}, Ft = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]), St = (e, t, n) => {
  const o = e[0] - t[0], r = e[1] - t[1], s = Math.cos(n), a = Math.sin(n);
  return [t[0] + o * s - r * a, t[1] + o * a + r * s];
};
function wn(e, t, n, o) {
  const r = Ft(e, t), s = Ft(n, o), a = (t[0] - e[0]) / r, h = (t[1] - e[1]) / r, v = (o[0] - n[0]) / s, g = (o[1] - n[1]) / s, m = s / r, l = [
    v * m * a + g * h,
    v * m * h - g * a,
    g * m * a - v * h,
    g * m * h + v * a
  ];
  return [...l, n[0] - l[0] * e[0] - l[1] * e[1], n[1] - l[2] * e[0] - l[3] * e[1]];
}
const xn = (e, t) => [t[0] * e[0] + t[1] * e[1] + t[4], t[2] * e[0] + t[3] * e[1] + t[5]], Nt = Object.freeze({ spine: 0.7, bob: 2, twist: 0 });
function Mo(e, t, n = null) {
  if (!e) return null;
  const o = [e.left, e.right].map((N, C) => {
    const L = Ft(N.hip, N.knee), E = Ft(N.knee, N.ankle), k = Math.min(L, E) * 0.05, O = Math.hypot(L, k), U = Math.hypot(E, k), B = N.ankle[0] - N.hip[0], T = N.ankle[1] - N.hip[1], q = B * (N.knee[1] - N.hip[1]) - T * (N.knee[0] - N.hip[0]);
    return { ...N, u: O, v: U, depth: k, lateral: q / Math.hypot(B, T), side: Math.sign(q) || (C ? 1 : -1) };
  }), r = Zn(n), s = (e.twist ?? 0) > 0, a = (e.twist ?? 0) * Math.PI / 180, h = Math.max(1, ...o.map((N) => Math.abs(N.hip[0] - e.pelvis[0]) * 1.35)), v = Math.max(t.chest.rx, ...t.shoulders.map((N) => Math.abs(N.cx - t.chest.cx) + N.rx)), g = [0, 0], m = [0, 0];
  let l = 0;
  const u = (N, C, L, E) => {
    const k = N - C, O = Math.max(0, 1 - (k / L) ** 2);
    return k * (Math.cos(E) - 1) + L * 0.75 * O * O * Math.sin(E);
  }, f = [0, 0, 0], c = [0, 0, 0];
  let d = 0, p = 0, b = 0, i = 0, y;
  function w(N, C) {
    const L = st(N.weightShift ?? 0, -1, 1), E = Math.min(Math.max(C, 0), 0.05), k = m[0], O = s ? a * st(0.4 * L + (E ? 0.6 * Math.tanh((L - b) / E) : 0), -1, 1) : 0;
    if (!E)
      s && (g.fill(O), m.fill(0), l = 0), f.fill(L), c.fill(0), d = 0, p = 0;
    else {
      const U = (e.bob ?? Nt.bob) * Math.min(1, Math.abs(L - b) / E / 1.5), B = Math.ceil(E * 240), T = E / B;
      for (let q = 0; q < B; q++) {
        for (let J = 0; J < 3; J++) {
          const K = J ? f[J - 1] : L;
          c[J] += (576 * (K - f[J]) - 2 * 0.9 * 24 * c[J]) * T, f[J] += c[J] * T;
        }
        if (s) for (let J = 0; J < 2; J++) {
          const K = J ? g[0] : O;
          m[J] += (196 * (K - g[J]) - 2 * 0.95 * 14 * m[J]) * T, g[J] += m[J] * T;
        }
        p += (576 * (U - d) - 2 * 0.9 * 24 * p) * T, d += p * T;
      }
    }
    s && E && (l = (m[0] - k) / E), b = L, i++;
  }
  const x = Math.min(...o.map((N) => N.ankle[1]));
  let A, F, P;
  function W(N) {
    const C = st(N.weightShift ?? 0, -1, 1), L = st(N.bodyAngleX ?? 0, -10, 10);
    if (C === A && L === F && i === y) return P;
    A = C, F = L, y = i;
    const E = -e.tilt * C, k = e.shift * C + L / 10 * (t.hip?.shift ?? e.shift), O = s ? i ? g[0] : a * 0.4 * C : 0, U = s ? -(1 - (e.spine ?? Nt.spine)) * (i ? g[1] : O) : 0, B = (z) => {
      const oe = St(z, e.pelvis, E);
      return s && (oe[0] += u(z[0], e.pelvis[0], h, O)), oe[0] += k, oe;
    }, T = o.map((z) => B(z.hip)), q = o.map((z, oe) => z.lateral + z.side * e.bend * Math.max(0, oe ? -C : C) ** 2), J = C * C + (L / 10) ** 2, K = e.bend ** 2 / Math.min(...o.map((z) => z.u + z.v)) * J, G = (z) => (z + Math.hypot(z, K)) / 2;
    let ne = d + e.bend ** 2 / Math.min(...o.map((z) => z.u + z.v)) * C * C;
    for (let z = 0; z < o.length; z++) {
      const oe = o[z], M = T[z], S = M[0] - oe.ankle[0], R = Math.sqrt(Math.max(0, oe.u * oe.u - q[z] ** 2)) + Math.sqrt(Math.max(0, oe.v * oe.v - q[z] ** 2)), Y = oe.ankle[1] - Math.sqrt(Math.max(0, R * R - S * S)) - M[1];
      ne += G(Y - ne);
    }
    const se = o.map((z, oe) => {
      const M = [T[oe][0], T[oe][1] + ne], S = z.ankle;
      if (!C && !L && !d && !O) return {
        hip: z.hip,
        knee: z.knee,
        ankle: S,
        hip3: [...z.hip, 0],
        knee3: [...z.knee, z.depth],
        ankle3: [...S, 0],
        upper: [1, 0, 0, 1, 0, 0],
        lower: [1, 0, 0, 1, 0, 0]
      };
      const R = S[0] - M[0], Y = S[1] - M[1], V = Math.hypot(R, Y), D = (z.u * z.u - z.v * z.v + V * V) / (2 * V), X = Math.sqrt(Math.max(0, z.u * z.u - D * D)), ee = [
        M[0] + R / V * D - Y / V * q[oe],
        M[1] + Y / V * D + R / V * q[oe]
      ], Q = Math.sqrt(Math.max(0, X * X - q[oe] ** 2));
      return {
        hip: M,
        knee: ee,
        ankle: S,
        hip3: [...M, 0],
        knee3: [...ee, Q],
        ankle3: [...S, 0],
        upper: wn(z.hip, z.knee, M, ee),
        lower: wn(z.knee, z.ankle, ee, S)
      };
    });
    return P = {
      ws: C,
      bx: L,
      angle: E,
      shift: k,
      drop: ne,
      bones: se,
      ...s && { twist: { pelvis: O, shoulder: U, head: 0, acceleration: l } },
      trunk: { spine: f[0], chest: f[1], head: f[2], bob: d }
    }, P;
  }
  function j(N) {
    const C = e.split;
    let L = 0;
    for (; L < C.length - 2 && N > C[L + 1][1]; ) L++;
    const E = C[L], k = C[L + 1], O = st((N - E[1]) / (k[1] - E[1]), 0, 1);
    return E[0] + (k[0] - E[0]) * O;
  }
  function Z(N, C) {
    const L = C >= e.split[0][1] ? +(N >= j(C)) : Be(j(C) - 4, j(C) + 4, N), E = o.map((k) => ({
      leg: Be(e.band[0], k.hip[1], C),
      shin: Be(k.knee[1] - 45, k.knee[1] + 45, C),
      pin: 1 - Be(k.ankle[1] - 55, k.ankle[1], C)
    }));
    return r ? { right: L, perBone: E, headSide: r(N, C) } : { right: L, perBone: E };
  }
  function $(N, C, L, E, k) {
    const O = W(k);
    if (!O.ws && !O.bx && !O.trunk.chest && !O.trunk.head && !d && !O.twist?.pelvis && !O.twist?.shoulder) return;
    const U = [e.pelvis[0] + O.shift, e.pelvis[1] + O.drop], B = 1 - Be(Math.min(t.chest.cy, e.pelvis[1] - 1), e.pelvis[1], L), T = 1 - Be(...e.band, L), q = e.spine ?? Nt.spine, J = e.tilt * (1 - q) * O.trunk.chest, K = e.shift * (1.12 * O.trunk.chest - O.ws) + Math.sin(J) * Math.max(0, e.pelvis[1] - t.chest.cy), G = (M) => {
      const S = St(M, e.pelvis, O.angle);
      S[0] += O.shift, S[1] += O.drop;
      const R = St(S, U, (J - O.angle) * T);
      return R[0] += K * B, R;
    }, ne = G(N), se = E.headSide ?? 1;
    if (n) {
      const M = (1 - Be(...n.weightBand, L)) * se, S = G([n.pivotX, n.pivotY]), R = -e.tilt * (1 - q) * O.trunk.head * M, Y = St(ne, S, R);
      ne[0] = Y[0] + e.shift * 1.12 * (O.trunk.head - O.trunk.chest) * M, ne[1] = Y[1];
    }
    if (s) {
      const M = t.chest.cy + Math.max(40, (e.pelvis[1] - t.chest.cy) * 0.5), S = Be(t.chest.cy, M, L), R = O.twist.shoulder + (O.twist.pelvis - O.twist.shoulder) * S, Y = t.chest.cx + (e.pelvis[0] - t.chest.cx) * S, V = v + (h - v) * S, D = n ? se === 1 ? Be(...n.weightBand, L) : 1 - (1 - Be(...n.weightBand, L)) * se : 1;
      ne[0] += u(C, Y, V, R) * D;
    }
    let z = 0, oe = 0;
    o.forEach((M, S) => {
      const R = O.bones[S], Y = E.perBone[S], V = xn(N, R.upper), D = xn(N, R.lower), X = V[0] + (D[0] - V[0]) * Y.shin, ee = V[1] + (D[1] - V[1]) * Y.shin, Q = S ? E.right : 1 - E.right;
      z += ((ne[0] - N[0]) * (1 - Y.leg) + (X - N[0]) * Y.leg) * Y.pin * Q, oe += ((ne[1] - N[1]) * (1 - Y.leg) + (ee - N[1]) * Y.leg) * Y.pin * Q;
    }), N[0] += z, N[1] += oe;
  }
  function H(N) {
    return 1 - Be(x - 55, x, N);
  }
  return { frame: W, weights: Z, apply: $, pin: H, step: w };
}
const et = (e, t, n) => Math.max(t, Math.min(n, e)), ft = (e, t = 0) => Number.isFinite(e) ? e : t, mt = (e, t, n) => {
  const o = et((n - e) / Math.max(1e-6, t - e), 0, 1);
  return o * o * (3 - 2 * o);
}, Yt = (e, t, n) => {
  const o = e[0] - t[0], r = e[1] - t[1], s = Math.cos(n), a = Math.sin(n);
  return [t[0] + o * s - r * a, t[1] + o * a + r * s];
}, xt = Object.freeze({ swing: 4, bend: 6, inward: 0.4 });
function Ao(e, t, n = null) {
  if (!e) return null;
  const o = et(ft(e.swing, xt.swing), 0, 10) * Math.PI / 180, r = et(ft(e.bend, xt.bend), 0, 12) * Math.PI / 180, s = et(ft(e.inward, xt.inward), 0, 1), a = [e.left, e.right];
  function h(l, u) {
    let f = 0;
    for (; f < l.length - 2 && u > l[f + 1][1]; ) f++;
    const c = l[f], d = l[f + 1], p = et((u - c[1]) / Math.max(1e-6, d[1] - c[1]), 0, 1);
    return c[0] + (d[0] - c[0]) * p;
  }
  function v(l, u) {
    return a.map((f, c) => {
      const d = Math.max(1, f.elbow[1] - f.shoulder[1]), p = Math.max(1, f.wrist[1] - f.elbow[1]), b = Math.max(1, Math.min(d, p, t.chest.ry) * 0.2), i = h(f.split, u), y = c ? l - i : i - l, w = +(y >= 0), x = mt(-b, b, y), A = mt(f.split[0][1] - b, f.split[0][1], u);
      return {
        arm: (x + (w - x) * A) * mt(f.shoulder[1], f.shoulder[1] + d * 0.55, u) * (1 - mt(f.split.at(-1)[1], f.split.at(-1)[1] + b, u)),
        forearm: mt(f.elbow[1] - b, f.elbow[1] + b, u)
      };
    });
  }
  function g(l, u = (f) => [...f]) {
    return a.map((f, c) => {
      const d = c ? "R" : "L", p = c ? -1 : 1, b = et(ft(l[`armSwing${d}`]), -1, 1);
      return {
        shoulder: u(f.shoulder),
        elbow: u(f.elbow),
        swing: p * o * b * (b < 0 ? s : 1),
        // Flex inward; negative values never hyper-extend the elbow.
        bend: -p * r * et(ft(l[`elbowBend${d}`]), 0, 1)
      };
    });
  }
  function m(l, u, f, c, d, p = g(d)) {
    const b = [...l];
    p.forEach((i, y) => {
      if (!c[y].arm || !i.swing && !i.bend) return;
      const w = i.swing ? Yt(b, i.shoulder, i.swing) : b, x = i.swing ? Yt(i.elbow, i.shoulder, i.swing) : i.elbow, A = i.bend ? Yt(w, x, i.bend) : w;
      l[0] += (w[0] - b[0] + (A[0] - w[0]) * c[y].forearm) * c[y].arm, l[1] += (w[1] - b[1] + (A[1] - w[1]) * c[y].forearm) * c[y].arm;
    });
  }
  return { weights: v, frame: g, apply: m };
}
const Ot = [
  { id: "angleX", label: "Face angle X", min: -30, max: 30, def: 0, group: "Head and body" },
  { id: "angleY", label: "Face angle Y", min: -30, max: 30, def: 0, group: "Head and body" },
  { id: "angleZ", label: "Face roll", min: -30, max: 30, def: 0, group: "Head and body" },
  { id: "bodyAngleX", label: "Body angle X", min: -10, max: 10, def: 0, group: "Head and body" },
  { id: "bodyAngleZ", label: "Body roll", min: -10, max: 10, def: 0, group: "Head and body" },
  { id: "breath", label: "Breath", min: 0, max: 1, def: 0, group: "Head and body" },
  { id: "eyeLOpen", label: "Left eye open", min: 0, max: 1.25, def: 1, group: "Eyes and brows" },
  { id: "eyeROpen", label: "Right eye open", min: 0, max: 1.25, def: 1, group: "Eyes and brows" },
  { id: "eyeSmile", label: "Eye smile", min: 0, max: 1, def: 0, group: "Eyes and brows" },
  { id: "gazeX", label: "Gaze X", min: -1, max: 1, def: 0, group: "Eyes and brows" },
  { id: "gazeY", label: "Gaze Y", min: -1, max: 1, def: 0, group: "Eyes and brows" },
  { id: "browY", label: "Brow Y", min: -1, max: 1, def: 0, group: "Eyes and brows" },
  { id: "browAngle", label: "Brow angle", min: -1, max: 1, def: 0, group: "Eyes and brows" },
  { id: "mouthOpen", label: "Mouth open", min: 0, max: 1, def: 0, group: "Mouth and cheeks" },
  { id: "mouthForm", label: "Mouth form (i to o)", min: -1, max: 1, def: 0, group: "Mouth and cheeks" },
  { id: "blush", label: "Blush", min: 0, max: 1, def: 0, group: "Mouth and cheeks" },
  { id: "armAngle", label: "Arm angle", min: -10, max: 10, def: 0, group: "Hand" },
  { id: "handAngle", label: "Wrist angle", min: -10, max: 10, def: 0, group: "Hand" },
  { id: "fingerTap", label: "Finger tap", min: 0, max: 1, def: 0, group: "Hand" },
  { id: "weightShift", label: "Weight shift", min: -1, max: 1, def: 0, group: "Legs" },
  ...["L", "R"].flatMap((e) => [
    { id: `armSwing${e}`, label: `Arm swing ${e}`, min: -1, max: 1, def: 0, group: "Arms" },
    { id: `elbowBend${e}`, label: `Elbow bend ${e}`, min: 0, max: 1, def: 0, group: "Arms" }
  ])
];
function Eo(e) {
  const t = { w: e.image.width, h: e.image.height }, n = (M, S, R) => R ? Math.exp(-(((M - R.cx) / R.rx) ** 2 + ((S - R.cy) / R.ry) ** 2)) : 0, o = 24, r = e.eyes;
  function s(M, S) {
    const R = Math.min(1, Math.max(0, S)) * (o - 1), Y = Math.min(Math.floor(R), o - 2), V = R - Y;
    return M[Y] + (M[Y + 1] - M[Y]) * V;
  }
  function a(M, S, R, Y) {
    S = Math.min(1, Math.max(0, S));
    const V = s(M.top, S), D = s(M.bot, S), X = 1 - R, ee = 4 * S * (1 - S), Q = s(M.bot, 0.5) - s(M.top, 0.5), ae = M.top[0] + (M.top[o - 1] - M.top[0]) * S - 0.3 * Q * ee, te = Math.max(V, D + 1 + (ae - D - 1) * Y);
    return [(te - V) * Math.max(X, -0.07), X > 0 ? (te - D) * X * Y : 0];
  }
  const h = [[-2, 1], [-1, 2], [0, 3], [1, 2], [2, 1]], v = 5;
  function g(M, S, R, Y) {
    let V = 0, D = 0;
    for (const [ae, te] of h) {
      const [re, ce] = a(M, (S + ae * v - M.x0) / (M.x1 - M.x0), R, Y);
      V += re * te / 9, D += ce * te / 9;
    }
    const X = Math.min(1, Math.max(0, (S - M.x0) / (M.x1 - M.x0))), ee = s(M.top, X), Q = s(M.bot, X);
    return { top: ee, bot: Q, b: 1 - R, lid: ee + V, bc: Q + D };
  }
  function m(M, S, R, Y, V, D) {
    const X = g(M, R, V, D);
    return S === "lash" ? X.lid - (X.top - Y) * (1 - 0.3 * Math.min(1, Math.max(0, X.b))) : S === "low" ? Y + (X.bc - X.bot) : S === "crease" ? Y + (X.lid - X.top) * 0.22 : Y;
  }
  function l(M, S, R) {
    const Y = Math.min(1, Math.max(0, 1 - S));
    return M === "low" ? 1 - Math.min(1, Y * R * 1.2) : M === "crease" ? 1 - 0.45 * Y : 1;
  }
  const u = e.mouth, f = e.cheeks, c = e.head, d = e.body, p = Mo(e.legs, d, c), b = Ao(e.arms, d, e.legs), i = (M, S, R) => {
    const Y = Math.min(1, Math.max(0, (R - M) / (S - M)));
    return Y * Y * (3 - 2 * Y);
  }, y = Zn(c) ?? (() => 1);
  function w(M, S) {
    return (1 - i(...c.weightBand, S)) * y(M, S);
  }
  function x(M, S) {
    return (1 - i(...c.turnBand, S)) * y(M, S);
  }
  const A = e.strands ?? [];
  function F(M, S, R) {
    let Y = 1 / 0, V = 0;
    const D = R.length - 1;
    for (let X = 0; X < D; X++) {
      const [ee, Q] = R[X], [ae, te] = R[X + 1], re = ae - ee, ce = te - Q, he = Math.min(1, Math.max(0, ((M - ee) * re + (S - Q) * ce) / (re * re + ce * ce))), _ = Math.hypot(M - ee - re * he, S - Q - ce * he);
      _ < Y && (Y = _, V = (X + he) / D);
    }
    return [Y, V];
  }
  function P(M, S, R) {
    if (R < 0.02) return [];
    const Y = [];
    let V = 0;
    A.forEach((X, ee) => {
      const [Q, ae] = F(M, S, X.nodes), te = Math.exp(-((Q / X.sigma) ** 2));
      te < 0.02 || (Y.push([ee, te, ae]), V += te);
    });
    const D = Math.max(1, V);
    return Y.map(([X, ee, Q]) => [X, R * ee / D * i(0.04, 0.55, Q), Q]);
  }
  function W(M, S, R = 1) {
    return {
      head: w(M, S),
      turn: x(M, S),
      strands: P(M, S, R),
      bunL: n(M, S, e.buns?.bunL),
      bunR: n(M, S, e.buns?.bunR),
      brow: n(M, S, e.face.brow) * (1 - i(...e.face.brow.band, S)),
      // chin below the mouth line drops a little when the mouth opens
      jaw: n(M, S, e.face.jaw) * i(...e.face.jaw.band, S),
      // per-feature depth for head turns (nose sticks out most, ears sit at the back)
      nose: n(M, S, e.face.nose),
      mouth: n(M, S, e.face.mouth),
      eyeA: n(M, S, e.face.eyeA),
      eyeB: n(M, S, e.face.eyeB),
      earR: n(M, S, e.face.earR),
      earL: n(M, S, e.face.earL),
      chest: n(M, S, d.chest),
      breath: 1 - i(...d.breathBand, S),
      shoulder: d.shoulders.reduce((Y, V) => Y + n(M, S, V), 0),
      ...p && { legs: p.weights(M, S) },
      ...b && { arms: b.weights(M, S) }
    };
  }
  function j(M, S, R, Y) {
    const V = (M - c.cx) / c.rx, D = (S - c.cy) / c.ry, X = 1 - V * V - D * D;
    if (X <= 0) return [0, 0];
    const ee = i(0, 0.84, X);
    return [R * c.shiftX * ee, -Y * c.shiftY * ee];
  }
  function Z(M, S, R, Y) {
    const V = Math.cos(Y), D = Math.sin(Y), X = M[0] - S, ee = M[1] - R;
    M[0] = S + X * V - ee * D, M[1] = R + X * D + ee * V;
  }
  function $(M, S, R, Y = S) {
    const V = j(M[0], M[1], R.angleX / 30, R.angleY / 30);
    M[0] += V[0] * Y, M[1] += V[1] * Y, !(S <= 0) && Z(M, c.pivotX, c.pivotY, -R.angleZ / 30 * c.maxRoll * S);
  }
  function H(M, S, R, Y = 0, V = 1, D = 0, X) {
    p && p.apply(M, M[0], S, X ?? p.weights(M[0], S), R);
    const ee = M[0], Q = M[1], ae = R.breath;
    M[1] -= ae * (5 * V + 4 * D), M[0] += (M[0] - d.chest.cx) * 0.012 * ae * Y;
    const te = d.hip;
    if (p || (M[0] += R.bodyAngleX / 10 * (te ? te.shift * (1 - i(...te.band, S)) : 7 + 9 * Y)), Z(M, d.pivotX, d.pivotY, -R.bodyAngleZ / 10 * d.maxRoll * (1 - i(...d.rollBand, S))), p) {
      const re = p.pin(S);
      M[0] = ee + (M[0] - ee) * re, M[1] = Q + (M[1] - Q) * re;
    }
  }
  let N, C;
  function L(M) {
    const S = p?.frame(M);
    N && N[0] === M.angleX && N[1] === M.angleY && N[2] === M.angleZ && N[3] === M.bodyAngleX && N[4] === M.bodyAngleZ && N[5] === M.breath && N[6] === M.armSwingL && N[7] === M.armSwingR && N[8] === M.elbowBendL && N[9] === M.elbowBendR && N[10] === S || (N = [
      M.angleX,
      M.angleY,
      M.angleZ,
      M.bodyAngleX,
      M.bodyAngleZ,
      M.breath,
      M.armSwingL,
      M.armSwingR,
      M.elbowBendL,
      M.elbowBendR,
      S
    ], C = b.frame(M, (R) => {
      const Y = [0.5, 0.5], V = W(R[0], R[1], 0);
      return Y[0] = R[0], Y[1] = R[1], $(Y, V.head, M, V.turn), H(Y, R[1], M, V.chest, V.breath, V.shoulder, V.legs), Y;
    }));
  }
  function E(M, S, R, Y, V, D) {
    const X = D;
    if (X[0] = M, X[1] = S, p && !p.pin(S)) return X;
    const ee = V.gain;
    for (const [te, re, ce] of R.strands) {
      const he = V.strands?.[te];
      if (!he) continue;
      const _ = ce * 3, I = Math.min(2, Math.floor(_)), ie = _ - I;
      X[0] += (he[I][0] + (he[I + 1][0] - he[I][0]) * ie) * re * ee, X[1] += (he[I][1] + (he[I + 1][1] - he[I][1]) * ie) * re * ee;
    }
    if (X[0] += (V.bunL[0] * R.bunL + V.bunR[0] * R.bunR) * ee, X[1] += (V.bunL[1] * R.bunL + V.bunR[1] * R.bunR) * ee, X[1] -= Y.browY * 7 * R.brow, R.brow > 0.01) {
      const te = Y.browAngle * 0.12 * R.brow;
      X[1] += (M - e.face.brow.cx) * Math.sin(te);
    }
    X[1] += Y.mouthOpen * 3.5 * R.jaw;
    const Q = Y.angleX / 30, ae = Y.angleY / 30;
    return X[0] += Q * (8 * R.nose + 5 * R.mouth) + (M - e.face.eyeA.cx) * 0.12 * Q * R.eyeA - (M - e.face.eyeB.cx) * 0.12 * Q * R.eyeB - Q * 9 * R.earR + Q * 4 * R.earL - Q * 10 * (R.bunL + R.bunR), X[1] -= ae * (6 * R.nose + 3 * R.mouth), X[1] += (S - e.face.eyeA.cy) * -0.06 * Math.abs(ae) * R.eyeA + (S - e.face.eyeB.cy) * -0.06 * Math.abs(ae) * R.eyeB, $(X, R.head, Y, R.turn), H(X, S, Y, R.chest, R.breath, R.shoulder, R.legs), b && R.arms.some((te) => te.arm > 0) && (L(Y), b.apply(X, M, S, R.arms, Y, C)), X;
  }
  const k = e.hand, O = k?.elbow ?? [0, 0], U = k?.wrist ?? [0, 0], B = k?.knuckle ?? [0, 0], T = k?.contact ?? [0, 0], q = k?.forearmShare ?? 0;
  function J(M, S) {
    return k ? {
      arm: 1 - i(...k.armBand, S),
      wrist: 1 - i(...k.wristBand, S),
      hand: 1 - i(...k.handBand, S),
      finger: i(...k.fingerXBand, M) * (1 - i(...k.fingerYBand, S)),
      pinBottom: i(...k.pinBand, S)
    } : { arm: 0, wrist: 0, hand: 0, finger: 0, pinBottom: 0 };
  }
  const K = (M, S, R, Y) => {
    const V = M[0] - S[0], D = M[1] - S[1];
    return [S[0] + V * R - D * Y, S[1] + V * Y + D * R];
  }, G = (M) => Math.atan2(M[1], M[0]);
  function ne(M) {
    const S = [...T];
    $(S, w(...T), M, x(...T)), H(S, T[1], M, 0, 1, 0);
    const R = [...O];
    H(R, O[1], M, 0, 0, 0);
    const V = (G([S[0] - R[0], S[1] - R[1]]) - G([T[0] - O[0], T[1] - O[1]])) * q, D = Math.cos(V), X = Math.sin(V), ee = (ce) => {
      const he = K(ce, O, D, X);
      return [he[0] + R[0] - O[0], he[1] + R[1] - O[1]];
    }, Q = ee(U), ae = ee(T), te = G([S[0] - Q[0], S[1] - Q[1]]) - G([ae[0] - Q[0], ae[1] - Q[1]]), re = Math.min(1.03, Math.max(0.97, Math.hypot(S[0] - Q[0], S[1] - Q[1]) / Math.hypot(ae[0] - Q[0], ae[1] - Q[1])));
    return { tr: ee, w: Q, b: te, k: re };
  }
  function se(M, S, R, Y, V, D) {
    let X = [M, S];
    X = K(X, B, Math.cos(Y.fingerTap * 0.07 * R.finger), Math.sin(Y.fingerTap * 0.07 * R.finger));
    const ee = -Y.handAngle / 10 * 0.045 * R.wrist, Q = -Y.armAngle / 10 * 0.015 * R.arm;
    X = K(X, U, Math.cos(ee), Math.sin(ee)), X = K(X, O, Math.cos(Q), Math.sin(Q)), X = V.tr(X);
    const ae = V.b * R.hand, te = 1 + (V.k - 1) * R.hand;
    return X = K(X, V.w, Math.cos(ae) * te, Math.sin(ae) * te), X[1] += (S - X[1]) * R.pinBottom, D[0] = X[0], D[1] = X[1], D;
  }
  const z = e.accessories ?? [];
  function oe(M, S, R, Y) {
    const V = W(M.pivot[0], M.pivot[1]);
    return E(M.pivot[0], M.pivot[1], V, S, R, Y);
  }
  return { legs: p, stepBody: (M, S) => p?.step(M, S), IMG: t, EYES: r, MOUTH: u, CHEEKS: f, STRANDS: A, TASSELS: z, headWeight: w, turnWeight: x, baseWeights: W, deformBase: E, applyHead: $, applyBody: H, handWeights: J, handFrame: ne, deformHand: se, eyePartY: m, eyePartAlpha: l, tasselAnchor: oe };
}
function So(e, t, n, o = !1) {
  const r = o ? Math.max(t, n) * 2 : 1, s = new Float32Array(e.length), a = Math.SQRT2;
  for (let h = 0; h < n; h++) for (let v = 0; v < t; v++) {
    const g = h * t + v;
    e[g] <= 3 || (s[g] = Math.min(
      v ? s[g - 1] + 1 : r,
      h ? s[g - t] + 1 : r,
      v && h ? s[g - t - 1] + a : r,
      h && v + 1 < t ? s[g - t + 1] + a : r
    ));
  }
  for (let h = n - 1; h >= 0; h--) for (let v = t - 1; v >= 0; v--) {
    const g = h * t + v;
    !e[g] || e[g] <= 3 || (s[g] = Math.min(
      s[g],
      v + 1 < t ? s[g + 1] + 1 : r,
      h + 1 < n ? s[g + t] + 1 : r,
      v && h + 1 < n ? s[g + t - 1] + a : r,
      v + 1 < t && h + 1 < n ? s[g + t + 1] + a : r
    ));
  }
  return s;
}
function zt(e, t, n) {
  return Math.exp(-(((e - n.cx) / n.rx) ** 2 + ((t - n.cy) / n.ry) ** 2));
}
function Oo(e, t, n) {
  const o = ((e - n.head.cx) / n.head.rx) ** 2 + ((t - n.head.cy) / n.head.ry) ** 2;
  let r = n.head.rx * 0.8 * Math.sqrt(Math.max(0, 1 - o)) + n.body.chest.rx * 0.23 * zt(e, t, n.body.chest);
  r += n.face.nose.rx * 0.2 * zt(e, t, n.face.nose);
  for (const [s, a] of n.cheeks) r += n.head.rx * 0.012 * zt(e, t, { cx: s, cy: a, rx: n.head.rx * 0.3, ry: n.head.ry * 0.16 });
  return r;
}
function jt(e, t, n, o) {
  const r = new Float32Array(e.length), s = new Float32Array(e.length), a = (h, v, g, m, l, u) => {
    for (let f = 0; f < m; f++) {
      const c = f * u;
      let d = 0, p = 0;
      for (let b = 0; b < Math.min(o, g - 1) + 1; b++)
        d += h[c + b * l], p++;
      for (let b = 0; b < g; b++) {
        v[c + b * l] = d / p;
        const i = b + o + 1, y = b - o;
        i < g && (d += h[c + i * l], p++), y >= 0 && (d -= h[c + y * l], p--);
      }
    }
  };
  return a(e, r, t, n, 1, t), a(r, s, n, t, t, 1), s;
}
function To(e, t, n, o) {
  const r = jt(e, n, o, 1), s = jt(e, n, o, 6), a = new Float32Array(e.length);
  for (let g = 0; g < a.length; g++) a[g] = t[g] > 128 ? r[g] - s[g] : 0;
  const h = new Float32Array(e.length * 2), v = (g, m) => a[Math.max(0, Math.min(o - 1, m)) * n + Math.max(0, Math.min(n - 1, g))];
  for (let g = 0; g < o; g++) for (let m = 0; m < n; m++) {
    const l = g * n + m;
    t[l] <= 128 || (h[2 * l] = Math.max(-1, Math.min(1, -(v(m + 1, g) - v(m - 1, g)) * 4)), h[2 * l + 1] = Math.max(-1, Math.min(1, -(v(m, g + 1) - v(m, g - 1)) * 4)));
  }
  return h;
}
function ko(e, t, n, o, r, s = !0, a) {
  const h = !!r && o[0] === 0 && o[1] === 0 && o[2] === r.image.width && o[3] === r.image.height, v = So(e, t, n, h), g = new Float32Array(e.length), m = o[2] / t, l = o[3] / n, u = Math.min(m, l), f = Math.min(o[2], o[3]) * 0.08;
  for (let i = 0; i < n; i++) for (let y = 0; y < t; y++) {
    const w = i * t + y;
    g[w] = (s ? Math.sqrt(v[w] * u * f) * 0.55 : 0) + (r ? Oo(o[0] + (y + 0.5) * m, o[1] + (i + 0.5) * l, r) : 0);
  }
  const c = Math.max(1, Math.round(Math.min(t, n) * 0.02));
  g.set(jt(jt(g, t, n, c), t, n, c));
  const d = a ? To(a, e, t, n) : null, p = new Uint8Array(t * n * 4), b = (i, y) => g[Math.max(0, Math.min(n - 1, y)) * t + Math.max(0, Math.min(t - 1, i))];
  for (let i = 0; i < n; i++) for (let y = 0; y < t; y++) {
    const w = -(b(y + 2, i) - b(y - 2, i)) / (4 * m), x = -(b(y, i + 2) - b(y, i - 2)) / (4 * l), A = Math.hypot(w, x, 1), F = (i * t + y) * 4, P = i * t + y;
    p[F] = Math.round((w / A * 0.5 + 0.5) * 255), p[F + 1] = Math.round((x / A * 0.5 + 0.5) * 255), p[F + 2] = Math.round(((d?.[2 * P] ?? 0) * 0.5 + 0.5) * 255), p[F + 3] = Math.round(((d?.[2 * P + 1] ?? 0) * 0.5 + 0.5) * 255);
  }
  return p;
}
const Mn = /* @__PURE__ */ new WeakMap();
function Ro(e, t, n, o) {
  const r = JSON.stringify([t, n.head, n.body.chest, n.face.nose, n.cheeks, o]), s = Mn.get(e);
  if (s?.key === r) return { ...s, computed: !1, ms: 0 };
  const a = performance.now(), h = Math.min(1, 512 / Math.max(e.width, e.height)), v = Math.max(1, Math.round(e.width * h)), g = Math.max(1, Math.round(e.height * h)), m = document.createElement("canvas");
  m.width = v, m.height = g;
  const l = m.getContext("2d", { willReadFrequently: !0 });
  l.drawImage(e, 0, 0, v, g);
  const u = l.getImageData(0, 0, v, g).data, f = new Uint8Array(v * g), c = new Float32Array(v * g);
  for (let p = 0; p < f.length; p++)
    f[p] = u[4 * p + 3], c[p] = (0.2126 * u[4 * p] + 0.7152 * u[4 * p + 1] + 0.0722 * u[4 * p + 2]) / 255;
  const d = { key: r, data: ko(f, v, g, t, n, o, o ? c : void 0), width: v, height: g };
  return Mn.set(e, d), { ...d, computed: !0, ms: performance.now() - a };
}
const ct = Object.freeze({
  enabled: !1,
  x: 0.2,
  y: 0.2,
  z: 0.45,
  color: 16777215,
  strength: 0.8,
  intensity: 0.8,
  ambient: 0.4,
  mode: "soft",
  shadow: !1,
  reach: 1.2,
  ambientColor: 15659256,
  softness: 0.45,
  specular: 0.12,
  rim: 0.3,
  detail: 0.4
}), An = {
  x: [0, 1],
  y: [0, 1],
  z: [0.1, 2],
  color: [0, 16777215],
  strength: [0, 1],
  intensity: [0, 2],
  ambient: [0, 1],
  reach: [0.2, 3],
  ambientColor: [0, 16777215],
  softness: [0, 1],
  specular: [0, 1],
  rim: [0, 1],
  detail: [0, 1]
}, Lo = /* @__PURE__ */ new Set(["color", "ambientColor"]);
function _o(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e;
  if (Object.keys(t).length !== Object.keys(ct).length || Object.keys(t).some((o) => !(o in ct)) || ![!0, !1].includes(t.enabled) || ![!0, !1].includes(t.shadow) || !["soft", "cel"].includes(t.mode)) return null;
  const n = { ...ct, enabled: t.enabled, shadow: t.shadow, mode: t.mode };
  for (const o of Object.keys(An)) {
    const r = t[o], [s, a] = An[o];
    if (typeof r != "number" || !Number.isFinite(r) || Lo.has(o) && !Number.isInteger(r)) return null;
    n[o] = Math.max(s, Math.min(a, r));
  }
  return n;
}
function ns(e) {
  return `#${e.toString(16).padStart(6, "0")}`;
}
const Tt = -0.1, Fo = 0.9, jo = 1, $o = 1.06;
function Uo(e, t) {
  return [(0.5 - e) * 0.12, (0.5 - t) * 0.12];
}
function Bo(e, t, n, o) {
  const r = e * Math.PI / 180, s = t * Math.PI / 180, a = -n / 30 * o, h = Math.cos(r), v = Math.sin(r), g = Math.cos(s), m = Math.sin(s), l = Math.cos(a), u = Math.sin(a);
  return [
    l * h,
    u * h,
    -v,
    l * v * m - u * g,
    u * v * m + l * g,
    h * m,
    l * v * g + u * m,
    u * v * g - l * m,
    h * g
  ];
}
class Io {
  constructor(t, n) {
    this.gl = t, this.program = n(t, `#version 300 es
      out vec2 vUv;
      void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); vUv = p; gl_Position = vec4(p * 2.0 - 1.0, 0, 1); }`, `#version 300 es
      precision highp float; in vec2 vUv; out vec4 o;
      uniform sampler2D uTex; uniform vec2 uStep; uniform vec2 uShift; uniform int uPass;
      float alphaAt(vec2 p) { if (any(lessThan(p, vec2(0))) || any(greaterThan(p, vec2(1)))) return 0.0; return texture(uTex, p).a; }
      void main() {
        if (uPass == 2) { o = texture(uTex, vUv); return; }
        vec2 p = vUv - uShift;
        float a = alphaAt(p) * 0.227027;
        a += (alphaAt(p + uStep * 1.384615) + alphaAt(p - uStep * 1.384615)) * 0.316216;
        a += (alphaAt(p + uStep * 3.230769) + alphaAt(p - uStep * 3.230769)) * 0.070270;
        o = uPass == 0 ? vec4(0, 0, 0, a) : vec4(vec3(0.035, 0.045, 0.065) * a * 0.28, a * 0.28);
      }`), this.vao = t.createVertexArray(), this.targets = [];
  }
  target(t, n) {
    const o = this.gl, r = o.createTexture(), s = o.createFramebuffer();
    if (o.bindTexture(o.TEXTURE_2D, r), o.texImage2D(o.TEXTURE_2D, 0, o.RGBA, t, n, 0, o.RGBA, o.UNSIGNED_BYTE, null), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MIN_FILTER, o.LINEAR), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MAG_FILTER, o.LINEAR), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_WRAP_S, o.CLAMP_TO_EDGE), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_WRAP_T, o.CLAMP_TO_EDGE), o.bindFramebuffer(o.FRAMEBUFFER, s), o.framebufferTexture2D(o.FRAMEBUFFER, o.COLOR_ATTACHMENT0, o.TEXTURE_2D, r, 0), o.checkFramebufferStatus(o.FRAMEBUFFER) !== o.FRAMEBUFFER_COMPLETE) throw new Error("Shadow framebuffer unavailable");
    return { texture: r, framebuffer: s };
  }
  begin(t, n) {
    const o = this.gl;
    (this.width !== t || this.height !== n) && (this.clearTargets(), this.width = t, this.height = n, this.targets = [this.target(t, n), this.target(Math.ceil(t / 2), Math.ceil(n / 2))]), o.bindFramebuffer(o.FRAMEBUFFER, this.targets[0].framebuffer), o.viewport(0, 0, t, n), o.clearColor(0, 0, 0, 0), o.clear(o.COLOR_BUFFER_BIT);
  }
  composite(t) {
    const n = this.gl, { prog: o, u: r } = this.program, s = this.width, a = this.height;
    n.useProgram(o), n.bindVertexArray(this.vao), n.activeTexture(n.TEXTURE0), n.uniform1i(r.uTex, 0), n.disable(n.BLEND), n.bindFramebuffer(n.FRAMEBUFFER, this.targets[1].framebuffer), n.viewport(0, 0, Math.ceil(s / 2), Math.ceil(a / 2)), n.bindTexture(n.TEXTURE_2D, this.targets[0].texture), n.uniform1i(r.uPass, 0), n.uniform2f(r.uShift, 0, 0), n.uniform2f(r.uStep, 3 / s, 0), n.drawArrays(n.TRIANGLES, 0, 3), n.bindFramebuffer(n.FRAMEBUFFER, null), n.viewport(0, 0, s, a), n.clearColor(0, 0, 0, 0), n.clear(n.COLOR_BUFFER_BIT), n.enable(n.BLEND), n.bindTexture(n.TEXTURE_2D, this.targets[1].texture);
    const h = Uo(t.x, t.y);
    n.uniform1i(r.uPass, 1), n.uniform2f(r.uShift, h[0], -h[1]), n.uniform2f(r.uStep, 0, 3 / a), n.drawArrays(n.TRIANGLES, 0, 3), n.bindTexture(n.TEXTURE_2D, this.targets[0].texture), n.uniform1i(r.uPass, 2), n.drawArrays(n.TRIANGLES, 0, 3), n.bindVertexArray(null);
  }
  clearTargets() {
    for (const t of this.targets)
      this.gl.deleteTexture(t.texture), this.gl.deleteFramebuffer(t.framebuffer);
    this.targets = [];
  }
  destroy() {
    this.clearTargets(), this.gl.deleteProgram(this.program.prog), this.gl.deleteVertexArray(this.vao);
  }
}
function En(e) {
  if (e == null) return null;
  if (typeof e != "object") throw new Error("viewport must be an object with scale, x and y, or null");
  const { scale: t, x: n, y: o } = (
    /** @type {Record<string, unknown>} */
    e
  );
  if (typeof t != "number" || !Number.isFinite(t) || t <= 0) throw new Error("viewport.scale must be a positive finite number");
  if (typeof n != "number" || !Number.isFinite(n) || typeof o != "number" || !Number.isFinite(o)) throw new Error("viewport.x and viewport.y must be finite numbers");
  return { scale: t, x: n, y: o };
}
function No(e, t, n, o, r, s, a) {
  if (a) {
    const m = n > 0 ? e / n : 1, l = a.scale * m;
    return { s: l, ox: -a.x * l, oy: -a.y * l };
  }
  const h = (s === "cover" ? Math.max : Math.min)(e / (o.w * (1 + 2 * r.side)), t / (o.h * (1 + r.top))), v = (e - o.w * h) / 2, g = (t - o.h * h) / (s === "cover" ? 2 : 1);
  return { s: h, ox: v, oy: g };
}
function Yo(e, t) {
  const { IMG: n, EYES: o, MOUTH: r, CHEEKS: s } = e, a = `#version 300 es
  in vec2 aPos; in vec2 aUv;
  uniform vec2 uScale; uniform vec2 uOffset;
  out vec2 vUv;
  void main() { vUv = aUv; gl_Position = vec4(aPos * uScale + uOffset, 0.0, 1.0); }`, h = `#version 300 es
  precision highp float;
  in vec2 vUv; out vec4 outColor;
  uniform sampler2D uTex;
  uniform vec4 uRect;        // layer rect in source px
  uniform int uFace;
  uniform float uAlpha;
  uniform vec4 uEyeBox[2];   // x0, x1, -, -
  uniform float uEyeTop[48]; // 2 eyes x EYE_N samples
  uniform float uEyeBot[48];
  uniform vec4 uEyeState[2]; // open, smile, ballX(px), ballY(px)
  uniform vec4 uMouth;       // cx, cy, angle, halfLen
  uniform vec4 uMouthState;  // open, form, bow, -
  uniform vec4 uCheeks;      // x0, y0, x1, y1
  uniform float uCheek;

  const int EYE_N = 24;
  float crv(int e, bool top, float u) {
    float f = clamp(u, 0.0, 1.0) * float(EYE_N - 1);
    int i = min(int(floor(f)), EYE_N - 2);
    float t = f - float(i);
    int k = e * EYE_N + i;
    return top ? mix(uEyeTop[k], uEyeTop[k + 1], t) : mix(uEyeBot[k], uEyeBot[k + 1], t);
  }

  // Upper lid line and lower lid line of eye e at column u, for the current open/smile state.
  // Must match eyeLids() in rig.js, which moves the lash meshes to the same lines.
  // Must match eyeLidsRaw() / eyeLids() in rig.js.
  vec2 eyeLidsRaw(int e, float u) {
    u = clamp(u, 0.0, 1.0);
    vec4 st = uEyeState[e];
    float top = crv(e, true, u), bot = crv(e, false, u);
    float b = 1.0 - st.x, smile = st.y, hump = 4.0 * u * (1.0 - u);
    float H = crv(e, false, 0.5) - crv(e, true, 0.5);
    float arc = mix(uEyeTop[e * EYE_N], uEyeTop[e * EYE_N + EYE_N - 1], u) - 0.3 * H * hump;
    float closed = max(top, bot + 1.0 + (arc - bot - 1.0) * smile);
    return vec2((closed - top) * max(b, -0.07), b > 0.0 ? (closed - bot) * b * smile : 0.0);
  }

  vec2 eyeLids(int e, float u, float top, float bot) {
    vec4 box = uEyeBox[e];
    float du = 5.0 / (box.y - box.x);
    vec2 raw = eyeLidsRaw(e, u);
    vec2 d = (eyeLidsRaw(e, u - 2.0 * du) + 2.0 * eyeLidsRaw(e, u - du) + 3.0 * raw
            + 2.0 * eyeLidsRaw(e, u + du) + eyeLidsRaw(e, u + 2.0 * du)) / 9.0;
    // for hiding the ball take whichever closes more: the smoothed lash can sit a little
    // above the raw lid near the corners, and the gap must show lid skin, not eye white
    return vec2(top + max(d.x, raw.x), bot + min(d.y, raw.y));
  }

  vec4 texAt(vec2 p) { return texture(uTex, (p - uRect.xy) / uRect.zw); }

  // Half-eye sprites share the open eye's rig curves. Use the middle of that
  // opening for gaze, tapering travel near the painted lids and corners.
  vec2 halfEyeUv(int e, vec2 p) {
    vec2 gaze = uEyeState[e].zw;
    vec2 box = uEyeBox[e].xy;
    float span = box.y - box.x;
    float u = (p.x - box.x) / span;
    if (all(equal(gaze, vec2(0.0))) || u <= 0.0 || u >= 1.0) return vUv;
    float top = crv(e, true, u), bottom = crv(e, false, u);
    float height = bottom - top;
    if (height < 2.0) return vUv;
    float v = (p.y - top) / height;
    float w = smoothstep(0.18, 0.34, v) * (1.0 - smoothstep(0.70, 0.85, v))
            * smoothstep(0.0, 0.23, min(u, 1.0 - u));
    if (w == 0.0) return vUv;
    float x = p.x - clamp(gaze.x * 0.8, -0.08 * span, 0.08 * span) * w;
    float sourceU = (x - box.x) / span;
    float dy = clamp(gaze.y / height, -0.05, 0.05) * w;
    float y = mix(crv(e, true, sourceU), crv(e, false, sourceU), v - dy);
    return (vec2(x, y) - uRect.xy) / uRect.zw;
  }

  // Eye white + iris layer: shown only between the lids (the lids cover it, it never squashes);
  // the iris slides inside the opening for the gaze.
  vec4 eyeBall(int e, vec2 p) {
    vec4 box = uEyeBox[e]; vec4 st = uEyeState[e];
    float u = clamp((p.x - box.x) / (box.y - box.x), 0.0, 1.0);
    float top = crv(e, true, u), bot = crv(e, false, u);
    vec2 lids = eyeLids(e, u, top, bot);
    float v = clamp((p.y - top) / max(bot - top, 1.0), 0.0, 1.0);
    float w = sqrt(4.0 * u * (1.0 - u)) * sqrt(4.0 * v * (1.0 - v));
    vec4 c = texAt(p - vec2(st.z, st.w) * w);
      // the lash covers ~2px of the ball's upper edge, so the cut can sit under it (no seam)
    return c * smoothstep(lids.x - 1.0, lids.x + 0.5, p.y) * (1.0 - smoothstep(lids.y - 0.9, lids.y + 0.6, p.y));
  }

  vec4 mouth(vec2 p, vec4 base) {
    float open = uMouthState.x;
    if (open < 0.01) return base;
    vec2 d = vec2(cos(uMouth.z), sin(uMouth.z)), n = vec2(-d.y, d.x);
    vec2 r = p - uMouth.xy;
    float s = dot(r, d) / uMouth.w, t = dot(r, n);
    float form = uMouthState.y;                       // -1 wide "i" .. +1 round "o"
    float wf = mix(0.78, 0.46, clamp(form * 0.5 + 0.5, 0.0, 1.0));
    float k = 1.0 - (s / wf) * (s / wf);
    if (k <= 0.0) return base;
    float line = uMouthState.z * (1.0 - s * s);
    float hk = pow(k, mix(0.55, 0.85, clamp(form, 0.0, 1.0)));
    float H = mix(20.0, 26.0, clamp(form, 0.0, 1.0));
    float up = line - 0.6 - open * 2.5 * hk;
    float lo = line + open * H * hk;
    float cov = smoothstep(-0.7, 0.7, t - up) * smoothstep(-0.7, 0.7, lo - t);
    if (cov <= 0.0) return base;
    float tv = clamp((t - up) / max(lo - up, 1.0), 0.0, 1.0);
    vec3 col = mix(vec3(0.24, 0.05, 0.08), vec3(0.48, 0.15, 0.19), tv);
    float tongue = smoothstep(0.5, 0.78, tv) * (1.0 - smoothstep(0.45, 0.8, abs(s) / wf));
    col = mix(col, vec3(0.86, 0.44, 0.47), tongue * 0.9);
    float teeth = (1.0 - smoothstep(0.12, 0.22, tv)) * smoothstep(0.25, 0.45, open) * (1.0 - smoothstep(0.55, 0.85, abs(s) / wf));
    col = mix(col, vec3(0.99, 0.96, 0.94), teeth);
    float rim = 1.0 - smoothstep(0.6, 1.8, lo - t);
    col = mix(col, vec3(0.36, 0.09, 0.11), rim * 0.85);
    return vec4(mix(base.rgb, col, cov), 1.0);
  }

  void main() {
    vec2 p = uRect.xy + vUv * uRect.zw;
    vec2 materialUv = vUv;
    vec4 c;
    if (uFace == 1) {
      c = mouth(p, texAt(p));
      float blush = exp(-dot((p - uCheeks.xy) / vec2(48.0, 22.0), (p - uCheeks.xy) / vec2(48.0, 22.0)))
                  + exp(-dot((p - uCheeks.zw) / vec2(40.0, 20.0), (p - uCheeks.zw) / vec2(40.0, 20.0)));
      c.rgb = mix(c.rgb, c.rgb * vec3(1.0, 0.62, 0.64) , clamp(blush * uCheek * 0.55, 0.0, 1.0) * c.a);
    } else if (uFace >= 4) {
      materialUv = halfEyeUv(uFace - 4, p);
      c = texture(uTex, materialUv);
    } else if (uFace >= 2) {
      c = eyeBall(uFace - 2, p);
    } else {
      c = texAt(p);
    }
    outColor = c * uAlpha;
  }`, v = a.replace("out vec2 vUv;", "in float aHeadWeight; out float vHeadWeight; out vec2 vScreen; out vec2 vUv;").replace("vUv = aUv;", "vHeadWeight = aHeadWeight; vScreen = vec2((aPos.x * uScale.x + uOffset.x + 1.0) * 0.5, (1.0 - aPos.y * uScale.y - uOffset.y) * 0.5); vUv = aUv;"), g = h.replace("uniform sampler2D uTex;", `uniform sampler2D uTex;
    uniform sampler2D uNormal; in float vHeadWeight; in vec2 vScreen;
    uniform mat3 uHeadRotation; uniform vec3 uLight; uniform vec3 uLightColor; uniform vec3 uAmbientColor;
    uniform vec4 uLighting; uniform vec4 uSurface; uniform float uAspect; uniform int uCel;`).replace("outColor = c * uAlpha;", `
      // RG hold the smooth surface normal, BA the painting's relief (see lighting/normals.ts).
      vec4 encoded = texture(uNormal, materialUv);
      vec2 base = encoded.rg * 2.0 - 1.0;
      vec3 n = vec3(base, sqrt(max(0.0, 1.0 - dot(base, base))));
      n = normalize(n + vec3((encoded.ba * 2.0 - 1.0) * uSurface.w * ${Fo.toFixed(3)}, 0.0));
      n = normalize(mix(n, uHeadRotation * n, vHeadWeight));
      vec2 toLight = (uLight.xy - vScreen) * vec2(uAspect, 1.0);
      vec3 light = normalize(vec3(toLight, uLight.z));
      float ndl = dot(n, light);
      float diffuse;
      if (uCel == 1) {
        float w = 0.01 + uSurface.x * 0.08;
        diffuse = 0.2 + 0.45 * smoothstep(${Tt.toFixed(3)} - w, ${Tt.toFixed(3)} + w, ndl) + 0.35 * smoothstep(0.55 - w, 0.55 + w, ndl);
      } else {
        float s = 0.05 + uSurface.x * 0.5;
        diffuse = smoothstep(${Tt.toFixed(3)} - s, ${Tt.toFixed(3)} + s, ndl) * (0.35 + 0.65 * max(0.0, ndl));
      }
      float reach = dot(toLight, toLight) / (uLighting.w * uLighting.w);
      float attenuation = 1.0 / (1.0 + reach);
      vec3 radiance = uLightColor * uLighting.y * attenuation;
      // A light close to the surface may brighten a little, but must not bleach painted colours.
      vec3 irradiance = min(uAmbientColor * uLighting.z + radiance * diffuse, vec3(${$o.toFixed(3)}));
      // Painted shadows are deeper versions of the base colour, not grey: multiply by the colour
      // itself as the surface turns away from the light.
      vec3 albedo = c.rgb / max(c.a, 1e-4);
      float dark = 1.0 - clamp(dot(irradiance, vec3(0.3333)), 0.0, 1.0);
      vec3 shaded = c.rgb * mix(vec3(1.0), albedo, dark * ${jo.toFixed(3)}) * irradiance;
      float specular = pow(max(dot(n, normalize(light + vec3(0.0, 0.0, 1.0))), 0.0), 60.0) * uSurface.y;
      if (uCel == 1) specular = smoothstep(0.3, 0.35, specular) * uSurface.y;
      vec2 side = length(n.xy) > 0.001 ? normalize(n.xy) : vec2(0.0);
      float rim = pow(1.0 - max(n.z, 0.0), 4.0) * smoothstep(-0.2, 0.7, dot(side, normalize(toLight + vec2(1e-4)))) * uSurface.z;
      shaded += radiance * (specular * max(0.0, ndl) + rim) * c.a;
      // Strength blends between the original painting and the relit result; alpha is unchanged.
      c.rgb = clamp(mix(c.rgb, shaded, uLighting.x), vec3(0.0), vec3(c.a));
      outColor = c * uAlpha;`), m = `#version 300 es
  in vec2 aPos; uniform vec2 uScale; uniform vec2 uOffset;
  void main() { gl_Position = vec4(aPos * uScale + uOffset, 0.0, 1.0); gl_PointSize = 7.0; }`, l = `#version 300 es
  precision mediump float; uniform vec4 uColor; out vec4 o; void main() { o = uColor; }`;
  function u(p, b, i) {
    const y = p.createProgram();
    for (const [A, F] of [[p.VERTEX_SHADER, b], [p.FRAGMENT_SHADER, i]]) {
      const P = p.createShader(A);
      if (p.shaderSource(P, F), p.compileShader(P), !p.getShaderParameter(P, p.COMPILE_STATUS)) {
        const W = A === p.VERTEX_SHADER ? "VERTEX" : "FRAGMENT";
        throw new Error(W + " SHADER FAILED: " + (p.getShaderInfoLog(P) || "sin información del compilador") + `
SOURCE:
` + F);
      }
      p.attachShader(y, P), p.deleteShader(P);
    }
    if (p.bindAttribLocation(y, 0, "aPos"), p.bindAttribLocation(y, 1, "aUv"), p.bindAttribLocation(y, 2, "aHeadWeight"), p.linkProgram(y), !p.getProgramParameter(y, p.LINK_STATUS))
      throw new Error("PROGRAM LINK FAILED: " + p.getProgramInfoLog(y));
    const w = {}, x = p.getProgramParameter(y, p.ACTIVE_UNIFORMS);
    for (let A = 0; A < x; A++) {
      const F = p.getActiveUniform(y, A).name.replace("[0]", "");
      w[F] = p.getUniformLocation(y, F);
    }
    return { prog: y, u: w };
  }
  function f(p, b, i, y) {
    const w = [p];
    let x = p;
    for (; x < p + b - 0.5; ) {
      const A = y && x >= y.from && x < y.to ? y.cell : i;
      x = Math.min(p + b, x + A), w.push(x);
    }
    return w;
  }
  function c(p, b, i, y, w = null) {
    const [x, A, F, P] = p, W = f(x, F, b, w && { from: w.x0, to: w.x1, cell: w.cell }), j = f(A, P, b, w && { from: w.y0, to: w.y1, cell: w.cell }), Z = W.length - 1, $ = j.length - 1, H = (Z + 1) * ($ + 1), N = new Float32Array(H * 2), C = new Float32Array(H * 2);
    for (let U = 0; U <= $; U++) for (let B = 0; B <= Z; B++) {
      const T = U * (Z + 1) + B;
      N[T * 2] = W[B], N[T * 2 + 1] = j[U], C[T * 2] = (W[B] - x) / F, C[T * 2 + 1] = (j[U] - A) / P;
    }
    const L = [], E = [], k = i.length / y, O = y === 1 ? 0 : 1;
    for (let U = 0; U < $; U++) for (let B = 0; B < Z; B++) {
      const T = Math.floor(W[B] - x) * O - 2, q = Math.ceil(W[B + 1] - x) * O + 2, J = Math.floor(j[U] - A) * O - 2, K = Math.ceil(j[U + 1] - A) * O + 2;
      let G = !1;
      for (let M = Math.max(0, J); M < Math.min(k, K) && !G; M += 1)
        for (let S = Math.max(0, T); S < Math.min(y, q); S += 1)
          if (i[M * y + S] > 3) {
            G = !0;
            break;
          }
      if (!G) continue;
      const ne = U * (Z + 1) + B, se = ne + 1, z = ne + Z + 1, oe = z + 1;
      L.push(ne, se, z, se, oe, z), E.push(ne, se, ne, z, se, z), B === Z - 1 && E.push(se, oe), U === $ - 1 && E.push(z, oe);
    }
    return { rect: p, cols: Z, rows: $, rest: N, uv: C, pos: new Float32Array(N), tris: new Uint32Array(L), lines: new Uint32Array(E) };
  }
  class d {
    // padTop / padSide: margin around the image, as a share of its height / width. A negative
    // padTop pushes the top of the image above the canvas (hides a cut-off top edge).
    // viewport: { scale, x, y } shows that part of the source image instead (see view.js).
    /**
     * @param {HTMLCanvasElement} canvas
     * @param {{ padTop?: number, padSide?: number, fit?: 'contain' | 'cover', viewport?: import('./view.js').Viewport | null }} [options]
     */
    constructor(b, { padTop: i = 0, padSide: y = 0, fit: w = "contain", viewport: x = null } = {}) {
      this.pad = { top: i, side: y }, this.fit = w, this.viewport = En(x);
      const A = b.getContext("webgl2", { premultipliedAlpha: !0, antialias: !0, alpha: !0, preserveDrawingBuffer: !0 });
      if (!A) throw new Error("WebGL2 is not available");
      this.gl = A, this.canvas = b, this.main = u(A, a, h), this.line = u(A, m, l), this.layers = [], this.lighting = ct, this.lightingStats = { normalMs: 0, computedLayers: 0, cachedLayers: 0 }, A.enable(A.BLEND), A.blendFunc(A.ONE, A.ONE_MINUS_SRC_ALPHA);
    }
    texture(b) {
      const i = this.gl, y = i.createTexture();
      return i.bindTexture(i.TEXTURE_2D, y), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, i.RGBA, i.UNSIGNED_BYTE, b), i.generateMipmap(i.TEXTURE_2D), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR_MIPMAP_LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE), y;
    }
    addLayer(b, i, y, w = {}) {
      const x = this.gl, A = x.createVertexArray();
      x.bindVertexArray(A);
      const F = x.createBuffer();
      x.bindBuffer(x.ARRAY_BUFFER, F), x.bufferData(x.ARRAY_BUFFER, y.pos, x.DYNAMIC_DRAW);
      for (const N of [this.main, this.line]) {
        const C = x.getAttribLocation(N.prog, "aPos");
        x.enableVertexAttribArray(C), x.vertexAttribPointer(C, 2, x.FLOAT, !1, 0, 0);
      }
      const P = x.createBuffer();
      x.bindBuffer(x.ARRAY_BUFFER, P), x.bufferData(x.ARRAY_BUFFER, y.uv, x.STATIC_DRAW);
      const W = x.getAttribLocation(this.main.prog, "aUv");
      x.enableVertexAttribArray(W), x.vertexAttribPointer(W, 2, x.FLOAT, !1, 0, 0);
      const j = x.createBuffer();
      x.bindBuffer(x.ELEMENT_ARRAY_BUFFER, j), x.bufferData(x.ELEMENT_ARRAY_BUFFER, y.tris, x.STATIC_DRAW), x.bindVertexArray(null);
      const Z = x.createBuffer();
      x.bindBuffer(x.ELEMENT_ARRAY_BUFFER, Z), x.bufferData(x.ELEMENT_ARRAY_BUFFER, y.lines, x.STATIC_DRAW);
      let $ = w.face ? 1 : 0;
      w.eyeBall !== void 0 && ($ = 2 + w.eyeBall), w.halfEye !== void 0 && ($ = 4 + w.halfEye);
      const H = { name: b, image: i, mesh: y, tex: this.texture(i), vao: A, posBuf: F, uvBuf: P, triBuf: j, lineBuf: Z, visible: !0, faceMode: $, color: w.color || [1, 1, 1, 1] };
      return this.layers.push(H), H;
    }
    destroy() {
      const b = this.gl;
      for (const i of this.layers) {
        b.deleteTexture(i.tex), i.normal && b.deleteTexture(i.normal), i.headBuf && b.deleteBuffer(i.headBuf), b.deleteVertexArray(i.vao);
        for (const y of [i.posBuf, i.uvBuf, i.triBuf, i.lineBuf]) b.deleteBuffer(y);
      }
      b.deleteProgram(this.main.prog), b.deleteProgram(this.line.prog), this.lit && b.deleteProgram(this.lit.prog), this.shadow?.destroy(), this.layers.length = 0;
    }
    setLighting(b) {
      if (this.lighting = _o({ ...ct, ...b }) ?? ct, !this.lighting.enabled) return;
      const i = this.gl;
      this.lit || (this.lit = u(i, v, g));
      for (const y of this.layers) {
        if (y.normal || y.overlay) continue;
        const w = Ro(y.image, y.mesh.rect, t, !/^(eye|mouth)/.test(y.name));
        this.lightingStats.normalMs += w.ms, this.lightingStats[w.computed ? "computedLayers" : "cachedLayers"]++, y.normal = i.createTexture(), i.activeTexture(i.TEXTURE0), i.bindTexture(i.TEXTURE_2D, y.normal), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, w.width, w.height, 0, i.RGBA, i.UNSIGNED_BYTE, w.data), i.generateMipmap(i.TEXTURE_2D), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR_MIPMAP_LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE);
        const x = new Float32Array(y.mesh.rest.length / 2);
        for (let A = 0; A < x.length; A++) x[A] = e.headWeight(y.mesh.rest[A * 2], y.mesh.rest[A * 2 + 1]);
        y.headBuf = i.createBuffer(), i.bindVertexArray(y.vao), i.bindBuffer(i.ARRAY_BUFFER, y.headBuf), i.bufferData(i.ARRAY_BUFFER, x, i.STATIC_DRAW), i.enableVertexAttribArray(2), i.vertexAttribPointer(2, 1, i.FLOAT, !1, 0, 0);
      }
      i.bindVertexArray(null), this.lighting.shadow && !this.shadow && (this.shadow = new Io(i, u));
    }
    resize() {
      const b = this.canvas, i = Math.min(window.devicePixelRatio || 1, 2), y = Math.round(b.clientWidth * i), w = Math.round(b.clientHeight * i);
      (b.width !== y || b.height !== w) && (b.width = y, b.height = w);
      const { s: x, ox: A, oy: F } = No(y, w, b.clientWidth, n, this.pad, this.fit, this.viewport);
      this.scale = [2 * x / y, -2 * x / w], this.offset = [-1 + 2 * A / y, 1 - 2 * F / w], this.pxScale = x, this.pxOff = [A, F];
    }
    // Takes effect from the next draw; null restores the configured fit and padding.
    setViewport(b) {
      this.viewport = En(b);
    }
    draw(b) {
      const i = this.gl;
      this.resize(), i.viewport(0, 0, this.canvas.width, this.canvas.height), i.clearColor(0, 0, 0, 0), i.clear(i.COLOR_BUFFER_BIT);
      const y = this.lighting.enabled, w = y && this.lighting.shadow;
      w && this.shadow.begin(this.canvas.width, this.canvas.height);
      const x = y ? this.lit : this.main;
      if (this.current = x, i.useProgram(x.prog), y) {
        const A = this.lighting;
        i.uniform1i(x.u.uNormal, 1), i.uniform3f(x.u.uLight, A.x, A.y, A.z), i.uniform3f(x.u.uLightColor, (A.color >> 16 & 255) / 255, (A.color >> 8 & 255) / 255, (A.color & 255) / 255), i.uniform3f(x.u.uAmbientColor, (A.ambientColor >> 16 & 255) / 255, (A.ambientColor >> 8 & 255) / 255, (A.ambientColor & 255) / 255), i.uniform4f(x.u.uLighting, A.strength, A.intensity, A.ambient, A.reach), i.uniform4f(x.u.uSurface, A.softness, A.specular, A.rim, A.detail), i.uniform1f(x.u.uAspect, this.canvas.width / this.canvas.height), i.uniform1i(x.u.uCel, A.mode === "cel" ? 1 : 0), i.uniformMatrix3fv(x.u.uHeadRotation, !1, Bo(b.angleX ?? 0, b.angleY ?? 0, b.angleZ ?? 0, t.head.maxRoll));
      }
      i.uniform2fv(x.u.uScale, this.scale), i.uniform2fv(x.u.uOffset, this.offset), i.uniform1i(x.u.uTex, 0), i.uniform4fv(x.u.uEyeBox, o.flatMap((A) => [A.x0, A.x1, 0, 0])), i.uniform1fv(x.u.uEyeTop, o.flatMap((A) => A.top)), i.uniform1fv(x.u.uEyeBot, o.flatMap((A) => A.bot)), i.uniform4fv(x.u.uEyeState, b.eyes), i.uniform4f(x.u.uMouth, r.cx, r.cy, r.angle, r.halfLen), i.uniform4f(x.u.uMouthState, b.mouthOpen, b.mouthForm, r.bow, 0), i.uniform4f(x.u.uCheeks, s[0][0], s[0][1], s[1][0], s[1][1]), i.uniform1f(x.u.uCheek, b.cheek), i.activeTexture(i.TEXTURE0);
      for (const A of this.layers)
        !A.visible || A.overlay || this.drawLayer(A, A.alpha ?? 1);
      if (this.original && b.originalAlpha > 0 && this.drawLayer(this.original, b.originalAlpha), w && this.shadow.composite(this.lighting), b.showMesh) {
        const A = this.line;
        i.useProgram(A.prog), i.uniform2fv(A.u.uScale, this.scale), i.uniform2fv(A.u.uOffset, this.offset);
        for (const F of this.layers)
          !F.visible || F.overlay || (i.bindVertexArray(F.vao), i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, F.lineBuf), i.uniform4fv(A.u.uColor, F.color), i.drawElements(i.LINES, F.mesh.lines.length, i.UNSIGNED_INT, 0), i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, F.triBuf));
        b.joints?.length && this.drawPoints(b.joints), i.bindVertexArray(null);
      }
    }
    drawLayer(b, i) {
      const y = this.gl, w = this.current;
      y.useProgram(w.prog), y.bindVertexArray(b.vao), y.bindBuffer(y.ARRAY_BUFFER, b.posBuf), y.bufferSubData(y.ARRAY_BUFFER, 0, b.mesh.pos), this.lighting.enabled && (y.activeTexture(y.TEXTURE1), y.bindTexture(y.TEXTURE_2D, b.normal), y.activeTexture(y.TEXTURE0)), y.bindTexture(y.TEXTURE_2D, b.tex), y.uniform4fv(w.u.uRect, b.mesh.rect), y.uniform1i(w.u.uFace, b.faceMode), y.uniform1f(w.u.uAlpha, i), y.drawElements(y.TRIANGLES, b.mesh.tris.length, y.UNSIGNED_INT, 0);
    }
    drawPoints(b) {
      const i = this.gl, y = this.line;
      if (!this.pointBuf) {
        this.pointBuf = i.createBuffer(), this.pointVao = i.createVertexArray(), i.bindVertexArray(this.pointVao), i.bindBuffer(i.ARRAY_BUFFER, this.pointBuf);
        const w = i.getAttribLocation(y.prog, "aPos");
        i.enableVertexAttribArray(w), i.vertexAttribPointer(w, 2, i.FLOAT, !1, 0, 0);
      }
      i.bindVertexArray(this.pointVao), i.bindBuffer(i.ARRAY_BUFFER, this.pointBuf), i.bufferData(i.ARRAY_BUFFER, new Float32Array(b.flat()), i.DYNAMIC_DRAW), i.uniform4f(y.u.uColor, 1, 0.85, 0.2, 1), i.drawArrays(i.POINTS, 0, b.length);
    }
    // canvas CSS px -> source image px
    toImage(b, i) {
      if (!this.pxOff) return null;
      const y = this.canvas.width / this.canvas.clientWidth;
      return [(b * y - this.pxOff[0]) / this.pxScale, (i * y - this.pxOff[1]) / this.pxScale];
    }
  }
  return { Renderer: d, buildGrid: c };
}
function zo(e, t) {
  const { applyHead: n, applyBody: o, TASSELS: r, tasselAnchor: s } = e, a = (t.strands ?? []).map((i) => {
    if (i.nodes.length === 4) return i;
    const y = Array.from({ length: 4 }, (w, x) => {
      const A = x / 3 * (i.nodes.length - 1), F = Math.min(i.nodes.length - 2, Math.floor(A)), P = A - F;
      return [0, 1].map((W) => i.nodes[F][W] + (i.nodes[F + 1][W] - i.nodes[F][W]) * P);
    });
    return { ...i, nodes: y };
  }), h = [0, 300, 200, 140], v = 0.9, g = 7, m = { stiff: 1.7, damp: 1.6, couple: 0.85, reach: 0.9, bind: 4 }, l = Math.min(6, a.filter((i) => i.name.startsWith("bang")).length), u = { freq: 0.7, zeta: 0.22, hang: 0.85, inertia: 0.32, wind: 0.03, max: 0.55, smooth: 6 }, f = (i, y) => [i[0] * Math.cos(y) - i[1] * Math.sin(y), i[0] * Math.sin(y) + i[1] * Math.cos(y)], c = (i, y) => {
    const w = Math.hypot(i[0], i[1]);
    if (w < 1e-6) return i;
    const x = y * Math.tanh(w / y) / w;
    return [i[0] * x, i[1] * x];
  }, d = Object.fromEntries(Object.entries(t.buns ?? {}).map(([i, y]) => [i, { at: [y.cx, y.cy], k: 260, c: 11, hang: 3, max: 4 }])), p = (i, y) => {
    const w = Math.hypot(i[0], i[1]);
    w > y && (i[0] *= y / w, i[1] *= y / w);
  };
  class b {
    constructor() {
      this.gain = 1, this.out = { gain: 1, bunL: [0, 0], bunR: [0, 0] }, this.hair = {};
      for (const y of Object.keys(d))
        this.hair[y] = { p: null, v: [0, 0] }, this.out[y] = [0, 0];
      this.strands = a.map(() => ({ p: null, v: [[0, 0], [0, 0], [0, 0], [0, 0]] })), this.out.strands = a.map(() => [[0, 0], [0, 0], [0, 0], [0, 0]]), this.chains = r.map((y) => {
        const w = y.tip[0] - y.pivot[0], x = y.tip[1] - y.pivot[1], A = Math.hypot(w, x), F = [w / A, x / A];
        return { t: y, dir: F, L1: A * y.split, L2: A * (1 - y.split), pts: null, prev: null, phi: [0, 0], anchor: [0, 0] };
      }), this.time = 0;
    }
    hairAnchor(y, w) {
      const x = [y[0], y[1]];
      return n(x, 1, w), o(x, y[1], w), x;
    }
    step(y, w) {
      e.stepBody?.(y, w);
      const x = Math.max(1, Math.ceil(w / (1 / 240))), A = Math.min(w, 0.05) / x, F = -y.angleZ / 30 * t.head.maxRoll - y.bodyAngleZ / 10 * t.body.maxRoll, P = this.gain;
      a.forEach((j, Z) => {
        const $ = this.strands[Z], H = this.out.strands[Z], N = j.nodes.map((L) => this.hairAnchor(L, y));
        $.p || ($.p = N.map((L) => [...L]));
        const C = Z * 1.7;
        for (let L = 0; L < x; L++) {
          const E = this.time + L * A;
          for (let k = 1; k < 4; k++) {
            const O = Math.hypot(j.nodes[k][0] - j.nodes[0][0], j.nodes[k][1] - j.nodes[0][1]), U = (Math.sin(E * 1.3) * 0.5 + Math.sin(E * 3.1) * 0.3 + Math.sin(E * 4.7 + C) * 0.2) * j.max * 0.1 * k / 3, B = [$.p[k - 1][0] - N[k - 1][0], $.p[k - 1][1] - N[k - 1][1]], T = N[k][0] + B[0] * v * m.couple - Math.sin(F) * O * 0.12 + U, q = N[k][1] + B[1] * v * m.couple, J = h[k] * j.k * m.stiff / Math.max(0.35, P), K = g * m.damp * Math.sqrt(m.stiff) / Math.max(0.5, Math.sqrt(P)), G = $.v[k], ne = $.p[k];
            G[0] += (J * (T - ne[0]) - K * G[0]) * A, G[1] += (J * (q - ne[1]) - K * G[1]) * A, ne[0] += G[0] * A, ne[1] += G[1] * A;
          }
          $.p[0] = [...N[0]];
        }
        for (let L = 0; L < 4; L++) {
          const E = [$.p[L][0] - N[L][0], $.p[L][1] - N[L][1]];
          H[L] = c(E, Math.max(0.5, j.max * m.reach * Math.max(1, P) * L / 3));
        }
      });
      for (const [j, Z] of Object.entries(d)) {
        const $ = this.hair[j], H = this.hairAnchor(Z.at, y), N = Math.sin(this.time * 1.3 + Z.at[0] * 0.01) * 0.6 + Math.sin(this.time * 2.9 + Z.at[1] * 0.02) * 0.4, C = H[0] - Math.sin(F) * Z.hang + N * Z.max * 0.12, L = H[1];
        $.p || ($.p = [C, L]);
        const E = Z.k / Math.max(0.35, P), k = Z.c / Math.max(0.5, Math.sqrt(P));
        for (let U = 0; U < x; U++)
          $.v[0] += (E * (C - $.p[0]) - k * $.v[0]) * A, $.v[1] += (E * (L - $.p[1]) - k * $.v[1]) * A, $.p[0] += $.v[0] * A, $.p[1] += $.v[1] * A;
        const O = [$.p[0] - H[0], $.p[1] - H[1]];
        p(O, Z.max * Math.max(1, P)), this.out[j] = O;
      }
      this.out.gain = 1;
      const W = this.out.strands;
      for (let j = 0; j < m.bind; j++) for (let Z = 1; Z < 4; Z++) {
        const $ = W.slice(0, l).map((H) => [...H[Z]]);
        for (let H = 0; H < l; H++) {
          const N = $[Math.max(0, H - 1)], C = $[Math.min(l - 1, H + 1)];
          for (const L of [0, 1]) W[H][Z][L] = $[H][L] * 0.5 + (N[L] + C[L]) * 0.25;
        }
      }
      for (const j of this.chains) {
        const Z = s(j.t, y, this.out, [0, 0]);
        j.st || (j.st = { th: [0, 0], w: [0, 0], pos: [...Z], vel: [0, 0], acc: [0, 0] });
        const $ = j.st, H = u, N = [(Z[0] - $.pos[0]) / Math.max(w, 1e-3), (Z[1] - $.pos[1]) / Math.max(w, 1e-3)], C = 1 - Math.exp(-w * H.smooth), L = [(N[0] - $.vel[0]) / Math.max(w, 1e-3), (N[1] - $.vel[1]) / Math.max(w, 1e-3)];
        $.acc = [$.acc[0] + (L[0] - $.acc[0]) * C, $.acc[1] + (L[1] - $.acc[1]) * C], $.vel = [$.vel[0] + (N[0] - $.vel[0]) * C, $.vel[1] + (N[1] - $.vel[1]) * C], $.pos = [...Z];
        const E = [-j.dir[1], j.dir[0]], k = -($.acc[0] * E[0] + $.acc[1] * E[1]) / (j.L1 + j.L2) * H.inertia, O = (Math.sin(this.time * 0.9 + j.t.pivot[0]) * 0.6 + Math.sin(this.time * 0.37 + j.t.pivot[1]) * 0.4) * H.wind, U = -F * H.hang + O, B = 2 * Math.PI * H.freq / Math.sqrt(Math.max(0.4, P)), T = B * 1.35;
        for (let G = 0; G < x; G++) {
          const ne = -B * B * ($.th[0] - U) - 2 * H.zeta * B * $.w[0] + k;
          $.w[0] += ne * A, $.th[0] += $.w[0] * A;
          const se = -T * T * ($.th[1] - $.th[0]) - 2 * H.zeta * T * $.w[1] + k * 0.4 + ne * 0.5;
          $.w[1] += se * A, $.th[1] += $.w[1] * A;
        }
        $.th[0] = Math.max(-0.55, Math.min(H.max, $.th[0])), $.th[1] = Math.max(-0.55 * 1.4, Math.min(H.max * 1.4, $.th[1])), j.phi = [$.th[0], $.th[1]];
        const q = f(j.dir, $.th[0]), J = f(j.dir, $.th[1]), K = [Z[0] + q[0] * j.L1, Z[1] + q[1] * j.L1];
        j.pts = [[...Z], K, [K[0] + J[0] * j.L2, K[1] + J[1] * j.L2]], j.anchor = Z;
      }
      return this.time += w, this.out;
    }
  }
  return { Physics: b };
}
const Gn = (e, t) => e.reduce((n, o, r) => n + o * t[r], 0);
function Xo(e, t) {
  const n = t.length, o = Array.from({ length: n }, () => Array(n).fill(0));
  for (let a = 0; a < n; a++) for (let h = 0; h <= a; h++) {
    let v = e[a][h];
    for (let g = 0; g < h; g++) v -= o[a][g] * o[h][g];
    o[a][h] = a === h ? Math.sqrt(Math.max(1e-18, v)) : v / o[h][h];
  }
  const r = [], s = [];
  for (let a = 0; a < n; a++) r[a] = (t[a] - Gn(o[a].slice(0, a), r)) / o[a][a];
  for (let a = n - 1; a >= 0; a--) {
    let h = r[a];
    for (let v = a + 1; v < n; v++) h -= o[v][a] * s[v];
    s[a] = h / o[a][a];
  }
  return s;
}
function Co(e) {
  const t = e.map((r) => [...r]), n = t.length, o = t.map((r, s) => t.map((a, h) => +(s === h)));
  for (let r = 0; r < 100 * n * n; r++) {
    let s = 0, a = 1, h = 0;
    for (let c = 0; c < n; c++) for (let d = c + 1; d < n; d++) Math.abs(t[c][d]) > h && (h = Math.abs(t[c][d]), s = c, a = d);
    if (h < 1e-12) break;
    const v = 0.5 * Math.atan2(2 * t[s][a], t[a][a] - t[s][s]), g = Math.cos(v), m = Math.sin(v), l = t[s][s], u = t[a][a], f = t[s][a];
    for (let c = 0; c < n; c++) if (c !== s && c !== a) {
      const d = t[c][s], p = t[c][a];
      t[c][s] = t[s][c] = g * d - m * p, t[c][a] = t[a][c] = m * d + g * p;
    }
    t[s][s] = g * g * l - 2 * m * g * f + m * m * u, t[a][a] = m * m * l + 2 * m * g * f + g * g * u, t[s][a] = t[a][s] = 0;
    for (let c = 0; c < n; c++) {
      const d = o[c][s], p = o[c][a];
      o[c][s] = g * d - m * p, o[c][a] = m * d + g * p;
    }
  }
  return { values: t.map((r, s) => r[s]), vectors: o };
}
function Do(e, t, n, o = 1) {
  const r = e.map((l, u) => e.slice(u).reduce((f, c) => f + c, 0)), s = e.map((l, u) => e.map((f, c) => r[Math.max(u, c)] * l * f)), a = e.map((l, u) => t * r[u] * l), h = a.map(Math.sqrt), v = Co(s.map((l, u) => l.map((f, c) => f / h[u] / h[c]))), g = v.values.indexOf(Math.max(...v.values)), m = e.map((l, u) => e.map((f, c) => h[u] * h[c] * v.values.reduce((d, p, b) => d + v.vectors[u][b] * v.vectors[c][b] * 2 * n * Math.sqrt(p) * (b === g ? 1 : o), 0)));
  return { lengths: e, mass: r, coefficient: s, stiffness: a, damping: m, frequencies: v.values.map((l) => 1 / Math.sqrt(l) / (2 * Math.PI)).sort((l, u) => l - u), angles: e.map(() => 0), velocities: e.map(() => 0) };
}
function Xt(e, t = e.angles, n = e.velocities) {
  let o = e.stiffness.reduce((r, s, a) => r + s * (1 - Math.cos(t[a])), 0);
  for (let r = 0; r < t.length; r++) for (let s = 0; s < t.length; s++) o += 0.5 * e.coefficient[r][s] * Math.cos(t[r] - t[s]) * n[r] * n[s];
  return o;
}
function Po(e, t, n = 0, o = 1) {
  const r = e.angles, s = e.velocities, a = e.coefficient.map((m, l) => m.map((u, f) => u * Math.cos(r[l] - r[f]))), h = r.map((m, l) => Gn(a[l], s) + t * (-e.stiffness[l] * o * Math.sin(m) - n * e.mass[l] * e.lengths[l] * Math.cos(m) - e.coefficient[l].reduce((u, f, c) => u + f * Math.sin(m - r[c]) * s[c] * s[c], 0)));
  let v = Xo(a.map((m, l) => m.map((u, f) => u + t * e.damping[l][f])), h), g = r.map((m, l) => m + t * v[l]);
  if (n === 0 && o === 1) {
    const m = Xt(e), l = Xt(e, g, v.map(() => 0)), u = Xt(e, g, v);
    if (u > m)
      if (l > m)
        g = [...r], v = s.map((f) => f * 0.999);
      else {
        const f = Math.sqrt(Math.max(0, (m - l) / Math.max(1e-30, u - l)));
        v = v.map((c) => c * f);
      }
  }
  e.angles = g, e.velocities = v;
}
const Wn = Object.freeze({
  responseGain: 1,
  swing: 1,
  stiffness: 1,
  damping: 1,
  follow: 0.85,
  cohesion: 3,
  wind: 0.05,
  max: 20
}), qn = Object.freeze({ tierGain: 1, highModeDamping: 1 });
function Vo(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new TypeError("Expected cloth tuning");
  for (const [t, n] of Object.entries(e)) {
    if (!Object.hasOwn(Wn, t) && !Object.hasOwn(qn, t)) throw new RangeError(`Unknown cloth tuning: ${t}`);
    if (typeof n != "number" || !Number.isFinite(n)) throw new RangeError(`${t}: expected a finite number`);
    if (["tierGain", "highModeDamping", "responseGain", "swing", "stiffness", "damping", "max"].includes(t) && n <= 0) throw new RangeError(`${t}: must be positive`);
    if (["follow", "wind"].includes(t) && (n < 0 || t === "follow" && n > 1)) throw new RangeError(`${t}: out of range`);
    if (t === "cohesion" && (!Number.isInteger(n) || n < 0 || n > 8)) throw new RangeError("cohesion: expected an integer from 0 to 8");
  }
}
function Sn(e, t) {
  const n = [0];
  for (let r = 1; r < e.length; r++)
    n.push(n[r - 1] + Math.hypot(e[r][0] - e[r - 1][0], e[r][1] - e[r - 1][1]));
  const o = n.at(-1);
  return Array.from({ length: t }, (r, s) => {
    const a = o * s / (t - 1);
    let h = 1;
    for (; h < e.length - 1 && n[h] < a; ) h++;
    const v = (a - n[h - 1]) / Math.max(1e-9, n[h] - n[h - 1]);
    return [0, 1].map((g) => e[h - 1][g] + (e[h][g] - e[h - 1][g]) * v);
  });
}
function Ho(e, t) {
  const { baseWeights: n, deformBase: o } = e, r = { bounceHz: 2.6, zeta: 0.25 }, s = t.legs ? 0.8 / ((Math.hypot(...t.legs.left.ankle.map((u, f) => u - t.legs.left.hip[f])) + Math.hypot(...t.legs.right.ankle.map((u, f) => u - t.legs.right.hip[f]))) / 2) : 1.6 / t.image.height, a = 0.8, h = (t.cloth ?? []).map((u) => {
    const f = Vn(u), c = f.custom ? f.cols : u.columns ?? 8, d = f.custom ? f.rows : u.rows ?? 5, p = Sn(u.waist, c), b = Sn(u.hem, c), i = new Float64Array(d * c * 2);
    for (let w = 0; w < d; w++) for (let x = 0; x < c; x++) {
      const A = w / (d - 1), F = (w * c + x) * 2;
      i[F] = p[x][0] + (b[x][0] - p[x][0]) * A, i[F + 1] = p[x][1] + (b[x][1] - p[x][1]) * A;
    }
    f.custom && i.set(f.rest);
    const y = Array.from({ length: c }, (w, x) => {
      const A = x * 2, F = ((d - 1) * c + x) * 2;
      return !f.custom && Math.hypot(i[F] - i[A], i[F + 1] - i[A + 1]) <= 1;
    });
    return {
      grid: f,
      pinned: y,
      pendulums: (
        /** @type {ReturnType<typeof pendulumSystem>[]} */
        []
      ),
      systemKey: null,
      c: u,
      gravity: 9.80665 / (u.scale === void 0 ? s : u.scale / 1e3),
      tuning: Object.fromEntries(Object.entries({ ...Wn, ...qn }).map(([w, x]) => [w, u[w] ?? x])),
      cols: c,
      rows: d,
      rest: i,
      top: f.custom ? f.top : p,
      weights: (f.custom ? f.top : p).map(([w, x]) => n(w, x, 0)),
      target: new Float64Array(i.length),
      previous: null,
      pivotVelocity: new Float64Array(c * 2),
      angle: new Float64Array(c),
      angularVelocity: new Float64Array(c),
      lowerAngle: new Float64Array(c),
      lowerAngularVelocity: new Float64Array(c),
      bounce: new Float64Array(c),
      bounceVelocity: new Float64Array(c),
      out: Float64Array.from(i),
      physicalOut: Float64Array.from(i),
      parent: null,
      parentLoc: null,
      meshes: []
    };
  }), v = Object.fromEntries(h.map((u) => [u.c.name, u]));
  function g(u, f, c) {
    const d = u.grid.custom || u.pinned.some(Boolean);
    let p = null;
    for (let b = 0; b < u.rows - 1; b++) for (let i = 0; i < u.cols - 1; i++) {
      const y = [(b * u.cols + i) * 2, (b * u.cols + i + 1) * 2, ((b + 1) * u.cols + i + 1) * 2, ((b + 1) * u.cols + i) * 2], [w, x, A, F, P, W, j, Z] = y.flatMap((C) => [u.rest[C], u.rest[C + 1]]);
      let $ = 0.5, H = 0.5;
      for (let C = 0; C < 10; C++) {
        const L = w * (1 - $) * (1 - H) + A * $ * (1 - H) + P * $ * H + j * (1 - $) * H - f, E = x * (1 - $) * (1 - H) + F * $ * (1 - H) + W * $ * H + Z * (1 - $) * H - c, k = (A - w) * (1 - H) + (P - j) * H, O = (F - x) * (1 - H) + (W - Z) * H, U = (j - w) * (1 - $) + (P - A) * $, B = (Z - x) * (1 - $) + (W - F) * $, T = k * B - O * U;
        if (Math.abs(T) < 1e-9) break;
        $ -= (L * B - E * U) / T, H -= (k * E - O * L) / T;
      }
      let N = Math.max(0, -$, $ - 1) + Math.max(0, -H, H - 1);
      if (d) {
        const C = Math.max(0, Math.min(1, $)), L = Math.max(0, Math.min(1, H)), E = w * (1 - C) * (1 - L) + A * C * (1 - L) + P * C * L + j * (1 - C) * L, k = x * (1 - C) * (1 - L) + F * C * (1 - L) + W * C * L + Z * (1 - C) * L;
        N = Math.hypot(E - f, k - c);
      }
      (!p || N < p.miss) && (p = { q: y, s: $, t: H, miss: N });
    }
    if (p.s = Math.min(d ? 1 : 4, Math.max(d ? 0 : -3, p.s)), p.t = Math.min(d ? 1 : 4, Math.max(d ? 0 : -3, p.t)), d) {
      const b = [0, 0];
      m(u.rest, p, b), p.offset = [f - b[0], c - b[1]];
    }
    return p;
  }
  function m(u, f, c) {
    const { q: d, s: p, t: b } = f, i = [(1 - p) * (1 - b), p * (1 - b), p * b, (1 - p) * b];
    c[0] = f.offset?.[0] ?? 0, c[1] = f.offset?.[1] ?? 0;
    for (let y = 0; y < 4; y++)
      c[0] += u[d[y]] * i[y], c[1] += u[d[y] + 1] * i[y];
    return c;
  }
  for (const u of h) u.c.parent && (u.parent = v[u.c.parent], u.parentLoc = u.top.map(([f, c]) => g(u.parent, f, c)));
  class l {
    constructor() {
      this.gain = 1, this.time = 0;
    }
    setTuning(f, c) {
      if (Vo(c), f !== null && !Object.hasOwn(v, f)) throw new RangeError(`Unknown cloth: ${f}`);
      for (const d of h) (f === null || d.c.name === f) && Object.assign(d.tuning, c);
    }
    /** Skin a layer mesh (rest/pos arrays in source px) to the named garment. */
    attach(f, c) {
      const d = v[f], p = [];
      for (let b = 0; b < c.rest.length; b += 2) p.push(g(d, c.rest[b], c.rest[b + 1]));
      d.meshes.push({ mesh: c, locs: p });
    }
    step(f, c, d) {
      if (c < 0) return;
      const p = Math.min(c, 0.05), b = Math.max(1, Math.ceil(p * 240)), i = p / b, y = [0, 0];
      for (const w of h) {
        const { cols: x, rows: A, rest: F, target: P, out: W, angle: j, angularVelocity: Z, lowerAngle: $, lowerAngularVelocity: H, bounce: N, bounceVelocity: C } = w, { stiffness: L, damping: E, max: k, swing: O, follow: U, cohesion: B, wind: T, responseGain: q, tierGain: J, highModeDamping: K } = w.tuning, G = this.gain * (q ?? 1), ne = new Float64Array(x * 2), se = new Float64Array(x * 2), z = new Float64Array(x * 2);
        for (let R = 0; R < x; R++) {
          w.parent ? m(w.parent.physicalOut, w.parentLoc[R], y) : o(w.top[R][0], w.top[R][1], w.weights[R], f, d, y), ne[R * 2] = y[0], ne[R * 2 + 1] = y[1], w.parent && m(w.parent.out, w.parentLoc[R], y), se[R * 2] = y[0], se[R * 2 + 1] = y[1];
          for (let Y = 0; Y < 2; Y++) {
            const V = R * 2 + Y, D = w.previous && p > 0 ? (ne[V] - w.previous[V]) / p : 0;
            z[V] = p > 0 ? (D - w.pivotVelocity[V]) / p : 0, w.pivotVelocity[V] = D;
          }
          for (let Y = 0; Y < A; Y++) {
            const V = (Y * x + R) * 2;
            P[V] = F[V] + y[0] - w.top[R][0], P[V + 1] = F[V + 1] + y[1] - w.top[R][1];
          }
        }
        w.previous = ne;
        const oe = O * Math.sqrt(L), M = 2 * Math.PI * r.bounceHz;
        if (w.grid.custom) {
          const R = `${oe}:${E}:${K}`;
          if (w.systemKey !== R) {
            const ee = w.pendulums;
            w.pendulums = w.grid.lengths.map((Q, ae) => {
              const te = w.grid.joints[ae], re = Do(te.slice(1).map((ce, he) => (ce - te[he]) * Q * a), w.gravity * oe ** 2, r.zeta * E, K);
              return ee[ae] && (re.angles = ee[ae].angles, re.velocities = ee[ae].velocities), re;
            }), w.systemKey = R;
          }
          const Y = Math.max(...w.pendulums.flatMap((ee) => ee.frequencies)), V = Math.max(b, Math.ceil(p * Y * 32)), D = p / V;
          for (let ee = 0; ee < V; ee++) {
            const Q = this.time + (ee + 1) * D, ae = (Math.sin(Q * 1.1) * 0.6 + Math.sin(Q * 2.3) * 0.4) * k * T;
            for (let te = 0; te < x; te++) {
              const re = z[te * 2 + 1], ce = Math.max(w.gravity * 0.1, w.gravity - re), he = Math.max(-8 * w.gravity, Math.min(8 * w.gravity, z[te * 2])) - ce * ae / w.grid.lengths[te];
              Po(w.pendulums[te], D, he, ce / w.gravity), C[te] += (-(M ** 2) * N[te] - 2 * M * C[te] - re * 0.15) * D, N[te] += C[te] * D;
            }
          }
          for (let ee = 0; p > 0 && ee < B; ee++) for (const Q of ["angles", "velocities"]) {
            const ae = w.pendulums.map((te) => [...te[Q]]);
            w.pendulums.forEach((te, re) => {
              te[Q] = ae[re].map((ce, he) => 0.5 * ce + 0.25 * (ae[Math.max(0, re - 1)][he] + ae[Math.min(x - 1, re + 1)][he]));
            });
          }
          const X = (ee, Q, ae, te = 1) => {
            for (let re = 0; re < x; re++) {
              const ce = w.grid.joints[re], he = w.grid.seams[re], _ = w.grid.lengths[re], I = k * 0.1 * Math.tanh(N[re] * ae / (k * 0.1)), ie = 2 * Math.asin(Math.min(0.95, (k - Math.abs(I)) / (2 * _))), we = w.pendulums[re].angles[0], ue = w.pendulums[re].angles.map((me) => {
                const pe = te === 1 ? me : we + (me - we) * te;
                return ie * Math.tanh(pe * ae / ie);
              }), fe = [Array.from(Q.slice(re * 2, re * 2 + 2))];
              for (let me = 0; me < ue.length; me++) {
                const pe = tt(he, ce[me]), ye = tt(he, ce[me + 1]), $e = ye[0] - pe[0], Ee = ye[1] - pe[1], le = ue[me];
                fe.push([fe[me][0] + $e * Math.cos(le) + Ee * Math.sin(le), fe[me][1] - $e * Math.sin(le) + Ee * Math.cos(le)]);
              }
              for (let me = 0; me < A; me++) {
                const pe = w.grid.fractions[re][me];
                let ye = 0;
                for (; ye < ue.length - 1 && pe > ce[ye + 1] + 1e-9; ) ye++;
                const $e = tt(he, ce[ye]), Ee = tt(he, pe), le = (pe - ce[ye]) / (ce[ye + 1] - ce[ye]), Se = ue[ye] * (1 - 0.1 * (1 - U) * (1 - le)), Ue = Ee[0] - $e[0], He = Ee[1] - $e[1], Ze = (me * x + re) * 2;
                ee[Ze] = fe[ye][0] + Ue * Math.cos(Se) + He * Math.sin(Se), ee[Ze + 1] = fe[ye][1] - Ue * Math.sin(Se) + He * Math.cos(Se) + I * pe;
              }
            }
          };
          X(w.physicalOut, ne, 1), X(W, se, G, J);
          continue;
        }
        for (let R = 0; R < b; R++) {
          const Y = this.time + (R + 1) * i, V = (Math.sin(Y * 1.1) * 0.6 + Math.sin(Y * 2.3) * 0.4) * k * T;
          for (let D = 0; D < x; D++) {
            if (w.pinned[D]) continue;
            const X = D * 2, ee = ((A - 1) * x + D) * 2, Q = Math.max(1, Math.hypot(F[ee] - F[X], F[ee + 1] - F[X + 1])), ae = Math.max(w.gravity * 0.1, w.gravity - z[X + 1]), te = a * Q / 2, re = ae / te * oe * oe, ce = Math.sqrt(re), he = r.zeta * E, _ = ce * Math.sqrt(2 - Math.SQRT2), I = ce * Math.sqrt(2 + Math.SQRT2), ie = 2 * he * _ * I / (_ + I), we = 2 * he / (_ + I), ue = j[D] - $[D], fe = Math.cos(ue), me = Math.sin(ue), pe = Z[D], ye = H[D], Ee = (Math.max(-8 * w.gravity, Math.min(8 * w.gravity, z[X])) - ae * V / Q) / te, le = ie * (2 * pe + fe * ye) + we * 2 * re * pe, Se = ie * (fe * pe + ye) + we * re * ye, Ue = -2 * re * Math.sin(j[D]) - me * ye * ye - 2 * Ee * Math.cos(j[D]) - le, He = -re * Math.sin($[D]) + me * pe * pe - Ee * Math.cos($[D]) - Se, Ze = 2 - fe * fe;
            Z[D] += (Ue - fe * He) / Ze * i, H[D] += (2 * He - fe * Ue) / Ze * i, j[D] += Z[D] * i, $[D] += H[D] * i, C[D] += (-M * M * N[D] - 2 * M * C[D] - z[X + 1] * 0.15) * i, N[D] += C[D] * i;
          }
        }
        for (let R = 0; p > 0 && R < B; R++) for (const Y of [j, Z, $, H]) {
          const V = Y.slice();
          for (let D = 0; D < x; D++) Y[D] = w.pinned[D] ? 0 : V[D] * 0.5 + (V[Math.max(0, D - 1)] + V[Math.min(x - 1, D + 1)]) * 0.25;
        }
        const S = (R, Y, V) => {
          for (let D = 0; D < x; D++) {
            const X = D * 2, ee = ((A - 1) * x + D) * 2;
            if (w.pinned[D]) {
              for (let ue = 0; ue < A; ue++) {
                const fe = (ue * x + D) * 2;
                R[fe] = F[fe] + Y[X] - F[X], R[fe + 1] = F[fe + 1] + Y[X + 1] - F[X + 1];
              }
              continue;
            }
            const Q = Math.max(1, Math.hypot(F[ee] - F[X], F[ee + 1] - F[X + 1])), ae = k * 0.1 * Math.tanh(N[D] * V / (k * 0.1)), te = 2 * Math.asin(Math.min(0.95, (k - Math.abs(ae)) / (2 * Q))), re = te * Math.tanh(j[D] * V / te), ce = te * Math.tanh($[D] * V / te), he = 0.1 * (1 - U), _ = (F[ee] - F[X]) / 2, I = (F[ee + 1] - F[X + 1]) / 2, ie = Y[X] + _ * Math.cos(re) + I * Math.sin(re), we = Y[X + 1] - _ * Math.sin(re) + I * Math.cos(re);
            for (let ue = 0; ue < A; ue++) {
              const fe = ue / (A - 1), me = (ue * x + D) * 2, pe = fe <= 0.5, ye = pe ? fe * 2 : (fe - 0.5) * 2, $e = (pe ? re : ce) * (1 - he + he * ye), Ee = Math.cos($e), le = Math.sin($e), Se = _ * ye, Ue = I * ye;
              R[me] = (pe ? Y[X] : ie) + Se * Ee + Ue * le, R[me + 1] = (pe ? Y[X + 1] : we) - Se * le + Ue * Ee + ae * fe;
            }
          }
        };
        S(w.physicalOut, ne, 1), S(W, se, G);
      }
      this.time += p;
    }
    deform() {
      const f = [0, 0];
      for (const c of h) for (const { mesh: d, locs: p } of c.meshes)
        for (let b = 0; b < p.length; b++)
          m(c.out, p[b], f), d.pos[b * 2] = f[0], d.pos[b * 2 + 1] = f[1];
    }
    /** Grid nodes per garment, for debug overlays. */
    get grids() {
      return h.map((f) => ({ name: f.c.name, cols: f.cols, rows: f.rows, nodes: f.out }));
    }
  }
  return { Cloth: l, garments: h };
}
const Zo = /* @__PURE__ */ new Set(["mouth_a", "mouth_a_half", "mouth_i", "mouth_o", "mouth_e", "mouth_u"]);
function Go(e, t) {
  const { baseWeights: n, deformBase: o, MOUTH: r } = e, s = (x, A, F) => {
    const P = Math.min(1, Math.max(0, (F - x) / (A - x)));
    return P * P * (3 - 2 * P);
  }, a = t.mouth.area, h = {
    a: { sprite: "mouth_a", ref: 0.9, width: 1 },
    aHalf: { sprite: "mouth_a_half", ref: 0.55, width: 1 },
    i: { sprite: "mouth_i", ref: 0.55, width: 1 },
    e: { sprite: "mouth_a_half", ref: 0.65, width: 1.06 },
    o: { sprite: "mouth_o", ref: 0.75, width: 1 },
    u: { sprite: "mouth_o", ref: 0.75, width: 0.78 }
  }, v = 0.16, g = {
    angry: "mouth_angry",
    sad: "mouth_sad",
    smile: "mouth_smile",
    shy: "mouth_shy",
    halfLidded: "mouth_half_lidded"
  };
  function m(x, A) {
    const P = (Z, $, H) => Z >= $ - (A ? 0.07 : 0) && Z < H + (A ? 0.07 : 0), W = [["i", -9, -0.55], ["e", -0.55, -0.2], ["a", -0.2, 0.35], ["o", 0.35, 0.75], ["u", 0.75, 9]], j = A && W.find((Z) => Z[0] === A || A === "aHalf" && Z[0] === "a");
    return j && P(x, j[1], j[2]) ? j[0] : W.find((Z) => x >= Z[1] && x < Z[2])[0];
  }
  const l = 0.75, u = 0.3, f = 0.06, c = {
    sad: "eyes_sad",
    surprise: "eyes_surprise",
    angry: "eyes_angry",
    shy: "eyes_shy",
    halfLidded: "eyes_half_lidded"
  };
  function d(x, A, F = null) {
    return F && x >= u ? F : x >= l ? null : x < u ? A >= 0.5 ? "eyes_smile" : "eyes_closed" : "eyes_half";
  }
  function p(x, A, F = null) {
    if (x < v) return null;
    const P = m(A, F);
    return P === "a" ? x >= 0.6 ? "a" : "aHalf" : P;
  }
  function b(x) {
    return r.cy + (x - r.cx) * Math.tan(r.angle);
  }
  function i() {
    return a.cx;
  }
  function y(x, A) {
    const F = Math.cos(-a.angle), P = Math.sin(-a.angle), W = x - a.cx, j = A - a.cy, Z = (W * F - j * P) / a.rx, $ = (W * P + j * F) / a.ry;
    return 1 - s(0.55, 0.95, Math.hypot(Z, $));
  }
  function w(x, A, F, P, W) {
    const j = /* @__PURE__ */ Object.create(null), Z = (T) => /^eyes_(closed|smile)(?:_[01])?$/.test(T), $ = (T) => Z(T) ? 1 : T.startsWith("eyes_") ? 0 : Zo.has(T) ? 3 : 2, H = Object.entries(A.layers).sort((T, q) => $(T[0]) - $(q[0]));
    for (const [T, q] of H) {
      const J = P(q, t.mesh.spriteCell, W(F[T]), F[T].width), K = [], G = [];
      for (let z = 0; z < J.rest.length / 2; z++) {
        const oe = J.rest[z * 2], M = J.rest[z * 2 + 1];
        K.push(n(oe, M, 0)), G.push(T.startsWith("mouth") ? y(oe, M) : 0);
      }
      const ne = T === "eyes_half_0" ? 0 : T === "eyes_half_1" ? 1 : void 0, se = x.addLayer(T, F[T], J, { color: [0.4, 1, 0.8, 0.6], halfEye: ne });
      se.visible = !1, j[T] = { mesh: J, W: K, inner: G, layer: se };
    }
    const N = [0, 1].map((T) => !!(j[`eyes_closed_${T}`] && j[`eyes_half_${T}`])), C = { ...h };
    j.mouth_e && (C.e = { sprite: "mouth_e", ref: 0.65, width: 1 }), j.mouth_u && (C.u = { sprite: "mouth_u", ref: 0.75, width: 1 });
    const L = Object.values(C).some((T) => j[T.sprite]), E = (T, q) => (T === "eyes_smile" && !j[`eyes_smile_${q}`] && (T = "eyes_closed"), T === "open" || j[`${T}_${q}`] ? T : "open"), k = [0, 0];
    let O = null;
    const U = [0, 1].map(() => ({ cur: "open", prev: "open", t: 1 }));
    function B(T, q, J, K, G = 1) {
      const ne = T.mesh.rest, se = T.mesh.pos;
      for (let z = 0; z < T.W.length; z++) {
        let oe = ne[z * 2], M = ne[z * 2 + 1];
        const S = T.inner[z];
        if (S > 0) {
          const R = b(oe);
          M = R + (M - R) * (1 + (K - 1) * S), oe = i() + (oe - i()) * (1 + (G - 1) * S);
        }
        o(oe, M, T.W[z], q, J, k), se[z * 2] = k[0], se[z * 2 + 1] = k[1];
      }
    }
    return {
      /**
       * Show / hide and deform the sprites for this frame.
       * Returns which eyes are covered by a sprite, so the layered eye parts can be hidden, and
       * whether a drawing shows the mouth, so the shader mouth can be left out.
       * @param {string | { eyes?: string | null, blink?: boolean, mouth?: string | null } | null} mood
       * Built-in mood or explicit sprite names for a custom expression.
       */
      update(T, q, J = 1 / 60, K = null) {
        for (const D of Object.values(j)) D.layer.visible = !1;
        const G = typeof K == "string" ? { eyes: c[K], mouth: g[K] } : K, ne = [!1, !1];
        [
          [T.eyeROpen, T.eyeSmile],
          [T.eyeLOpen, T.eyeSmileL ?? T.eyeSmile]
        ].forEach(([D, X], ee) => {
          const Q = U[ee], ae = G?.eyes && j[`${G.eyes}_${ee}`] ? G.eyes : null, te = E((ae && G.blink === !1 ? ae : d(D, X, ae)) ?? "open", ee);
          te !== Q.cur && (Q.prev = Q.cur, Q.cur = te, Q.t = 0), Q.t = J > 0 ? Math.min(1, Q.t + J / f) : 1;
          const re = s(0, 1, Q.t), ce = (_, I) => {
            if (_ === "open" || I <= 1e-3) return;
            const ie = j[`${_}_${ee}`];
            ie && (ie.layer.visible = !0, ie.layer.alpha = I, B(ie, T, q, 1));
          }, he = (_) => _ === "open" ? -1 : Z(_) ? 1 : 0;
          Q.t >= 1 ? ce(Q.cur, 1) : he(Q.cur) > he(Q.prev) ? (ce(Q.prev, 1), ce(Q.cur, re)) : (ce(Q.cur, 1), ce(Q.prev, 1 - re)), ne[ee] = Q.cur !== "open" && re >= 0.999;
        });
        const z = p(T.mouthOpen, T.mouthForm, O);
        O = z;
        const oe = z && C[z], M = oe && j[oe.sprite], S = G?.mouth && j[G.mouth], R = !!(S && (!M || T.mouthOpen < v + 0.04));
        if (R && (S.layer.visible = !0, S.layer.alpha = 1, B(S, T, q, 1)), M && !(R && M === S)) {
          M.layer.visible = !0, M.layer.alpha = s(v, v + 0.04, T.mouthOpen);
          const D = Math.min(1.1, Math.max(0.5, T.mouthOpen / oe.ref));
          B(M, T, q, D, oe.width);
        }
        return { eyes: ne, mouth: z, mouthDrawn: R && !(K === "angry" || K === "sad") || L && (!oe || !!M) };
      },
      /** Whether each eye has the closed and half-closed drawings, so the layered eye stays open. */
      eyesDrawn: N
    };
  }
  return { createSprites: w, mouthShape: p, eyeSprite: d };
}
const On = {
  angry: "angry",
  angryTalk: "angry",
  sad: "sad",
  sadTalk: "sad",
  surprise: "surprise",
  surprisedTalk: "surprise"
}, Tn = {
  halfLidded: "halfLidded",
  jito: "halfLidded",
  shy: "shy",
  smile: "smile",
  happyTalk: "smile"
};
function Wo(e, t) {
  return e && e !== "neutral" ? On[e] ?? null : (t && On[t]) ?? null;
}
function qo(e, t, n) {
  if (e) return { eyes: e.eyes, blink: e.blink, mouth: e.mouth };
  const o = t && t !== "neutral" ? t : n;
  return Object.hasOwn(Tn, o) ? Tn[o] : Wo(t, n);
}
function Jo(e, t, n, o = 6) {
  let r = t, s = n, a = -1, h = -1;
  for (let m = 0; m < n; m++) {
    const l = m * t;
    for (let u = 0; u < t; u++)
      e[l + u] > 3 && (u < r && (r = u), u > a && (a = u), m < s && (s = m), m > h && (h = m));
  }
  if (a < 0) return null;
  const v = Math.max(0, r - o), g = Math.max(0, s - o);
  return [v, g, Math.min(t, a + 1 + o) - v, Math.min(n, h + 1 + o) - g];
}
function Ko(e, t, n, o, r, s, a = 16, h, v, g) {
  const m = /* @__PURE__ */ new Map();
  for (const l of t.overlays) {
    const u = n[l.name];
    if (h !== void 0 && u.width !== h || v !== void 0 && u.height !== v)
      throw new Error(`overlay ${l.name}: image size does not match base.png`);
    const f = r(u), c = Jo(f, u.width, u.height);
    if (!c) continue;
    const [d, p, b, i] = c, y = new Uint8Array(b * i);
    for (let F = 0; F < i; F++) y.set(f.subarray((p + F) * u.width + d, (p + F) * u.width + d + b), F * b);
    const w = o(c, a, y, b), x = [];
    for (let F = 0; F < w.rest.length; F += 2) {
      const P = s(w.rest[F], w.rest[F + 1], 0);
      x.push({ ...P, brow: 0, jaw: 0 });
    }
    const A = e.addLayer(`overlay_${l.name}`, g(u, c), w);
    A.visible = !1, m.set(l.name, { mesh: w, weights: x, layer: A });
  }
  return {
    /** Shows the named overlays and hides the rest. Unknown names are ignored. */
    set(l) {
      const u = new Set(l);
      for (const [f, c] of m) c.layer.visible = u.has(f);
    },
    update(l, u, f, c) {
      for (const { mesh: d, weights: p, layer: b } of m.values())
        if (b.visible)
          for (let i = 0; i < p.length; i++)
            f(d.rest[i * 2], d.rest[i * 2 + 1], p[i], l, u, c), d.pos[i * 2] = c[0], d.pos[i * 2 + 1] = c[1];
    }
  };
}
function un(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new TypeError("lipSync: expected an object");
  const t = e, n = {};
  for (const o of ["granularity", "openness", "closeSpeed"]) {
    const r = t[o];
    if (r !== void 0) {
      if (typeof r != "number" || !Number.isFinite(r) || r < 0 || r > 1)
        throw new RangeError(`lipSync.${o}: expected 0–1`);
      n[o] = r;
    }
  }
  if (t.preset !== void 0) {
    if (!["calm", "default", "lively", "subtle", "big", "custom"].includes(t.preset))
      throw new RangeError("lipSync.preset: expected calm, default, lively, subtle, big or custom");
    n.preset = t.preset;
  }
  return n;
}
function kn(e = {}, t = {
  granularity: 0.5,
  openness: 0.5,
  closeSpeed: 0.5
}) {
  const n = un(e);
  return {
    granularity: n.granularity ?? t.granularity,
    openness: n.openness ?? t.openness,
    closeSpeed: n.closeSpeed ?? t.closeSpeed
  };
}
const Ge = (e, t, n, o) => e === 0.5 ? n : e < 0.5 ? t + (n - t) * e * 2 : n + (o - n) * (e - 0.5) * 2;
function Rn(e) {
  return {
    arm: Ge(e.granularity, 0.2, 0.6, 0.9),
    trigger: Ge(e.granularity, 0.65, 0.8, 0.95),
    relax: Ge(e.granularity, 1.5, 5, 12),
    range: Ge(e.granularity, 0.7, 0.3, 0.05),
    risePower: Ge(e.granularity, 0.05, 0.3, 0.8),
    openness: Ge(e.openness, 0.55, 1, 1.25),
    audioRelease: Ge(e.closeSpeed, 6, 32, 45),
    kanaRelease: Ge(e.closeSpeed, 6, 22, 45)
  };
}
const Qo = /* @__PURE__ */ new Set([
  "angleX",
  "angleY",
  "angleZ",
  "bodyAngleX",
  "bodyAngleZ",
  "armAngle",
  "handAngle",
  "gazeX",
  "gazeY"
]), fn = {
  nod: {
    label: "Nod",
    dur: 1.7,
    tracks: {
      angleY: [[0, 0], [0.32, -13], [0.62, 2], [0.95, -9], [1.3, 1], [1.7, 0]],
      angleZ: [[0, 0], [0.4, -2], [1, -1], [1.7, 0]],
      bodyAngleX: [[0, 0], [0.5, -1.5], [1.7, 0]],
      eyeSmile: [[0, 0], [0.3, 0.45], [1.3, 0.45], [1.7, 0]],
      eyeOpen: [[0, 1], [0.3, 0.72], [1.3, 0.72], [1.7, 1]],
      mouthOpen: [[0, 0], [0.3, 0.12], [1.3, 0.12], [1.7, 0]],
      mouthForm: [[0, 0], [0.3, -0.6], [1.7, -0.3]]
    }
  },
  tilt: {
    label: "Head tilt",
    dur: 2.6,
    tracks: {
      angleZ: [[0, 0], [0.55, 17], [2, 15], [2.6, 0]],
      angleX: [[0, 0], [0.6, 8], [2, 7], [2.6, 0]],
      angleY: [[0, 0], [0.6, 4], [2.6, 0]],
      bodyAngleZ: [[0, 0], [0.8, 3], [2, 3], [2.6, 0]],
      gazeX: [[0, 0], [0.4, 0.5], [2.1, 0.4], [2.6, 0]],
      gazeY: [[0, 0], [0.4, 0.35], [2.1, 0.3], [2.6, 0]],
      browAngle: [[0, 0], [0.5, -0.7], [2.1, -0.6], [2.6, 0]],
      browY: [[0, 0], [0.5, 0.35], [2.1, 0.3], [2.6, 0]]
      // closed mouth: a barely open round mouth read as a squashed blob
    }
  },
  think: {
    label: "Thinking",
    dur: 3.6,
    tracks: {
      angleX: [[0, 0], [0.7, -11], [3, -9], [3.6, 0]],
      angleY: [[0, 0], [0.7, 9], [3, 8], [3.6, 0]],
      angleZ: [[0, 0], [0.8, 6], [3, 5], [3.6, 0]],
      gazeX: [[0, 0], [0.35, -0.8], [3.1, -0.7], [3.6, 0]],
      gazeY: [[0, 0], [0.35, 0.7], [3.1, 0.6], [3.6, 0]],
      handAngle: [[0, 0], [0.6, 3], [3, 3], [3.6, 0]],
      fingerTap: [
        [0, 0],
        [0.9, 0],
        [1.05, 1],
        [1.2, 0],
        [1.4, 1],
        [1.55, 0],
        [1.75, 1],
        [1.9, 0],
        [2.3, 0],
        [2.45, 1],
        [2.6, 0],
        [3.6, 0]
      ],
      browY: [[0, 0], [0.6, 0.25], [3, 0.2], [3.6, 0]],
      browAngle: [[0, 0], [0.6, -0.3], [3, -0.3], [3.6, 0]],
      mouthForm: [[0, 0], [0.6, 0.4], [3.6, 0]]
    }
  },
  giggle: {
    label: "Chuckle",
    dur: 2.2,
    tracks: {
      eyeOpen: [[0, 1], [0.2, 0], [1.8, 0], [2.2, 1]],
      eyeSmile: [[0, 0], [0.2, 1], [1.8, 1], [2.2, 0]],
      mouthOpen: [[0, 0], [0.2, 0.5], [0.45, 0.32], [0.7, 0.55], [0.95, 0.34], [1.2, 0.5], [1.8, 0.3], [2.1, 0]],
      mouthForm: [[0, 0], [0.2, -0.8], [2.2, -0.2]],
      blush: [[0, 0], [0.3, 0.7], [1.8, 0.7], [2.2, 0.1]],
      angleY: [[0, 0], [0.2, -5], [0.45, -1], [0.7, -6], [0.95, -2], [1.2, -5], [1.6, -2], [2.2, 0]],
      angleZ: [[0, 0], [0.3, -6], [1.8, -5], [2.2, 0]],
      bodyAngleZ: [[0, 0], [0.25, 2], [0.5, -1], [0.75, 2], [1, -1], [1.3, 1.5], [2.2, 0]],
      browY: [[0, 0], [0.3, 0.3], [1.8, 0.3], [2.2, 0]]
    }
  },
  surprise: {
    label: "Surprise",
    dur: 2,
    tracks: {
      angleY: [[0, 0], [0.12, 10], [0.5, 6], [1.5, 5], [2, 0]],
      angleX: [[0, 0], [0.12, -4], [2, 0]],
      bodyAngleX: [[0, 0], [0.15, -4], [1.5, -3], [2, 0]],
      eyeOpen: [[0, 1], [0.1, 1.25], [1.5, 1.2], [2, 1]],
      browY: [[0, 0], [0.1, 1], [1.5, 0.9], [2, 0]],
      mouthOpen: [[0, 0], [0.12, 0.6], [1.4, 0.45], [2, 0]],
      mouthForm: [[0, 0], [0.12, 0.6], [1.5, 0.55], [2, 0]],
      // o
      armAngle: [[0, 0], [0.15, -4], [1.5, -3], [2, 0]]
    }
  },
  shy: {
    label: "Shy",
    dur: 3.2,
    tracks: {
      angleX: [[0, 0], [0.6, 14], [2.6, 12], [3.2, 0]],
      angleY: [[0, 0], [0.6, -9], [2.6, -8], [3.2, 0]],
      angleZ: [[0, 0], [0.7, -8], [2.6, -7], [3.2, 0]],
      gazeX: [[0, 0], [0.3, 0.8], [1.6, 0.8], [1.9, -0.3], [2.2, 0.8], [2.8, 0.6], [3.2, 0]],
      gazeY: [[0, 0], [0.3, -0.5], [2.8, -0.4], [3.2, 0]],
      eyeOpen: [[0, 1], [0.5, 0.75], [2.7, 0.75], [3.2, 1]],
      eyeSmile: [[0, 0], [0.5, 0.5], [2.7, 0.5], [3.2, 0]],
      blush: [[0, 0], [0.8, 1], [2.7, 1], [3.2, 0]],
      browAngle: [[0, 0], [0.5, -0.6], [2.7, -0.5], [3.2, 0]],
      mouthForm: [[0, 0], [0.5, -0.4], [3.2, 0]],
      handAngle: [[0, 0], [0.8, 4], [2.6, 4], [3.2, 0]]
    }
  },
  no: {
    label: "Shake head",
    dur: 1.9,
    tracks: {
      angleX: [[0, 0], [0.2, 13], [0.45, -13], [0.7, 12], [0.95, -10], [1.2, 5], [1.5, 0]],
      angleY: [[0, 0], [0.2, -3], [1.3, -3], [1.9, 0]],
      bodyAngleX: [[0, 0], [0.3, 1.5], [0.6, -1.5], [0.9, 1], [1.3, 0]],
      eyeOpen: [[0, 1], [0.15, 0], [1.4, 0], [1.9, 1]],
      eyeSmile: [[0, 0], [0.15, 1], [1.4, 1], [1.9, 0]],
      // closed mouth while shaking the head
      browAngle: [[0, 0], [0.2, -0.5], [1.4, -0.5], [1.9, 0]]
    }
  },
  wink: {
    label: "Wink",
    dur: 2,
    tracks: {
      angleZ: [[0, 0], [0.35, -13], [1.5, -12], [2, 0]],
      angleX: [[0, 0], [0.35, 9], [1.5, 8], [2, 0]],
      bodyAngleZ: [[0, 0], [0.5, -2], [1.5, -2], [2, 0]],
      eyeOpenL: [[0, 1], [0.25, 1], [0.4, 0], [1.4, 0], [1.6, 1]],
      eyeSmileL: [[0, 0], [0.3, 1], [1.5, 1], [1.7, 0]],
      mouthOpen: [[0, 0], [2, 0]],
      // wink with a closed smile
      mouthForm: [[0, 0], [0.35, -0.8], [2, 0]],
      blush: [[0, 0], [0.4, 0.5], [1.6, 0.5], [2, 0]]
    }
  },
  greet: {
    label: "Greeting",
    dur: 2.6,
    tracks: {
      angleY: [[0, 0], [0.7, -18], [1.2, -17], [1.9, 2], [2.6, 0]],
      bodyAngleX: [[0, 0], [0.8, 2], [1.8, 0]],
      bodyAngleZ: [[0, 0], [0.8, 1.5], [2, 0]],
      armAngle: [[0, 0], [0.8, 3], [2, 0]],
      eyeOpen: [[0, 1], [0.5, 0], [1.4, 0], [1.8, 1]],
      eyeSmile: [[0, 0], [0.5, 1], [1.6, 1], [2.3, 0.4], [2.6, 0]],
      mouthOpen: [[0, 0], [1.6, 0], [1.8, 0.3], [2.3, 0.2], [2.6, 0]],
      mouthForm: [[0, 0], [1.6, -0.8], [2.6, -0.3]],
      blush: [[0, 0], [1.6, 0.3], [2.6, 0]]
    }
  }
}, mn = {
  lookAround: {
    label: "Look around",
    dur: 5.2,
    idle: !0,
    tracks: {
      gazeX: [[0, 0], [0.25, -0.85], [1.5, -0.8], [1.8, 0.1], [2.1, 0.85], [3.4, 0.8], [3.7, 0], [5.2, 0]],
      gazeY: [[0, 0], [0.25, 0.15], [1.8, 0.25], [2.1, 0.1], [3.7, 0], [5.2, 0]],
      angleX: [[0, 0], [0.7, -20], [1.6, -18], [2.5, 19], [3.5, 17], [4.4, 0], [5.2, 0]],
      angleY: [[0, 0], [0.7, 3], [1.8, 5], [2.5, 3], [4.4, 0]],
      angleZ: [[0, 0], [0.8, 4], [1.8, 0], [2.6, -4], [4.4, 0]],
      bodyAngleX: [[0, 0], [1, -4], [2.8, 4], [4.6, 0]],
      bodyAngleZ: [[0, 0], [1, 1.5], [2.8, -1.5], [4.6, 0]],
      handAngle: [[0, 0], [1, -2], [2.8, 2], [4.6, 0]],
      browY: [[0, 0], [0.5, 0.35], [3.6, 0.3], [4.4, 0]],
      // curious: a quick inhale, held while looking, let out at the end
      breath: [[0, 0.2], [0.6, 0.85], [3.6, 0.7], [4.6, 0], [5.2, 0.1]]
    }
  },
  glance: {
    label: "Side glance",
    dur: 4.6,
    idle: !0,
    tracks: {
      gazeX: [[0, 0], [0.18, 0.9], [2.6, 0.85], [2.9, 0.15], [3.2, 0], [4.6, 0]],
      gazeY: [[0, 0], [0.18, 0.4], [2.6, 0.35], [3.2, 0]],
      angleX: [[0, 0], [0.6, 13], [2.6, 11], [3.6, 0]],
      angleY: [[0, 0], [0.6, 6], [2.6, 5], [3.6, 0]],
      angleZ: [[0, 0], [0.7, -5], [2.6, -4], [3.6, 0]],
      bodyAngleX: [[0, 0], [1, 2.5], [2.8, 2], [4, 0]],
      eyeOpen: [[0, 1], [0.3, 1.06], [2.5, 1.05], [2.8, 0.85], [3.4, 1]],
      browY: [[0, 0], [0.4, 0.4], [2.5, 0.35], [3.4, 0]],
      browAngle: [[0, 0], [0.4, -0.2], [2.5, -0.2], [3.4, 0]],
      breath: [[0, 0], [0.5, 0.6], [2.6, 0.55], [3.8, 0], [4.6, 0.3]]
    }
  },
  sway: {
    label: "Sway",
    dur: 7,
    idle: !0,
    tracks: {
      bodyAngleZ: [[0, 0], [1.6, 6], [3.4, -6], [5.2, 5], [7, 0]],
      bodyAngleX: [[0, 0], [1.6, 3], [3.4, -3], [5.2, 2.5], [7, 0]],
      angleZ: [[0, 0], [1.8, -10], [3.6, 10], [5.4, -8], [7, 0]],
      angleX: [[0, 0], [1.8, 6], [3.6, -6], [5.4, 5], [7, 0]],
      angleY: [[0, 0], [0.9, 3], [1.8, 0], [2.7, 3], [3.6, 0], [4.5, 3], [5.4, 0], [7, 0]],
      armAngle: [[0, 0], [1.6, 3], [3.4, -3], [5.2, 2], [7, 0]],
      handAngle: [[0, 0], [1.8, -4], [3.6, 4], [5.4, -3], [7, 0]],
      gazeX: [[0, 0], [1.8, -0.3], [3.6, 0.3], [5.4, -0.2], [7, 0]],
      eyeOpen: [[0, 1], [0.8, 0.82], [6.2, 0.82], [7, 1]],
      eyeSmile: [[0, 0], [0.8, 0.35], [6.2, 0.35], [7, 0]],
      // slow, even breaths in time with the sway
      breath: [[0, 0], [0.9, 1], [1.8, 0], [2.7, 1], [3.6, 0], [4.5, 1], [5.4, 0], [6.3, 0.8], [7, 0]]
    }
  },
  sigh: {
    label: "Sigh",
    dur: 5.6,
    idle: !0,
    tracks: {
      breath: [[0, 0], [1.3, 1.25], [1.9, 1.25], [3.6, 0], [5.6, 0]],
      angleY: [[0, 0], [1.3, 9], [1.9, 9], [3.3, -9], [4.6, -6], [5.6, 0]],
      angleZ: [[0, 0], [1.3, -3], [3.3, 5], [5.6, 0]],
      bodyAngleX: [[0, 0], [1.3, -2.5], [3.3, 2.5], [5.6, 0]],
      bodyAngleZ: [[0, 0], [1.9, 1], [3.3, -1.5], [5.6, 0]],
      armAngle: [[0, 0], [1.3, -2.5], [3.3, 2], [5.6, 0]],
      gazeY: [[0, 0], [1.2, 0.4], [2, 0.3], [3.2, -0.4], [4.8, -0.2], [5.6, 0]],
      eyeOpen: [[0, 1], [1, 0.95], [1.9, 0.6], [3.4, 0.6], [4.6, 0.78], [5.6, 1]],
      browY: [[0, 0], [1.3, 0.35], [3.2, -0.2], [5.6, 0]],
      browAngle: [[0, 0], [1.9, -0.4], [4.6, -0.35], [5.6, 0]]
    }
  },
  doze: {
    label: "Drowsy",
    dur: 7.2,
    idle: !0,
    tracks: {
      eyeOpen: [[0, 1], [1.8, 0.78], [3.2, 0.62], [4.5, 0.55], [4.75, 1.1], [5.6, 1.05], [7.2, 1]],
      angleY: [[0, 0], [1.8, -6], [3.2, -9], [4.5, -17], [4.75, 5], [5.6, 2], [7.2, 0]],
      angleZ: [[0, 0], [2, 4], [4.5, 10], [4.75, -2], [7.2, 0]],
      angleX: [[0, 0], [4.5, -4], [4.75, 3], [5.4, -6], [6.2, 5], [7.2, 0]],
      bodyAngleZ: [[0, 0], [4.5, 3], [4.8, -2], [7.2, 0]],
      bodyAngleX: [[0, 0], [4.5, 2], [4.8, -1.5], [7.2, 0]],
      armAngle: [[0, 0], [4.5, 3], [4.8, -2], [7.2, 0]],
      handAngle: [[0, 0], [4.5, 5], [4.8, -1], [7.2, 0]],
      gazeY: [[0, 0], [4.5, -0.4], [4.75, 0.2], [7.2, 0]],
      gazeX: [[0, 0], [4.8, 0], [5.3, -0.6], [6.1, 0.6], [6.8, 0]],
      browY: [[0, 0], [4.5, -0.35], [4.75, 0.8], [5.8, 0.3], [7.2, 0]],
      // long, slow, deepening breaths; a sharp inhale on waking
      breath: [[0, 0], [1.1, 0.7], [2.6, 0], [3.8, 0.6], [4.5, 0.2], [4.8, 1.1], [6, 0.2], [7.2, 0]]
    }
  },
  stretch: {
    label: "Stretch",
    dur: 6.2,
    idle: !0,
    tracks: {
      angleZ: [[0, 0], [1.3, -22], [2.3, -21], [3.8, 20], [4.8, 19], [6.2, 0]],
      angleY: [[0, 0], [1.3, 5], [2.3, 7], [3.1, -3], [3.8, 5], [4.8, 6], [6.2, 0]],
      angleX: [[0, 0], [1.3, -5], [3.8, 5], [6.2, 0]],
      bodyAngleZ: [[0, 0], [1.3, 4], [3.8, -4], [6.2, 0]],
      bodyAngleX: [[0, 0], [1.3, -2], [3.8, 2], [6.2, 0]],
      armAngle: [[0, 0], [1.3, 2], [3.8, -2], [6.2, 0]],
      eyeOpen: [[0, 1], [0.8, 0.62], [4.9, 0.62], [5.6, 1]],
      browAngle: [[0, 0], [1, -0.3], [4.9, -0.3], [5.8, 0]],
      breath: [[0, 0], [1.3, 1.1], [2.3, 0.9], [3.1, 0.2], [3.8, 1.1], [4.8, 0.9], [6.2, 0]]
    }
  },
  lean: {
    label: "Peek",
    dur: 4.8,
    idle: !0,
    tracks: {
      bodyAngleX: [[0, 0], [0.9, 6], [3.4, 6], [4.4, 0]],
      bodyAngleZ: [[0, 0], [0.9, -3], [3.4, -3], [4.4, 0]],
      angleX: [[0, 0], [0.9, 9], [2, 7], [2.6, 10], [3.4, 8], [4.4, 0]],
      angleY: [[0, 0], [0.9, -6], [3.4, -5], [4.4, 0]],
      angleZ: [[0, 0], [0.9, 10], [2.2, 12], [3.4, 9], [4.4, 0]],
      armAngle: [[0, 0], [0.9, -3], [3.4, -3], [4.4, 0]],
      handAngle: [[0, 0], [0.9, 3], [3.4, 3], [4.4, 0]],
      gazeY: [[0, 0], [0.6, 0.45], [3.4, 0.4], [4.2, 0]],
      gazeX: [[0, 0], [1.5, 0], [1.8, -0.3], [2.3, 0.2], [2.8, 0], [4.2, 0]],
      eyeOpen: [[0, 1], [0.6, 1.1], [3.4, 1.08], [4.2, 1]],
      browY: [[0, 0], [0.6, 0.45], [3.4, 0.4], [4.2, 0]],
      browAngle: [[0, 0], [0.6, -0.3], [3.4, -0.3], [4.2, 0]],
      blush: [[0, 0], [1.2, 0.25], [3.4, 0.25], [4.4, 0]],
      breath: [[0, 0], [0.8, 0.8], [3.4, 0.6], [4.4, 0], [4.8, 0.2]]
    }
  },
  hum: {
    label: "Listen",
    dur: 5.6,
    idle: !0,
    tracks: {
      angleY: [[0, 0], [0.45, -5], [0.9, 2], [1.35, -5], [1.8, 2], [2.25, -5], [2.7, 2], [3.15, -5], [3.6, 2], [4.05, -4], [4.8, 0]],
      angleZ: [[0, 0], [0.9, 8], [1.8, -8], [2.7, 8], [3.6, -8], [4.6, 0]],
      angleX: [[0, 0], [0.9, 4], [1.8, -4], [2.7, 4], [3.6, -4], [4.6, 0]],
      bodyAngleZ: [[0, 0], [0.9, -3], [1.8, 3], [2.7, -3], [3.6, 3], [4.6, 0]],
      bodyAngleX: [[0, 0], [1.8, 2], [3.6, -2], [4.8, 0]],
      handAngle: [[0, 0], [0.9, 3], [1.8, -3], [2.7, 3], [3.6, -3], [4.6, 0]],
      fingerTap: [[0, 0], [0.45, 1], [0.9, 0], [1.35, 1], [1.8, 0], [2.25, 1], [2.7, 0], [3.15, 1], [3.6, 0], [5.6, 0]],
      gazeX: [[0, 0], [0.9, 0.3], [1.8, -0.3], [2.7, 0.3], [3.6, -0.3], [4.6, 0]],
      eyeOpen: [[0, 1], [0.4, 0.72], [4.6, 0.72], [5.3, 1]],
      eyeSmile: [[0, 0], [0.4, 0.55], [4.6, 0.55], [5.3, 0]],
      blush: [[0, 0], [0.8, 0.3], [4.6, 0.3], [5.6, 0]],
      browY: [[0, 0], [0.5, 0.25], [4.6, 0.25], [5.4, 0]],
      breath: [[0, 0], [0.9, 0.9], [1.8, 0.2], [2.7, 0.9], [3.6, 0.2], [4.6, 0.8], [5.6, 0]]
    }
  },
  tap: {
    label: "Tap",
    dur: 5,
    idle: !0,
    tracks: {
      gazeX: [[0, 0], [0.3, -0.6], [2.2, -0.5], [2.5, -0.1], [2.8, -0.6], [4.2, -0.5], [4.7, 0]],
      gazeY: [[0, 0], [0.3, 0.55], [4.2, 0.5], [4.7, 0]],
      angleX: [[0, 0], [0.8, -11], [2.4, -9], [3, -12], [4.2, -10], [5, 0]],
      angleY: [[0, 0], [0.8, 8], [4.2, 7], [5, 0]],
      angleZ: [[0, 0], [0.8, 6], [2.4, 4], [3, 7], [4.2, 5], [5, 0]],
      bodyAngleX: [[0, 0], [1, -2], [4.2, -2], [5, 0]],
      handAngle: [[0, 0], [0.8, 3], [4.2, 3], [5, 0]],
      fingerTap: [
        [0, 0],
        [0.9, 0],
        [1.05, 1],
        [1.2, 0],
        [1.4, 1],
        [1.55, 0],
        [1.75, 1],
        [1.9, 0],
        [2.6, 0],
        [2.75, 1],
        [2.9, 0],
        [3.1, 1],
        [3.25, 0],
        [5, 0]
      ],
      browY: [[0, 0], [0.6, 0.3], [4.2, 0.25], [5, 0]],
      browAngle: [[0, 0], [0.6, -0.35], [4.2, -0.3], [5, 0]],
      eyeOpen: [[0, 1], [0.6, 0.9], [4.2, 0.9], [5, 1]],
      breath: [[0, 0], [0.8, 0.7], [2.2, 0.4], [3.2, 0.8], [4.4, 0], [5, 0.2]]
    }
  },
  readNote: {
    label: "Read script",
    dur: 2.6,
    idle: !0,
    tracks: {
      // a quick look down at the notes on the desk and back to the camera
      gazeY: [[0, 0], [0.2, -0.85], [1.5, -0.8], [1.75, 0], [2.6, 0]],
      gazeX: [[0, 0], [0.2, -0.15], [1.5, -0.1], [1.75, 0]],
      angleY: [[0, 0], [0.45, -9], [1.5, -8], [2, 1], [2.6, 0]],
      angleZ: [[0, 0], [0.5, 2], [1.6, 2], [2.6, 0]],
      eyeOpen: [[0, 1], [0.3, 0.78], [1.5, 0.78], [1.75, 1]],
      breath: [[0, 0.3], [0.8, 0.5], [1.8, 0.2], [2.6, 0.4]]
    }
  },
  waiting: {
    label: "Fidget",
    dur: 6.4,
    idle: !0,
    tracks: {
      // shifts her weight, checks the viewer, looks away, shifts back
      bodyAngleZ: [[0, 0], [0.9, 5], [2.4, 4], [3.3, -5], [5.2, -4], [6.4, 0]],
      bodyAngleX: [[0, 0], [0.9, 3], [3.3, -3], [5.2, -2], [6.4, 0]],
      angleZ: [[0, 0], [1, -6], [2.4, -4], [3.4, 6], [5.2, 5], [6.4, 0]],
      angleX: [[0, 0], [1.2, -8], [2.2, 2], [3.6, 12], [5, 10], [6.2, 0]],
      angleY: [[0, 0], [1.2, -3], [2.2, 2], [3.6, -2], [6.2, 0]],
      armAngle: [[0, 0], [0.9, 3], [3.3, -3], [5.2, -2], [6.4, 0]],
      handAngle: [[0, 0], [1.2, 3], [3.4, -3], [6.4, 0]],
      fingerTap: [[0, 0], [4.2, 0], [4.35, 1], [4.5, 0], [4.7, 1], [4.85, 0], [6.4, 0]],
      gazeX: [[0, 0], [0.9, -0.7], [1.9, -0.6], [2.1, 0], [2.7, 0], [2.9, 0.8], [5, 0.7], [5.4, 0], [6.4, 0]],
      gazeY: [[0, 0], [0.9, -0.2], [2.1, 0], [2.9, 0.3], [5.4, 0]],
      eyeOpen: [[0, 1], [2, 1], [2.2, 1.06], [2.8, 1.05], [3.1, 0.85], [5.4, 0.85], [6.2, 1]],
      browAngle: [[0, 0], [0.9, -0.35], [2, -0.35], [2.3, 0], [3.1, -0.4], [5.4, -0.35], [6.4, 0]],
      browY: [[0, 0], [2.2, 0.4], [2.8, 0.35], [3.2, 0], [6.4, 0]],
      breath: [[0, 0.3], [0.9, 0.8], [2, 0.3], [2.6, 0.9], [3.4, 0.2], [4.4, 0.8], [5.6, 0], [6.4, 0.2]]
    }
  },
  spaceOut: {
    label: "Daydream",
    dur: 7.4,
    idle: !0,
    tracks: {
      // gaze drifts up and away, breaths get slow and long, one slow blink
      gazeX: [[0, 0], [1.4, -0.55], [4.8, -0.6], [5.6, 0.1], [7, 0]],
      gazeY: [[0, 0], [1.4, 0.6], [4.8, 0.55], [5.6, 0], [7, 0]],
      angleX: [[0, 0], [2, -9], [4.8, -10], [6, 2], [7.4, 0]],
      angleY: [[0, 0], [2, 7], [4.8, 8], [6, -2], [7.4, 0]],
      angleZ: [[0, 0], [2, 9], [4.8, 11], [6, 2], [7.4, 0]],
      bodyAngleZ: [[0, 0], [2.2, 3], [4.8, 3.5], [6.4, 0]],
      bodyAngleX: [[0, 0], [2.2, -2], [4.8, -2], [6.4, 0]],
      handAngle: [[0, 0], [2.2, 4], [4.8, 5], [6.4, 0]],
      armAngle: [[0, 0], [2.2, 2], [4.8, 2], [6.4, 0]],
      eyeOpen: [[0, 1], [1.4, 0.8], [3, 0.8], [3.35, 0.56], [3.8, 0.8], [4.8, 0.8], [5.6, 1.04], [6.4, 1]],
      browY: [[0, 0], [1.6, 0.15], [4.8, 0.15], [5.6, 0.35], [6.6, 0]],
      breath: [[0, 0], [1.6, 0.9], [3.4, 0], [5, 0.9], [6.2, 0.1], [7.4, 0]]
    }
  }
};
function er(e, t) {
  if (t <= e[0][0]) return e[0][1];
  const n = e.length - 1;
  if (t >= e[n][0]) return e[n][1];
  let o = 0;
  for (; t > e[o + 1][0]; ) o++;
  const [r, s] = e[o], [a, h] = e[o + 1], v = (d) => d <= 0 || d >= n ? 0 : (e[d + 1][1] - e[d - 1][1]) / (e[d + 1][0] - e[d - 1][0]), g = a - r, m = (t - r) / g, l = v(o) * g, u = v(o + 1) * g, f = m * m, c = f * m;
  return (2 * c - 3 * f + 1) * s + (c - 2 * f + m) * l + (-2 * c + 3 * f) * h + (c - f) * u;
}
const it = {
  a: { open: 0.9, form: 0, label: "あ" },
  i: { open: 0.5, form: -0.85, label: "い" },
  u: { open: 0.4, form: 0.9, label: "う" },
  e: { open: 0.62, form: -0.4, label: "え" },
  o: { open: 0.75, form: 0.6, label: "お" },
  n: { open: 0, form: null, label: "ん" }
  // closes with the previous shape
}, tr = {
  a: "あかさたなはまやらわがざだばぱぁ",
  i: "いきしちにひみりぎじぢびぴぃ",
  u: "うくすつぬふむゆるぐずづぶぷぅゔ",
  e: "えけせてねへめれげぜでべぺぇ",
  o: "おこそとのほもよろをごぞどぼぽぉ"
}, Jn = {};
for (const [e, t] of Object.entries(tr)) for (const n of t) Jn[n] = e;
const nr = /* @__PURE__ */ new Set([..."まみむめもばびぶべぼぱぴぷぺぽ"]), or = /* @__PURE__ */ new Set([..."あいうえおぁぃぅぇぉ"]), Ln = { ゃ: "a", ゅ: "u", ょ: "o" }, rr = /* @__PURE__ */ new Set([..."、。，．,.！？!? 　…"]), sr = (e) => e.replace(/[ァ-ヶ]/g, (t) => String.fromCharCode(t.charCodeAt(0) - 96));
function ar(e, t = 0.14) {
  const n = [];
  for (const o of sr(e)) {
    const r = n[n.length - 1];
    if (Ln[o] && r) {
      r.vowel = Ln[o];
      continue;
    }
    if (o === "ー" && r) {
      r.dur += t;
      continue;
    }
    if (o === "っ") {
      n.push({ vowel: "n", dur: t * 0.8, onset: null });
      continue;
    }
    if (o === "ん") {
      n.push({ vowel: "n", dur: t, onset: null });
      continue;
    }
    if (rr.has(o)) {
      n.push({ vowel: "n", dur: t * 2.2, onset: null });
      continue;
    }
    const s = Jn[o];
    s && n.push({ vowel: s, dur: t, onset: nr.has(o) ? "lips" : or.has(o) ? null : "consonant" });
  }
  return n;
}
function ir(e, t, n = 0.5) {
  if (n !== 0.5) return lr(e, t, n);
  let o = 0;
  for (const r of e) {
    if (t < o + r.dur) {
      const s = (t - o) / r.dur, a = it[r.vowel], h = r.onset === "lips" ? 0.05 : r.onset === "consonant" ? 0.45 : 1, v = s < 0.35 ? h + (1 - h) * (s / 0.35) : 1;
      return { open: a.open * v, form: a.form, vowel: r.vowel };
    }
    o += r.dur;
  }
  return null;
}
function lr(e, t, n) {
  const o = n < 0.5 ? (0.5 - n) * 0.72 : 0;
  let r = 0, s = 0, a = null;
  for (const h of e) {
    let v = h.vowel;
    if (h.vowel === "n" ? o && h.dur <= 0.2 && a ? v = a : (s = 0, a = null) : ((!a || s >= o) && (a = h.vowel, s = 0), s += h.dur, o && (v = a)), t < r + h.dur) {
      const g = it[v], m = h.onset === "lips" ? 0.05 : h.onset === "consonant" ? 0.45 : 1, l = n < 0.5 ? 1 - (1 - m) * n * 2 : m * (2 - n * 2), u = Math.min(h.dur * 0.35, 0.05), f = (t - r) / u;
      return { open: g.open * (f < 1 ? l + (1 - l) * f : 1), form: g.form, vowel: v };
    }
    r += h.dur;
  }
  return null;
}
const Ct = { ...fn, ...mn }, _n = { amp: 1, stiff: 1.8 }, cr = /^(angle|bodyAngle|armAngle|handAngle)/, hr = /* @__PURE__ */ new Set([
  "eyeOpen",
  "eyeOpenL",
  "eyeSmileL",
  "eyeSmile",
  "mouthOpen",
  "mouthForm",
  "blush",
  "browY",
  "browAngle"
]), kt = (e, t, n) => {
  const o = Math.min(1, Math.max(0, (n - e) / (t - e)));
  return o * o * (3 - 2 * o);
};
function Fn(e, t) {
  const n = Math.floor(e), o = e - n, r = (a) => {
    const h = Math.sin((a + t * 57.3) * 127.1) * 43758.5453;
    return h - Math.floor(h);
  }, s = o * o * (3 - 2 * o);
  return (r(n) * (1 - s) + r(n + 1) * s) * 2 - 1;
}
const De = (e, t) => Fn(e, t) * 0.7 + Fn(e * 2.3, t + 9) * 0.3, ke = (e, t, n) => Math.max(t, Math.min(n, e));
function lt(e) {
  e.switchVowel = null, e.switchTime = e.switchWeight = e.switchGap = 0;
}
function ur(e, t) {
  const { sample: n, confidence: o } = e;
  if (n && n === e.locked && o >= 0.55) {
    lt(e);
    return;
  }
  if (!n || n === e.locked) {
    e.switchVowel && (e.switchGap += t) > 0.05 && lt(e);
    return;
  }
  n !== e.switchVowel && (lt(e), e.switchVowel = n), e.switchGap = 0, e.switchTime += t, e.switchWeight += t * o, e.switchTime >= 0.15 && e.switchWeight >= 0.45 * e.switchTime && (e.locked = n, lt(e));
}
const pn = {
  normal: { label: "Neutral", p: {} },
  smile: { label: "Smile", p: { eyeOpen: 0, eyeSmile: 1, blush: 0.35, browY: 0.2 } },
  shy: { label: "Blush", p: { eyeOpen: 0.78, eyeSmile: 0.5, blush: 1, browAngle: -0.5, browY: -0.1, glance: [0.7, 0.35] } },
  jito: { label: "Half-lidded", p: { eyeOpen: 0.5, browY: -0.5, browAngle: 0.6 } },
  surprise: { label: "Surprise", p: { eyeOpen: 1.22, browY: 1, mouthOpen: 0.6, mouthForm: 0.6 } },
  wink: { label: "Wink", p: { eyeOpenL: 0, eyeSmileL: 1, blush: 0.3 } },
  // talking faces for AITuber OnAir emotion tags: eyes stay mostly open (closed / ^^ eyes are
  // what a single image fakes worst, and they would stay shut for a whole sentence)
  happyTalk: { label: "happy", p: { eyeOpen: 0.8, eyeSmile: 0.45, blush: 0.35, browY: 0.25, mouthForm: -0.5 } },
  sadTalk: { label: "sad", p: { eyeOpen: 0.78, browAngle: -0.8, browY: -0.2, mouthForm: 0.3, glance: [0, -0.35] } },
  angryTalk: { label: "angry", p: { eyeOpen: 0.72, browAngle: 0.85, browY: -0.55, mouthForm: 0.2 } },
  surprisedTalk: { label: "surprised", p: { eyeOpen: 1.18, browY: 0.9, mouthForm: 0.9 } },
  relaxedTalk: { label: "relaxed", p: { eyeOpen: 0.82, eyeSmile: 0.35, blush: 0.15, browY: 0.1 } }
}, jn = {
  happy: ["happyTalk", "nod"],
  sad: ["sadTalk", "sigh"],
  angry: ["angryTalk", "no"],
  surprised: ["surprisedTalk", "surprise"],
  relaxed: ["relaxedTalk", "sway"],
  neutral: ["normal", null]
}, fr = {
  gazeX: [260, 0.9],
  gazeY: [260, 0.9],
  angleX: [55, 0.72],
  angleY: [55, 0.72],
  angleZ: [45, 0.75],
  bodyAngleX: [14, 0.9],
  bodyAngleZ: [12, 0.9],
  weightShift: [14, 0.9],
  armAngle: [20, 0.85],
  handAngle: [30, 0.8]
};
function mr(e) {
  const n = (e + 0.45) % 5, o = n < 2.5 ? -0.7 : 0.7, r = -o, s = n % 2.5;
  if (s >= 0.9) return r;
  const a = s / 0.9, h = a * a * a * (10 + a * (-15 + 6 * a));
  return o + (r - o) * h;
}
class pr {
  /** @param {number[]} gazeCenter @param {boolean} [planted] @param {import('../rig/types').Rig|null} [armRig] */
  constructor(t, n = !1, o = null) {
    this.armRig = o, this.armFollow = 0, this.armVelocity = 0, this.planted = n, this.mode = "auto", this.P = Object.fromEntries(Ot.map((r) => [r.id, r.def])), this.manual = { ...this.P }, this.cur = { ...this.P }, this.vel = Object.fromEntries(Ot.map((r) => [r.id, 0])), this.expr = "normal", this.exprMix = {}, this.t = 0, this.blink = { t: 0, start: 1.5, double: !1 }, this.gaze = { x: 0, y: 0, next: 0 }, this.tap = { next: 4, until: -1 }, this.pointer = null, this.faceCenter = [...t], this.lipOpen = null, this.lipForm = 0, this.speaking = !1, this.voice = 0, this.mouth = 0, this.vowel = "a", this.vowelForm = 0, this.lipSync = kn(), this.lipMotion = Rn(this.lipSync), this.syllableArmed = !0, this.vowelVoteTime = 0, this.voiceHints = null, this.voicePeak = 0, this.voiceTrough = 0, this.kana = null, this.lipHold = null, this.emotionUntil = 0, this.talkGain = 1, this.play = null, this.autoMotion = !0, this.nextAuto = 14, this.autoIdle = !0, this.nextIdle = 3, this.lastAuto = null, this.onMotion = null;
  }
  setExpression(t) {
    this.expr = t;
  }
  hasMotion(t) {
    return t in Ct;
  }
  // ---- speech (driven from outside, e.g. by the TTS audio analyser) ----
  setVoiceLevel(t) {
    this.voice = Math.min(1, Math.max(0, Number(t) || 0));
  }
  /** @param {VoiceVowel | null} vowel */
  setVoiceVowel(t, n = 1) {
    if (t === null) {
      this.voiceHints && !this.kana && !this.lipHold && (this.vowelForm = it[this.vowel].form), this.voiceHints = null;
      return;
    }
    if (t !== "a" && t !== "i" && t !== "u" && t !== "e" && t !== "o") return;
    const o = this.voiceHints ??= {
      sample: null,
      confidence: 0,
      locked: null,
      votes: { a: 0, i: 0, u: 0, e: 0, o: 0 },
      switchVowel: null,
      switchTime: 0,
      switchWeight: 0,
      switchGap: 0
    };
    o.confidence = Number.isNaN(n) ? 0 : ke(n, 0, 1), o.sample = o.confidence >= 0.25 ? t : null;
  }
  getVoiceVowel() {
    return this.speaking && this.voice >= 0.035 && !this.kana && !this.lipHold ? this.voiceHints?.locked ?? null : null;
  }
  setLipSync(t) {
    this.lipSync = kn(t, this.lipSync), this.lipMotion = Rn(this.lipSync);
  }
  setSpeaking(t) {
    t !== this.speaking && (this.speaking = !!t, t || (this.emotionUntil = this.t + 1.2, this.voice = 0));
  }
  /** `playMotion: false` changes only the face (a caller that picks motions itself). */
  setEmotion(t, { playMotion: n = !0 } = {}) {
    const o = jn[t] ?? jn.neutral;
    this.expr = o[0], this.emotionUntil = 1 / 0, o[1] && n && this.playMotion(o[1]);
  }
  /** Mouth shapes from kana text, without audio (preview / tuning). */
  /** @param {string} text @param {{ speed?: number, loop?: boolean }} [options] */
  speakKana(t, { speed: n, loop: o = !1 } = {}) {
    this.lipHold = null;
    const r = ar(t, n === void 0 ? 0.14 : 1 / ke(Number(n) || 7, 4, 12));
    this.kana = r.length ? { moras: r, t: 0, loop: o, duration: r.reduce((s, a) => s + a.dur, 0) } : null;
  }
  holdMouth(t) {
    this.kana = null, this.lipHold = Object.hasOwn(it, t) ? t : null;
  }
  stopLipSync() {
    this.kana = null, this.lipHold = null, this.lipOpen = null, this.mouth = 0;
  }
  getLipSyncState() {
    return { active: this.kana !== null || this.lipHold !== null, open: this.P.mouthOpen, form: this.P.mouthForm };
  }
  // Mouth from the TTS loudness. A volume signal has no vowel information, so each syllable
  // (the voice dipping and rising again) gets one vowel at random, weighted towards a, and
  // keeps it until the next syllable: the drawn mouths must not change shape mid-syllable.
  // Syllables are found relative to the recent peak (not an absolute level), and the mouth
  // is scaled by where the voice sits between the recent trough and peak, so it closes in
  // the dip before each mora even when a loud voice never gets quiet.
  speechMouth(t) {
    if (this.kana || this.lipHold) {
      let f;
      if (this.lipHold ? f = it[this.lipHold] : (this.kana.t += t, this.kana.loop && (this.kana.t %= this.kana.duration), f = ir(this.kana.moras, this.kana.t, this.lipSync.granularity)), !f)
        return this.kana = null, this.mouth > 0.01 ? [this.mouth *= this.lipSync.closeSpeed === 0.5 ? 0.6 : Math.exp(-t * this.lipMotion.kanaRelease), this.vowelForm] : null;
      const c = this.lipMotion.openness === 1 ? f.open : Math.min(1, f.open * this.lipMotion.openness), d = c > this.mouth ? 1 - Math.exp(-t * 30) : 1 - Math.exp(-t * this.lipMotion.kanaRelease);
      return this.mouth += (c - this.mouth) * d, f.form !== null && (this.vowelForm = f.form), [this.mouth, this.vowelForm];
    }
    const n = this.speaking ? this.voice : 0, o = 1 - Math.exp(-t * this.lipMotion.relax);
    this.voicePeak = n > this.voicePeak ? n : this.voicePeak + (n - this.voicePeak) * o, this.voiceTrough = n < this.voiceTrough ? n : this.voiceTrough + (n - this.voiceTrough) * o;
    const r = Math.max(this.voicePeak, 0.05), s = this.voiceHints;
    if (n < r * this.lipMotion.arm)
      this.syllableArmed = !0, this.vowelVoteTime = 0, s && n <= 0.075 && lt(s);
    else if (this.syllableArmed && n > r * this.lipMotion.trigger && n > 0.1) {
      this.syllableArmed = !1;
      const f = Math.random();
      this.vowel = f < 0.4 ? "a" : f < 0.58 ? "o" : f < 0.74 ? "e" : f < 0.88 ? "i" : "u", this.vowelVoteTime = 0.12, s && (s.votes = { a: 0, i: 0, u: 0, e: 0, o: 0 }, lt(s));
    }
    if (this.vowelVoteTime > 0) {
      if (this.vowelVoteTime = Math.max(0, this.vowelVoteTime - t), s) {
        s.sample && (s.votes[s.sample] += s.confidence);
        const [[f, c], [, d]] = Object.entries(s.votes).sort((p, b) => b[1] - p[1]);
        c > 0 && (this.vowelVoteTime === 0 || c >= 1.45 && c - d >= 0.45) && (s.locked = /** @type {VoiceVowel} */
        f, this.vowelVoteTime = 0);
      }
    } else s && n > 0.075 && ur(s, t);
    s && (s.sample = null);
    const a = this.voicePeak - this.voiceTrough, h = a < r * this.lipMotion.range ? 1 : Math.max(0, (n - this.voiceTrough) / a), v = it[s?.locked ?? this.vowel ?? "a"], g = Math.min(1, Math.pow(n, 0.7) * 1.15) * Math.pow(h, this.lipMotion.risePower), m = this.speaking ? Math.min(0.95, g) * (0.45 + 0.55 * v.open / 0.9) : 0, l = this.lipMotion.openness === 1 ? m : Math.min(1, m * this.lipMotion.openness), u = l > this.mouth ? 1 - Math.exp(-t * 40) : 1 - Math.exp(-t * this.lipMotion.audioRelease);
    return this.mouth += (l - this.mouth) * u, this.speaking && (this.vowelForm = v.form), this.speaking || this.mouth > 0.01 ? [this.mouth, this.vowelForm] : null;
  }
  // Breathing: inhale ~40% of the cycle, a slower exhale, a short pause at the bottom,
  // and a period that drifts between ~3.2 and 4.6 s so it never looks metronomic.
  breathValue(t) {
    this.breathPhase = (this.breathPhase ?? 0) + t / (this.breathPeriod ?? 3.8), this.breathPhase >= 1 && (this.breathPhase -= 1, this.breathPeriod = 3.2 + Math.random() * 1.4);
    const n = this.breathPhase;
    return n < 0.4 ? kt(0, 0.4, n) : n < 0.88 ? 1 - kt(0.4, 0.88, n) : 0;
  }
  // pick one at random, never the one that just played
  playRandom(t) {
    const n = t.filter((o) => o !== this.lastAuto);
    this.playMotion(n[Math.floor(Math.random() * n.length)]);
  }
  playMotion(t) {
    this.lastAuto = t, this.play = { id: t, t: 0 }, this.onMotion?.(t);
  }
  blinkValue(t) {
    const n = this.blink;
    if (n.t += t, n.t < n.start) return 1;
    const o = (n.t - n.start) / 0.17;
    return o >= 1 ? (n.double ? (n.double = !1, n.start = n.t + 0.07) : (n.start = n.t + 1.8 + Math.random() * 4.2, n.double = Math.random() < 0.18), 1) : o < 0.45 ? 1 - o / 0.45 : (o - 0.45) / 0.55;
  }
  update(t) {
    this.t += t;
    const n = this.t, o = {};
    for (const c of Ot) o[c.id] = c.def;
    if (this.mode === "manual")
      Object.assign(o, this.manual);
    else if (this.mode === "auto") {
      if (o.angleX = De(n * 0.18, 1) * 10 + this.gaze.x * 11, o.angleY = De(n * 0.15, 2) * 6 - 1 + this.gaze.y * 7, o.angleZ = De(n * 0.12, 3) * 10, o.bodyAngleX = De(n * 0.1, 4) * 5 * (this.planted ? 0.35 : 1), o.bodyAngleZ = De(n * 0.09, 5) * 4 * (this.planted ? 0.35 : 1), o.weightShift = this.planted ? mr(n) : 0.7 * Math.sin(n * Math.PI * 2 / 5), o.armAngle = De(n * 0.14, 6) * 5, o.handAngle = De(n * 0.21, 7) * 5, n > this.gaze.next) {
        const c = Math.random();
        this.gaze.x = c < 0.45 ? 0 : (Math.random() * 2 - 1) * 0.8, this.gaze.y = c < 0.45 ? 0 : (Math.random() * 2 - 1) * 0.5, this.gaze.next = n + 0.8 + Math.random() * 2.5;
      }
      if (o.gazeX = this.gaze.x + o.angleX / 60, o.gazeY = this.gaze.y + o.angleY / 60, n > this.tap.next && (this.tap.until = n + 1.1, this.tap.next = n + 5 + Math.random() * 6), this.speaking) {
        this.nextIdle = Math.max(this.nextIdle, n + 2.5), this.nextAuto = Math.max(this.nextAuto, n + 6);
        const c = this.talkGain;
        this.talkNod = (this.talkNod ?? 0) + (this.voice * 7 * c - (this.talkNod ?? 0)) * Math.min(1, t * 6), o.angleY -= this.talkNod, o.angleX += De(n * 0.6, 11) * 5 * c, o.angleZ += De(n * 0.5, 12) * 4 * c;
      }
      !this.speaking && n > this.emotionUntil && (this.expr = "normal", this.emotionUntil = 1 / 0), this.speaking || (!this.play && this.autoMotion && n > this.nextAuto ? (this.playRandom(Object.keys(fn).filter((c) => c !== "surprise")), this.nextAuto = n + 15 + Math.random() * 10, this.nextIdle = Math.max(this.nextIdle, n + 5)) : !this.play && this.autoIdle && n > this.nextIdle && (this.playRandom(Object.keys(mn)), this.nextIdle = n + 5 + Math.random() * 5));
    } else if (this.mode === "mouse" && this.pointer) {
      const c = (this.pointer[0] - this.faceCenter[0]) / 500, d = (this.pointer[1] - this.faceCenter[1]) / 500;
      o.angleX = ke(c * 30, -30, 30), o.angleY = ke(-d * 30, -30, 30), o.angleZ = ke(-c * d * 25, -12, 12), o.bodyAngleX = ke(c * 10, -10, 10) * 0.6, o.gazeX = ke(c * 1.4, -1, 1), o.gazeY = ke(-d * 1.4, -1, 1), o.handAngle = ke(c * 4, -5, 5);
    }
    this.mode !== "manual" && (o.breath = this.breathValue(t), n < this.tap.until && (o.fingerTap = Math.max(0, Math.sin((this.tap.until - n) * Math.PI * 3.6)) ** 2));
    let r = null, s = 0;
    if (this.play) {
      const c = Ct[this.play.id];
      if (this.play.t += t, this.play.t >= c.dur)
        this.play = null, this.onMotion?.(null);
      else {
        r = {};
        for (const [d, p] of Object.entries(c.tracks))
          r[d] = er(p, this.play.t) * (c.idle && cr.test(d) ? _n.amp : 1);
        s = kt(0, 0.15, this.play.t) * (1 - kt(c.dur - 0.25, c.dur, this.play.t));
        for (const [d, p] of Object.entries(r))
          Qo.has(d) ? o[d] += p : d === "breath" ? o[d] += (p - o[d]) * s : hr.has(d) || (o[d] = Math.max(o[d], Math.max(0, p)));
      }
    }
    if (this.mode !== "manual" && (o.angleY += o.breath * 1.6), this.armRig?.arms && this.mode !== "manual") {
      const { arms: c, body: d, legs: p } = this.armRig, b = -o.bodyAngleZ / 10 * d.maxRoll + (p ? p.tilt * (1 - (p.spine ?? 0.7)) * o.weightShift : 0), i = ke(t, 0, 0.05), y = Math.ceil(i * 240);
      for (let A = 0; A < y; A++) {
        const F = i / y;
        this.armVelocity += (100 * (-b * 0.65 - this.armFollow) - 18 * this.armVelocity) * F, this.armFollow += this.armVelocity * F;
      }
      const w = (c.swing ?? xt.swing) * Math.PI / 180, x = c.inward ?? xt.inward;
      for (const [A, F] of [["L", 1], ["R", -1]]) {
        const P = F * this.armFollow, W = w * (P < 0 ? x : 1);
        o[`armSwing${A}`] = ke((W > 0 ? P / W : 0) + (o.breath - 0.5) * 0.06, -1, 1), o[`elbowBend${A}`] = o.breath * 0.025;
      }
    }
    const a = pn[this.expr].p, h = ["eyeOpen", "eyeOpenL", "eyeSmileL", "eyeSmile", "mouthOpen", "mouthForm", "blush", "browY", "browAngle", "gx", "gy"], v = {
      eyeOpen: a.eyeOpen ?? 1,
      eyeOpenL: a.eyeOpenL ?? a.eyeOpen ?? 1,
      eyeSmileL: a.eyeSmileL ?? a.eyeSmile ?? 0,
      eyeSmile: a.eyeSmile ?? 0,
      mouthOpen: a.mouthOpen ?? 0,
      mouthForm: a.mouthForm ?? 0,
      blush: a.blush ?? 0,
      browY: a.browY ?? 0,
      browAngle: a.browAngle ?? 0,
      gx: a.glance?.[0] ?? 0,
      gy: a.glance?.[1] ?? 0
    }, g = 1 - Math.exp(-t * 9);
    for (const c of h)
      this.exprMix[c] === void 0 && (this.exprMix[c] = v[c]), this.exprMix[c] += (v[c] - this.exprMix[c]) * g;
    const m = this.exprMix, l = {};
    for (const c of Ot) {
      const d = c.id;
      if (this.mode === "manual" && !r) {
        l[d] = o[d], this.cur[d] = o[d], this.vel[d] = 0;
        continue;
      }
      let [p, b] = fr[d] ?? [120, 0.95];
      r && /^angle|^body/.test(d) && (Ct[this.play?.id ?? ""]?.idle ? (p *= _n.stiff, b = 0.8) : /^angle/.test(d) && (p *= 4.5, b = 0.75));
      const i = 2 * Math.sqrt(p) * b;
      this.vel[d] += (p * (o[d] - this.cur[d]) - i * this.vel[d]) * t, this.cur[d] += this.vel[d] * t, l[d] = this.cur[d];
    }
    let u = 1;
    if (this.mode !== "manual" ? (u = this.blinkValue(t), l.eyeROpen = m.eyeOpen * u, l.eyeLOpen = m.eyeOpenL * u, l.eyeSmile = m.eyeSmile, l.eyeSmileL = m.eyeSmileL, l.mouthOpen = m.mouthOpen, l.mouthForm = m.mouthForm, l.blush = m.blush, l.browY = m.browY + (l.angleY > 0 ? l.angleY / 60 : 0) - (1 - u) * 0.18, l.browAngle = m.browAngle, l.gazeX = ke(l.gazeX + m.gx, -1, 1), l.gazeY = ke(l.gazeY + m.gy, -1, 1)) : l.eyeSmileL = l.eyeSmile, r) {
      const c = (p, b) => {
        l[p] += (b - l[p]) * s;
      }, d = (p) => Math.min(1.3, Math.max(0, p));
      "eyeOpen" in r && (c("eyeROpen", d(r.eyeOpen) * u), "eyeOpenL" in r || c("eyeLOpen", d(r.eyeOpen) * u)), "eyeOpenL" in r && c("eyeLOpen", d(r.eyeOpenL) * u), "eyeSmile" in r && (c("eyeSmile", r.eyeSmile), "eyeSmileL" in r || c("eyeSmileL", r.eyeSmile)), "eyeSmileL" in r && c("eyeSmileL", r.eyeSmileL);
      for (const p of ["mouthOpen", "mouthForm", "blush", "browY", "browAngle"])
        p in r && c(p, p === "mouthOpen" || p === "blush" ? Math.max(0, r[p]) : r[p]);
    }
    const f = this.speechMouth(t);
    return f ? (this.lipOpen = f[0], this.lipForm = f[1]) : this.lipOpen !== null && !this.speaking && !this.kana && (this.lipOpen = null), this.lipOpen !== null && (l.mouthOpen = Math.max(l.mouthOpen * 0.3, this.lipOpen), l.mouthForm = ke(this.lipForm, -1, 1)), this.P = l, l;
  }
}
const nt = {
  neutral: "normal",
  smile: "smile",
  shy: "shy",
  surprise: "surprise",
  halfLidded: "jito",
  angry: "angryTalk",
  sad: "sadTalk",
  wink: "wink"
}, dr = { sad: { pitch: -6, gy: -0.45 } }, pt = (e, t, n) => Math.max(t, Math.min(n, e)), dt = Object.freeze({ eyeOpen: 1, eyeOpenL: 1, eyeSmile: 0, eyeSmileL: 0, blush: 0, browY: 0, browAngle: 0, mouthOpen: 0, mouthForm: 0, gx: 0, gy: 0, pitch: 0 });
function gr(e, t = {}, n = []) {
  const o = n instanceof Map ? n.get(e) : n.find((h) => h.name === e);
  if (o && !Object.hasOwn(nt, e)) {
    const h = o.parameters ?? {};
    return {
      eyeOpen: h.eyeOpen ?? 1,
      eyeOpenL: h.eyeOpenL ?? h.eyeOpen ?? 1,
      eyeSmile: h.eyeSmile ?? 0,
      eyeSmileL: h.eyeSmileL ?? h.eyeSmile ?? 0,
      blush: h.blush ?? 0,
      browY: h.browY ?? 0,
      browAngle: h.browAngle ?? 0,
      mouthOpen: h.mouthOpen ?? 0,
      mouthForm: h.mouthForm ?? 0,
      gx: h.gazeX ?? 0,
      gy: h.gazeY ?? 0,
      pitch: h.pitch ?? 0
    };
  }
  const r = pn[nt[e]]?.p ?? {}, s = dr[e] ?? {}, a = e === "neutral" ? void 0 : t[e]?.mouthOpen;
  return {
    eyeOpen: r.eyeOpen ?? 1,
    eyeOpenL: r.eyeOpenL ?? r.eyeOpen ?? 1,
    eyeSmile: r.eyeSmile ?? 0,
    eyeSmileL: r.eyeSmileL ?? r.eyeSmile ?? 0,
    blush: r.blush ?? 0,
    browY: r.browY ?? 0,
    browAngle: r.browAngle ?? 0,
    mouthOpen: a ?? r.mouthOpen ?? 0,
    mouthForm: r.mouthForm ?? 0,
    gx: r.glance?.[0] ?? 0,
    gy: s.gy ?? r.glance?.[1] ?? 0,
    pitch: s.pitch ?? 0
  };
}
function yr(e, t) {
  const n = { ...e };
  return n.eyeROpen = (e.eyeROpen ?? 1) * t.eyeOpen, n.eyeLOpen = (e.eyeLOpen ?? 1) * t.eyeOpenL, n.eyeSmile = Math.max(e.eyeSmile ?? 0, t.eyeSmile), n.eyeSmileL = Math.max(e.eyeSmileL ?? e.eyeSmile ?? 0, t.eyeSmileL), n.blush = Math.max(e.blush ?? 0, t.blush), n.browY = pt((e.browY ?? 0) + t.browY, -1, 1), n.browAngle = pt((e.browAngle ?? 0) + t.browAngle, -1, 1), n.mouthOpen = Math.max(e.mouthOpen ?? 0, t.mouthOpen), t.mouthOpen > (e.mouthOpen ?? 0) && (n.mouthForm = t.mouthForm), n.gazeX = pt((e.gazeX ?? 0) + t.gx, -1, 1), n.gazeY = pt((e.gazeY ?? 0) + t.gy, -1, 1), n.angleY = pt((e.angleY ?? 0) + t.pitch, -30, 30), n;
}
class vr {
  /** @type {string} */
  name = "neutral";
  mix = { ...dt };
  /**
   * @param {Record<string, { mouthOpen?: number }>} [settings] parsed per-expression settings
   * @param {import('./custom-expressions').CustomExpression[]} [customExpressions]
   */
  constructor(t = {}, n = []) {
    this.settings = t, this.customExpressions = new Map(n.map((o) => [o.name, o]));
  }
  /** @param {string} name */
  set(t) {
    this.name = Object.hasOwn(nt, t) || this.customExpressions.has(t) ? t : "neutral";
  }
  get activeCustom() {
    return this.customExpressions.get(this.name) ?? null;
  }
  /** True while an expression is shown or still fading out. */
  get active() {
    return this.name !== "neutral" || Object.keys(dt).some((t) => Math.abs(this.mix[t] - dt[t]) > 1e-3);
  }
  apply(t, n) {
    if (!this.active)
      return this.mix = { ...dt }, t;
    const o = gr(this.name, this.settings, this.customExpressions), r = 1 - Math.exp(-Math.max(0, n) * 12);
    for (const s of Object.keys(dt)) this.mix[s] += (o[s] - this.mix[s]) * r;
    return yr(t, this.mix);
  }
}
const br = /^[A-Za-z][A-Za-z0-9_-]{0,31}$/, wr = /^eyes_[A-Za-z0-9_-]{1,58}$/, xr = /^mouth_[A-Za-z0-9_-]{1,58}$/, $n = 64, Un = {
  eyeOpen: [0, 1.3],
  eyeOpenL: [0, 1.3],
  eyeSmile: [0, 1],
  eyeSmileL: [0, 1],
  blush: [0, 1],
  browY: [-1, 1],
  browAngle: [-1, 1],
  mouthOpen: [0, 1],
  mouthForm: [-1, 1],
  gazeX: [-1, 1],
  gazeY: [-1, 1],
  pitch: [-30, 30]
};
function Mr(e) {
  return typeof e == "string" && br.test(e) && !Object.hasOwn(nt, e) && !Object.hasOwn(Object.prototype, e) && e !== "prototype";
}
function Kn(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new TypeError(`${t}: expected an object`);
  const n = Object.getPrototypeOf(e);
  if (n !== Object.prototype && n !== null) throw new TypeError(`${t}: expected a plain object`);
  return e;
}
function Ar(e, t) {
  const n = Kn(e, t), o = {};
  for (const r of Object.keys(Un)) {
    if (!Object.hasOwn(n, r)) continue;
    const s = n[r], [a, h] = Un[r];
    if (typeof s != "number" || !Number.isFinite(s) || s < a || s > h)
      throw new RangeError(`${t}.${r}: expected a number from ${a} to ${h}`);
    o[r] = s;
  }
  return o;
}
function Qn(e) {
  if (!Array.isArray(e) || e.length > $n)
    throw new TypeError(`expected an array of up to ${$n} expressions`);
  const t = /* @__PURE__ */ new Set();
  return Array.from(e, (n, o) => {
    const r = `[${o}]`, { name: s, label: a, eyes: h, blink: v, mouth: g, parameters: m, overlays: l } = Kn(n, r);
    if (!Mr(s)) throw new TypeError(`${r}.name: invalid or reserved expression ID`);
    if (t.has(s)) throw new TypeError(`${r}.name: duplicate expression ID "${s}"`);
    t.add(s);
    const u = { name: s };
    if (a !== void 0) {
      if (typeof a != "string" || !a.trim() || a.trim().length > 64)
        throw new TypeError(`${r}.label: expected 1–64 characters`);
      u.label = a.trim();
    }
    if (h !== void 0) {
      if (typeof h != "string" || !wr.test(h)) throw new TypeError(`${r}.eyes: invalid eye sprite name`);
      u.eyes = h;
    }
    if (v !== void 0) {
      if (typeof v != "boolean") throw new TypeError(`${r}.blink: expected a boolean`);
      u.blink = v;
    }
    if (g !== void 0) {
      if (typeof g != "string" || !xr.test(g)) throw new TypeError(`${r}.mouth: invalid mouth sprite name`);
      u.mouth = g;
    }
    if (m !== void 0 && (u.parameters = Ar(m, `${r}.parameters`)), l !== void 0) {
      if (!Array.isArray(l) || l.length > 16)
        throw new TypeError(`${r}.overlays: expected an array of up to 16 overlay names`);
      const f = Array.from(l, (c) => {
        if (typeof c != "string" || !/^[A-Za-z0-9_-]{1,64}$/.test(c))
          throw new TypeError(`${r}.overlays: invalid overlay name`);
        return c;
      });
      if (new Set(f).size !== f.length) throw new TypeError(`${r}.overlays: duplicate overlay name`);
      u.overlays = f;
    }
    return u;
  });
}
const Bn = (e) => !!e && typeof e == "object" && !Array.isArray(e);
function dn(e) {
  if (!Bn(e)) throw new TypeError("expressions: expected an object");
  const t = {};
  for (const [n, o] of Object.entries(e)) {
    if (n === "neutral" || !Object.hasOwn(nt, n)) continue;
    if (!Bn(o)) throw new TypeError(`expressions.${n}: expected an object`);
    const r = {}, s = o.mouthOpen;
    if (s !== void 0) {
      if (typeof s != "number" || !Number.isFinite(s) || s < 0 || s > 1)
        throw new RangeError(`expressions.${n}.mouthOpen: expected 0–1`);
      r.mouthOpen = s;
    }
    t[n] = r;
  }
  return t;
}
function Er(e = {}, t = {}) {
  const n = {};
  for (const o of /* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)]))
    n[o] = { ...e[o], ...t[o] };
  return n;
}
const In = ["ball", "low", "crease", "lash"], Dt = /* @__PURE__ */ new Map(), Pt = /* @__PURE__ */ new Map();
async function Vt(e) {
  return Pt.has(e) || Pt.set(e, fetch(e).then((t) => {
    if (!t.ok) throw new Error(`failed to load ${e}`);
    return t.json();
  })), Pt.get(e);
}
function Ht(e) {
  if (Dt.has(e)) return Dt.get(e);
  const t = new Promise((n, o) => {
    const r = new Image();
    r.onload = () => n(r), r.onerror = () => o(new Error(`failed to load ${e}`)), r.src = e;
  });
  return Dt.set(e, t), t;
}
function eo(e, t) {
  const n = document.createElement("canvas");
  n.width = e.width, n.height = e.height;
  const o = n.getContext("2d");
  o.drawImage(e, 0, 0);
  const r = o.getImageData(0, 0, n.width, n.height).data, s = new Uint8Array(n.width * n.height);
  for (let a = 0; a < s.length; a++) s[a] = r[a * 4 + t];
  return s;
}
const Ke = (e) => eo(e, 3);
function Sr(e, [t, n, o, r]) {
  const s = document.createElement("canvas");
  return s.width = o, s.height = r, s.getContext("2d").drawImage(e, t, n, o, r, 0, 0, o, r), s;
}
function Or(e, t) {
  const [n, o] = e.t.pivot, r = e.dir, s = e.pts, a = (f, c, d) => {
    const p = Math.min(1, Math.max(0, (d - f) / (c - f)));
    return p * p * (3 - 2 * p);
  }, h = Math.cos(e.phi[0]), v = Math.sin(e.phi[0]), g = Math.cos(e.phi[1]), m = Math.sin(e.phi[1]), l = t.rest, u = t.pos;
  for (let f = 0; f < l.length; f += 2) {
    const c = l[f] - n, d = l[f + 1] - o, p = c * r[0] + d * r[1], b = s[0][0] + c * h - d * v, i = s[0][1] + c * v + d * h, y = c - r[0] * e.L1, w = d - r[1] * e.L1, x = s[1][0] + y * g - w * m, A = s[1][1] + y * m + w * g, F = a(e.L1 * 0.55, e.L1 * 1.35, p);
    u[f] = b + (x - b) * F, u[f + 1] = i + (A - i) * F;
  }
}
async function Tr(e, t) {
  if (!t.assets && t.assetsBase === void 0)
    throw new Error("createMeshAvatar requires assets or assetsBase.");
  const n = t.customExpressions === void 0 ? [] : Qn(t.customExpressions), o = t.rig, r = Eo(o), {
    IMG: s,
    EYES: a,
    baseWeights: h,
    deformBase: v,
    eyePartY: g,
    eyePartAlpha: m,
    handWeights: l,
    handFrame: u,
    deformHand: f,
    TASSELS: c
  } = r, { Renderer: d, buildGrid: p } = Yo(r, o), { Physics: b } = zo(r, o), { Cloth: i } = Ho(r, o), y = o.cloth ?? [], { createSprites: w } = Go(r, o), x = (t.assetsBase ?? "").replace(/\/?$/, "/"), A = (_, I) => {
    if (t.assets) {
      if (!t.assets[_]) throw new Error(`Missing project asset: ${_}`);
      return t.assets[_];
    }
    return `${x}${_}${I === void 0 ? "" : `?b=${I}`}`;
  }, F = await Vt(A("layers.json")), W = [y.length ? "base_cloth" : "base", ...o.hand ? ["hand"] : [], ...c.map((_) => _.name), ...y.map((_) => `cloth_${_.name}`), ...[0, 1].flatMap((_) => In.map((I) => `eye${_}_${I}`)), "hairmask"], j = Object.fromEntries(await Promise.all(W.map(async (_) => [_, await Ht(A(`${_}.png`, F.build))])));
  y.length && (j.base = j.base_cloth);
  const Z = eo(j.hairmask, 0), $ = (_, I) => Z[Math.min(s.h - 1, Math.max(0, Math.round(I))) * s.w + Math.min(s.w - 1, Math.max(0, Math.round(_)))] / 255, H = new d(e, { padTop: t.padTop ?? o.view.padTop, padSide: t.padSide ?? o.view.padSide, fit: t.fit, viewport: t.viewport }), N = { base: [0, 0, s.w, s.h], ...F.layers }, C = new i(), L = (_) => {
    const I = `cloth_${_.name}`, ie = p(N[I], o.mesh.clothCell ?? 8, Ke(j[I]), j[I].width);
    C.attach(_.name, ie), H.addLayer(I, j[I], ie);
  };
  y.filter((_) => _.behind).forEach(L);
  const E = p(N.base, o.mesh.baseCell, Ke(j.base), j.base.width, o.mesh.fine), k = [];
  for (let _ = 0; _ < E.rest.length / 2; _++) {
    const I = E.rest[_ * 2], ie = E.rest[_ * 2 + 1];
    k.push(h(I, ie, $(I, ie)));
  }
  H.addLayer("base", j.base, E, { face: !0 });
  const O = [];
  a.forEach((_, I) => {
    for (const ie of In) {
      const we = `eye${I}_${ie}`, ue = p(N[we], ie === "ball" ? o.mesh.eyeBallCell : o.mesh.eyeCell, Ke(j[we]), j[we].width), fe = [];
      for (let pe = 0; pe < ue.rest.length / 2; pe++) fe.push(h(ue.rest[pe * 2], ue.rest[pe * 2 + 1], 0));
      const me = H.addLayer(we, j[we], ue, { eyeBall: ie === "ball" ? I : void 0 });
      O.push({ e: _, eye: I, part: ie, mesh: ue, W: fe, layer: me });
    }
  });
  let U = null;
  try {
    {
      const _ = await Vt(A("sprites/sprites.json")), I = Object.fromEntries(await Promise.all(Object.keys(_.layers).map(async (ie) => [ie, await Ht(A(`sprites/${ie}.png`, _.build))])));
      U = w(H, _, I, p, Ke);
    }
  } catch (_) {
    console.warn("eye / mouth sprites not loaded:", _);
  }
  y.filter((_) => !_.behind).forEach(L);
  let B = null;
  try {
    const _ = await Vt(A("overlays/overlays.json")), I = Object.fromEntries(await Promise.all(_.overlays.map(async (ie) => [ie.name, await Ht(A(`overlays/${ie.file}`))])));
    B = Ko(H, _, I, p, Ke, h, o.mesh.spriteCell, s.w, s.h, Sr);
  } catch (_) {
    t.assets?.["overlays/overlays.json"] && console.warn("overlay layers not loaded:", _);
  }
  const T = c.map((_) => {
    const I = p(N[_.name], o.mesh.tasselCell, Ke(j[_.name]), j[_.name].width);
    return H.addLayer(_.name, j[_.name], I);
  }), q = o.hand ? p(N.hand, o.mesh.handCell, Ke(j.hand), j.hand.width) : { rest: [], pos: [] }, J = [];
  for (let _ = 0; _ < q.rest.length / 2; _++) J.push(l(q.rest[_ * 2], q.rest[_ * 2 + 1]));
  o.hand && H.addLayer("hand", j.hand, q);
  const K = new b(), G = new pr(o.view.gazeCenter ?? [o.head.cx, o.head.cy], !!o.legs, o.arms ? o : null);
  t.lipSync !== void 0 && G.setLipSync(t.lipSync);
  const ne = /* @__PURE__ */ new Set();
  G.onMotion = (_) => {
    for (const I of ne) I(_);
  };
  let se = {}, z = 1, oe = {}, M = {};
  const S = new vr(
    t.expressions === void 0 ? void 0 : dn(t.expressions),
    n
  ), R = Object.freeze([
    ...Object.entries(nt).map(([_, I]) => ({
      id: _,
      label: pn[I].label.replace(/^[a-z]/, (ie) => ie.toUpperCase()),
      custom: !1
    })),
    ...n.map(({ name: _, label: I }) => ({ id: _, label: I ?? _, custom: !0 }))
  ]);
  let Y = [];
  const V = () => B?.set([.../* @__PURE__ */ new Set([...Y, ...S.activeCustom?.overlays ?? []])]);
  let D = !0;
  const X = [0, 0];
  function ee(_) {
    const I = { ...G.update(_) };
    for (const [ue, fe] of Object.entries(se)) {
      const me = z * (oe[ue] ?? 1);
      I[ue] = me === 1 ? fe : (I[ue] ?? 0) + (fe - (I[ue] ?? 0)) * me;
    }
    G.lipOpen !== null && (I.mouthOpen = G.P.mouthOpen, (!t.preserveMouthForm || se.mouthForm === void 0 || G.speaking && G.voiceHints?.locked) && (I.mouthForm = G.P.mouthForm));
    const ie = S.apply(I, _), we = D ? ie : I;
    return D && S.activeCustom && G.lipOpen !== null && (we.mouthOpen = I.mouthOpen, we.mouthForm = I.mouthForm), M = we, we;
  }
  function Q(_) {
    const I = ee(_), ie = K.step(I, _), we = E.pos, ue = E.rest;
    for (let le = 0; le < k.length; le++)
      v(ue[le * 2], ue[le * 2 + 1], k[le], I, ie, X), we[le * 2] = X[0], we[le * 2 + 1] = X[1];
    const fe = (le, Se) => U?.eyesDrawn[Se] ? 1 : le;
    for (const le of O) {
      const Se = fe(le.eye === 0 ? I.eyeROpen : I.eyeLOpen, le.eye), Ue = le.eye === 0 ? I.eyeSmile : I.eyeSmileL ?? I.eyeSmile;
      le.layer.alpha = m(le.part, Se, Ue);
      const He = le.mesh.rest, Ze = le.mesh.pos;
      for (let Je = 0; Je < le.W.length; Je++) {
        const bn = He[Je * 2], go = He[Je * 2 + 1];
        v(bn, g(le.e, le.part, bn, go, Se, Ue), le.W[Je], I, ie, X), Ze[Je * 2] = X[0], Ze[Je * 2 + 1] = X[1];
      }
    }
    const me = U?.update(I, ie, _, qo(S.activeCustom, S.name, G.mode === "manual" ? null : G.expr));
    if (me) for (const le of O) me.eyes[le.eye] && (le.layer.alpha = 0);
    B?.update(I, ie, v, X);
    const pe = q.pos, ye = q.rest, $e = u(I);
    for (let le = 0; le < J.length; le++)
      f(ye[le * 2], ye[le * 2 + 1], J[le], I, $e, X), pe[le * 2] = X[0], pe[le * 2 + 1] = X[1];
    K.chains.forEach((le, Se) => Or(le, T[Se].mesh)), y.length && (C.step(I, _, ie), C.deform());
    const Ee = o.view.irisTravel ?? 7;
    H.draw({
      angleX: I.angleX,
      angleY: I.angleY,
      angleZ: I.angleZ,
      eyes: [
        fe(I.eyeROpen, 0),
        I.eyeSmile,
        I.gazeX * Ee,
        -I.gazeY * Ee * 0.6,
        fe(I.eyeLOpen, 1),
        I.eyeSmileL ?? I.eyeSmile,
        I.gazeX * Ee * 0.85,
        -I.gazeY * Ee * 0.6
      ],
      // with sprites the drawn mouths replace the shader-painted one
      mouthOpen: me?.mouthDrawn ? 0 : I.mouthOpen,
      mouthForm: I.mouthForm,
      cheek: I.blush,
      showMesh: !1,
      originalAlpha: 0,
      joints: []
    });
  }
  let ae = 0, te = performance.now(), re = !1;
  const ce = (_) => {
    const I = Math.min(0.05, (_ - te) / 1e3);
    te = _, Q(I), ae = requestAnimationFrame(ce);
  };
  return t.manual || (ae = requestAnimationFrame(ce)), {
    motions: [
      ...Object.entries(fn).map(([_, I]) => ({ id: _, label: I.label, idle: !1 })),
      ...Object.entries(mn).map(([_, I]) => ({ id: _, label: I.label, idle: !0 }))
    ],
    expressions: R,
    setParameters(_, I = 1, ie = {}) {
      se = { ..._ }, z = Math.min(1, Math.max(0, Number(I) || 0)), oe = Object.fromEntries(Object.entries(ie ?? {}).map(([we, ue]) => [we, Math.min(1, Math.max(0, Number(ue) || 0))]));
    },
    getParameters() {
      return { ...M };
    },
    /** 0..1 loudness of the voice being played (e.g. normalised RMS). */
    setVoiceLevel(_) {
      G.setVoiceLevel(_);
    },
    setVoiceVowel(_, I) {
      G.setVoiceVowel(_, I);
    },
    getVoiceVowel() {
      return G.getVoiceVowel();
    },
    /** Partial mouth-movement settings; omitted fields retain their current values. */
    setLipSync(_) {
      G.setLipSync(_);
    },
    /** true while TTS audio is playing: idle motions pause and the head nods along. */
    setSpeaking(_) {
      G.setSpeaking(_);
    },
    /** AITuber OnAir emotion tag: happy / sad / angry / surprised / relaxed / neutral (or null). */
    setEmotion(_, I) {
      G.setEmotion(_, I);
    },
    /** Live expression layered over tracking (see OVERLAY_EXPRESSIONS); 'neutral' clears it. */
    // parameters:false selects drawn expression sprites without changing numeric parameters.
    setExpression(_, { parameters: I = !0 } = {}) {
      S.set(_), D = I, n.length && V();
    },
    /** Show the named overlay layers (built/overlays/overlays.json) and hide the others. */
    setOverlays(_) {
      if (!n.length) {
        B?.set(_);
        return;
      }
      Y = [..._], V();
    },
    /**
     * @overload
     * @param {{ includeCustom: true }} options
     * @returns {{ name: string, active: boolean }}
     */
    /**
     * @overload
     * @returns {{ name: keyof typeof OVERLAY_EXPRESSIONS, active: boolean }}
     */
    /** @param {{ includeCustom?: boolean }} [options] */
    getExpression({ includeCustom: _ = !1 } = {}) {
      return { name: _ || !S.activeCustom ? S.name : "neutral", active: S.active };
    },
    /** How much the head moves with the voice while speaking (1 = default, calmer below). */
    setTalkGain(_) {
      G.talkGain = Math.max(0, Number(_) || 0);
    },
    /** Play a motion or idle motion by id (see `motions`). */
    play(_) {
      G.hasMotion(_) && G.playMotion(_);
    },
    /** Move the mouth through the vowels of kana text (no audio; for previews). */
    speakKana(_, I) {
      G.speakKana(String(_ ?? ""), I);
    },
    holdMouth(_) {
      G.holdMouth(_);
    },
    stopLipSync() {
      G.stopLipSync();
    },
    getLipSyncState() {
      return G.getLipSyncState();
    },
    setAutoIdle(_) {
      G.autoIdle = !!_;
    },
    setLighting(_) {
      H.setLighting(_);
    },
    /** Show { scale, x, y } of the source image from the next frame; null restores the configured fit and padding. */
    setViewport(_) {
      H.setViewport(_);
    },
    getLightingStats() {
      return { ...H.lightingStats };
    },
    setAutoMotion(_) {
      G.autoMotion = !!_;
    },
    /** Hair / tassel sway multiplier (1 = default). */
    setSwayGain(_) {
      K.gain = _, C.gain = _;
    },
    setClothTuning(_, I) {
      C.setTuning(_, I);
    },
    /** Called with the motion id when a motion starts and with null when it ends. */
    onMotion(_) {
      return ne.add(_), () => ne.delete(_);
    },
    /** Advance the simulation by `sec` and draw (for tests / hidden tabs). */
    advance(_, I = 60) {
      if (!re)
        if (_ === 0) Q(0);
        else for (let ie = 0; ie < Math.round(_ * I); ie++) Q(1 / I);
    },
    /** Update motion and lip sync without drawing a hidden preview. */
    advanceParameters(_) {
      re || ee(_);
    },
    destroy() {
      re || (re = !0, cancelAnimationFrame(ae), ne.clear(), H.destroy());
    }
  };
}
const os = Object.keys(nt);
async function kr(e, t) {
  return Tr(e, { ...t, rig: hn(t.rig) });
}
const $t = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e)), gt = 512, Fe = 10, Rt = 125, Lt = 25, Ye = 135, yt = (e) => ({ level: e, vowel: null, confidence: 0 });
function to(e, t = 1) {
  if (!e.length) return 0;
  let n = 0;
  for (const r of e) n += r * r;
  const o = (Math.sqrt(n / e.length) - 8e-3) * $t(Number.isFinite(t) ? t : 0, 0, 10) * 5;
  return Number.isFinite(o) ? $t(o) : 0;
}
function Rr({ gain: e = 1 } = {}) {
  const t = new Float64Array(gt), n = new Float64Array(gt), o = new Float64Array(gt), r = new Float64Array(gt), s = new Float64Array(Fe + 1), a = new Float64Array(Fe + 1), h = new Float64Array(Ye * Fe), v = new Float64Array(Ye * Fe), g = new Float64Array(Ye), m = new Float64Array(Ye), l = new Float64Array(Ye + 1);
  let u = new Float64Array(0), f = 1, c = 0, d = 0, p = 0, b = 0, i = 0, y = !1;
  function w(L) {
    d = L, f = Math.max(1, Math.min(Math.round(L / 8e3), Math.floor(L / 7200))), c = L / f;
    const E = 6 * f;
    u = new Float64Array(2 * E + 1);
    const k = 0.43 / f;
    let O = 0;
    for (let U = -E; U <= E; U++) {
      const T = (U === 0 ? 2 * k : Math.sin(2 * Math.PI * k * U) / (Math.PI * U)) * (0.5 + 0.5 * Math.cos(Math.PI * U / E));
      u[U + E] = T, O += T;
    }
    for (let U = 0; U < u.length; U++) u[U] /= O;
    for (let U = 0; U < Ye; U++) {
      const B = 2 * Math.PI * (Rt + U * Lt) / c;
      g[U] = 2 * Math.cos(B);
      for (let T = 0; T < Fe; T++)
        h[U * Fe + T] = Math.cos(B * (T + 1)), v[U * Fe + T] = Math.sin(B * (T + 1));
    }
  }
  function x(L) {
    const E = Math.min(gt, Math.floor((L.length - u.length) / f) + 1);
    if (E < 105) return 0;
    let k = 0;
    const O = L.length - u.length - (E - 1) * f;
    for (let U = 0; U < E; U++) {
      let B = 0;
      const T = O + U * f;
      for (let q = 0; q < u.length; q++) B += L[T + q] * u[q];
      t[U] = B, k += B;
    }
    k /= E;
    for (let U = 0; U < E; U++) t[U] -= k;
    return E;
  }
  function A(L, E) {
    const k = Math.max(2, Math.floor(c / 425)), O = Math.min(Math.floor(c / 55), Math.floor(E * 0.52));
    let U = 0, B = 0, T = 0, q = 0;
    for (let J = k; J <= O; J++) {
      let K = 0, G = 0, ne = 0;
      for (let z = J; z < E; z++) {
        const oe = L[z], M = L[z - J];
        K += oe * M, G += oe * oe, ne += M * M;
      }
      const se = K / (Math.sqrt(G * ne) || 1);
      if (U > B && U >= se && U > T) {
        T = U;
        const z = 0.5 * (B - se) / (B - 2 * U + se);
        if (q = J - 1 + z, T >= 0.84) break;
      }
      B = U, U = se;
    }
    return i = T, q;
  }
  function F(L) {
    const E = A(t, L);
    if (i >= 0.48) return c / E;
    let k = t[0];
    const O = 1 - Math.exp(-2 * Math.PI * 680 / c);
    for (let B = 0; B < L; B++)
      k += O * (t[B] - k), o[B] = k;
    const U = A(o, L);
    return i < 0.66 ? 0 : P(U, L) >= 0.32 ? c / U : 0;
  }
  function P(L, E) {
    let k = 0, O = 0, U = 0;
    const B = Math.ceil(L), T = B - L;
    for (let q = B; q < E; q++) {
      const J = t[q - B], K = t[q - B + 1], G = t[q], ne = J + (K - J) * T;
      k += G * ne, O += G * G, U += ne * ne;
    }
    return k / (Math.sqrt(O * U) || 1);
  }
  function W(L) {
    if (p !== L) {
      p = L;
      for (let O = 0; O < L; O++) n[O] = 0.5 - 0.5 * Math.cos(2 * Math.PI * O / (L - 1));
    }
    let E = t[0];
    for (let O = 0; O < L; O++) {
      const U = t[O];
      o[O] = U * n[O], r[O] = (U - 0.7 * E) * n[O], E = U;
    }
    for (let O = 0; O <= Fe; O++) {
      let U = 0;
      for (let B = O; B < L; B++) U += r[B] * r[B - O];
      s[O] = U;
    }
    a.fill(0);
    let k = s[0] * 1.0001;
    if (k < 1e-9) return !1;
    for (let O = 1; O <= Fe; O++) {
      let U = s[O];
      for (let T = 1; T < O; T++) U += a[T] * s[O - T];
      const B = $t(-U / k, -0.999, 0.999);
      for (let T = 1; T * 2 <= O; T++) {
        const q = O - T, J = a[T], K = a[q];
        a[T] = J + B * K, a[q] = K + B * J;
      }
      if (a[O] = B, k *= 1 - B * B, O === 2 && k < 1e-3 * s[0]) return !1;
    }
    for (let O = 0; O < Ye; O++) {
      let U = 1, B = 0;
      for (let T = 0; T < Fe; T++)
        U += a[T + 1] * h[O * Fe + T], B += a[T + 1] * v[O * Fe + T];
      m[O] = -Math.log(U * U + B * B + 1e-12);
    }
    return !0;
  }
  function j(L, E) {
    let k = 0, O = 0;
    for (let U = 0; U < E; U++) {
      const B = o[U] + L * k - O;
      O = k, k = B;
    }
    return Math.max(0, k * k + O * O - L * k * O);
  }
  function Z(L, E) {
    const k = c / L, O = P(k, E), U = P(2 * k, E), B = 2 * Math.PI * L / c;
    let T = 0, q = 0, J = 0, K = 0, G = j(2 * Math.cos(B * 0.5), E);
    for (let se = 1; se * L < 2900; se++) {
      const z = j(2 * Math.cos(B * se), E), oe = j(2 * Math.cos(B * (se + 0.5)), E);
      T += z, q += 0.5 * (G + oe);
      const M = z - Math.max(G, oe);
      M > J ? (K = J, J = M) : K = Math.max(K, M), G = oe;
    }
    const ne = O >= 0.65 ? O >= 0.82 || U >= 0.33 : O >= 0.52 && U >= 0.75;
    return y = T > 2.55 * q && ne, O >= 0.44 && T > 1.35 * q && K > 4e-3 * J;
  }
  function $(L) {
    for (let E = 0; E < Ye; E++)
      l[E + 1] = l[E] + j(g[E], L);
  }
  function H(L, E) {
    const k = Math.max(0, Math.ceil((L * b - Rt) / Lt)), O = Math.min(Ye, Math.ceil((E * b - Rt) / Lt));
    return 10 * Math.log10(Math.max(0, l[O] - l[k]) / Math.max(1, O - k) + 1e-15);
  }
  function N(L, E) {
    let k = -1 / 0;
    for (let O = L + 60; O <= E - 60; O += 30) k = Math.max(k, H(O - 60, O + 60));
    return k;
  }
  function C(L) {
    let E = 0, k = 0, O = !1;
    for (let te = 1; te < Ye - 1; te++) {
      const re = m[te - 1], ce = m[te], he = m[te + 1];
      if (ce <= re || ce < he) continue;
      const _ = 0.5 * (re - he) / (re - 2 * ce + he), I = (Rt + (te + _) * Lt) / b;
      !E && I >= 155 && I <= 1080 ? E = I : !k && I >= Math.max(680, E + 180) && I <= 1810 && (k = I), I >= 1700 && I <= 3300 && (O = !0);
    }
    const U = H(0, 430), B = H(430, 700) - U, T = H(700, 1050) - U, q = H(1050, 1550) - U, J = H(1550, 2150) - U, K = H(2150, 3300) - U, G = N(1850, 3130) - U, ne = N(730, 1550) - U, se = G - (H(1480, 1800) - U), z = ne - G, oe = E >= 650 && E <= 1050 && k > 1130 && k < 1665 && T > -12, M = E >= 390 && E < 630 && k >= 690 && k <= 1140 && z > 7, S = E >= 180 && E < 445 && k >= 1050 && (k < 1670 && q > T - 1 || k >= 1600 && J > T + 3 && J > K + 3), R = O && E <= 620 && se > 8 && z < 0;
    if (!y && !oe && !M && !S && !R) return yt(L);
    if (E >= 645 && T > -15 && (k > 1075 || T > 2 || z > 8 && T > B + 3) || T > -12 && z > 13 && T > B + 1.5 && (E >= 540 || k > 680 && k < 885 || !E))
      return { level: L, vowel: "a", confidence: 0.85 };
    const Y = k >= 1050 && k < 1665 && (q > Math.max(B - 4, J + 2) && z > -1 || q > T - 3 && z > 2 && se < 7), V = k >= 1590 && E <= 407 && T < -20 && J > T + 2 && J > K + 2 && se < 7;
    if ((Y || V) && E > 0 && E < 445) return { level: L, vowel: "u", confidence: 0.82 };
    const X = se >= 5.2 && (G > -28.4 || se > 7.5), ee = G > -26.5 && se >= 2.8 && z < 2.4 && E > 0 && E <= 300;
    if (O && (X || ee) && z < 5 && (E > 0 && E <= 333 && (B < -8.5 || z < -13 && se > 16) || E <= 385 && z < -15 && se > 13 && T < -11))
      return { level: L, vowel: "i", confidence: ee && !X ? 0.68 : 0.84 };
    if (E >= 350 && E < 650 && k > 0 && k < 1150 && z > 4.7 && (B > -10 || T - q > 5)) return { level: L, vowel: "o", confidence: 0.82 };
    if (E >= 315 && E <= 395 && T < -22 && B < -9 && G < -20 && se < 9.5 && z > -7.5) return { level: L, vowel: "u", confidence: 0.74 };
    if (O && E >= 325 && E < 640 && B > -13 && T < B - 3 && z < 10.5 && (se > 5 || B - T > 11 && G > -24 || z < -1 && G > -10))
      return { level: L, vowel: "e", confidence: 0.78 };
    const ae = E >= 340 && (!k || k < 1060 || B > -6) || !E && B > -15 || k > 0 && k < 845 || B > -12 && T - q > 6.5 && T > -23 && E >= 307;
    return z > 5 && (B > -17 || T > -18) && T - q > 3.7 && ae ? { level: L, vowel: "o", confidence: 0.74 } : E > 0 && E < 451 && B > -17 && (z > 4.9 && (ne > -26 || k > 0) || k >= 1050 && se < 6) ? { level: L, vowel: "u", confidence: 0.7 } : yt(L);
  }
  return {
    reset() {
      b = 0;
    },
    analyze(L, E) {
      const k = to(L, e);
      if (!(k > 0.025) || !Number.isFinite(E) || E < 8e3) return yt(k);
      d !== E && w(E);
      const O = x(L);
      if (!O) return yt(k);
      const U = F(O);
      if (!U || !W(O) || !Z(U, O)) return yt(k);
      const B = $t(1 + (U - 145) * 85e-5, 0.93, 1.12);
      return b = b ? b + 0.06 * (B - b) : B, $(O), C(k);
    }
  };
}
const Nn = /* @__PURE__ */ new WeakMap();
function rs(e, t, n = {}) {
  const o = "context" in t ? t : void 0, r = "getAudioTracks" in t ? t : void 0, s = !o && !r ? t : void 0, a = s ? Nn.get(s) : void 0, h = o?.context ?? a?.input.context;
  if (n.context && h && n.context !== h)
    throw new TypeError("The source belongs to a different audio context.");
  const v = !h && !n.context ? new AudioContext() : void 0, g = h ?? n.context ?? v, m = n.connectToDestination ?? !!s, l = {};
  let u = a, f, c, d = !1;
  try {
    if (c = g.createAnalyser(), c.fftSize = 2048, s && !u && (u = { input: g.createMediaElementSource(s), monitoring: !1, users: /* @__PURE__ */ new Set(), audible: /* @__PURE__ */ new Set() }, Nn.set(s, u)), f = o ?? u?.input ?? g.createMediaStreamSource(r), f.connect(c), d = !0, u) {
      const j = m || u.audible.size > 0;
      j !== u.monitoring && (j ? f.connect(g.destination) : f.disconnect(g.destination), u.monitoring = j), u.users.add(l), m && u.audible.add(l);
    } else m && c.connect(g.destination);
  } catch (j) {
    throw d && f?.disconnect(c), c?.disconnect(), (!s || !u) && v?.close().catch(() => {
    }), j;
  }
  let p = n.gain ?? 1, b = n.detectVowels ?? !0, i, y = !1, w = -1 / 0;
  const x = new Float32Array(c.fftSize), A = Rr(), F = () => {
    i !== void 0 && cancelAnimationFrame(i), i = void 0, w = -1 / 0, A.reset(), e.setSpeaking(!1), e.setVoiceLevel(0), e.setVoiceVowel(null);
  }, P = (j) => {
    if (i = void 0, y || s && (s.paused || s.ended)) return;
    c.getFloatTimeDomainData(x);
    const Z = to(x, p);
    if (Z >= (j < w ? 0.035 : 0.075) && (w = j + 180), e.setSpeaking(j < w), e.setVoiceLevel(Z), b && Z > 0.025) {
      const $ = A.analyze(x, g.sampleRate);
      $.vowel !== null && e.setVoiceVowel($.vowel, $.confidence);
    }
    !y && (!s || !s.paused && !s.ended) && (i = requestAnimationFrame(P));
  }, W = () => {
    y || (!o && g.state === "suspended" && g.resume().catch(() => {
    }), i === void 0 && (i = requestAnimationFrame(P)));
  };
  return s?.addEventListener("play", W), s?.addEventListener("pause", F), s?.addEventListener("ended", F), b || e.setVoiceVowel(null), (!s || !s.paused && !s.ended) && W(), {
    setGain(j) {
      p = j;
    },
    setDetectVowels(j) {
      y || b === j || (b = j, A.reset(), j || e.setVoiceVowel(null));
    },
    disconnect() {
      if (!y) {
        y = !0, s?.removeEventListener("play", W), s?.removeEventListener("pause", F), s?.removeEventListener("ended", F);
        try {
          try {
            f.disconnect(c);
          } catch {
          }
          c.disconnect(), u ? (u.users.delete(l), u.audible.delete(l), u.users.size && !u.audible.size && u.monitoring && (f.disconnect(g.destination), u.monitoring = !1)) : v?.state !== "closed" && v?.close().catch(() => {
          });
        } finally {
          F();
        }
      }
    }
  };
}
function ht(e) {
  if (!e || typeof e != "object" || Array.isArray(e))
    throw new Error("avatar.json: expected an object");
  const t = e, n = [];
  t.format !== "mesh-avatar" && n.push('avatar.json.format: expected "mesh-avatar"'), t.version !== 1 && n.push(`avatar.json.version: unsupported version ${JSON.stringify(t.version) ?? "missing"} (expected 1)`), (typeof t.name != "string" || !t.name.trim()) && n.push("avatar.json.name: expected a non-empty string");
  const o = { format: "mesh-avatar", version: 1, name: t.name };
  for (const r of ["author", "license", "thumbnail", "source"])
    t[r] !== void 0 && (typeof t[r] != "string" ? n.push(`avatar.json.${r}: expected a string`) : o[r] = t[r]);
  if (t.studio !== void 0) {
    const r = t.studio;
    !r || typeof r != "object" || Array.isArray(r) || !("version" in r) || typeof r.version != "string" || !r.version.trim() ? n.push("avatar.json.studio.version: expected a non-empty string") : o.studio = { version: r.version };
  }
  if (t.lipSync !== void 0)
    try {
      o.lipSync = un(t.lipSync);
    } catch (r) {
      n.push(`avatar.json.lipSync: ${r instanceof Error ? r.message : String(r)}`);
    }
  if (t.expressions !== void 0)
    try {
      o.expressions = dn(t.expressions);
    } catch (r) {
      n.push(`avatar.json.expressions: ${r instanceof Error ? r.message : String(r)}`);
    }
  if (t.customExpressions !== void 0)
    try {
      o.customExpressions = Qn(t.customExpressions);
    } catch (r) {
      n.push(`avatar.json.customExpressions: ${r instanceof Error ? r.message : String(r)}`);
    }
  if (n.length) throw new Error(n.join(`
`));
  return o;
}
function no(e) {
  return ht({ format: "mesh-avatar", version: 1, name: e });
}
const _t = (e) => !!e && typeof e == "object" && !Array.isArray(e), Qe = (e, t) => Array.isArray(e) && e.length === t && e.every((n) => typeof n == "number" && Number.isFinite(n)), Zt = (e, t) => Object.hasOwn(e, t);
function oo(e) {
  const t = [];
  function n(f, c = !0) {
    if (!Zt(e, f)) {
      c && t.push(`${f}: missing file`);
      return;
    }
    const d = e[f];
    if (!(d instanceof Uint8Array)) {
      t.push(`${f}: JSON bytes are required`);
      return;
    }
    let p;
    try {
      p = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(d));
    } catch {
      t.push(`${f}: invalid UTF-8 JSON`);
      return;
    }
    if (!_t(p)) {
      t.push(`${f}: expected an object`);
      return;
    }
    return p;
  }
  function o(f, c, d = !0) {
    return f.version === 1 || d && f.version === void 0 ? !0 : (t.push(`${c}.version: unsupported version ${JSON.stringify(f.version) ?? "missing"} (expected 1)`), !1);
  }
  function r(f) {
    if (!Zt(e, f)) {
      t.push(`${f}: missing file`);
      return;
    }
    const c = e[f], d = c instanceof Uint8Array ? c.byteLength : c?.size;
    (!Number.isSafeInteger(d) || d <= 0) && t.push(`${f}: expected a non-empty file`);
  }
  function s(f, c, d, p) {
    if (!_t(f)) {
      t.push(`${c}.layers: expected a layer rectangle map`);
      return;
    }
    for (const [b, i] of Object.entries(f)) {
      const y = `${c}.layers.${b}`;
      if (!/^[A-Za-z0-9_-]+$/.test(b)) {
        t.push(`${y}: expected a safe layer name (letters, digits, hyphens or underscores)`);
        continue;
      }
      !Qe(i, 4) || !i.every(Number.isInteger) || i[0] < 0 || i[1] < 0 || i[2] <= 0 || i[3] <= 0 ? t.push(`${y}: expected [x, y, width, height] with non-negative integer origins and positive integer dimensions`) : p && (i[0] + i[2] > p[0] || i[1] + i[3] > p[1]) && t.push(`${y}: rectangle must stay inside the image`), r(`${d}/${b}.png`);
    }
    return f;
  }
  function a(f, c) {
    (typeof f.build != "string" || !f.build.trim()) && t.push(`${c}.build: expected a non-empty string`);
  }
  const h = n("avatar.json", !1);
  if (h)
    try {
      ht(h);
    } catch (f) {
      t.push(f.message);
    }
  const v = n("rig.json");
  let g;
  if (v && o(v, "rig.json", !1)) {
    const f = Hn(v);
    t.push(...f.map((c) => `rig.json: ${c}`)), f.length || (g = v);
  }
  r("built/base.png"), r("built/hairmask.png"), g?.cloth?.length && r("built/base_cloth.png");
  const m = n("built/layers.json");
  if (m && o(m, "built/layers.json")) {
    a(m, "built/layers.json");
    let f;
    !Qe(m.size, 2) || !m.size.every((d) => Number.isInteger(d) && d > 0) ? t.push("built/layers.json.size: expected [width, height] with positive integer dimensions") : (f = m.size, g && (f[0] !== g.image.width || f[1] !== g.image.height) && t.push("built/layers.json.size: must match rig.json.image"));
    const c = s(m.layers, "built/layers.json", "built", f);
    if (g && c) {
      const d = [
        ...g.eyes.flatMap((p, b) => ["ball", "low", "crease", "lash"].map((i) => `eye${b}_${i}`)),
        ...g.hand ? ["hand"] : [],
        ...(g.accessories ?? []).map((p) => p.name),
        ...(g.cloth ?? []).map((p) => `cloth_${p.name}`)
      ];
      for (const p of d) Zt(c, p) || t.push(`built/layers.json.layers.${p}: missing required layer`);
    }
    !Array.isArray(m.eyes) || m.eyes.length !== 2 ? t.push("built/layers.json.eyes: expected two eye curves") : m.eyes.forEach((d, p) => {
      const b = `built/layers.json.eyes[${p}]`;
      if (!_t(d)) {
        t.push(`${b}: expected an object`);
        return;
      }
      Qe([d.x0, d.x1], 2) && d.x0 < d.x1 || t.push(`${b}: expected finite x0 < x1`);
      for (const y of ["top", "bot"])
        Qe(d[y], 24) || t.push(`${b}.${y}: expected 24 finite numbers`);
      if (Qe(d.top, 24) && Qe(d.bot, 24) && d.top.some((y, w) => y > d.bot[w]) && t.push(`${b}.top: must not exceed bottom curve`), g) for (const y of ["x0", "x1", "top", "bot"]) {
        const w = d[y], x = g.eyes[p][y];
        (Array.isArray(x) ? Qe(w, x.length) && w.every((F, P) => F === x[P]) : w === x) || t.push(`${b}.${y}: must match rig.json.eyes[${p}].${y}`);
      }
    });
  }
  const l = n("built/sprites/sprites.json", !1);
  l && o(l, "built/sprites/sprites.json") && (a(l, "built/sprites/sprites.json"), s(l.layers, "built/sprites/sprites.json", "built/sprites", g ? [g.image.width, g.image.height] : void 0));
  const u = n("built/overlays/overlays.json", !1);
  if (u && o(u, "built/overlays/overlays.json"))
    if (!Array.isArray(u.overlays)) t.push("built/overlays/overlays.json.overlays: expected an array");
    else {
      const f = /* @__PURE__ */ new Set();
      for (const [c, d] of u.overlays.entries()) {
        const p = `built/overlays/overlays.json.overlays[${c}]`;
        if (!_t(d) || typeof d.name != "string" || !/^[A-Za-z0-9_-]+$/.test(d.name) || typeof d.file != "string" || !/^[A-Za-z0-9_-]+\.png$/.test(d.file)) {
          t.push(`${p}: expected { name, file } with safe names`);
          continue;
        }
        f.has(d.name) && t.push(`${p}.name: duplicate overlay name`), f.add(d.name), r(`built/overlays/${d.file}`);
      }
    }
  return t;
}
var xe = Uint8Array, Le = Uint16Array, gn = Int32Array, Bt = new xe([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]), It = new xe([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]), en = new xe([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), ro = function(e, t) {
  for (var n = new Le(31), o = 0; o < 31; ++o)
    n[o] = t += 1 << e[o - 1];
  for (var r = new gn(n[30]), o = 1; o < 30; ++o)
    for (var s = n[o]; s < n[o + 1]; ++s)
      r[s] = s - n[o] << 5 | o;
  return { b: n, r };
}, so = ro(Bt, 2), ao = so.b, tn = so.r;
ao[28] = 258, tn[258] = 28;
var io = ro(It, 0), Lr = io.b, Yn = io.r, nn = new Le(32768);
for (var ve = 0; ve < 32768; ++ve) {
  var We = (ve & 43690) >> 1 | (ve & 21845) << 1;
  We = (We & 52428) >> 2 | (We & 13107) << 2, We = (We & 61680) >> 4 | (We & 3855) << 4, nn[ve] = ((We & 65280) >> 8 | (We & 255) << 8) >> 1;
}
var Xe = (function(e, t, n) {
  for (var o = e.length, r = 0, s = new Le(t); r < o; ++r)
    e[r] && ++s[e[r] - 1];
  var a = new Le(t);
  for (r = 1; r < t; ++r)
    a[r] = a[r - 1] + s[r - 1] << 1;
  var h;
  if (n) {
    h = new Le(1 << t);
    var v = 15 - t;
    for (r = 0; r < o; ++r)
      if (e[r])
        for (var g = r << 4 | e[r], m = t - e[r], l = a[e[r] - 1]++ << m, u = l | (1 << m) - 1; l <= u; ++l)
          h[nn[l] >> v] = g;
  } else
    for (h = new Le(o), r = 0; r < o; ++r)
      e[r] && (h[r] = nn[a[e[r] - 1]++] >> 15 - e[r]);
  return h;
}), qe = new xe(288);
for (var ve = 0; ve < 144; ++ve)
  qe[ve] = 8;
for (var ve = 144; ve < 256; ++ve)
  qe[ve] = 9;
for (var ve = 256; ve < 280; ++ve)
  qe[ve] = 7;
for (var ve = 280; ve < 288; ++ve)
  qe[ve] = 8;
var Mt = new xe(32);
for (var ve = 0; ve < 32; ++ve)
  Mt[ve] = 5;
var _r = /* @__PURE__ */ Xe(qe, 9, 0), Fr = /* @__PURE__ */ Xe(qe, 9, 1), jr = /* @__PURE__ */ Xe(Mt, 5, 0), $r = /* @__PURE__ */ Xe(Mt, 5, 1), Gt = function(e) {
  for (var t = e[0], n = 1; n < e.length; ++n)
    e[n] > t && (t = e[n]);
  return t;
}, Ie = function(e, t, n) {
  var o = t / 8 | 0;
  return (e[o] | e[o + 1] << 8) >> (t & 7) & n;
}, Wt = function(e, t) {
  var n = t / 8 | 0;
  return (e[n] | e[n + 1] << 8 | e[n + 2] << 16) >> (t & 7);
}, yn = function(e) {
  return (e + 7) / 8 | 0;
}, At = function(e, t, n) {
  return (t == null || t < 0) && (t = 0), (n == null || n > e.length) && (n = e.length), new xe(e.subarray(t, n));
}, Ur = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "extra field too long",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data"
  // determined by unknown compression method
], Oe = function(e, t, n) {
  var o = new Error(t || Ur[e]);
  if (o.code = e, Error.captureStackTrace && Error.captureStackTrace(o, Oe), !n)
    throw o;
  return o;
}, Br = function(e, t, n, o) {
  var r = e.length, s = o ? o.length : 0;
  if (!r || t.f && !t.l)
    return n || new xe(0);
  var a = !n, h = a || t.i != 2, v = t.i;
  a && (n = new xe(r * 3));
  var g = function(M) {
    var S = n.length;
    if (M > S) {
      var R = new xe(Math.max(S * 2, M));
      R.set(n), n = R;
    }
  }, m = t.f || 0, l = t.p || 0, u = t.b || 0, f = t.l, c = t.d, d = t.m, p = t.n, b = r * 8;
  do {
    if (!f) {
      m = Ie(e, l, 1);
      var i = Ie(e, l + 1, 3);
      if (l += 3, i)
        if (i == 1)
          f = Fr, c = $r, d = 9, p = 5;
        else if (i == 2) {
          var A = Ie(e, l, 31) + 257, F = Ie(e, l + 10, 15) + 4, P = A + Ie(e, l + 5, 31) + 1;
          l += 14;
          for (var W = new xe(P), j = new xe(19), Z = 0; Z < F; ++Z)
            j[en[Z]] = Ie(e, l + Z * 3, 7);
          l += F * 3;
          for (var $ = Gt(j), H = (1 << $) - 1, N = Xe(j, $, 1), Z = 0; Z < P; ) {
            var C = N[Ie(e, l, H)];
            l += C & 15;
            var y = C >> 4;
            if (y < 16)
              W[Z++] = y;
            else {
              var L = 0, E = 0;
              for (y == 16 ? (E = 3 + Ie(e, l, 3), l += 2, L = W[Z - 1]) : y == 17 ? (E = 3 + Ie(e, l, 7), l += 3) : y == 18 && (E = 11 + Ie(e, l, 127), l += 7); E--; )
                W[Z++] = L;
            }
          }
          var k = W.subarray(0, A), O = W.subarray(A);
          d = Gt(k), p = Gt(O), f = Xe(k, d, 1), c = Xe(O, p, 1);
        } else
          Oe(1);
      else {
        var y = yn(l) + 4, w = e[y - 4] | e[y - 3] << 8, x = y + w;
        if (x > r) {
          v && Oe(0);
          break;
        }
        h && g(u + w), n.set(e.subarray(y, x), u), t.b = u += w, t.p = l = x * 8, t.f = m;
        continue;
      }
      if (l > b) {
        v && Oe(0);
        break;
      }
    }
    h && g(u + 131072);
    for (var U = (1 << d) - 1, B = (1 << p) - 1, T = l; ; T = l) {
      var L = f[Wt(e, l) & U], q = L >> 4;
      if (l += L & 15, l > b) {
        v && Oe(0);
        break;
      }
      if (L || Oe(2), q < 256)
        n[u++] = q;
      else if (q == 256) {
        T = l, f = null;
        break;
      } else {
        var J = q - 254;
        if (q > 264) {
          var Z = q - 257, K = Bt[Z];
          J = Ie(e, l, (1 << K) - 1) + ao[Z], l += K;
        }
        var G = c[Wt(e, l) & B], ne = G >> 4;
        G || Oe(3), l += G & 15;
        var O = Lr[ne];
        if (ne > 3) {
          var K = It[ne];
          O += Wt(e, l) & (1 << K) - 1, l += K;
        }
        if (l > b) {
          v && Oe(0);
          break;
        }
        h && g(u + 131072);
        var se = u + J;
        if (u < O) {
          var z = s - O, oe = Math.min(O, se);
          for (z + u < 0 && Oe(3); u < oe; ++u)
            n[u] = o[z + u];
        }
        for (; u < se; ++u)
          n[u] = n[u - O];
      }
    }
    t.l = f, t.p = T, t.b = u, t.f = m, f && (m = 1, t.m = d, t.d = c, t.n = p);
  } while (!m);
  return u != n.length && a ? At(n, 0, u) : n.subarray(0, u);
}, Pe = function(e, t, n) {
  n <<= t & 7;
  var o = t / 8 | 0;
  e[o] |= n, e[o + 1] |= n >> 8;
}, vt = function(e, t, n) {
  n <<= t & 7;
  var o = t / 8 | 0;
  e[o] |= n, e[o + 1] |= n >> 8, e[o + 2] |= n >> 16;
}, qt = function(e, t) {
  for (var n = [], o = 0; o < e.length; ++o)
    e[o] && n.push({ s: o, f: e[o] });
  var r = n.length, s = n.slice();
  if (!r)
    return { t: co, l: 0 };
  if (r == 1) {
    var a = new xe(n[0].s + 1);
    return a[n[0].s] = 1, { t: a, l: 1 };
  }
  n.sort(function(x, A) {
    return x.f - A.f;
  }), n.push({ s: -1, f: 25001 });
  var h = n[0], v = n[1], g = 0, m = 1, l = 2;
  for (n[0] = { s: -1, f: h.f + v.f, l: h, r: v }; m != r - 1; )
    h = n[n[g].f < n[l].f ? g++ : l++], v = n[g != m && n[g].f < n[l].f ? g++ : l++], n[m++] = { s: -1, f: h.f + v.f, l: h, r: v };
  for (var u = s[0].s, o = 1; o < r; ++o)
    s[o].s > u && (u = s[o].s);
  var f = new Le(u + 1), c = on(n[m - 1], f, 0);
  if (c > t) {
    var o = 0, d = 0, p = c - t, b = 1 << p;
    for (s.sort(function(A, F) {
      return f[F.s] - f[A.s] || A.f - F.f;
    }); o < r; ++o) {
      var i = s[o].s;
      if (f[i] > t)
        d += b - (1 << c - f[i]), f[i] = t;
      else
        break;
    }
    for (d >>= p; d > 0; ) {
      var y = s[o].s;
      f[y] < t ? d -= 1 << t - f[y]++ - 1 : ++o;
    }
    for (; o >= 0 && d; --o) {
      var w = s[o].s;
      f[w] == t && (--f[w], ++d);
    }
    c = t;
  }
  return { t: new xe(f), l: c };
}, on = function(e, t, n) {
  return e.s == -1 ? Math.max(on(e.l, t, n + 1), on(e.r, t, n + 1)) : t[e.s] = n;
}, zn = function(e) {
  for (var t = e.length; t && !e[--t]; )
    ;
  for (var n = new Le(++t), o = 0, r = e[0], s = 1, a = function(v) {
    n[o++] = v;
  }, h = 1; h <= t; ++h)
    if (e[h] == r && h != t)
      ++s;
    else {
      if (!r && s > 2) {
        for (; s > 138; s -= 138)
          a(32754);
        s > 2 && (a(s > 10 ? s - 11 << 5 | 28690 : s - 3 << 5 | 12305), s = 0);
      } else if (s > 3) {
        for (a(r), --s; s > 6; s -= 6)
          a(8304);
        s > 2 && (a(s - 3 << 5 | 8208), s = 0);
      }
      for (; s--; )
        a(r);
      s = 1, r = e[h];
    }
  return { c: n.subarray(0, o), n: t };
}, bt = function(e, t) {
  for (var n = 0, o = 0; o < t.length; ++o)
    n += e[o] * t[o];
  return n;
}, lo = function(e, t, n) {
  var o = n.length, r = yn(t + 2);
  e[r] = o & 255, e[r + 1] = o >> 8, e[r + 2] = e[r] ^ 255, e[r + 3] = e[r + 1] ^ 255;
  for (var s = 0; s < o; ++s)
    e[r + s + 4] = n[s];
  return (r + 4 + o) * 8;
}, Xn = function(e, t, n, o, r, s, a, h, v, g, m) {
  Pe(t, m++, n), ++r[256];
  for (var l = qt(r, 15), u = l.t, f = l.l, c = qt(s, 15), d = c.t, p = c.l, b = zn(u), i = b.c, y = b.n, w = zn(d), x = w.c, A = w.n, F = new Le(19), P = 0; P < i.length; ++P)
    ++F[i[P] & 31];
  for (var P = 0; P < x.length; ++P)
    ++F[x[P] & 31];
  for (var W = qt(F, 7), j = W.t, Z = W.l, $ = 19; $ > 4 && !j[en[$ - 1]]; --$)
    ;
  var H = g + 5 << 3, N = bt(r, qe) + bt(s, Mt) + a, C = bt(r, u) + bt(s, d) + a + 14 + 3 * $ + bt(F, j) + 2 * F[16] + 3 * F[17] + 7 * F[18];
  if (v >= 0 && H <= N && H <= C)
    return lo(t, m, e.subarray(v, v + g));
  var L, E, k, O;
  if (Pe(t, m, 1 + (C < N)), m += 2, C < N) {
    L = Xe(u, f, 0), E = u, k = Xe(d, p, 0), O = d;
    var U = Xe(j, Z, 0);
    Pe(t, m, y - 257), Pe(t, m + 5, A - 1), Pe(t, m + 10, $ - 4), m += 14;
    for (var P = 0; P < $; ++P)
      Pe(t, m + 3 * P, j[en[P]]);
    m += 3 * $;
    for (var B = [i, x], T = 0; T < 2; ++T)
      for (var q = B[T], P = 0; P < q.length; ++P) {
        var J = q[P] & 31;
        Pe(t, m, U[J]), m += j[J], J > 15 && (Pe(t, m, q[P] >> 5 & 127), m += q[P] >> 12);
      }
  } else
    L = _r, E = qe, k = jr, O = Mt;
  for (var P = 0; P < h; ++P) {
    var K = o[P];
    if (K > 255) {
      var J = K >> 18 & 31;
      vt(t, m, L[J + 257]), m += E[J + 257], J > 7 && (Pe(t, m, K >> 23 & 31), m += Bt[J]);
      var G = K & 31;
      vt(t, m, k[G]), m += O[G], G > 3 && (vt(t, m, K >> 5 & 8191), m += It[G]);
    } else
      vt(t, m, L[K]), m += E[K];
  }
  return vt(t, m, L[256]), m + E[256];
}, Ir = /* @__PURE__ */ new gn([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]), co = /* @__PURE__ */ new xe(0), Nr = function(e, t, n, o, r, s) {
  var a = s.z || e.length, h = new xe(o + a + 5 * (1 + Math.ceil(a / 7e3)) + r), v = h.subarray(o, h.length - r), g = s.l, m = (s.r || 0) & 7;
  if (t) {
    m && (v[0] = s.r >> 3);
    for (var l = Ir[t - 1], u = l >> 13, f = l & 8191, c = (1 << n) - 1, d = s.p || new Le(32768), p = s.h || new Le(c + 1), b = Math.ceil(n / 3), i = 2 * b, y = function(Y) {
      return (e[Y] ^ e[Y + 1] << b ^ e[Y + 2] << i) & c;
    }, w = new gn(25e3), x = new Le(288), A = new Le(32), F = 0, P = 0, W = s.i || 0, j = 0, Z = s.w || 0, $ = 0; W + 2 < a; ++W) {
      var H = y(W), N = W & 32767, C = p[H];
      if (d[N] = C, p[H] = N, Z <= W) {
        var L = a - W;
        if ((F > 7e3 || j > 24576) && (L > 423 || !g)) {
          m = Xn(e, v, 0, w, x, A, P, j, $, W - $, m), j = F = P = 0, $ = W;
          for (var E = 0; E < 286; ++E)
            x[E] = 0;
          for (var E = 0; E < 30; ++E)
            A[E] = 0;
        }
        var k = 2, O = 0, U = f, B = N - C & 32767;
        if (L > 2 && H == y(W - B))
          for (var T = Math.min(u, L) - 1, q = Math.min(32767, W), J = Math.min(258, L); B <= q && --U && N != C; ) {
            if (e[W + k] == e[W + k - B]) {
              for (var K = 0; K < J && e[W + K] == e[W + K - B]; ++K)
                ;
              if (K > k) {
                if (k = K, O = B, K > T)
                  break;
                for (var G = Math.min(B, K - 2), ne = 0, E = 0; E < G; ++E) {
                  var se = W - B + E & 32767, z = d[se], oe = se - z & 32767;
                  oe > ne && (ne = oe, C = se);
                }
              }
            }
            N = C, C = d[N], B += N - C & 32767;
          }
        if (O) {
          w[j++] = 268435456 | tn[k] << 18 | Yn[O];
          var M = tn[k] & 31, S = Yn[O] & 31;
          P += Bt[M] + It[S], ++x[257 + M], ++A[S], Z = W + k, ++F;
        } else
          w[j++] = e[W], ++x[e[W]];
      }
    }
    for (W = Math.max(W, Z); W < a; ++W)
      w[j++] = e[W], ++x[e[W]];
    m = Xn(e, v, g, w, x, A, P, j, $, W - $, m), g || (s.r = m & 7 | v[m / 8 | 0] << 3, m -= 7, s.h = p, s.p = d, s.i = W, s.w = Z);
  } else {
    for (var W = s.w || 0; W < a + g; W += 65535) {
      var R = W + 65535;
      R >= a && (v[m / 8 | 0] = g, R = a), m = lo(v, m + 1, e.subarray(W, R));
    }
    s.i = a;
  }
  return At(h, 0, o + yn(m) + r);
}, Yr = /* @__PURE__ */ (function() {
  for (var e = new Int32Array(256), t = 0; t < 256; ++t) {
    for (var n = t, o = 9; --o; )
      n = (n & 1 && -306674912) ^ n >>> 1;
    e[t] = n;
  }
  return e;
})(), zr = function() {
  var e = -1;
  return {
    p: function(t) {
      for (var n = e, o = 0; o < t.length; ++o)
        n = Yr[n & 255 ^ t[o]] ^ n >>> 8;
      e = n;
    },
    d: function() {
      return ~e;
    }
  };
}, Xr = function(e, t, n, o, r) {
  if (!r && (r = { l: 1 }, t.dictionary)) {
    var s = t.dictionary.subarray(-32768), a = new xe(s.length + e.length);
    a.set(s), a.set(e, s.length), e = a, r.w = s.length;
  }
  return Nr(e, t.level == null ? 6 : t.level, t.mem == null ? r.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(e.length))) * 1.5) : 20 : 12 + t.mem, n, o, r);
}, ho = function(e, t) {
  var n = {};
  for (var o in e)
    n[o] = e[o];
  for (var o in t)
    n[o] = t[o];
  return n;
}, ze = function(e, t) {
  return e[t] | e[t + 1] << 8;
}, je = function(e, t) {
  return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, Jt = function(e, t) {
  return je(e, t) + je(e, t + 4) * 4294967296;
}, Ae = function(e, t, n) {
  for (; n; ++t)
    e[t] = n, n >>>= 8;
};
function Cr(e, t) {
  return Xr(e, t || {}, 0, 0);
}
function Dr(e, t) {
  return Br(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var uo = function(e, t, n, o) {
  for (var r in e) {
    var s = e[r], a = t + r, h = o;
    Array.isArray(s) && (h = ho(o, s[1]), s = s[0]), ArrayBuffer.isView(s) ? n[a] = [s, h] : (n[a += "/"] = [new xe(0), h], uo(s, a, n, o));
  }
}, Cn = typeof TextEncoder < "u" && /* @__PURE__ */ new TextEncoder(), rn = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), Pr = 0;
try {
  rn.decode(co, { stream: !0 }), Pr = 1;
} catch {
}
var Vr = function(e) {
  for (var t = "", n = 0; ; ) {
    var o = e[n++], r = (o > 127) + (o > 223) + (o > 239);
    if (n + r > e.length)
      return { s: t, r: At(e, n - 1) };
    r ? r == 3 ? (o = ((o & 15) << 18 | (e[n++] & 63) << 12 | (e[n++] & 63) << 6 | e[n++] & 63) - 65536, t += String.fromCharCode(55296 | o >> 10, 56320 | o & 1023)) : r & 1 ? t += String.fromCharCode((o & 31) << 6 | e[n++] & 63) : t += String.fromCharCode((o & 15) << 12 | (e[n++] & 63) << 6 | e[n++] & 63) : t += String.fromCharCode(o);
  }
};
function Dn(e, t) {
  var n;
  if (Cn)
    return Cn.encode(e);
  for (var o = e.length, r = new xe(e.length + (e.length >> 1)), s = 0, a = function(g) {
    r[s++] = g;
  }, n = 0; n < o; ++n) {
    if (s + 5 > r.length) {
      var h = new xe(s + 8 + (o - n << 1));
      h.set(r), r = h;
    }
    var v = e.charCodeAt(n);
    v < 128 || t ? a(v) : v < 2048 ? (a(192 | v >> 6), a(128 | v & 63)) : v > 55295 && v < 57344 ? (v = 65536 + (v & 1047552) | e.charCodeAt(++n) & 1023, a(240 | v >> 18), a(128 | v >> 12 & 63), a(128 | v >> 6 & 63), a(128 | v & 63)) : (a(224 | v >> 12), a(128 | v >> 6 & 63), a(128 | v & 63));
  }
  return At(r, 0, s);
}
function Hr(e, t) {
  if (t) {
    for (var n = "", o = 0; o < e.length; o += 16384)
      n += String.fromCharCode.apply(null, e.subarray(o, o + 16384));
    return n;
  } else {
    if (rn)
      return rn.decode(e);
    var r = Vr(e), s = r.s, n = r.r;
    return n.length && Oe(8), s;
  }
}
var Zr = function(e, t) {
  return t + 30 + ze(e, t + 26) + ze(e, t + 28);
}, Gr = function(e, t, n) {
  var o = ze(e, t + 28), r = ze(e, t + 30), s = Hr(e.subarray(t + 46, t + 46 + o), !(ze(e, t + 8) & 2048)), a = t + 46 + o, h = Wr(e, a, r, n, je(e, t + 20), je(e, t + 24), je(e, t + 42)), v = h[0], g = h[1], m = h[2];
  return [ze(e, t + 10), v, g, s, a + r + ze(e, t + 32), m];
}, Wr = function(e, t, n, o, r, s, a) {
  var h = r == 4294967295, v = s == 4294967295, g = a == 4294967295, m = t + n, l = h + v + g;
  if (o && l) {
    for (; t + 4 < m; t += 4 + ze(e, t + 2))
      if (ze(e, t) == 1)
        return [
          h ? Jt(e, t + 4 + 8 * v) : r,
          v ? Jt(e, t + 4) : s,
          g ? Jt(e, t + 4 + 8 * (v + h)) : a,
          1
        ];
    o < 2 && Oe(13);
  }
  return [r, s, a, 0];
}, sn = function(e) {
  var t = 0;
  if (e)
    for (var n in e) {
      var o = e[n].length;
      o > 65535 && Oe(9), t += o + 4;
    }
  return t;
}, Pn = function(e, t, n, o, r, s, a, h) {
  var v = o.length, g = n.extra, m = h && h.length, l = sn(g);
  Ae(e, t, a != null ? 33639248 : 67324752), t += 4, a != null && (e[t++] = 20, e[t++] = n.os), e[t] = 20, t += 2, e[t++] = n.flag << 1 | (s < 0 && 8), e[t++] = r && 8, e[t++] = n.compression & 255, e[t++] = n.compression >> 8;
  var u = new Date(n.mtime == null ? Date.now() : n.mtime), f = u.getFullYear() - 1980;
  if ((f < 0 || f > 119) && Oe(10), Ae(e, t, f << 25 | u.getMonth() + 1 << 21 | u.getDate() << 16 | u.getHours() << 11 | u.getMinutes() << 5 | u.getSeconds() >> 1), t += 4, s != -1 && (Ae(e, t, n.crc), Ae(e, t + 4, s < 0 ? -s - 2 : s), Ae(e, t + 8, n.size)), Ae(e, t + 12, v), Ae(e, t + 14, l), t += 16, a != null && (Ae(e, t, m), Ae(e, t + 6, n.attrs), Ae(e, t + 10, a), t += 14), e.set(o, t), t += v, l)
    for (var c in g) {
      var d = g[c], p = d.length;
      Ae(e, t, +c), Ae(e, t + 2, p), e.set(d, t + 4), t += 4 + p;
    }
  return m && (e.set(h, t), t += m), t;
}, qr = function(e, t, n, o, r) {
  Ae(e, t, 101010256), Ae(e, t + 8, n), Ae(e, t + 10, n), Ae(e, t + 12, o), Ae(e, t + 16, r);
};
function Jr(e, t) {
  t || (t = {});
  var n = {}, o = [];
  uo(e, "", n, t);
  var r = 0, s = 0;
  for (var a in n) {
    var h = n[a], v = h[0], g = h[1], m = g.level == 0 ? 0 : 8, l = Dn(a), u = l.length, f = g.comment, c = f && Dn(f), d = c && c.length, p = sn(g.extra);
    u > 65535 && Oe(11);
    var b = m ? Cr(v, g) : v, i = b.length, y = zr();
    y.p(v), o.push(ho(g, {
      size: v.length,
      crc: y.d(),
      c: b,
      f: l,
      m: c,
      u: u != a.length || c && f.length != d,
      o: r,
      compression: m
    })), r += 30 + u + p + i, s += 76 + 2 * (u + p) + (d || 0) + i;
  }
  for (var w = new xe(s + 22), x = r, A = s - r, F = 0; F < o.length; ++F) {
    var l = o[F];
    Pn(w, l.o, l, l.f, l.u, l.c.length);
    var P = 30 + l.f.length + sn(l.extra);
    w.set(l.c, l.o + P), Pn(w, r, l, l.f, l.u, l.c.length, l.o, l.m), r += 16 + P + (l.m ? l.m.length : 0);
  }
  return qr(w, r, o.length, A, x), w;
}
function Kr(e, t) {
  for (var n = {}, o = e.length - 22; je(e, o) != 101010256; --o)
    (!o || e.length - o > 65558) && Oe(13);
  var r = ze(e, o + 8);
  if (!r)
    return {};
  var s = je(e, o + 16), a = je(e, o - 20) == 117853008;
  if (a) {
    var h = je(e, o - 12);
    a = je(e, h) == 101075792, a && (r = je(e, h + 32), s = je(e, h + 48));
  }
  for (var v = t && t.filter, g = 0; g < r; ++g) {
    var m = Gr(e, s, a), l = m[0], u = m[1], f = m[2], c = m[3], d = m[4], p = m[5], b = Zr(e, p);
    s = d, (!v || v({
      name: c,
      size: u,
      originalSize: f,
      compression: l
    })) && (l ? l == 8 ? n[c] = Dr(e.subarray(b, b + u), { out: new xe(f) }) : Oe(14, "unknown compression type " + l) : n[c] = At(e, b, b + u));
  }
  return n;
}
const Ut = 200, an = 64 * 1024 * 1024, ln = new TextDecoder("utf-8", { fatal: !0 });
function vn(e) {
  if (!e || e.startsWith("/") || /^[A-Za-z]:/.test(e) || e.includes("\\") || e.includes("\0") || e.split("/").includes(".."))
    throw new Error(`ZIP entry ${JSON.stringify(e)}: path must be relative, without .. or backslashes`);
}
function cn(e) {
  const t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = (u = "(archive)") => {
    throw new Error(`ZIP entry ${JSON.stringify(u)}: invalid or truncated ZIP`);
  }, o = (u) => u >= 0 && u + 2 <= e.length ? t.getUint16(u, !0) : n(), r = (u) => u >= 0 && u + 4 <= e.length ? t.getUint32(u, !0) : n();
  let s = e.length - 22;
  for (; s >= Math.max(0, e.length - 65557) && !(r(s) === 101010256 && s + 22 + o(s + 20) === e.length); s--)
    ;
  (s < 0 || s < e.length - 65557) && n(), (o(s + 4) || o(s + 6) || o(s + 8) !== o(s + 10)) && n();
  const a = o(s + 10), h = r(s + 16), v = h + r(s + 12);
  v !== s && n();
  const g = [], m = /* @__PURE__ */ new Set();
  let l = h;
  for (let u = 0; u < a; u++) {
    (l + 46 > v || r(l) !== 33639248) && n();
    const f = o(l + 28), c = l + 46 + f + o(l + 30) + o(l + 32);
    c > v && n();
    let d;
    try {
      d = ln.decode(e.subarray(l + 46, l + 46 + f));
    } catch {
      throw new Error("ZIP entry (invalid UTF-8 name): invalid filename");
    }
    if (vn(d), u >= Ut) throw new Error(`ZIP entry ${JSON.stringify(d)}: more than ${Ut} entries`);
    if (m.has(d)) throw new Error(`ZIP entry ${JSON.stringify(d)}: duplicate entry`);
    m.add(d);
    const p = r(l + 24), b = r(l + 20), i = r(l + 42);
    if (p > an || b > an) throw new Error(`ZIP entry ${JSON.stringify(d)}: exceeds 64 MB`);
    if (o(l + 10) !== 0) throw new Error(`ZIP entry ${JSON.stringify(d)}: expected stored compression (method 0)`);
    if (o(l + 8) & 1) throw new Error(`ZIP entry ${JSON.stringify(d)}: encrypted entries are not supported`);
    (b !== p || i + 30 > h || r(i) !== 67324752) && n(d);
    const y = i + 30 + o(i + 26) + o(i + 28);
    (y + p > h || o(i + 8) !== 0 || o(i + 6) !== o(l + 8)) && n(d);
    let w;
    try {
      w = ln.decode(e.subarray(i + 30, i + 30 + o(i + 26)));
    } catch {
      n(d);
    }
    w !== d && n(d), g.push({ name: d, offset: i, start: y, size: p, central: l }), l = c;
  }
  return l !== v && n(), { files: g };
}
function Qr(e) {
  const t = e instanceof Uint8Array ? e : new Uint8Array(e), n = cn(t), o = Kr(t, { filter: (s) => s.name !== "__proto__" }), r = /* @__PURE__ */ Object.create(null);
  for (const s of n.files) {
    const a = s.name === "__proto__" ? t.slice(s.start, s.start + s.size) : o[s.name];
    if (!(a instanceof Uint8Array) || a.length !== s.size) throw new Error(`ZIP entry ${JSON.stringify(s.name)}: invalid size`);
    r[s.name] = a;
  }
  return r;
}
function ss(e, t = {}) {
  const n = Object.hasOwn(e, "avatar.json") ? e["avatar.json"] : void 0, o = n ? ht(JSON.parse(ln.decode(n))) : no("Avatar"), r = n && !t.manifest ? n : new TextEncoder().encode(JSON.stringify(ht({ ...o, ...t.manifest }), null, 2) + `
`), s = /* @__PURE__ */ Object.create(null);
  s["avatar.json"] = r;
  for (const [u, f] of Object.entries(e)) u !== "avatar.json" && (s[u] = f);
  for (const [u, [f, c]] of Object.entries(s).entries()) {
    if (vn(f), u >= Ut) throw new Error(`ZIP entry ${JSON.stringify(f)}: more than ${Ut} entries`);
    if (c.byteLength > an) throw new Error(`ZIP entry ${JSON.stringify(f)}: exceeds 64 MB`);
  }
  const a = oo(s);
  if (a.length) throw new Error(a.join(`
`));
  let h = "proto0000";
  for (let u = 0; Object.hasOwn(s, h); u++) h = `proto${String(u + 1).padStart(4, "0")}`;
  const v = Object.fromEntries(Object.entries(s).map(([u, f]) => [u === "__proto__" ? h : u, f])), g = Jr(v, { level: 0 });
  if (Object.hasOwn(s, "__proto__")) {
    const u = cn(g).files.find((c) => c.name === h), f = new TextEncoder().encode("__proto__");
    g.set(f, u.offset + 30), g.set(f, u.central + 46);
  }
  const m = cn(g), l = m.files.find((u) => u.name === "avatar.json");
  if (l.offset !== 0) {
    const u = l.start + l.size - l.offset, f = new Uint8Array(g.length);
    f.set(g.subarray(l.offset, l.offset + u)), f.set(g.subarray(0, l.offset), u), f.set(g.subarray(l.offset + u), l.offset + u);
    const c = new DataView(f.buffer);
    for (const d of m.files) c.setUint32(d.central + 42, d === l ? 0 : d.offset < l.offset ? d.offset + u : d.offset, !0);
    return f;
  }
  return g;
}
const es = (e) => JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(e));
function at(e, t) {
  try {
    return es(e);
  } catch {
    throw new Error(`${t}: invalid UTF-8 JSON`);
  }
}
function fo(e, t, n, o) {
  return [
    "layers.json",
    "base.png",
    "hairmask.png",
    ...o?.cloth?.length ? ["base_cloth.png"] : [],
    ...Object.keys(e?.layers ?? {}).map((r) => `${r}.png`),
    ...t ? ["sprites/sprites.json", ...Object.keys(t.layers ?? {}).map((r) => `sprites/${r}.png`)] : [],
    // malformed entries are left to validateAvatarFiles, which reports them
    ...n ? ["overlays/overlays.json", ...(Array.isArray(n.overlays) ? n.overlays : []).flatMap((r) => typeof r?.file == "string" ? [`overlays/${r.file}`] : [])] : []
  ];
}
function mo(e) {
  const t = oo(e);
  if (t.length) throw new Error(t.join(`
`));
}
function po(e) {
  return !!e && typeof e == "object" && "manifest" in e && "rig" in e && "assets" in e && "release" in e;
}
function Kt(e) {
  const t = Qr(e);
  if (!Object.hasOwn(t, "avatar.json")) throw new Error("avatar.json: missing file in .mavatar archive");
  mo(t);
  const n = ht(at(t["avatar.json"], "avatar.json")), o = hn(at(t["rig.json"], "rig.json")), r = t["built/overlays/overlays.json"] ? at(t["built/overlays/overlays.json"], "built/overlays/overlays.json") : void 0, s = fo(
    at(t["built/layers.json"], "built/layers.json"),
    t["built/sprites/sprites.json"] ? at(t["built/sprites/sprites.json"], "built/sprites/sprites.json") : void 0,
    r,
    o
  ), a = {}, h = [], v = () => {
    h.splice(0).forEach((g) => URL.revokeObjectURL(g));
  };
  try {
    for (const g of new Set(s)) {
      const m = URL.createObjectURL(new Blob([new Uint8Array(t[`built/${g}`])], { type: g.endsWith(".json") ? "application/json" : "image/png" }));
      h.push(m), a[g] = m;
    }
  } catch (g) {
    throw v(), g;
  }
  return { manifest: n, rig: o, assets: a, release: v };
}
async function ts(e, t = {}) {
  if (po(e)) return e;
  if (e instanceof Blob) return Kt(await e.arrayBuffer());
  if (e instanceof ArrayBuffer || e instanceof Uint8Array) return Kt(e);
  const n = new URL(e, typeof location > "u" ? void 0 : location.href);
  if (/\.mavatar$/i.test(n.pathname)) {
    const p = await fetch(n);
    if (!p.ok) throw new Error(`.mavatar: could not load (${p.status})`);
    return Kt(await p.arrayBuffer());
  }
  n.pathname.endsWith("/") || (n.pathname += "/");
  const o = (p) => {
    const b = new URL(n);
    return b.pathname += p.split("/").map(encodeURIComponent).join("/"), t.version !== void 0 && b.searchParams.set("v", String(t.version)), b.href;
  }, r = {};
  async function s(p, b = !1) {
    const i = await fetch(o(p));
    if (b && (i.status === 404 || i.ok && i.headers.get("content-type")?.includes("text/html"))) return;
    if (!i.ok) throw new Error(`${p}: could not load (${i.status})`);
    const y = new Uint8Array(await i.arrayBuffer());
    return r[p] = y, at(y, p);
  }
  const a = t.rigFile ?? "rig.json";
  vn(a);
  const [h, v, g, m, l] = await Promise.all([
    s(a),
    s("built/layers.json"),
    s("avatar.json", !0),
    s("built/sprites/sprites.json", !0),
    s("built/overlays/overlays.json", !0)
  ]);
  Array.isArray(h?.eyes) && Array.isArray(v?.eyes) && (h.eyes = h.eyes.map((p, b) => {
    if (!p || typeof p != "object") return p;
    const i = { ...p };
    for (const y of ["x0", "x1", "top", "bot"]) i[y] === void 0 && (i[y] = v.eyes[b]?.[y]);
    return i;
  })), r["rig.json"] = new TextEncoder().encode(JSON.stringify(h));
  const u = fo(v, m, l, h);
  for (const p of u) p.endsWith(".png") && (r[`built/${p}`] = { size: 1 });
  mo(r);
  const f = hn(h), c = Object.fromEntries(u.map((p) => [p, o(`built/${p}`)])), d = decodeURIComponent(n.pathname.split("/").filter(Boolean).at(-1) ?? "Avatar");
  return { manifest: g === void 0 ? no(d) : ht(g), rig: f, assets: c, release() {
  } };
}
async function as(e, t, n = {}) {
  const o = !po(t), r = await ts(t);
  try {
    const s = n.lipSync === void 0 ? r.manifest.lipSync : { ...r.manifest.lipSync, ...un(n.lipSync) }, a = n.expressions === void 0 ? r.manifest.expressions : Er(r.manifest.expressions, dn(n.expressions)), h = await kr(e, {
      ...n,
      ...s === void 0 ? {} : { lipSync: s },
      ...a === void 0 ? {} : { expressions: a },
      customExpressions: n.customExpressions ?? r.manifest.customExpressions,
      rig: r.rig,
      assets: r.assets
    }), v = h.destroy.bind(h);
    let g = !1;
    return Object.assign(h, { package: r, destroy() {
      if (!g) {
        g = !0;
        try {
          v();
        } finally {
          o && r.release();
        }
      }
    } });
  } catch (s) {
    throw o && r.release(), s;
  }
}
export {
  xt as ARM_DEFAULTS,
  br as CUSTOM_EXPRESSION_NAME_RE,
  Un as CUSTOM_EXPRESSION_PARAMETER_RANGES,
  wr as CUSTOM_EYE_SPRITE_RE,
  xr as CUSTOM_MOUTH_SPRITE_RE,
  ct as DEFAULT_LIGHTING,
  os as LIVE_EXPRESSIONS,
  $n as MAX_CUSTOM_EXPRESSIONS,
  Ot as PARAMS,
  rs as attachAudioLipSync,
  ns as colorHex,
  kr as createMeshAvatar,
  Rr as createVowelDetector,
  Mr as isCustomExpressionName,
  as as loadMeshAvatar,
  ts as openAvatar,
  ss as packAvatar,
  Qn as parseCustomExpressions,
  _o as parseLighting,
  ht as parseManifest,
  hn as parseRig,
  Qr as unpackAvatar,
  oo as validateAvatarFiles,
  Hn as validateRig
};
