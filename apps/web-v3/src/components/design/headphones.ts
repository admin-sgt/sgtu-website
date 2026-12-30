/**
 * The headphones that stand for product design. The folding sheet is their band (forms.ts); every other part is
 * described here, once, for the 3D view (headphones-gl.ts), the line drawings (forms.ts, Drawing.astro) and the
 * picture in the hero. An illustration, not student work.
 *
 * One unit is about ten centimetres. The left ear is at +x, the right ear at -x, and the right cup is the one that opens.
 */
import type { V3 } from "./forms";

const TAU = Math.PI * 2;
const clamp = (x: number) => Math.min(1, Math.max(0, x));
/** A circle's sine or cosine, squared off a little (below 1) or not at all (1). */
const soft = (x: number, power: number) => Math.sign(x) * Math.abs(x) ** power;
/** How full a strip is near its ends, so that they are round: 0 at the very end, 1 from `by` inwards. */
const cap = (u: number, by: number) => Math.sqrt(1 - (1 - clamp(Math.min(u, 1 - u) / by)) ** 2);

/** Where a cup hangs: its distance from the middle, and its height. */
export const EAR = { x: 0.76, y: -0.47 };

/* The band's path: half of a slightly squared circle, measured so that its stitches are the same length everywhere. */
const path = (t: number): [number, number] => {
  const a = (t - 0.5) * Math.PI;
  return [EAR.x * soft(Math.sin(a), 0.89), 0.16 + 0.79 * Math.max(0, Math.cos(a)) ** 0.89];
};
const N = 400, lengths = [0];
for (let i = 1; i <= N; i++) { const [a, b] = path((i - 1) / N), [c, d] = path(i / N); lengths.push(lengths[i - 1] + Math.hypot(c - a, d - b)); }
const along = (u: number) => {
  const want = clamp(u) * lengths[N];
  let i = 1;
  while (i < N && lengths[i] < want) i++;
  return (i - 1 + (want - lengths[i - 1]) / (lengths[i] - lengths[i - 1])) / N;
};

/** The band: u runs from its right end to its left, v goes round it, from the middle of the side that rests on the head. */
export function band(u: number, v: number): V3 {
  const t = along(u), [x, y] = path(t), [x0, y0] = path(clamp(t - 0.002)), [x1, y1] = path(clamp(t + 0.002));
  const l = Math.hypot(x1 - x0, y1 - y0), full = Math.sin(Math.PI * clamp(u)) ** 0.7, end = cap(u, 0.022);
  const wide = (0.105 + 0.085 * full) * (0.25 + 0.75 * end), thick = (0.045 + 0.035 * full) * end;
  const c = Math.cos(v * TAU), out = -soft(c, 0.75) * thick * (c > 0 ? 1.25 : 0.75);
  return [x - ((y1 - y0) / l) * out, y + ((x1 - x0) / l) * out, -soft(Math.sin(v * TAU), 0.62) * wide];
}

/** The fork that holds a cup, from front to back over the top of it. */
export function fork(u: number, v: number): V3 {
  const a = (u * 1.12 - 0.06) * Math.PI, r = 0.525 + soft(Math.cos(v * TAU), 0.6) * 0.018;
  return [soft(Math.sin(v * TAU), 0.6) * 0.05 * cap(u, 0.027), r * Math.sin(a), r * Math.cos(a)];
}

type Corner = [r: number, a: number, round?: number];
/** The outline a part is turned from, its corners rounded: distance from the cup's axis, and how far out along it. */
const turned = (corners: Corner[]) => corners.flatMap(([r, a, k], i): [number, number][] => {
  const p = corners[i - 1], n = corners[i + 1];
  if (!k || !p || !n) return [[r, a]];
  const to = ([x, y]: Corner) => { const l = Math.hypot(x - r, y - a); return [r + ((x - r) / l) * k, a + ((y - a) / l) * k]; };
  const [r0, a0] = to(p), [r1, a1] = to(n);
  return [0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => { const q = (1 - t) ** 2, m = 2 * t * (1 - t); return [q * r0 + m * r + t * t * r1, q * a0 + m * a + t * t * a1]; });
});
const pad = Array.from({ length: 37 }, (_, i): [number, number] => [0.348 + 0.126 * soft(Math.cos((i / 36) * TAU), 0.72), -0.1875 + 0.1125 * soft(Math.sin((i / 36) * TAU), 0.72)]);

