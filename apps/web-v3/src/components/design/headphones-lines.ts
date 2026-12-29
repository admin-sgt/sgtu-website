/** The headphones seen from one place, as the pieces of a line drawing (Headphones.astro). The same model as in 3D. */
import type { V3 } from "./forms";
import { band, EAR, fork, leaned, reach } from "./headphones";

type P = [number, number];
/** How far they are turned, from how far above they are seen, how large a unit is, and where on the drawing their middle goes. */
export type Place = { turn: number; down: number; size: number; at: P };
const round = (n: number) => Math.round(n * 10) / 10;
const path = (points: P[]) => points.map((p) => p.map(round).join(" ")).join("L");

export function view({ turn, down, size, at }: Place) {
  const ct = Math.cos(turn), st = Math.sin(turn), cd = Math.cos(down), sd = Math.sin(down);
  /** Across, down, and towards you. */
  const facing = ([x, y, z]: V3): V3 => { const near = z * ct - x * st; return [(x * ct + z * st) * size, (near * sd - y * cd) * size, y * sd + near * cd]; };
  const see = (p: V3): P => { const [x, y] = facing(leaned(p)); return [x + at[0], y + at[1]]; };
  const middle = leaned([0, 0, 0]), way = (p: V3) => facing(leaned(p).map((n, i) => n - middle[i]) as V3);

  /* A cup is round, so on the page it is ellipses along one line, its axis. Turned to that line, all of them stand upright. */
  const [ax, ay, open] = way([-1, 0, 0]), short = Math.hypot(ax, ay), centre = see([0, EAR.y, 0]);
  /** A place on the axis: 0 is the middle of the head, and it grows out of the right ear. */
  const X = (s: number) => round(s * short);
  /** Half the width and half the height of a circle on it. */
  const wide = (r: number) => round(r * open * size), high = (r: number) => round(r * size);
  /** The round wall between two circles, with the front one closing it. */
  const wall = (s0: number, r0: number, s1: number, r1: number) => `M${X(s0)} ${-high(r0)}A${wide(r0)} ${high(r0)} 0 0 0 ${X(s0)} ${high(r0)}L${X(s1)} ${high(r1)}A${wide(r1)} ${high(r1)} 0 0 0 ${X(s1)} ${-high(r1)}Z`;
  /** The opening of a ring: what is inside both its back and its front edge. */
  const opening = (s0: number, s1: number, r: number) => {
    const x = X((s0 + s1) / 2), y = round(r * size * Math.sqrt(1 - (((s1 - s0) * short) / 2 / (r * open * size)) ** 2)), arc = `A${wide(r)} ${high(r)} 0 0 0 ${x}`;
    return `M${x} ${-y}${arc} ${y}${arc} ${-y}Z`;
  };

  type Rule = (u: number, v: number) => V3;
  const N = 60, near = (i: number) => (1 - Math.cos((i / N) * Math.PI)) / 2; // closer together towards the ends, which are round
  /** The two sides of something long: at each place along it, the points farthest to the left and to the right. */
  const sides = (rule: Rule) => {
    const a: P[] = [], b: P[] = [];
    for (let i = 0; i <= N; i++) {
      const u = near(i), [x0, y0] = see(rule(Math.max(0, u - 0.004), 0.25)), [x1, y1] = see(rule(Math.min(1, u + 0.004), 0.25));
      const loop = Array.from({ length: 48 }, (_, j) => see(rule(u, j / 48))).map((p) => ({ p, d: p[1] * (x1 - x0) - p[0] * (y1 - y0) })).sort((p, q) => p.d - q.d);
      a.push(loop[0].p); b.push(loop[47].p);
    }
    return [a, b];
  };
  const area = (a: P[], b: P[]) => `M${path([...a, ...[...b].reverse()])}Z`;
  const outline = (rule: Rule) => area(...(sides(rule) as [P[], P[]]));
  const held = (side: number): Rule => (u, v) => { const [x, y, z] = fork(u, v); return [side * EAR.x + x, EAR.y + y, z]; };

  /** The box round all of it, with the same margins as the other drawings (forms.ts). */
  const seen = [...reach.map((p) => { const [x, y] = facing(p); return [x + at[0], y + at[1]]; }), ...sides(band).flat()];
  const xs = seen.map((p) => p[0]), ys = seen.map((p) => p[1]);

  return {
    X, wide, high, wall, opening,
    axis: `translate(${centre.map(round).join(" ")}) rotate(${round((Math.atan2(ay, ax) * 180) / Math.PI)})`,
    band: outline(band),
    /** Its covered side: from its upper edge to the seam. */
    cover: area(sides(band)[0], Array.from({ length: N + 1 }, (_, i) => see(band(near(i), 0.73)))),
    stitches: `M${path(Array.from({ length: 36 }, (_, i) => see(band((i / 35) * 0.56, 0.665))))}`,
    forks: { left: outline(held(1)), right: outline(held(-1)) },
    /** The arm between the band and a fork. */
    arm: (side: number) => { const x = side * EAR.x, y = EAR.y; return area([see([x - 0.028, y + 0.79, 0]), see([x - 0.028, y + 0.52, 0])], [see([x + 0.04, y + 0.79, 0.05]), see([x + 0.04, y + 0.52, 0.05])]); },
    /** For the letter on the left cushion: lies flat on it. */
    flat: (s: number) => { const [x, y] = see([-s, EAR.y, 0]), z = way([0, 0, 1]), up = way([0, 1, 0]); return `matrix(${[z[0], z[1], -up[0], -up[1]].map((n) => Math.round((n / size) * 1000) / 1000).join(" ")} ${round(x)} ${round(y)})`; },
    box: [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)] as const,
  };
}
