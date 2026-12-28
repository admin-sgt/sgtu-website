/**
 * One sheet, five forms. Every design subject is the same square sheet, folded
 * by its own rule: a point (u, v) on the sheet goes to a point in space.
 *
 * The same rules draw the static line drawings at build time (Wire.astro) and
 * fold the 3D sheet in the browser (sheet.ts), so the sketch and the object
 * always match. These are illustrations, not student work.
 */
export type FormId = "fashion" | "communication" | "interior" | "product" | "animation";
export type V3 = [number, number, number];

const TAU = Math.PI * 2;
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
/** Triangle wave, 0..1..0 over one period: a fold. */
const fold = (x: number) => 1 - Math.abs((((x % 1) + 1) % 1) * 2 - 1);

/** A smooth curve through [position, value] stops. */
function curve(stops: [number, number][], t: number) {
  let i = 0;
  while (i < stops.length - 2 && t > stops[i + 1][0]) i++;
  const [x0, y0] = stops[i], [x1, y1] = stops[i + 1];
  const slope = (k: number) => {
    const a = stops[Math.max(0, k - 1)], b = stops[Math.min(stops.length - 1, k + 1)];
    return (b[1] - a[1]) / (b[0] - a[0]);
  };
  const h = x1 - x0, s = clamp((t - x0) / h), s2 = s * s, s3 = s2 * s;
  return (2 * s3 - 3 * s2 + 1) * y0 + (s3 - 2 * s2 + s) * h * slope(i) + (-2 * s3 + 3 * s2) * y1 + (s3 - s2) * h * slope(i + 1);
}

const dress: [number, number][] = [[0, 0.3], [0.1, 0.34], [0.2, 0.33], [0.36, 0.2], [0.5, 0.33], [0.75, 0.62], [1, 0.92]];
const lamp: [number, number][] = [[0, 0.14], [0.1, 0.4], [0.35, 0.8], [0.6, 0.84], [0.85, 0.52], [1, 0.3]];
/** How wide the lamp is, from its top (0) to its foot (1). */
export const lampWidth = (t: number) => curve(lamp, t);
const chairZ: [number, number][] = [[0, -0.66], [0.16, -0.52], [0.3, -0.44], [0.38, -0.24], [0.5, 0.2], [0.58, 0.5], [0.64, 0.58], [0.76, 0.3], [0.86, 0.04], [0.92, 0.12], [1, 0.62]];
const chairY: [number, number][] = [[0, 1], [0.16, 0.52], [0.3, 0.12], [0.38, -0.03], [0.5, 0], [0.58, -0.02], [0.64, -0.14], [0.76, -0.52], [0.86, -0.84], [0.92, -0.96], [1, -0.98]];
const chairW: [number, number][] = [[0, 0.44], [0.2, 0.56], [0.45, 0.62], [0.62, 0.58], [0.8, 0.36], [1, 0.6]];

/** The film's path, measured so that every frame on it is the same length. */
const reel = (p: number): [number, number] => [0.4 * p - 0.86 * Math.sin(p), 0.68 * Math.cos(p) + 0.04 + 0.06 * Math.sin(p * 2)];
const lengths = (() => {
  const out = [0];
  for (let i = 1; i <= 240; i++) {
    const [x0, y0] = reel(((i - 1) / 240 - 0.5) * TAU), [x1, y1] = reel((i / 240 - 0.5) * TAU);
    out.push(out[i - 1] + Math.hypot(x1 - x0, y1 - y0));
  }
  return out;
})();
const along = (u: number) => {
  const want = clamp(u) * lengths[240];
  let i = 1;
  while (i < 240 && lengths[i] < want) i++;
  return ((i - 1 + (want - lengths[i - 1]) / (lengths[i] - lengths[i - 1])) / 240 - 0.5) * TAU;
};

