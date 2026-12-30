/**
 * The shape of the sculpture in the hero, and nothing else: no three.js and no page in here, so that the still picture can be drawn from
 * the same numbers (still.mjs) as the moving one (sculpture.ts).
 *
 * It is a body in a crescent lunge, seen from the side: the front knee is bent, the back leg is stretched, the chest opens and the arms go
 * up and back. Ribbons lie on it as they would on a dressmaker's figure: each begins in the air, comes in at a hand, runs down the arm,
 * the side of the chest and one leg, leaves at the foot and goes on round the photographs. Lengths are in units in which the person, standing, would be
 * 4.65 tall. x goes to the right, y up from the water, z towards the viewer.
 */

/** What the picture frames: everything of the sculpture lies in it. The page fits this frame into the hero's place for it. */
export const FRAME = { x: 0.66, y: 1.72, width: 6.7, height: 4.9 };
/** The eye: how far away, and how high above the water. */
export const EYE = { distance: 13, height: 1.42 };
/** How long a breath takes, in seconds. */
export const BREATH = 8;

/** The photographs' places: middle, size, turn about the upright, radii of the corners (upper left, upper right, lower right, lower left), and the bow of the plate. */
export const PLATES = {
  hospital: { at: [2.08, 1.9, -0.08], size: [2.96, 2.36], turn: -0.07, corners: [1.12, 0.3, 0.3, 1.12], bow: 0.1 },
  yoga: { at: [-1.42, 2.42, -0.12], size: [1.78, 1.46], turn: 0.12, corners: [0.66, 0.2, 0.66, 0.2], bow: 0.08 },
  practice: { at: [3.12, 0.77, 0.42], size: [1.3, 1.16], turn: -0.1, corners: [0.2, 0.56, 0.2, 0.56], bow: 0.05 },
} as const;

/**
 * A place on a limb: where its middle is, how thick it is in the plane of the picture and towards the viewer, how far the ribbons are
 * gathered on one half of it (on the trunk each side has its own), how much it moves with the breath, and how freely it sways.
 */
export type Node = [x: number, y: number, z: number, thick: number, deep: number, half: number, breath: number, sway: number];

