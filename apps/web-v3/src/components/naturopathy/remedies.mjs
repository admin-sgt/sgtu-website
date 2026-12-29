/**
 * The ledge of "What naturopathy works with": a copper bowl of water, wet clay, coloured glass, fruit, linen and a rolled mat before a lime-washed
 * wall. The picture is worked out ray by ray (a small path tracer over distance fields); none of it is a photograph. Two pictures come out, the
 * same to the pixel: the ledge in the shade, and the ledge in the sun. The page lets the second one through where its patch of sunlight is.
 * Each thing stands in the middle of its sixth of the width between 3% and 97%, where its text is. Run in Node:
 *   node src/components/naturopathy/remedies.mjs [width] [samples] [folder]
 */
import { availableParallelism } from "node:os";
import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";

const { sin, cos, sqrt, abs, max, min, floor, hypot, exp, atan2, PI } = Math;
const clamp = (v, a = 0, b = 1) => min(b, max(a, v)), mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const lin = (hex) => [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2), blend = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const hash = (x, y) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const noise = (x, y) => { const a = floor(x), b = floor(y), u = x - a, v = y - b, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v); return mix(mix(hash(a, b), hash(a + 1, b), s), mix(hash(a, b + 1), hash(a + 1, b + 1), s), t); };
const fbm = (x, y, n = 4) => { let v = 0, k = 0.5; for (let i = 0; i < n; i++) { v += k * noise(x + i * 17.3, y); k /= 2; x *= 2; y *= 2; } return v; };

/* ── Shapes ── In units of one sixth of the row; y is up, z comes towards the eye, the wall is at 0. */
const smin = (a, b, k) => { const h = clamp(0.5 + (0.5 * (b - a)) / k); return mix(b, a, h) - k * h * (1 - h); };
const box = (x, y, z, w, h, d, r) => { const a = abs(x) - w + r, b = abs(y) - h + r, c = abs(z) - d + r; return hypot(max(a, 0), max(b, 0), max(c, 0)) + min(max(a, b, c), 0) - r; };
const rod = (x, y, z, w, h, r) => { const a = hypot(x, z) - w + r, b = abs(y) - h + r; return hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r; };
const egg = (x, y, z, a, b, c) => { const k = hypot(x / a, y / b, z / c), g = hypot(x / (a * a), y / (b * b), z / (c * c)); return g ? (k * (k - 1)) / g : -a; };
/** A hollow bowl: the part of a sphere below a height, with a thickness. */
const bowl = (r, y, R, h, t) => { const w = sqrt(R * R - h * h); return (h * r < w * y ? hypot(r - w, y - h) : abs(hypot(r, y) - R)) - t; };
const seg = (x, y, z, a, b, r) => { const p = [x - a[0], y - a[1], z - a[2]], q = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], t = clamp((p[0] * q[0] + p[1] * q[1] + p[2] * q[2]) / (q[0] ** 2 + q[1] ** 2 + q[2] ** 2)); return hypot(p[0] - q[0] * t, p[1] - q[1] * t, p[2] - q[2] * t) - r; };
let part = 0;
const near = (list) => { let d = 9; for (let i = 0; i < list.length; i += 2) if (list[i] < d) { d = list[i]; part = list[i + 1]; } return d; };
const M = { wall: 1, stone: 2, copper: 3, water: 4, pot: 5, clay: 6, stick: 7, red: 8, amber: 9, green: 10, blue: 11, cork: 12, china: 13, orange: 14, lemon: 15, lime: 16, leaf: 17, cut: 18, towelA: 19, towelB: 20, towelC: 21, mat: 22, strap: 23, oil: 24 };

