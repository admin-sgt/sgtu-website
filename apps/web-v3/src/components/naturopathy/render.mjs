/**
 * Draws ribbon sculptures as pictures, point by point, with the shape of form.ts and the same light as sculpture.ts. Used by still.mjs.
 * It runs in Node only and never reaches the browser.
 */
import { readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { EYE, PLATES } from "./form.ts";

export const media = new URL("../../media/schools/naturopathy/", import.meta.url);
const store = new URL("../../../../../node_modules/.pnpm/", import.meta.url);
export const sharp = createRequire(new URL(`${readdirSync(store).find((d) => d.startsWith("sharp@"))}/node_modules/sharp/`, store))("sharp");

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const lin = (hex) => [1, 3, 5].map((i) => { const c = parseInt(hex.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
const srgb = (c) => { const v = clamp(c); return v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055; };
const OCEAN = lin("#176D89"), AQUA = lin("#49C8BA"), PORCELAIN = lin("#F5F7F6"), LEAF = [0.1195, 0.3763, 0.0595], SUN = [0.4851, 0.7157, 0.1946];
const KEY = unit([0.35, 0.9, 0.6]), WATER = unit([-0.5, -0.65, 0.45]);
function light(n, t, p, u, tone, fade, eye) {
  const v = unit([eye[0] - p[0], eye[1] - p[1], eye[2] - p[2]]); n = unit(n); if (dot(n, v) < 0) n = n.map((c) => -c);
  const fres = (1 - clamp(dot(n, v))) ** 2.6, h = unit([KEY[0] + v[0], KEY[1] + v[1], KEY[2] + v[2]]), th = dot(unit(t), h), sheen = Math.sqrt(clamp(1 - th * th)) ** 48 * smooth(-0.2, 0.7, dot(n, h));
  const wrap = (0.5 + 0.5 * dot(n, KEY)) ** 1.6, below = clamp(0.5 + 0.5 * dot(n, WATER)) ** 2, edge = smooth(0.62, 0.98, Math.abs(u));
  const green = clamp(tone - 1), leaf = green > 0.01 ? 1 : 0, rib = leaf * (1 - smooth(0.03, 0.1, Math.abs(u))), own = (i) => (leaf ? mix(LEAF[i], SUN[i], green * 0.45 + rib * 0.5) : mix(OCEAN[i], AQUA[i], tone)), tint = leaf ? SUN : AQUA;
  const c = [0, 1, 2].map((i) => own(i) * (0.2 + 1.1 * wrap) + tint[i] * below * 0.22 + PORCELAIN[i] * (sheen * 0.62 + fres * 0.3) * (1 - 0.55 * leaf) + mix(tint[i], PORCELAIN[i], 0.55) * edge * (0.16 + 0.4 * wrap) * (1 - 0.75 * leaf));
  const near = mix(0.5, 1.08, smooth(-0.5, 0.42, p[2])); // What is farther off is darker.
  return [...c.map((x) => x * near), clamp(0.5 + 0.34 * fres + 0.4 * sheen + 0.3 * edge + 0.12 * wrap + 0.42 * leaf, 0, 0.97) * fade];
}

const over = (im, o, r, g, b, a) => { const c = im.c, k = 1 - a; c[o] = r * a + c[o] * k; c[o + 1] = g * a + c[o + 1] * k; c[o + 2] = b * a + c[o + 2] * k; c[o + 3] = a + c[o + 3] * k; };

/** Reads the photographs for the plates. */
export async function read(list) {
  const photos = {};
  for (const [name, p] of Object.entries(list)) { const { data, info } = await sharp(new URL(p.file, media).pathname).removeAlpha().raw().toBuffer({ resolveWithObject: true }); photos[name] = { ...p, data, w: info.width, h: info.height }; }
  return photos;
}

/** The signed distance to a plate's edge: a rectangle whose four corners have radii of their own. */
export const edge = (x, y, [w, h], [tl, tr, br, bl]) => { const r = x > 0 ? (y > 0 ? tr : br) : y > 0 ? tl : bl, qx = Math.abs(x) - w / 2 + r, qy = Math.abs(y) - h / 2 + r; return Math.min(Math.max(qx, qy), 0) + Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) - r; };

/**
 * A picture of a shape. `scale` is how many points one unit gets; the picture that is returned has half as many, so that its edges are smooth.
 * `photos`: for the hero's plates.
 */
export function render({ shape, frame, scale, photos }) {
  const W = Math.round(frame.width * scale), H = Math.round(frame.height * scale), eye = [frame.x, EYE.height, EYE.distance];
  /** Where a point is on the picture, and how far away. The camera looks level; the frame is shifted, as on the page. */
  const project = ([x, y, z]) => { const k = EYE.distance / (EYE.distance - z); return [W / 2 + (x - eye[0]) * k * scale, H / 2 - (eye[1] + (y - eye[1]) * k - frame.y) * scale, EYE.distance - z]; };
  function draw(mirror) {
    const im = { c: new Float32Array(W * H * 4), z: new Float32Array(W * H).fill(1e9) }, s = mirror ? -1 : 1;
    if (photos) for (const [name, p] of Object.entries(PLATES)) {
      const ph = photos[name], [cx, cy, cz] = p.at, [w, h] = p.size, co = Math.cos(p.turn), si = Math.sin(p.turn), N = Math.round(w * scale * 1.5), M = Math.round(h * scale * 1.5);
      const vw = ph.view[2] * ph.w, vh = (vw * h) / w;
      for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) {
        const x = ((i + 0.5) / N - 0.5) * w, y = (0.5 - (j + 0.5) / M) * h, d = edge(x, y, p.size, p.corners); if (d > 0) continue;
        const lz = -p.bow * (x / (w / 2)) ** 2, [X, Y, Z] = project([cx + x * co + lz * si, s * (cy + y), cz - x * si + lz * co]), q = (Y | 0) * W + (X | 0);
        if (X < 0 || Y < 0 || X >= W || Y >= H || Z > im.z[q]) continue;
        const near = smooth(-0.09, 0, d), sx = clamp(ph.view[0] * ph.w + (x / w - (near * 0.05 * x) / w) * vw, 0, ph.w - 2), sy = clamp(ph.view[1] * ph.h - (y / h - (near * 0.05 * y) / h) * vh, 0, ph.h - 2), a = sx | 0, b = sy | 0, fx = sx - a, fy = sy - b;
        const at = (n) => mix(mix(ph.data[(b * ph.w + a) * 3 + n], ph.data[(b * ph.w + a + 1) * 3 + n], fx), mix(ph.data[((b + 1) * ph.w + a) * 3 + n], ph.data[((b + 1) * ph.w + a + 1) * 3 + n], fx), fy) / 255;
        const rgb = [0, 1, 2].map((n) => { const v = at(n), l = v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; return mix(l, mix(AQUA[n], PORCELAIN[n], 0.6), smooth(-0.022, -0.004, d) * 0.62); });
        im.c.set([...rgb, 1], q * 4); im.z[q] = Z;
      }
    }
    const { index: I, position: P, normal: Nn, along: T, place: U, look: L } = shape, get = (A, i, k) => Array.from(A.subarray(i * k, i * k + k));
    for (let t = 0; t < I.length; t += 3) {
      const v = [0, 1, 2].map((k) => { const i = I[t + k], p = get(P, i, 3), n = get(Nn, i, 3), a = get(T, i, 3), wide = [p[0], p[1] * s, p[2]]; return { s: project(wide), l: light(n, a, p, U[i * 2], L[i * 2], L[i * 2 + 1], eye) }; });
        const [A, B, C] = v.map((x) => x.s), area = (B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1]); if (Math.abs(area) < 1e-6) continue;
      const x0 = Math.max(0, Math.floor(Math.min(A[0], B[0], C[0]))), x1 = Math.min(W - 1, Math.ceil(Math.max(A[0], B[0], C[0]))), y0 = Math.max(0, Math.floor(Math.min(A[1], B[1], C[1]))), y1 = Math.min(H - 1, Math.ceil(Math.max(A[1], B[1], C[1])));
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const px = x + 0.5, py = y + 0.5, b = ((px - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (py - A[1])) / area, c = ((B[0] - A[0]) * (py - A[1]) - (px - A[0]) * (B[1] - A[1])) / area, a = 1 - b - c;
        if (a < 0 || b < 0 || c < 0) continue;
        const q = y * W + x; if (a * A[2] + b * B[2] + c * C[2] > im.z[q]) continue;
        const m = (k) => a * v[0].l[k] + b * v[1].l[k] + c * v[2].l[k];
        over(im, q * 4, m(0), m(1), m(2), m(3));
      }
    }
    return im;
  }

  const above = draw(false), below = draw(true), px = Buffer.alloc(W * H * 4);
  const surface = H / 2 - (EYE.height - frame.y) * scale; // The horizon: nothing below it but water.
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const o = (y * W + x) * 4, a = 1 - above.c[o + 3]; let w = [0, 0, 0, 0];
    if (y > surface && a > 0.001) {
      // How far out on the water this point is, and so how fine the ripples look there.
      const dist = (EYE.height * scale * EYE.distance) / (y - surface), z = EYE.distance - dist, wx = eye[0] + ((x - W / 2) / scale) * (dist / EYE.distance), foot = Math.hypot(wx + 1.3, (z - 0.2) * 1), heel = Math.hypot(wx - 2.3, z + 0.2);
      const slope = 0.5 * Math.sin(foot * 9) * Math.exp(-foot * 0.5) + 0.5 * Math.sin(heel * 9 + 1) * Math.exp(-heel * 0.5) + 0.22 * Math.sin(z * 11 + wx * 2.1) + 0.12 * Math.sin(z * 23 - wx * 3.7);
      const sx = clamp(Math.round(x + slope * scale * 0.055), 0, W - 1), sy = clamp(Math.round(y + slope * scale * 0.03), 0, H - 1), r = (sy * W + sx) * 4, shown = smooth(-9, -1.5, z) * (1 - smooth(2.4, 4.6, z)) * smooth(0, 0.06 * W, x) * smooth(0, 0.06 * W, W - x);
      const k = 0.8 * shown, glint = (0.05 + smooth(0.3, 0.9, slope) * 0.26) * shown;
      w = [0, 1, 2].map((n) => below.c[r + n] * k + mix(AQUA[n], PORCELAIN[n], 0.4) * glint); w.push(clamp(below.c[r + 3] * k + glint));
    }
    const al = above.c[o + 3] + w[3] * a;
    for (let n = 0; n < 3; n++) px[o + n] = Math.round(255 * srgb(al > 0.001 ? (above.c[o + n] + w[n] * a) / al : 0));
    px[o + 3] = Math.round(255 * clamp(al));
  }
  return sharp(px, { raw: { width: W, height: H, channels: 4 } }).resize(Math.round(W / 2)).png().toBuffer();
}