/** The arm and the leg nearer to the viewer: from the air round the large photograph to the hand, and from the front foot round the small one. */
const near: Node[] = [
  [2.05, 0.1, 0.95, 0.1, 0.08, 0, 0, 1], [2.75, 0.1, 0.85, 0.13, 0.1, 0, 0, 1], [3.6, 0.32, 0.3, 0.16, 0.14, 0, 0, 1], [4.0, 1.15, -0.1, 0.18, 0.16, 0, 0, 1], [3.92, 2.4, -0.4, 0.18, 0.16, 0, 0, 1],
  [3.2, 3.36, -0.42, 0.17, 0.15, 0, 0, 0.9], [2.2, 3.83, -0.12, 0.12, 0.12, 0, 0.1, 0.5], [1.5, 3.77, 0.15, 0.045, 0.07, 0, 0.2, 0.12], [1.08, 3.5, 0.22, 0.06, 0.08, 0, 0.2, 0],
  [0.8, 3.3, 0.28, 0.092, 0.092, 0, 0.2, 0], [0.54, 3.07, 0.33, 0.086, 0.088, 0, 0.25, 0], [0.3, 2.74, 0.38, 0.118, 0.12, 0, 0.35, 0], [0.08, 2.4, 0.27, 0.18, 0.18, 0.5, 0.7, 0], [-0.09, 2.02, 0, 0.32, 0.43, 1, 1, 0],
  [-0.09, 1.54, 0, 0.235, 0.33, 1, 0.75, 0], [0.01, 1.12, 0.03, 0.27, 0.36, 1, 0.25, 0], [-0.34, 1.1, 0.17, 0.215, 0.2, 0.3, 0.12, 0], [-0.7, 1.18, 0.2, 0.18, 0.175, 0, 0.1, 0], [-1.02, 1.17, 0.2, 0.15, 0.145, 0, 0.08, 0], [-1.17, 0.98, 0.2, 0.14, 0.135, 0, 0.08, 0],
  [-1.13, 0.68, 0.2, 0.138, 0.13, 0, 0.06, 0], [-1.14, 0.26, 0.2, 0.072, 0.078, 0, 0, 0], [-1.5, 0.08, 0.22, 0.05, 0.1, 0, 0, 0.1], [-1.98, 0.12, 0.3, 0.1, 0.1, 0, 0, 0.5], [-2.4, 0.55, 0.12, 0.14, 0.14, 0, 0, 0.9],
  [-2.5, 1.4, -0.25, 0.16, 0.15, 0, 0, 1], [-2.28, 2.5, -0.45, 0.16, 0.15, 0, 0, 1], [-1.6, 3.42, -0.3, 0.14, 0.13, 0, 0, 1], [-0.72, 3.72, 0.1, 0.09, 0.09, 0, 0, 1],
];
/** The arm and the leg farther away: from behind the large photograph to the hand, and from the back foot out over the water. */
const far: Node[] = [
  [4.3, 0.85, -0.45, 0.12, 0.12, 0, 0, 1], [3.95, 1.95, -0.85, 0.18, 0.16, 0, 0, 1], [3.05, 3.05, -0.9, 0.18, 0.16, 0, 0, 1], [2.15, 3.52, -0.55, 0.14, 0.13, 0, 0.1, 0.6], [1.54, 3.58, -0.12, 0.045, 0.07, 0, 0.2, 0.12],
  [1.14, 3.34, -0.2, 0.06, 0.08, 0, 0.2, 0], [0.87, 3.15, -0.27, 0.092, 0.092, 0, 0.2, 0], [0.6, 2.94, -0.32, 0.086, 0.088, 0, 0.25, 0], [0.34, 2.65, -0.37, 0.118, 0.12, 0, 0.35, 0], [0.09, 2.38, -0.27, 0.18, 0.18, 0.5, 0.7, 0],
  [-0.09, 2.02, 0, 0.32, 0.43, 1, 1, 0], [-0.09, 1.54, 0, 0.235, 0.33, 1, 0.75, 0], [0.03, 1.1, -0.03, 0.27, 0.36, 1, 0.25, 0], [0.38, 0.88, -0.16, 0.215, 0.2, 0.3, 0.12, 0], [0.7, 0.72, -0.18, 0.18, 0.175, 0, 0.1, 0],
  [1.1, 0.51, -0.18, 0.128, 0.128, 0, 0.06, 0], [1.52, 0.4, -0.18, 0.12, 0.12, 0, 0.04, 0], [2.12, 0.23, -0.18, 0.064, 0.07, 0, 0, 0], [2.4, 0.08, -0.16, 0.05, 0.09, 0, 0, 0.1], [2.95, 0.1, -0.02, 0.09, 0.09, 0, 0, 0.6], [3.6, 0.22, -0.2, 0.12, 0.1, 0, 0, 1], [4.35, 0.62, -0.5, 0.1, 0.1, 0, 0, 1],
];
/** The head, the neck, and a second layer inside the chest, down to where the breath is lowest. */
const head: Node[] = [
  [0.07, 3.23, 0, 0.03, 0.03, 0, 0.1, 0], [0.055, 3.17, 0, 0.15, 0.125, 0, 0.1, 0], [0.02, 3.02, 0, 0.232, 0.19, 0, 0.1, 0], [-0.02, 2.86, 0, 0.236, 0.19, 0, 0.1, 0], [-0.05, 2.7, 0, 0.175, 0.15, 0, 0.12, 0], [-0.01, 2.56, 0, 0.115, 0.115, 0, 0.2, 0],
  [0.01, 2.42, 0, 0.15, 0.2, 0, 0.6, 0], [-0.07, 2.04, 0, 0.25, 0.34, 0, 1.2, 0], [-0.08, 1.56, 0, 0.18, 0.26, 0, 0.9, 0], [0, 1.2, 0, 0.13, 0.18, 0, 0.3, 0],
];
/** Broad single ribbons that are not on the body: they go round it and round the photographs, before and behind. */
export type Free = { through: [number, number, number][]; width: number; turns: number; tone: number; fade?: number };
const free: Free[] = [
  { through: [[-2.75, 0.3, 0.5], [-1.9, 0.34, 0.8], [-0.75, 0.42, 0.85], [0.2, 0.95, 0.75], [0.52, 1.85, 0.55], [0.86, 2.75, 0.4], [1.75, 3.3, 0.25], [2.9, 3.28, 0], [3.75, 2.75, -0.45]], width: 0.2, turns: 0.9, tone: 0.7 },
  { through: [[-2.7, 2.7, -0.7], [-1.75, 3.45, -0.8], [-0.55, 3.2, -0.85], [0.35, 2.2, -0.85], [1.2, 1.1, -0.75], [2.3, 0.5, -0.35], [3.3, 0.24, 0.1], [4.35, 0.32, 0.2]], width: 0.27, turns: 1.2, tone: 0.3 },
  { through: [[-2.45, 1.25, 0.35], [-1.7, 1.4, 0.6], [-0.95, 1.52, 0.68], [-0.35, 1.85, 0.66], [0.05, 2.45, 0.62], [-0.2, 3.1, 0.4], [-0.95, 3.5, 0.05], [-1.9, 3.38, -0.3]], width: 0.13, turns: 0.8, tone: 0.95 },
];