const vessel = (x, y, z) => { // a small copper pot with a neck
  const r = hypot(x, z), body = egg(x, y - 0.15, z, 0.165, 0.15, 0.165), neck = rod(x, y - 0.3, z, 0.082 + 0.03 * smooth(0.32, 0.4, y), 0.07, 0.01), rim = hypot(r - 0.112, y - 0.375) - 0.0115;
  return max(smin(min(smin(body, neck, 0.06), rim), 9, 0.001), -rod(x, y - 0.36, z, 0.088, 0.09, 0.01), -y);
};
const flask = (x, y, z, w, h) => smin(smin(rod(x, y - h / 2, z, w, h / 2, 0.028), rod(x, y - h - 0.05, z, w * 0.36, 0.085, 0.004), 0.055), hypot(hypot(x, z) - w * 0.38, y - h - 0.125) - 0.011, 0.012);
const FLASKS = [[-0.315, 0.34, 0.1, 0.36, M.red], [-0.1, 0.46, 0.092, 0.47, M.amber], [0.11, 0.33, 0.1, 0.4, M.green], [0.32, 0.45, 0.094, 0.52, M.blue]];
const LEAVES = [[0.2, 0.41, 0.6, 0.5, 0.5, 0.35], [-0.27, 0.4, 0.62, 2.7, 0.35, -0.3], [0.05, 0.53, 0.42, 1.2, 0.8, 0.4], [-0.33, 0.018, 0.86, 0.4, 0.02, 0.05]];
const fold = (x, y, z, w, h, d, s) => { // three layers of folded cloth, a little uneven
  const u = (fbm(x * 2.2 + s, z * 2.2, 2) - 0.5) * 0.016, t = h / 3; let v = 9;
  for (let i = 0; i < 3; i++) { const k = 1 - 0.012 * ((i * 7 + s) % 3); v = smin(v, box(x + 0.006 * ((i + s) % 2), y - t * (2 * i + 1) - u * (i + 1) * 0.6, z, w * k, t * 1.02, d * k, t * 0.92), 0.006); }
  return v;
};
const THINGS = [
  { // water: a wide copper bowl with rings running out, and a small pot
    box: [-0.44, 0, 0.12, 0.47, 0.46, 1],
    at(x, y, z) {
      const X = x + 0.06, Z = z - 0.6, r = hypot(X, Z), c = y - 0.385, level = -0.085, q = hypot(X - 0.05, Z - 0.02), wave = 0.0042 * sin(q * 92) * exp(-q * 5.5) * smooth(0, 0.03, q) + (noise(X * 9, Z * 9) - 0.5) * 0.0025;
      const shell = min(bowl(r, c, 0.355, 0.02, 0.0085), hypot(r - 0.357, c - 0.022) - 0.0135), foot = rod(X, y - 0.022, Z, 0.165, 0.024, 0.008);
      return near([smin(shell, foot, 0.02), M.copper, max(c - level - wave, hypot(r, c) - 0.35), M.water, vessel(x - 0.31, y, z - 0.3), M.copper]);
    },
  },
  { // earth: a clay pot full of wet clay, stirred, with the wooden stick still in it
    box: [-0.44, 0, 0.12, 0.47, 0.66, 1.02],
    at(x, y, z) {
      const X = x, Z = z - 0.6, r = hypot(X, Z), c = y - 0.36, a = atan2(Z, X), turn = 0.019 * sin(r * 40 - a * 1 + fbm(X * 4, Z * 4, 2) * 2.4) * smooth(0.34, 0.24, r) + (fbm(X * 9, Z * 9, 4) - 0.5) * 0.028 + 0.05 * exp(-r * r * 26);
      const shell = min(bowl(r, c, 0.36, -0.02, 0.017), hypot(r - 0.362, c + 0.012) - 0.024), ring = hypot(r - 0.372, c + 0.075) - 0.008;
      return near([smin(smin(shell, ring, 0.012), rod(X, y - 0.02, Z, 0.19, 0.022, 0.01), 0.03), M.pot, max(c + 0.075 - turn, hypot(r, c) - 0.352), M.clay, seg(x, y, z, [0.02, 0.27, 0.58], [0.31, 0.6, 0.44], 0.0165 + 0.006 * smooth(0.45, 0.3, y)), M.stick]) * 0.86;
    },
  },
  { // light: four bottles of coloured glass, whose colour falls on the ledge and the wall
    box: [-0.44, 0, 0.2, 0.44, 0.74, 0.6],
    at(x, y, z) { let d = 9, m = 0; for (const [a, b, w, h, c] of FLASKS) { const X = x - a, Z = z - b, r = hypot(X, Z) - w - 0.02; if (r > d) continue; const v = flask(X, y - 0.001, Z, w, h), k = rod(X, y - h - 0.16, Z, w * 0.3, 0.036, 0.008); if (v < d) { d = v; m = c; } if (k < d) { d = k; m = M.cork; } } part = m; return d; },
  },
  { // food: fruit and leaves in a white bowl, and half an orange
    box: [-0.46, 0, 0.14, 0.48, 0.62, 1.05],
    at(x, y, z) {
      const X = x + 0.02, Z = z - 0.52, r = hypot(X, Z), c = y - 0.34, shell = smin(bowl(r, c, 0.34, -0.03, 0.013), rod(X, y - 0.02, Z, 0.15, 0.022, 0.008), 0.03), l = [shell, M.china];
      const ball = (a, b, e, s, m) => l.push(hypot(x - a, y - b, z - e) - s + 0.0011 * sin(260 * (x - a)) * sin(260 * (y - b)) * sin(260 * (z - e)) + 0.02 * exp(-((hypot(x - a - 0.03, z - e - 0.02) / 0.022) ** 2)) * (y > b ? 1 : 0), m);
      const lemon = (a, b, e, t, m, s = 1) => { const u = (x - a) * cos(t) + (z - e) * sin(t), w = -(x - a) * sin(t) + (z - e) * cos(t); l.push(smin(egg(u, y - b, w, 0.125 * s, 0.093 * s, 0.093 * s), egg(u - 0.118 * s, y - b, w, 0.032 * s, 0.024 * s, 0.024 * s), 0.03) + (noise(u * 70, atan2(y - b, w) * 9) - 0.5) * 0.0022, m); };
      ball(-0.15, 0.36, 0.6, 0.125, M.orange); ball(0.1, 0.355, 0.66, 0.12, M.orange); ball(0.02, 0.36, 0.38, 0.125, M.orange); lemon(-0.03, 0.475, 0.55, 0.5, M.lemon); lemon(0.18, 0.44, 0.48, 1.9, M.lime, 0.86);
      // Half an orange, its face to the eye and a little up.
      const hx = x - 0.31, hy = y - 0.112, hz = z - 0.86, f = hz * 0.86 + hy * 0.42 + hx * -0.28, half = max(hypot(hx, hy, hz) - 0.115, f / 1.0) - 0.0015; l.push(half, f > -0.006 ? M.cut : M.orange);
      for (const [a, b, e, t, up, bend] of LEAVES) { const px = x - a, pz = z - e, u = px * cos(t) + pz * sin(t), w = -px * sin(t) + pz * cos(t), v = y - b - up * u * 0.45 + bend * u * u * 2.2 + abs(w) * -0.22; l.push(egg(u, v, w, 0.135, 0.006, 0.05) * 0.6, M.leaf); }
      return near(l) * 0.9;
    },
  },
  { // touch: folded linen and a small bottle of oil
    box: [-0.44, 0, 0.16, 0.46, 0.48, 1.02],
    at(x, y, z) {
      const X = x + 0.07, Z = z - 0.52, t = (a, b) => [X * cos(a) + Z * sin(a) + b, -X * sin(a) + Z * cos(a)], a = t(0.05, 0), b = t(-0.04, 0.012), c = t(0.09, -0.01), e = fbm(X * 90, y * 90 + Z * 90, 1) * 0.0012;
      const o = hypot(x - 0.35, z - 0.86);
      return near([fold(a[0], y, a[1], 0.345, 0.074, 0.27, 1) - e, M.towelA, fold(b[0], y - 0.15, b[1], 0.33, 0.068, 0.26, 2) - e, M.towelB, fold(c[0], y - 0.288, c[1], 0.315, 0.066, 0.25, 0) - e, M.towelC, o < 0.12 ? flask(x - 0.35, y - 0.001, z - 0.86, 0.066, 0.13) : o - 0.09, M.oil, rod(x - 0.35, y - 0.29, z - 0.86, 0.026, 0.032, 0.006), M.cork]) * 0.85;
    },
  },
  { // breath: a rolled mat with its two straps, and a cork block
    box: [-0.47, 0, 0.12, 0.47, 0.5, 1.08],
    at(x, y, z) {
      const X = x + 0.02, Y = y - 0.187, Z = z - 0.62, t = 0.62, u = X * cos(t) - Z * sin(t), w = X * sin(t) + Z * cos(t), r = hypot(Y, w), a = (atan2(Y, w) / (2 * PI) + 1.6) % 1, R = 0.168 + 0.017 * a, end = abs(u) - 0.36, turn = abs((((r / 0.017 - a) % 1) + 1) % 1 - 0.5) * 0.017;
      const roll = max(r - R, end + 0.012 * smooth(0.0045, 0.001, 0.0085 - turn)), s = max(r - R - 0.0045, abs(abs(u) - 0.2) - 0.02);
      return near([roll * 0.8, M.mat, s * 0.8, M.strap, box((x - 0.2) * cos(0.2) + (z - 0.28) * sin(0.2), y - 0.21, -(x - 0.2) * sin(0.2) + (z - 0.28) * cos(0.2), 0.13, 0.209, 0.075, 0.018), M.cork]);
    },
  },
];
const CX = THINGS.map((_, i) => i - 2.5);

