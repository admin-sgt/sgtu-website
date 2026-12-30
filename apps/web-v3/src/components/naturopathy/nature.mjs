/**
 * What naturopathy works with, as materials: water, clay, coloured light and a leaf, and the page's grounds (clay plaster, linen, wood, the shade of
 * bamboo). Each is worked out point by point from numbers and lit, as the plants of /ayurveda are; none is a photograph. Run in Node:
 *   node src/components/naturopathy/nature.mjs [names] [--small]
 */
import { media, sharp } from "./render.mjs";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const unit = (v) => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const lin = (hex) => [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2), blend = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const hash = (x, y) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/** Smooth noise from 0 to 1; with `turn` it repeats after so many cells, for tiles. */
function noise(x, y, turn = 0) {
  const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, s = u * u * u * (u * (u * 6 - 15) + 10), t = v * v * v * (v * (v * 6 - 15) + 10), w = (n) => (turn ? ((n % turn) + turn) % turn : n);
  return mix(mix(hash(w(a), w(b)), hash(w(a + 1), w(b)), s), mix(hash(w(a), w(b + 1)), hash(w(a + 1), w(b + 1)), s), t);
}
const fbm = (x, y, n = 5, turn = 0) => { let v = 0, k = 0.5, f = 1; for (let i = 0; i < n; i++) { v += k * noise(x * f + i * 17.3 * (turn ? 0 : 1), y * f, turn * f); k /= 2; f *= 2; } return v; };
/** Draws a picture; `at` gives linear colour for a place, x from 0 to the ratio, y from 0 to 1. */
async function paint(name, w, h, at, { fine = 2, save }) {
  const px = Buffer.alloc(w * h * 3);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let r = 0, g = 0, b = 0;
    for (let q = 0; q < fine * fine; q++) { const c = at((i + ((q % fine) + 0.5) / fine) / h, (j + (((q / fine) | 0) + 0.5) / fine) / h); r += Math.min(c[0], 1.4); g += Math.min(c[1], 1.4); b += Math.min(c[2], 1.4); }
    const o = (j * w + i) * 3, grain = (hash(i, j + 9000) - 0.5) * 2.4;
    [r, g, b].forEach((c, n) => { px[o + n] = clamp(255 * (c / (fine * fine)) ** (1 / 2.2) + grain, 0, 255); });
  }
  await save(sharp(px, { raw: { width: w, height: h, channels: 3 } })).toFile(new URL(`nature/${name}.webp`, media).pathname);
}
const large = (p) => p.webp({ quality: 84 });

/** Water in a bath, seen from its edge: rings from a drop run out and take the light of the windows and the garden. */
function water(x, y) {
  const eye = [0, 1.5, 0], ray = unit([(x - 1) * 0.9, -0.78 - (y - 0.5) * 0.72, 1]), t = -eye[1] / ray[1], X = ray[0] * t, Z = ray[2] * t;
  const height = (a, b) => {
    const r1 = Math.hypot(a - 0.52, b - 1.86), r2 = Math.hypot(a + 1.5, b - 2.7), r3 = Math.hypot(a - 1.75, b - 1.15);
    const ring = (r, k, size, reach) => size * Math.sin(r * k) * Math.exp(-r * reach) * smooth(0, 0.05, r);
    return ring(r1, 38, 0.0115, 1.9) + ring(r2, 30, 0.006, 2.1) + ring(r3, 44, 0.0035, 3) + (fbm(a * 1.5 + 3, b * 1.5, 3) - 0.5) * 0.06 + (noise(a * 5, b * 4) - 0.5) * 0.006;
  };
  const e = 0.004, h = height(X, Z), n = unit([(h - height(X + e, Z)) / e, 1, (h - height(X, Z + e)) / e]), d = dot(ray, n), out = unit([ray[0] - 2 * d * n[0], ray[1] - 2 * d * n[1], ray[2] - 2 * d * n[2]]);
  const fres = 0.03 + 0.97 * (1 - clamp(-d)) ** 5, up = Math.max(0.02, out[1]), sx = out[0] / up, sz = out[2] / up;
  // Above it: a pale ceiling, three tall windows, and the green of the garden behind.
  let sky = blend(lin("#2f6a5a"), lin("#a9d6cd"), smooth(0.15, 1, up));
  for (const at of [-1.5, 0.1, 1.7]) sky = blend(sky, [1.9, 1.85, 1.7], smooth(0.36, 0.2, Math.abs(sx - at)) * smooth(0.95, 1.15, sz) * smooth(2.1, 1.8, sz));
  // Below it: the light that the rings gather on the floor.
  const deep = blend(lin("#0d5f68"), lin("#48b7ac"), smooth(3.4, 0.9, Z) * 0.75), k = 0.06, bx = X - n[0] * k * 9, bz = Z - n[2] * k * 9, lap = (height(bx + 0.03, bz) + height(bx - 0.03, bz) + height(bx, bz + 0.03) + height(bx, bz - 0.03) - 4 * height(bx, bz)) / 0.0009;
  const floor = 1 + clamp(-lap * 0.045, -0.3, 0.75) + (fbm(bx * 3, bz * 3, 3) - 0.5) * 0.25;
  return blend([deep[0] * floor, deep[1] * floor, deep[2] * floor], sky, clamp(fres * 1.9 + 0.07));
}