const rules: Record<FormId, (u: number, v: number) => V3> = {
  /** A pleated dress: the sheet wrapped round a body. */
  fashion(u, v) {
    const a = u * TAU - Math.PI / 2;
    const r = curve(dress, v) + smooth(0.38, 1, v) * 0.085 * Math.sin(a * 12);
    const front = Math.max(0, Math.sin(a)) ** 8;
    return [Math.cos(a) * r, 0.98 - 1.92 * v - (1 - smooth(0, 0.2, v)) * 0.2 * front, Math.sin(a) * r * (0.7 + 0.3 * smooth(0.3, 0.7, v))];
  },
  /** A folded leaflet, standing on its edge. */
  communication(u, v) {
    return [(u - 0.5) * 2.05, (0.5 - v) * 1.55 - 0.1, fold(u * 3) * 0.42 - 0.21];
  },
  /** A chair bent from one sheet of ply. */
  interior(u, v) {
    const s = u * 2 - 1;
    const back = 1 - smooth(0.24, 0.42, v), seat = smooth(0.24, 0.4, v) * (1 - smooth(0.52, 0.66, v));
    return [s * curve(chairW, v), curve(chairY, v) + seat * 0.1 * s * s, curve(chairZ, v) + back * 0.17 * s * s];
  },
  /** A pleated lamp with a twist in it. */
  product(u, v) {
    const a = u * TAU - Math.PI / 2 + v * 1.1;
    const r = curve(lamp, v) * (1 - 0.14 * fold(u * 18));
    return [Math.cos(a) * r, 0.86 - 1.7 * v, Math.sin(a) * r];
  },
  /** A strip of film looping through the air. */
  animation(u, v) {
    const p = along(u), [x, y] = reel(p);
    return [x, y, (v - 0.5) * 0.86 + p * 0.13];
  },
};

export const form = (id: FormId, u: number, v: number) => rules[id](u, v);
/** The sheet before it is folded. */
export const flat = (u: number, v: number): V3 => [(u - 0.5) * 1.8, (0.5 - v) * 1.8, 0.1 * Math.sin(u * 3 + v * 2)];

/** Which form stands for a programme, by its subject. */
export function formFor(subject: string): FormId {
  const s = subject.toLowerCase();
  if (/communication|graphic/.test(s)) return "communication";
  if (/interior|furniture/.test(s)) return "interior";
  if (/product/.test(s)) return "product";
  if (/animation|vfx|gaming/.test(s)) return "animation";
  return "fashion";
}
export const formIds: FormId[] = ["fashion", "communication", "interior", "product", "animation"];

/** How each drawing is turned towards the viewer: [around, down], in radians. */
export const pose: Record<FormId, [number, number]> = {
  fashion: [0.25, 0.16], communication: [-0.45, 0.28], interior: [-0.75, 0.24], product: [0.3, 0.3], animation: [-0.78, 0.34],
};

/** The form as a line drawing: an SVG path, and the box round it that leaves the same margins as the 3D view (sheet.ts). */
export function wire(id: FormId): { d: string; box: string } {
  const grid: Record<FormId, [number, number]> = { fashion: [48, 15], communication: [12, 9], interior: [10, 26], product: [36, 11], animation: [40, 4] };
  const [nu, nv] = grid[id], [ry, rx] = pose[id];
  const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
  let l = Infinity, r = -Infinity, t = Infinity, b = -Infinity;
  const at = (u: number, v: number) => {
    const [x, y, z] = form(id, u, v);
    const X = x * cy + z * sy, Z = -x * sy + z * cy, Y = y * cx - Z * sx;
    const px = Math.round(200 + X * 165), py = Math.round(200 - Y * 165);
    l = Math.min(l, px); r = Math.max(r, px); t = Math.min(t, py); b = Math.max(b, py);
    return `${px} ${py}`;
  };
  const line = (n: number, p: (t: number) => string) => {
    const pts: string[] = [];
    for (let i = 0; i <= n; i++) { const q = p(i / n); if (q !== pts.at(-1)) pts.push(q); }
    return "M" + pts.join("L");
  };
  let d = "";
  for (let i = 0; i <= nu; i++) d += line(id === "communication" ? 1 : 22, (t) => at(i / nu, t));
  for (let j = 0; j <= nv; j++) d += line(id === "communication" ? 6 : id === "interior" ? 8 : id === "product" ? 36 : 72, (t) => at(t, j / nv));
  const w = (r - l) / 0.94, h = (b - t) / 0.895;
  return { d, box: [l - w * 0.03, t - h * 0.03, w, h].map(Math.round).join(" ") };
}