/**
 * What grows beside the body: two shoots with leaves, one up the right of the large photograph and one up the left of the small one. The yoga of
 * the School is the body, its naturopathy the green around it. `leaves`: how far along the stem, which side, how long, and the turn out of the picture.
 */
type Shoot = { stem: [number, number, number][]; leaves: [s: number, side: number, long: number, turn: number][] };
const shoots: Shoot[] = [
  { stem: [[1.75, 0.06, 0.34], [2.5, 0.1, 0.2], [3.3, 0.5, 0.05], [3.66, 1.5, 0.12], [3.6, 2.6, 0.2], [3.12, 3.34, 0.2], [2.4, 3.7, 0.24]],
    leaves: [[0.13, -1, 0.46, 0.2], [0.2, 1, 0.5, 0.3], [0.42, 1, 0.34, 0.5], [0.5, -1, 0.5, -0.2], [0.57, 1, 0.36, 0.6], [0.63, -1, 0.84, 0.3], [0.71, 1, 0.42, -0.5], [0.79, -1, 0.6, 0.2], [0.87, 1, 0.5, 0.4], [0.93, -1, 0.66, -0.3], [0.995, 0, 0.74, 0.2]] },
  { stem: [[-1.4, 0.05, 0.4], [-1.9, 0.42, 0.5], [-2.2, 1.15, 0.4], [-2.24, 2.05, 0.3], [-2.06, 2.9, 0.26], [-1.6, 3.42, 0.28]],
    leaves: [[0.22, 1, 0.44, 0.3], [0.34, -1, 0.38, -0.4], [0.45, 1, 0.5, 0.4], [0.57, -1, 0.4, 0.2], [0.67, 1, 0.4, -0.3], [0.78, -1, 0.5, 0.5], [0.88, 1, 0.5, 0.2], [0.995, 0, 0.62, -0.2]] },
];