/* ── Light and stuff ── */
const unit = (v) => { const l = hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };
const SUN = unit([-0.62, 0.56, 0.7]), SUNLIGHT = [5.6, 4.75, 3.5], WIDE = 6 / 0.94, TILT = 0.36, LEDGE = 1.16;
const FACE = [0, -sin(TILT), -cos(TILT)], UP = [0, cos(TILT), -sin(TILT)];
/** The room in front of the ledge: a pale ceiling, a tall window on the left, a dark floor. After a matt surface (`soft`) the window is spread out, which keeps the grain away. */
const room = (d, o, soft) => { const w = soft ? 0.34 * smooth(0.55, -0.9, d[0] - d[2] * 0.3) : smooth(0.1, 0.2, d[2]) * smooth(-0.78, -0.7, d[0]) * smooth(-0.24, -0.32, d[0]) * smooth(0.02, 0.1, d[1]) * smooth(0.8, 0.7, d[1]) * (abs(d[0] + 0.5) < 0.014 ? 0.25 : 1), k = 0.16 + 0.5 * smooth(-0.35, 0.9, d[1]); o[0] = k * 0.93 + w * 3.4; o[1] = k * 1 + w * 3.6; o[2] = k * 0.98 + w * 3.5; };
/** Bamboo outside the window: its leaves hang together in places and take the sun away there. */
const dapple = (x, y, z) => {
  const u = (x - (SUN[0] / SUN[2]) * z) / 0.62, v = (y - (SUN[1] / SUN[2]) * z) / 0.62, a = floor(u), b = floor(v); let s = 1;
  for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) {
    const A = a + i, B = b + j; if (noise(A * 0.42 + 7, B * 0.6 + 2) < 0.47) continue;
    for (let k = 0; k < 4; k++) {
      const h = (n) => hash(A * 31 + k * 7 + n, B * 17 + n * 3), t = -0.95 + (h(1) - 0.5) * 1.1, c = cos(t), q = sin(t), X = u - A - 0.5 - (h(2) - 0.5) * 0.7, Y = v - B - 0.5 - (h(3) - 0.5) * 0.7, l = (X * c + Y * q) / (0.34 + 0.16 * h(4)), w = abs(-X * q + Y * c);
      if (abs(l) < 1) s *= 1 - 0.5 * smooth(0.03, -0.022, w - 0.062 * (1 - l * l) * (1 - 0.35 * l));
    }
  }
  return max(s, 0.3);
};
const GLASS = { [M.red]: [0.9, 13, 15], [M.amber]: [0.25, 3.4, 19], [M.green]: [11, 1.3, 9], [M.blue]: [16, 5, 0.7], [M.oil]: [0.6, 3.6, 17], [M.water]: [2.2, 0.55, 0.65] };
const C = Object.fromEntries(Object.entries({ wallA: "#6b7a5e", wallB: "#8f9a7d", stoneA: "#cfc4ae", stoneB: "#e6dcc8", pot: "#b5623a", potB: "#d08a5c", clay: "#7a5138", clayB: "#99694a", stick: "#b98a56", cork: "#b98a5c", corkB: "#8a5f3a", china: "#efe9dc", orange: "#ee7f12", lemon: "#f4c81f", lime: "#7fa52b", leaf: "#33702d", linen: "#ece2cd", green: "#6f8a66", terra: "#bb7a58", mat: "#2a7788", strap: "#ead9b6", pith: "#f3d9a4", flesh: "#f59a26", flesh2: "#e8780f" }).map(([k, v]) => [k, lin(v)]));
/** What a surface is made of: its colour, how much of it shines and how rough the shine is, and whether it is metal. */
function stuff(m, x, y, z, i) {
  const X = i < 0 ? x : x - CX[i];
  switch (m) {
    case M.wall: { const a = fbm(x * 1.1 + 5, y * 1.3, 5), b = fbm(x * 5, y * 2.2 + 9, 4); return [blend(C.wallA, C.wallB, clamp((a - 0.42) * 2.3 + (b - 0.5) * 0.7 + 0.3)), 0, 1]; }
    case M.stone: { const a = fbm(x * 2.2 + 3, z * 5 + y * 4, 5), b = fbm(x * 34, z * 40 + y * 40, 2), pit = smooth(0.66, 0.74, b); return [blend(blend(C.stoneA, C.stoneB, clamp((a - 0.3) * 2)), C.stoneA, pit * 0.8), 0.03, 0.3]; }
    case M.copper: { const t = fbm(x * 7, y * 7 + z * 7, 4); return [blend([0.86, 0.42, 0.22], [0.62, 0.24, 0.11], smooth(0.42, 0.72, t)), 1, 0.13 + 0.12 * t, true]; }
    case M.pot: { const t = fbm(x * 5, y * 16 + z * 3, 4); return [blend(C.pot, C.potB, clamp((t - 0.35) * 1.7)), 0.03, 0.55]; }
    case M.clay: { const t = fbm(x * 6, z * 6, 4); return [blend(C.clay, C.clayB, t), 0.055, 0.2]; }
    case M.stick: { const t = fbm(X * 60 - y * 50, z * 9, 3); return [blend(C.stick, C.corkB, clamp(t * 0.9 - 0.15)), 0.03, 0.4]; }
    case M.cork: { const t = fbm(x * 45 + z * 31, y * 45 + z * 12, 3); return [blend(C.cork, C.corkB, smooth(0.45, 0.72, t)), 0, 1]; }
    case M.china: return [C.china, 0.05, 0.05];
    case M.orange: return [blend(C.orange, C.flesh2, fbm(x * 6, y * 6 + z * 5, 3) * 0.8), 0.045, 0.28];
    case M.lemon: return [blend(C.lemon, C.lime, smooth(0.6, 0.95, fbm(x * 5, z * 5 + y * 3, 3)) * 0.4), 0.045, 0.26];
    case M.lime: return [blend(C.lime, C.leaf, fbm(x * 7, z * 7 + y * 6, 3) * 0.6), 0.045, 0.24];
    case M.leaf: { const t = fbm(x * 24, z * 24, 3); return [blend(C.leaf, C.lime, t * 0.35), 0.05, 0.3]; }
    case M.cut: { const a = X - 0.31, b = y - 0.112, e = z - 0.86, r = hypot(a, b, e) / 0.115, w = atan2(b * 0.9 - e * 0.42, a) / (2 * PI) * 10, s = abs(((w % 1) + 1) % 1 - 0.5); return r > 0.94 ? [C.orange, 0.03, 0.4] : r > 0.85 || r < 0.09 || s > 0.5 - 0.022 / max(r, 0.12) ? [C.pith, 0.02, 0.5] : [blend(C.flesh2, [0.62, 0.13, 0.004], fbm(w * 3, r * 22, 2)), 0.05, 0.4]; }
    case M.towelA: return [C.green, 0, 1]; case M.towelB: return [C.terra, 0, 1]; case M.towelC: return [C.linen, 0, 1];
    case M.mat: return [blend(C.mat, [0.008, 0.11, 0.15], fbm(x * 60, y * 60 + z * 60, 2) * 0.5), 0.015, 0.6];
    case M.strap: return [C.strap, 0, 1];
  }
}