export type Part = {
  name: "cushion" | "baffle" | "driver" | "coil" | "ring" | "shell" | "dial";
  outline: [r: number, a: number][];
  colour: string; rough: number; metal?: number;
  /** How far it comes out when the cup is taken apart. */
  out: number;
  /** Ribs to grip it by. */
  ribs?: number;
  /** Rings of small holes: how many, how far from the axis, how large, and at what depth. */
  holes?: [count: number, r: number, size: number, a: number][];
};
/* The colours are darker than they look: the light in the 3D view is strong. */
const PINK = "#cd3460", CREAM = "#b9b4a9", INK = "#131f28", STEEL = "#868f95", COPPER = "#c06a35";
/** One cup, from the head outwards. */
export const parts: Part[] = [
  { name: "cushion", colour: INK, rough: 0.55, out: 0, outline: pad },
  { name: "baffle", colour: CREAM, rough: 0.62, out: 0.27, holes: [[28, 0.39, 0.0125, -0.066], [22, 0.345, 0.0125, -0.0605], [18, 0.3, 0.0125, -0.055]], outline: turned([[0, -0.07], [0.2, -0.07], [0.43, -0.1, 0.01], [0.43, -0.07, 0.01], [0.25, -0.05, 0.02], [0.235, -0.02, 0.01], [0.2, -0.02, 0.01], [0.19, -0.05, 0.01], [0, -0.05]]) },
  { name: "driver", colour: STEEL, rough: 0.32, metal: 0.8, out: 0.72, holes: [[16, 0.246, 0.024, -0.008]], outline: turned([[0, -0.05], [0.33, -0.05, 0.008], [0.33, -0.028, 0.008], [0.3, -0.028, 0.004], [0.292, -0.008, 0.006], [0.2, -0.008, 0.01], [0.185, 0.03, 0.012], [0.15, 0.034, 0.004], [0.15, 0, 0.004], [0.13, 0, 0.004], [0.13, 0.085, 0.018], [0.035, 0.085, 0.008], [0.03, 0.06, 0.004], [0, 0.06]]) },
  { name: "coil", colour: COPPER, rough: 0.35, metal: 0.75, out: 0.72, outline: turned([[0.151, 0.005], [0.151, 0.05, 0.008], [0.129, 0.05, 0.008], [0.129, 0.005]]) },
  { name: "ring", colour: CREAM, rough: 0.5, out: 0.93, outline: turned([[0.4, -0.07, 0.01], [0.47, -0.07, 0.02], [0.47, 0.07, 0.02], [0.4, 0.07, 0.01], [0.4, 0.01, 0.01], [0.36, 0.01, 0.006], [0.36, -0.01, 0.006], [0.4, -0.01, 0.01], [0.4, -0.07]]) },
  { name: "shell", colour: PINK, rough: 0.34, out: 1.27, outline: turned([[0.43, 0.075], [0.47, 0.075, 0.008], [0.47, 0.135, 0.035], [0.4, 0.19, 0.045], [0.262, 0.2, 0.012], [0.255, 0.165, 0.01], [0, 0.16]]) },
  { name: "dial", colour: CREAM, rough: 0.42, out: 1.27, ribs: 48, outline: turned([[0.2, 0.162], [0.198, 0.232, 0.016], [0.165, 0.24, 0.02], [0.04, 0.226, 0.03], [0, 0.226]]) },
];

/* Taken apart, the headphones lean over, so that the parts come down towards you. */
export const LEAN = 0.24, SHIFT = [0.46, 0.1] as const;
export const leaned = ([x, y, z]: V3): V3 => [x * Math.cos(LEAN) - y * Math.sin(LEAN) + SHIFT[0], x * Math.sin(LEAN) + y * Math.cos(LEAN) + SHIFT[1], z];
/** The outermost points of both cups with the right one taken apart: what a picture of them has to leave room for. */
export const reach = parts.flatMap(({ outline, out }) => {
  const r = Math.max(...outline.map((p) => p[0])), ends = outline.map((p) => p[1]);
  return [-EAR.x - out - Math.max(...ends), EAR.x + Math.max(...ends), EAR.x + Math.min(...ends)].flatMap((x) =>
    Array.from({ length: 24 }, (_, i) => leaned([x, EAR.y + r * Math.cos((i / 24) * TAU), r * Math.sin((i / 24) * TAU)])));
});
