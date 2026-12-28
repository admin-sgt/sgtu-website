/**
 * Where the furniture stands. One chair for every programme the school teaches,
 * two chairs to a desk. Metres: x to the right, z from the wall towards you;
 * r turns a piece about its middle. At r = 0 a chair faces the wall.
 */
export type Pose = { x: number; z: number; r: number };
export type Plan = { desks: Pose[]; seats: Pose[] };

export const DESK = { w: 1.86, d: 0.66, h: 0.75 };
/** Half the distance between two people at one desk. */
const ELBOW = 0.465;
/** From the edge of a table to the middle of a chair pushed up to it. */
const TUCK = 0.2;
const { PI } = Math;

const clamp = (t: number) => Math.min(1, Math.max(0, t));
export const ease = (t: number) => { const c = clamp(t); return c * c * c * (c * (c * 6 - 15) + 10); };
/** The part of a movement between two moments of it. */
export const span = (t: number, from: number, to: number) => ease((t - from) / (to - from));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** A chair drawn back from the table and turned a little, as you would to offer it. `k` from 0 to 1. */
export function drawnBack({ x, z, r }: Pose, k: number, far = 0.42, turn = -0.55): Pose {
  const s = Math.sin(r), c = Math.cos(r), side = far * 0.24;
  return { x: x + (s * far + c * side) * k, z: z + (c * far - s * side) * k, r: r + turn * k };
}

/** Two rows of desks: seats 0, 1, 2 … fill the front row from the left, then the back. */
const slot = (i: number, columns: number) => {
  const row = i < columns * 2 ? 0 : 1, k = i - row * columns * 2;
  return { row, column: k >> 1, side: k % 2 ? 1 : -1 };
};
const columnsFor = (seats: number) => Math.ceil(seats / 4);

/** How wide the furniture stands, so a camera can take all of it in. */
export const tableLength = (seats: number) => columnsFor(seats) * DESK.w;

/**
 * From class to board. At 0 both rows face the wall. The front row turns round
 * and walks to the far side of its desks; the desks close up; at 1 everyone
 * faces everyone else across one table.
 */
export function gather(seats: number, t: number): Plan {
  const columns = columnsFor(seats), middle = (columns - 1) / 2;
  const PITCH = 2.32, FRONT = 1.28, BACK = 3.12, TABLE = 2.42;
  const close = span(t, 0.4, 0.86);
  const pitch = mix(PITCH, DESK.w, close);
  const deskZ = (row: number) => mix(row ? BACK : FRONT, TABLE + (row ? 1 : -1) * DESK.d / 2, close);
  const desks: Pose[] = [];
  for (let d = 0; d < Math.ceil(seats / 2); d++) {
    const row = d < columns ? 0 : 1, column = d - row * columns;
    desks.push({ x: (column - middle) * pitch, z: deskZ(row), r: 0 });
  }
  const chairs: Pose[] = [];
  const out = DESK.d / 2 + TUCK + 0.14, tucked = DESK.d / 2 + TUCK;
  for (let i = 0; i < seats; i++) {
    const { row, column, side } = slot(i, columns);
    const x = (column - middle) * pitch, z = deskZ(row);
    const push = mix(out, tucked, span(t, 0.8, 1));
    if (row) { chairs.push({ x: x + side * ELBOW, z: z + push, r: 0 }); continue; }
    // Those nearest the middle go first; the two at a gap take turns.
    const wait = Math.abs(column - middle) * 0.05 + (side > 0 ? 0 : 0.07);
    const walk = span(t, 0.03 + wait, 0.42 + wait);
    const turn = span(t, 0.05 + wait, 0.36 + wait);
    // Round the end of the desk: half an ellipse from its near side to its far side.
    const a = walk * PI, swing = Math.sin(a);
    chairs.push({ x: x + side * (ELBOW + swing * 0.66), z: z + Math.cos(a) * push, r: side * turn * PI });
  }
  return { desks, seats: chairs };
}