/* ── Rays ── */
const range = [0, 0];
function span(i, o, d) { // where a ray is inside a thing's box
  const b = THINGS[i].box; let a = 0, e = 1e9;
  for (let k = 0; k < 3; k++) { const p = o[k] - (k ? 0 : CX[i]), q = 1 / d[k], s = (b[k] - 0.02 - p) * q, t = (b[k + 3] + 0.02 - p) * q; a = max(a, min(s, t)); e = min(e, max(s, t)); }
  range[0] = a; range[1] = e; return e > a;
}
const hit = { t: 0, m: 0, i: -1 };
function trace(o, d) {
  hit.t = 1e9; hit.m = 0; hit.i = -1;
  if (d[2] < 0) { const t = -o[2] / d[2]; if (t > 1e-5 && o[1] + d[1] * t > 0) { hit.t = t; hit.m = M.wall; } }
  if (d[1] < 0) { const t = -o[1] / d[1], z = o[2] + d[2] * t; if (t > 1e-5 && t < hit.t && z > 0 && z < LEDGE) { hit.t = t; hit.m = M.stone; } }
  if (d[2] < 0 && o[2] > LEDGE) { const t = (LEDGE - o[2]) / d[2]; if (t < hit.t && o[1] + d[1] * t <= 0) { hit.t = t; hit.m = M.stone; } }
  for (let i = 0; i < 6; i++) {
    if (!span(i, o, d) || range[0] > hit.t) continue;
    let t = range[0] + 1e-5; const e = min(range[1], hit.t), at = THINGS[i].at;
    for (let k = 0; k < 160 && t < e; k++) { const v = at(o[0] + d[0] * t - CX[i], o[1] + d[1] * t, o[2] + d[2] * t); if (v < 0.0004) { if (t < hit.t) { hit.t = t; hit.m = part; hit.i = i; } break; } t += v; }
  }
  return hit.m > 0;
}
function normal(i, p, m) {
  if (i < 0) { if (m === M.wall) { const e = 0.004, h = (a, b) => fbm(a * 3, b * 3, 4) * 0.02 + fbm(a * 22, b * 9, 3) * 0.004, v = h(p[0], p[1]); return unit([(v - h(p[0] + e, p[1])) / e, (v - h(p[0], p[1] + e)) / e, 1]); } return p[2] > LEDGE - 1e-3 && p[1] < 1e-4 ? [0, 0, 1] : [0, 1, 0]; }
  const e = 0.0007, x = p[0] - CX[i], f = THINGS[i].at, a = f(x + e, p[1] - e, p[2] - e), b = f(x - e, p[1] - e, p[2] + e), c = f(x - e, p[1] + e, p[2] - e), g = f(x + e, p[1] + e, p[2] + e);
  return unit([a - b - c + g, -a - b + c + g, -a + b - c + g]);
}
/** How much of the sun reaches a place, with the colour of the glass it came through. */
function sunAt(p, n, out) {
  const s = dapple(p[0], p[1], p[2]), o = [p[0] + n[0] * 0.0016, p[1] + n[1] * 0.0016, p[2] + n[2] * 0.0016]; out[0] = out[1] = out[2] = s;
  for (let i = 0; i < 6; i++) {
    if (!span(i, o, SUN)) continue;
    let t = range[0] + 1e-5, inside = 0, g = 0; const e = range[1], at = THINGS[i].at;
    for (let k = 0; k < 260 && t < e; k++) {
      const v = at(o[0] + SUN[0] * t - CX[i], o[1] + SUN[1] * t, o[2] + SUN[2] * t);
      if (v < 0.0004) { const c = GLASS[part]; if (!c || part === M.water) { out[0] = out[1] = out[2] = 0; return; } g = part; const step = max(-v, 0.004); inside += step; t += step; } else t += v;
    }
    if (g) { const c = GLASS[g], f = 0.88 + 1.1 * smooth(0.06, 0.19, inside); for (let k = 0; k < 3; k++) out[k] *= exp(-c[k] * inside * 0.75) * f; }
  }
}