/** Wet clay that a hand has spread in one long stroke. */
function earth(x, y) {
  const height = (a, b) => {
    const cx = 0.6, cy = 2.3, wob = (fbm(a * 0.9, b * 0.9, 2) - 0.5) * 0.3, r = Math.hypot(a - cx, b - cy) + wob, turn = Math.atan2(a - cx, cy - b);
    // Four fingers side by side: broad smooth hollows with a soft ridge pushed up between them, and lumps where the clay was thick.
    const g = r * 3.7 + (noise(turn * 2.6, 4) - 0.5) * 1.1, f = Math.abs((((g % 1) + 1) % 1) - 0.5) * 2, ridge = smooth(0.1, 1, f) ** 1.5 * (0.012 + 0.075 * noise(turn * 4.2, Math.round(g) * 3.7));
    return ridge + fbm(turn * 4, r * 5, 4) * 0.07 + fbm(turn * 8, r * 22, 2) * 0.007 + fbm(a * 6 + 2, b * 6, 5) * 0.055 + fbm(a * 60, b * 60, 2) * 0.0016;
  };
  const e = 0.0022, h = height(x, y), n = unit([(h - height(x + e, y)) / e, (h - height(x, y + e)) / e, 1]), L = unit([-0.62, -0.6, 0.52]), H = unit([L[0], L[1], L[2] + 1]);
  const lit = clamp(dot(n, L)), wet = clamp(dot(n, H)), damp = fbm(x * 2 + 4, y * 2, 3), c = blend(lin("#7d553c"), lin("#b98d6a"), clamp(h * 3.4 + damp * 0.7 - 0.3));
  const s = wet ** 60 * 0.5 + wet ** 12 * 0.08, k = 0.2 + 1.28 * lit;
  return [c[0] * k + s, c[1] * k + s * 0.96, c[2] * k + s * 0.9];
}

/** Sunlight through panes of coloured glass, on a plastered wall. */
const GLASS = ["#c8322b", "#e2702a", "#f0b429", "#4f9b45", "#2590a8", "#2f55b0", "#7a3f9e"].map(lin);
function light(x, y) {
  const rough = (a, b) => fbm(a * 26, b * 26, 4) * 0.007 + fbm(a * 4, b * 4, 3) * 0.03, e = 0.002, h = rough(x, y), n = unit([(h - rough(x + e, y)) / e, (h - rough(x, y + e)) / e, 1]), k = 0.62 + 0.62 * clamp(dot(n, unit([-0.75, -0.5, 0.55])));
  const wall = blend(lin("#8d7f74"), lin("#b9a898"), smooth(1.9, 0.2, x) * 0.6 + fbm(x * 2, y * 2, 3) * 0.4);
  // The window's picture leans, and is less sharp the farther it falls.
  const u = (x - 0.62 - y * 0.42) * 5.1, v = (y + 0.12 + x * 0.1) * 2.6, soft = 0.035 + 0.05 * y, i = Math.floor(u), j = Math.floor(v), edge = (f) => smooth(0.045 - soft, 0.045 + soft, f) * smooth(0.045 - soft, 0.045 + soft, 1 - f);
  const inside = smooth(-soft, soft, u) * smooth(7 + soft, 7 - soft, u) * smooth(-soft, soft, v - 0.1) * smooth(2.95 + soft, 2.95 - soft, v), pane = edge(u - i) * edge(v - j) * inside;
  const g = GLASS[clamp(i, 0, 6)], pour = 0.82 + 0.3 * hash(i, j) - 0.12 * noise(u * 3, v * 3), leaf = 1 - 0.36 * smooth(0.5, 0.66, fbm(x * 3 + 2, y * 3 + 7, 3));
  const lamp = pane * pour * leaf;
  return [0, 1, 2].map((c) => (wall[c] * 0.36 + (0.12 + g[c]) * 1.12 * lamp * (0.55 + wall[c])) * k);
}