/** The board table with its last chair at the head, waiting for whoever is next. */
export function headOfTable(seats: number): Plan {
  const plan = gather(seats, 1);
  plan.seats[seats - 1] = { x: tableLength(seats) / 2 + TUCK, z: 2.42, r: PI / 2 };
  return plan;
}

/** A piece of floor: its middle, its width and its depth. */
export type Area = { x: number; z: number; w: number; d: number };

/** The floor a group of furniture takes up, chairs included. */
function area(desks: Pose[], seats: Pose[]): Area {
  const xs: number[] = [], zs: number[] = [];
  for (const { x, z, r } of desks) {
    const c = Math.abs(Math.cos(r)), s = Math.abs(Math.sin(r)), w = (DESK.w * c + DESK.d * s) / 2, d = (DESK.w * s + DESK.d * c) / 2;
    xs.push(x - w, x + w); zs.push(z - d, z + d);
  }
  for (const { x, z } of seats) { xs.push(x - 0.28, x + 0.28); zs.push(z - 0.28, z + 0.28); }
  const [x0, x1, z0, z1] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)];
  return { x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0, d: z1 - z0 };
}

/**
 * The seating plan. Each level of study gets the room that suits its number: a
 * horseshoe for a class, a table for a few, a desk for one. The groups stand
 * well apart; `groups` says where each one is.
 */
export function seatingPlan(counts: number[]): Plan & { groups: Area[] } {
  const desks: Pose[] = [], seats: Pose[] = [], groups: Area[] = [];
  let left = 0;
  for (const n of counts) {
    const d0 = desks.length, s0 = seats.length;
    if (n > 6) {
      // The arms take four each for every ten or so; the rest sit along the head.
      const arm = Math.max(1, Math.floor(n / 5)), onArm = arm * 2, onHead = n - onArm * 2, head = Math.max(1, Math.ceil(onHead / 2));
      const w = Math.max(2, head) * DESK.w + 2 * DESK.d, x0 = left + w / 2, armX = w / 2 - DESK.d / 2, top = 1.1 + DESK.d, o = DESK.d / 2 + TUCK;
      for (let i = 0; i < arm; i++) for (const s of [-1, 1]) desks.push({ x: x0 + s * armX, z: top + (i + 0.5) * DESK.w, r: PI / 2 });
      for (let h = 0; h < head; h++) desks.push({ x: x0 + (h - (head - 1) / 2) * DESK.w, z: 1.1 + DESK.d / 2, r: 0 });
      // Up the left arm, along the head, down the right arm: in order, as you would read it.
      const along = (i: number) => top + (i + 0.5) * (DESK.w / 2);
      for (let i = onArm - 1; i >= 0; i--) seats.push({ x: x0 - armX - o, z: along(i), r: -PI / 2 });
      for (let k = 0; k < onHead; k++) seats.push({ x: x0 + (k - (onHead - 1) / 2) * ((head * DESK.w) / onHead), z: 1.1 + DESK.d / 2 - o, r: PI });
      for (let i = 0; i < onArm; i++) seats.push({ x: x0 + armX + o, z: along(i), r: PI / 2 });
      left += w;
    } else {
      const pairs = Math.max(1, Math.ceil(n / 4)), both = n > 2, w = pairs * DESK.w, x0 = left + w / 2, z0 = 2.6;
      for (let p = 0; p < pairs; p++) for (const s of both ? [-1, 1] : [0]) desks.push({ x: x0 + (p - (pairs - 1) / 2) * DESK.w, z: z0 + (s * DESK.d) / 2, r: 0 });
      const o = (both ? DESK.d : DESK.d / 2) + TUCK, far = both ? Math.floor(n / 2) : 0, near = n - far;
      for (let k = 0; k < far; k++) seats.push({ x: x0 + (k - (far - 1) / 2) * (w / far), z: z0 - o, r: PI });
      for (let k = 0; k < near; k++) seats.push({ x: x0 + (k - (near - 1) / 2) * (w / near), z: z0 + o, r: 0 });
      left += w;
    }
    groups.push(area(desks.slice(d0), seats.slice(s0)));
    left += 8;
  }
  return { desks, seats, groups };
}