let seed = 1;
const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) | 0; let t = seed ^ (seed >>> 15); t = Math.imul(t, 0x2c1b3c6d); t ^= t >>> 12; return (t >>> 0) / 4294967296; };
function around(n, u, v) { // a direction about the normal, more often near it
  const r = sqrt(u), a = 2 * PI * v, s = n[2] >= 0 ? 1 : -1, k = -1 / (s + n[2]), b = n[0] * n[1] * k, x = r * cos(a), y = r * sin(a), z = sqrt(1 - u);
  return [x * (1 + s * n[0] * n[0] * k) + y * b + z * n[0], x * s * b + y * (s + n[1] * n[1] * k) + z * n[1], -x * s * n[0] - y * n[1] + z * n[2]];
}
const sky = [0, 0, 0], sun = [0, 0, 0];
/** What the ray met first: colour, normal, how far, and whether light goes through it or mirrors in it. */
const first = new Float64Array(8);
/** One path. `out` takes nine numbers: the light of the room, of the sun, and of the sun after a matt surface. */
function follow(o, d, out) {
  let r = 1, g = 1, b = 1, soft = false;
  for (let k = 0; k < 9; k++) {
    if (!trace(o, d)) { room(d, sky, soft); const c = k ? 1 : 0; out[0] += r * sky[0] * c; out[1] += g * sky[1] * c; out[2] += b * sky[2] * c; return; }
    const { m, i, t } = hit, p = [o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t], n = normal(i, p, m), glass = GLASS[m], c = -(d[0] * n[0] + d[1] * n[1] + d[2] * n[2]), at3 = soft ? 6 : 3;
    if (!k) { first[3] = n[0]; first[4] = n[1]; first[5] = n[2]; first[6] = t; if (glass) { first[0] = first[1] = first[2] = 1; first[7] = 1; } }
    if (glass) {
      const F = 0.035 + 0.965 * (1 - clamp(c)) ** 5; sunAt(p, n, sun);
      const H = unit([SUN[0] - d[0], SUN[1] - d[1], SUN[2] - d[2]]), s = max(0, n[0] * H[0] + n[1] * H[1] + n[2] * H[2]) ** 900 * 26 * F; out[at3 + 0] += r * sun[0] * s * SUNLIGHT[0]; out[at3 + 1] += g * sun[1] * s * SUNLIGHT[1]; out[at3 + 2] += b * sun[2] * s * SUNLIGHT[2];
      if (rnd() < F) { d = [d[0] + 2 * c * n[0], d[1] + 2 * c * n[1], d[2] + 2 * c * n[2]]; o = [p[0] + n[0] * 0.002, p[1] + n[1] * 0.002, p[2] + n[2] * 0.002]; continue; }
      const q = 1 / 1.34, w = q * c - sqrt(max(0, 1 - q * q * (1 - c * c))); d = unit([q * d[0] + w * n[0], q * d[1] + w * n[1], q * d[2] + w * n[2]]);
      // Through the coloured liquid to the other side.
      let far = 0.003, x = 0; const at = THINGS[i].at; let e = [p[0] + d[0] * far, p[1] + d[1] * far, p[2] + d[2] * far];
      for (let turn = 0; turn < 4; turn++) {
        for (let j = 0; j < 90; j++) { const v = at(e[0] - CX[i], e[1], e[2]); if (v > -0.0004 || (m === M.water && part !== m)) break; const y = max(-v, 0.0006); far += y; e = [e[0] + d[0] * y, e[1] + d[1] * y, e[2] + d[2] * y]; }
        if (m === M.water) { x = 1; break; } // the copper under the water
        const z = normal(i, e, m), h = d[0] * z[0] + d[1] * z[1] + d[2] * z[2], u = 1 - 1.34 * 1.34 * (1 - h * h);
        if (u > 0) { const y = 1.34 * -h + sqrt(u); d = unit([1.34 * d[0] + y * z[0], 1.34 * d[1] + y * z[1], 1.34 * d[2] + y * z[2]]); break; }
        d = [d[0] - 2 * h * z[0], d[1] - 2 * h * z[1], d[2] - 2 * h * z[2]]; e = [e[0] + d[0] * 0.003, e[1] + d[1] * 0.003, e[2] + d[2] * 0.003];
      }
      r *= exp(-glass[0] * far); g *= exp(-glass[1] * far); b *= exp(-glass[2] * far);
      if (x) { // lit from above through the water
        const lit = [0.55, 0.3, 0.17]; sunAt(p, n, sun); const X = p[0] - CX[0] - 0.02, Z = p[2] - 0.62, q2 = hypot(X, Z), net = 0.75 + 0.7 * smooth(0.55, 0.95, sin(q2 * 92 + 1.2) * 0.5 + 0.5) * exp(-q2 * 3);
        for (let j = 0; j < 3; j++) { const v = [r, g, b][j] * lit[j]; out[j] += v * 0.62; out[at3 + j] += v * sun[j] * SUNLIGHT[j] * 0.3 * net; } return;
      }
      o = [e[0] + d[0] * 0.003, e[1] + d[1] * 0.003, e[2] + d[2] * 0.003]; continue;
    }
    const [col, spec, rough, metal] = stuff(m, p[0], p[1], p[2], i), F = metal ? 1 : spec ? spec + (1 - spec) * (1 - clamp(c)) ** 5 * (1 - rough) : 0, nl = n[0] * SUN[0] + n[1] * SUN[1] + n[2] * SUN[2];
    if (!k) { first[0] = col[0]; first[1] = col[1]; first[2] = col[2]; first[7] = metal ? 1 : 0; }
    if (nl > 0) {
      sunAt(p, n, sun);
      const H = unit([SUN[0] - d[0], SUN[1] - d[1], SUN[2] - d[2]]), e = 2 / rough ** 3 + 4, s = spec ? max(0, n[0] * H[0] + n[1] * H[1] + n[2] * H[2]) ** e * (e + 8) / 25 * nl : 0, dif = metal ? 0 : ((1 - F) * nl) / PI * 1.9;
      out[at3 + 0] += r * sun[0] * SUNLIGHT[0] * min(4, col[0] * dif + s * (metal ? col[0] : F)); out[at3 + 1] += g * sun[1] * SUNLIGHT[1] * min(4, col[1] * dif + s * (metal ? col[1] : F)); out[at3 + 2] += b * sun[2] * SUNLIGHT[2] * min(4, col[2] * dif + s * (metal ? col[2] : F));
    }
    o = [p[0] + n[0] * 0.002, p[1] + n[1] * 0.002, p[2] + n[2] * 0.002];
    if (rnd() < F) {
      const w = around(n, rnd(), rnd()), k2 = rough * rough * 1.6, R = unit([d[0] + 2 * c * n[0], d[1] + 2 * c * n[1], d[2] + 2 * c * n[2]]); d = unit([R[0] + w[0] * k2, R[1] + w[1] * k2, R[2] + w[2] * k2]);
      if (metal) { r *= col[0]; g *= col[1]; b *= col[2]; }
    } else { soft = true; d = around(n, rnd(), rnd()); r *= col[0]; g *= col[1]; b *= col[2]; if (k > 2) { const q = max(r, g, b); if (rnd() > q) return; r /= q; g /= q; b /= q; } }
  }
}