/** A leaf held against the sun: the ribs, the smaller veins between them, and the green that shines through. */
function cells(x, y, s) {
  const X = x * s, Y = y * s, a = Math.floor(X), b = Math.floor(Y); let f1 = 9, f2 = 9;
  for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const d = Math.hypot(a + i + 0.15 + 0.7 * hash(a + i, b + j) - X, b + j + 0.15 + 0.7 * hash(b + j + 50, a + i) - Y); if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) f2 = d; }
  return f2 - f1;
}
function leaf(x, y) {
  // Along the midrib (p) and away from it (q).
  const c = Math.cos(-0.34), s = Math.sin(-0.34), px = (x - 1) * c - (y - 0.62) * s, py = (x - 1) * s + (y - 0.62) * c, q = py + 0.05 * Math.sin(px * 1.4) , side = q > 0 ? 1 : -1, d = Math.abs(q);
  const lean = px - d * 0.92 - d * d * 0.5 + (side > 0 ? 0.11 : 0), step = 0.235, near = Math.abs(((lean / step) % 1 + 1) % 1 - 0.5) * step, i = Math.floor(lean / step);
  const rib = 1 - smooth(0.0085, 0.0175, d * (1 + px * 0.12)), wide = mix(0.0062, 0.0022, clamp(d * 1.35)), vein = 1 - smooth(wide, wide + 0.006, Math.abs(near - 0) < step ? step / 2 - near > 0 ? near : near : near);
  const wx = x + (noise(x * 9, y * 9) - 0.5) * 0.03, wy = y + (noise(x * 9 + 40, y * 9) - 0.5) * 0.03, c1 = cells(wx, wy, 17), c2 = cells(wx, wy, 52), net = 1 - smooth(0.02, 0.13, c1), mesh = 1 - smooth(0.03, 0.2, c2);
  const puff = smooth(0, 0.5, c1) * 0.5 + smooth(0, 0.06, near) * 0.5, sun = Math.exp(-(((x - 1.42) / 0.85) ** 2 + ((y - 0.3) / 0.6) ** 2)), patch = fbm(x * 2.6 + i * 0.05, y * 2.6, 4);
  let g = blend(lin("#1f5a2c"), lin("#8fc043"), clamp(0.12 + sun * 0.75 + (patch - 0.5) * 0.7)), k = 0.62 + 0.42 * puff + sun * 0.3;
  g = [g[0] * k, g[1] * k, g[2] * k];
  g = blend(g, lin("#b9d977"), (mesh * 0.1 + net * 0.24) * (0.4 + sun * 0.6));
  g = blend(g, lin("#d9e9a4"), vein * (0.45 + 0.4 * sun)); g = blend(g, lin("#e6efbb"), rib * (0.6 + 0.35 * sun));
  const shade = smooth(0.0, 0.045, near) * 0.22 + 0.78; return [g[0] * mix(shade, 1, vein), g[1] * mix(shade, 1, vein), g[2] * mix(shade, 1, vein)];
}

/** Two tiles that are multiplied over a colour: smoothed clay plaster, and linen. */
function plaster(x, y) { const h = (a, b) => fbm(a * 4, b * 4, 6, 4) * 0.05, e = 1 / 512, v = h(x, y), l = 0.955 + clamp(((v - h(x + e, y)) + (v - h(x, y + e))) / e * 0.075, -0.05, 0.045) + (fbm(x * 3, y * 3, 3, 3) - 0.45) * 0.035; return [l ** 2.2, (l * 0.997) ** 2.2, (l * 0.99) ** 2.2]; }
function linen(x, y) {
  const n = 64, u = x * n, v = y * n, a = Math.floor(u), b = Math.floor(v), over = (a + b) % 2 === 0, across = over ? v - b : u - a, along = over ? u - a : v - b;
  const thread = Math.sin(across * Math.PI) ** 0.7 * (0.72 + 0.28 * Math.sin(along * Math.PI)), slub = over ? noise(u * 0.25, b * 1.0, 0) : noise(a, v * 0.25, 0), l = 0.8 + 0.17 * thread + (slub - 0.5) * 0.09; return [l ** 2.2, l ** 2.2, l ** 2.2];
}