const TAU = Math.PI * 2;
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
type V = [number, number, number];
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: V): V => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const plus = (a: V, b: V, k: number): V => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
/** The same numbers every time. */
const chance = (seed: number) => { const v = Math.sin(seed * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };

/** A smooth curve through the rows, resampled so that the steps are of equal length. */
function through(rows: readonly (readonly number[])[], steps: number): { rows: number[][]; length: number; at: (row: number) => number } {
  const fine: number[][] = [], per = 24;
  for (let i = 0; i < rows.length - 1; i++) {
    const a = rows[Math.max(0, i - 1)], b = rows[i], c = rows[i + 1], d = rows[Math.min(rows.length - 1, i + 2)];
    for (let k = 0; k < per || (i === rows.length - 2 && k === per); k++) {
      const t = k / per, t2 = t * t, t3 = t2 * t;
      fine.push(b.map((_, n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t2 + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t3)));
    }
  }
  const far = [0];
  for (let i = 1; i < fine.length; i++) far.push(far[i - 1] + Math.hypot(fine[i][0] - fine[i - 1][0], fine[i][1] - fine[i - 1][1], fine[i][2] - fine[i - 1][2]));
  const length = far[far.length - 1], out: number[][] = [];
  for (let s = 0, i = 0; s <= steps; s++) {
    const want = (s / steps) * length;
    while (i < far.length - 2 && far[i + 1] < want) i++;
    const t = (want - far[i]) / (far[i + 1] - far[i] || 1);
    out.push(fine[i].map((v, n) => mix(v, fine[i + 1][n], t)));
  }
  return { rows: out, length, at: (row) => far[Math.min(fine.length - 1, Math.round(row * per))] / length };
}

/** The ribbons as one mesh. Per point: place, normal, the ribbon's direction, where on the ribbon (across, along), the way out from the limb, and how it moves and looks. */
export type Form = { position: Float32Array; normal: Float32Array; along: Float32Array; place: Float32Array; out: Float32Array; move: Float32Array; look: Float32Array; index: Uint32Array };

/** How many points a ribbon has across; it is slightly arched, so it takes the light like a strip that was bent. */
const ACROSS = 4;

/** Lays ribbons one after another and gives them as one mesh at the end. */
export function weave(detail = 1) {
  const position: number[] = [], normal: number[] = [], along: number[] = [], place: number[] = [], out: number[] = [], move: number[] = [], look: number[] = [];
  const ribbons: { depth: number; index: number[] }[] = [];

  /** Lays one ribbon: `at` gives, for each step, its middle, the direction across, the outward normal, its width and what the shader needs. */
  function lay(steps: number, phase: number, tone: number, at: (i: number, s: number) => { mid: V; across: V; up: V; out: V; width: number; breath: number; sway: number; fade: number }) {
    const first = position.length / 3, points = Array.from({ length: steps + 1 }, (_, i) => at(i, i / steps)), index: number[] = [];
    let depth = 0;
    points.forEach((p, i) => {
      const a = points[Math.max(0, i - 1)].mid, b = points[Math.min(steps, i + 1)].mid, dir = unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
      depth += p.mid[2] / points.length;
      for (let k = 0; k <= ACROSS; k++) {
        const u = (k / ACROSS) * 2 - 1, bow = 0.34 * p.width;
        const spot = plus(plus(p.mid, p.across, (u * p.width) / 2), p.up, bow * (1 - u * u));
        const n = unit(plus(p.up, p.across, u * 1.15));
        position.push(...spot); normal.push(...n); along.push(...dir); place.push(u, i / steps); out.push(...p.out); move.push(p.breath, p.sway, phase); look.push(tone, p.fade);
        if (i < steps && k < ACROSS) { const o = first + i * (ACROSS + 1) + k, q = o + ACROSS + 1; index.push(o, q, o + 1, o + 1, q, q + 1); }
      }
    });
    ribbons.push({ depth, index });
  }

  /** The bundle of ribbons on one limb. */
  function limb(nodes: Node[], count: number, facing: number, body: [from: number, to: number], seed: number, steps: number, broad = 1) {
    const way = through(nodes, Math.round(steps * detail)), from = way.at(body[0]), to = way.at(body[1]), n = way.rows.length - 1;
    // The frame along the limb: B towards the viewer, N in the plane of the picture.
    const frames = way.rows.map((_, i) => {
      const a = way.rows[Math.max(0, i - 1)], b = way.rows[Math.min(n, i + 1)], t = unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
      const B = unit(plus([0, 0, 1], t, -t[2])), N = cross(B, t);
      return { N, B };
    });
    for (let c = 0; c < count; c++) {
      const t = count > 1 ? c / (count - 1) - 0.5 : 0, r1 = chance(seed + c), r2 = chance(seed + c + 40), r3 = chance(seed + c + 80);
      const begins = r1 * from * 0.62, ends = 1 - r2 * (1 - to) * 0.62;
      lay(n, (c / count) * 0.9 + r3 * 0.35, mix(0.12, 1, (c * 0.618 + r3 * 0.4) % 1), (i, s) => {
        const [x, y, z, thick, deep, half, breath, sway] = way.rows[i], { N, B } = frames[i], h = Math.min(1, Math.max(0, half));
        const spin = (s < from ? s - from : s > to ? s - to : 0) * way.length * 0.55;
        const step = mix(TAU / count, (Math.PI * 0.94) / count, h), angle = facing + t * (count - 1) * step + spin;
        const cos = Math.cos(angle), sin = Math.sin(angle), dir: V = [N[0] * cos + B[0] * sin, N[1] * cos + B[1] * sin, N[2] * cos + B[2] * sin];
        const mid: V = [x + N[0] * cos * thick + B[0] * sin * deep, y + N[1] * cos * thick + B[1] * sin * deep, z + N[2] * cos * thick + B[2] * sin * deep];
        let across = unit([-N[0] * sin * thick + B[0] * cos * deep, -N[1] * sin * thick + B[1] * cos * deep, -N[2] * sin * thick + B[2] * cos * deep]);
        let up = unit([(N[0] * cos) / thick + (B[0] * sin) / deep, (N[1] * cos) / thick + (B[1] * sin) / deep, (N[2] * cos) / thick + (B[2] * sin) / deep]);
        // Off the body a ribbon turns over as it goes.
        const loose = Math.min(1, Math.max(0, sway)), turn = loose * (r1 - 0.5) * 2.6 + loose * spin * 0.9;
        if (turn) { const a = across, u = up, co = Math.cos(turn), si = Math.sin(turn); across = plus([a[0] * co, a[1] * co, a[2] * co], u, si); up = plus([u[0] * co, u[1] * co, u[2] * co], a, -si); }
        const fade = smooth(begins, begins + 0.07, s) * (1 - smooth(ends - 0.07, ends, s));
        const width = (Math.max(0.03, step * ((thick + deep) / 2) * 0.72 * broad) + loose * 0.035 * (0.4 + r2)) * mix(0.12, 1, fade);
        return { mid, across, up, out: dir, width, breath, sway: loose, fade: fade * mix(1, 0.58, loose) };
      });
    }
  }

  /** One broad ribbon that is on no limb. `k` sets how it starts to turn. */
  function ribbon(f: Free, k: number) {
    const way = through(f.through, Math.round(150 * detail)), n = way.rows.length - 1;
    lay(n, 0.3 + k * 0.5, f.tone, (i, s) => {
      const a = way.rows[Math.max(0, i - 1)], b = way.rows[Math.min(n, i + 1)], t = unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), side = unit(plus([0, 0, 1], t, -t[2])), flat = cross(side, t);
      const angle = 0.5 + k + s * f.turns * Math.PI, co = Math.cos(angle), si = Math.sin(angle), mid: V = [way.rows[i][0], way.rows[i][1], way.rows[i][2]];
      const across = plus([side[0] * co, side[1] * co, side[2] * co], flat, si), up = plus([flat[0] * co, flat[1] * co, flat[2] * co], side, -si), fade = smooth(0, 0.14, s) * (1 - smooth(0.84, 1, s));
      return { mid, across, up, out: up, width: f.width * mix(0.1, 1, fade), breath: 0.2, sway: 0.8, fade: fade * (f.fade ?? 0.8) };
    });
  }

  /** A stem and its leaves. A leaf is a ribbon that is broad in its first third and pointed at its end; it hangs a little. Tones above 1 are green. */
  function shoot(f: Shoot, k: number) {
    const way = through(f.stem, Math.round(120 * detail)), n = way.rows.length - 1;
    const along = (i: number) => { const a = way.rows[Math.max(0, i - 1)], b = way.rows[Math.min(n, i + 1)]; return unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]); };
    lay(n, 0.3 + k, 1.55, (i, s) => { const t = along(i), side = cross([0, 0, 1], t); return { mid: way.rows[i] as V, across: side, up: [0, 0, 1], out: [0, 0, 1], width: mix(0.065, 0.028, s), breath: 0.1, sway: 0.35 * s, fade: smooth(0, 0.08, s) }; });
    f.leaves.forEach(([at, side, long, turn], c) => {
      const i = Math.round(at * n), t = along(i), root = way.rows[i], steps = Math.round(26 * detail), across0 = cross([0, 0, 1], t);
      const dir = unit(side ? plus([t[0] * 0.72, t[1] * 0.72, turn * 0.35], across0, -side * 0.78) : [t[0], t[1], turn * 0.3]);
      const spot = (s: number): V => [root[0] + dir[0] * long * s, root[1] + dir[1] * long * s - 0.2 * long * s * s, root[2] + dir[2] * long * s + 0.1 * long * Math.sin(s * Math.PI)];
      lay(steps, 0.4 + c * 0.35 + k, 1.45 + 0.55 * chance(c + 11 + k * 30), (_, s) => {
        const a = spot(Math.max(0, s - 0.02)), b = spot(Math.min(1, s + 0.02)), d = unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), flat = unit(plus([0, 0, 1], d, -d[2])), wide = cross(flat, d), co = Math.cos(turn), si = Math.sin(turn);
        const across = plus([wide[0] * co, wide[1] * co, wide[2] * co], flat, si), up = plus([flat[0] * co, flat[1] * co, flat[2] * co], wide, -si);
        return { mid: spot(s), across, up, out: up, width: long * 0.36 * Math.sin(Math.PI * Math.min(1, s ** 0.72)) ** 0.9 + 0.012, breath: 0.12, sway: 0.35 * at + 0.25 * s, fade: 1 };
      });
    });
  }

  function finish(): Form {
    // The farthest first, so that the nearer ones are laid over them.
    const index = ribbons.sort((a, b) => a.depth - b.depth).flatMap((r) => r.index);
    return { position: new Float32Array(position), normal: new Float32Array(normal), along: new Float32Array(along), place: new Float32Array(place), out: new Float32Array(out), move: new Float32Array(move), look: new Float32Array(look), index: new Uint32Array(index) };
  }
  return { limb, ribbon, shoot, finish };
}

/** The sculpture of the hero. */
export function form(detail = 1): Form {
  const w = weave(detail);
  w.limb(far, 9, -Math.PI / 2, [4, 18], 7, 210);
  w.limb(head, 12, Math.PI / 2, [0, 9], 23, 76);
  w.limb(near, 10, Math.PI / 2, [7, 22], 51, 230);
  free.forEach(w.ribbon);
  shoots.forEach(w.shoot);
  return w.finish();
}