/**
 * Takes the grain out of soft light: what a surface receives (its colour divided out) is averaged with its neighbours that face the same way and are
 * as far off. The sun's own light has no grain and keeps its sharp edges; metal and glass are left as they are.
 */
function calm(f, g, W, H, from) {
  let a = new Float32Array(W * H * 3), b = new Float32Array(W * H * 3);
  for (let i = 0; i < W * H; i++) for (let c = 0; c < 3; c++) a[i * 3 + c] = f[i * 9 + from + c] / (g[i * 8 + c] + 0.02);
  for (const step of [1, 2, 4, 8]) {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, q = i * 8; let r = 0, s = 0, u = 0, k = 0;
      if (g[q + 7] > 0.02) { for (let c = 0; c < 3; c++) b[i * 3 + c] = a[i * 3 + c]; continue; }
      for (let v = -2; v < 3; v++) for (let h = -2; h < 3; h++) {
        const X = x + h * step, Y = y + v * step; if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
        const j = Y * W + X, p = j * 8; if (g[p + 7] > 0.02) continue;
        const face = max(0, g[q + 3] * g[p + 3] + g[q + 4] * g[p + 4] + g[q + 5] * g[p + 5]), w = face ** 24 * exp(-abs(g[q + 6] - g[p + 6]) * (900 / W) * 90 / step - (h * h + v * v) * 0.22);
        r += a[j * 3] * w; s += a[j * 3 + 1] * w; u += a[j * 3 + 2] * w; k += w;
      }
      b[i * 3] = r / k; b[i * 3 + 1] = s / k; b[i * 3 + 2] = u / k;
    }
    [a, b] = [b, a];
  }
  for (let i = 0; i < W * H; i++) for (let c = 0; c < 3; c++) f[i * 9 + from + c] = a[i * 3 + c] * (g[i * 8 + c] + 0.02);
}

