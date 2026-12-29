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