/** A planed board, for the desk and its shelf: long grain that runs round a knot here and there. It repeats after its length. */
function wood(x, y) {
  const n = 6, u = (x / 8) * n, knot = (a, b, s) => { const d = Math.hypot((x - a) * 0.42, y - b); return s * Math.exp(-d * d * 60); }, v = y * 1.6 + knot(2.1, 0.35, 0.3) - knot(5.7, 0.8, 0.34) + (noise(u, y * 2, n) - 0.5) * 0.34;
  const ring = 0.5 + 0.5 * Math.sin(v * 34 + noise(u * 2, v * 3, n * 2) * 2.2), fibre = noise(u * 9, y * 150, n * 9) * 0.6 + noise(u * 4, y * 60, n * 4) * 0.4;
  const c = blend(lin("#8a5a34"), lin("#c08a57"), clamp(0.28 + ring * 0.42 + (fibre - 0.5) * 0.55)); return c;
}

/** The shade of bamboo beside a window: leaves on thin stems, blurred as the sun blurs them. Black with transparency, laid over a ground. */
async function shade() {
  const W = 1400, H = 1000, r = (n) => hash(n, 77); let leaves = "", k = 0;
  for (let s = 0; s < 6; s++) {
    let x = W * (0.42 + 0.13 * s) + r(k++) * 60, y = -40, a = Math.PI / 2 + 0.42 + (r(k++) - 0.5) * 0.35, path = `M${x} ${y}`;
    for (let i = 0; i < 9; i++) {
      x += Math.cos(a) * 88; y += Math.sin(a) * 88; a += (r(k++) - 0.38) * 0.14; path += `L${x.toFixed(0)} ${y.toFixed(0)}`;
      if (i > 0) for (let m = 0; m < 3; m++) { const t = a + (m - 1) * 0.62 + (r(k++) - 0.5) * 0.5, l = 120 + r(k++) * 110, w = 11 + r(k++) * 8, c = Math.cos(t), q = Math.sin(t), P = (u, v) => `${(x + c * u - q * v).toFixed(0)} ${(y + q * u + c * v).toFixed(0)}`; leaves += `<path d="M${P(0, 0)}C${P(l * 0.2, w * 1.5)} ${P(l * 0.55, w * 1.2)} ${P(l, 0)}C${P(l * 0.55, -w * 1.2)} ${P(l * 0.2, -w * 1.5)} ${P(0, 0)}Z" fill-opacity="${(0.14 + r(k++) * 0.12).toFixed(2)}"/>`; }
    }
    leaves += `<path d="${path}" fill="none" stroke="#2c3a22" stroke-opacity="0.18" stroke-width="6"/>`;
  }
  const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><linearGradient id="g" x1="0" x2="1"><stop offset=".1" stop-color="#000"/><stop offset=".6" stop-color="#fff"/></linearGradient><linearGradient id="v" x1="0" x2="0" y1="0" y2="1"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="m"><rect width="100%" height="100%" fill="url(#g)"/></mask><mask id="n"><rect width="100%" height="100%" fill="url(#v)"/></mask></defs><g mask="url(#m)"><g mask="url(#n)" fill="#2c3a22">${leaves}</g></g></svg>`);
  await sharp(await sharp(svg).blur(11).png().toBuffer()).resize(1000).webp({ quality: 60, alphaQuality: 100 }).toFile(new URL("nature/shade.webp", media).pathname);
}

const args = process.argv.slice(2), small = args.includes("--small"), names = args.filter((a) => !a.startsWith("--")), w = small ? 900 : 2000, fine = small ? 1 : 2;
const all = {
  ...Object.fromEntries(Object.entries({ water, earth, light, leaf }).map(([n, f]) => [n, () => paint(n, w, w / 2, f, { fine, save: large })])),
  plaster: () => paint("plaster", 512, 512, plaster, { fine: 1, save: (p) => p.greyscale().webp({ quality: 72 }) }),
  linen: () => paint("linen", 512, 512, linen, { fine: 2, save: (p) => p.greyscale().webp({ quality: 60 }) }),
  wood: () => paint("wood", 1600, 200, wood, { fine: 2, save: (p) => p.webp({ quality: 74 }) }),
  shade,
};
for (const n of names.length ? names : Object.keys(all)) await all[n]();