const RATIO = 2.55;
if (isMainThread) {
  const { media, sharp } = await import("./render.mjs");
  const [w = 2400, samples = 25, folder] = process.argv.slice(2).map((v) => (isNaN(v) ? v : +v)), W = +w, H = Math.round(W / RATIO), to = folder ? new URL(`file://${folder}/`) : new URL("nature/", media);
  const buffer = new SharedArrayBuffer(W * H * 9 * 4), guide = new SharedArrayBuffer(W * H * 8 * 4), next = new SharedArrayBuffer(4), began = Date.now();
  await Promise.all(Array.from({ length: max(1, availableParallelism() - 2) }, () => new Promise((ok, no) => new Worker(new URL(import.meta.url), { workerData: { buffer, guide, next, W, H, samples: +samples } }).on("exit", ok).on("error", no))));
  const f = new Float32Array(buffer), film = (v) => { const x = max(0, v) * 1.0; return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14)) ** (1 / 2.2); };
  calm(f, new Float32Array(guide), W, H, 0); calm(f, new Float32Array(guide), W, H, 6);
  for (const [name, room, day] of [["ledge", 0.44, 0], ["ledge-sun", 0.72, 0.47]]) {
    const px = Buffer.alloc(W * H * 3);
    for (let i = 0; i < W * H; i++) for (let c = 0; c < 3; c++) px[i * 3 + c] = 255 * film(f[i * 9 + c] * room + (f[i * 9 + 3 + c] + f[i * 9 + 6 + c]) * day) + (hash(i, c) - 0.5) * 1.5;
    await sharp(px, { raw: { width: W, height: H, channels: 3 } }).webp({ quality: 88 }).toFile(new URL(`${name}.webp`, to).pathname);
  }
  console.log(`${W}x${H}, ${samples} samples, ${((Date.now() - began) / 1000).toFixed(0)} s`);
} else {
  const { buffer, guide, next, W, H, samples } = workerData, f = new Float32Array(buffer), g = new Float32Array(guide), seen = new Float64Array(8), row = new Int32Array(next), out = new Float64Array(9), one = new Float64Array(9);
  for (let j; (j = Atomics.add(row, 0, 1)) < H; ) for (let i = 0; i < W; i++) {
    seed = Math.imul(j * W + i + 1, 2654435761) | 0; out.fill(0); seen.fill(0); let count = 0;
    // Metal and glass, where a ray goes many ways, are looked at eight times as often.
    for (const side of [Math.ceil(sqrt(samples)), Math.ceil(sqrt(samples * 8))]) {
    if (count && seen[7] < 0.5) break;
    count += side * side;
    for (let s = 0; s < side * side; s++) {
      one.fill(0);
      const x = ((i + ((s % side) + rnd()) / side) / W - 0.5) * WIDE, y = (0.5 - (j + (((s / side) | 0) + rnd()) / side) / H) * (WIDE / RATIO) + 0.872;
      // Seen from far off, so nothing leans: every ray has the same direction.
      const o = [x, y * UP[1] - FACE[1] * 6 * 1 + 0, y * UP[2] - FACE[2] * 6 + 0.75];
      follow(o, FACE.slice(), one);
      for (let c = 0; c < 9; c++) out[c] += min(one[c], 7);
      for (let c = 0; c < 8; c++) seen[c] += first[c];
    } }
    for (let c = 0; c < 9; c++) f[(j * W + i) * 9 + c] = out[c] / count;
    for (let c = 0; c < 8; c++) g[(j * W + i) * 8 + c] = seen[c] / count;
  }
  parentPort.close();
}
