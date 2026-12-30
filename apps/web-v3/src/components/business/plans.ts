/**
 * Where the furniture stands. One chair for every programme the school teaches,
 * two chairs to a desk, the desks pushed together into one table. Metres: x to
 * the right, z from the wall towards you; r turns a piece about its middle. At
 * r = 0 a chair faces the wall.
 */
export type Pose = { x: number; z: number; r: number };
export type Plan = { desks: Pose[]; seats: Pose[] };

export const DESK = { w: 1.86, d: 0.66, h: 0.75 };
/** Half the distance between two people at one desk. */
const ELBOW = 0.465;
/** From the edge of a table to the middle of a chair pushed up to it. */
const TUCK = 0.2;
/** The middle of the table. */
const TABLE = 2.42;

export const ease = (t: number) => { const c = Math.min(1, Math.max(0, t)); return c * c * c * (c * (c * 6 - 15) + 10); };

/** A chair drawn back from the table and turned a little. `k` from 0 to 1. */
export function drawnBack({ x, z, r }: Pose, k: number, far = 0.42, turn = -0.55): Pose {
  const s = Math.sin(r), c = Math.cos(r), side = far * 0.24 * Math.sign(-turn);
  return { x: x + (s * far + c * side) * k, z: z + (c * far - s * side) * k, r: r + turn * k };
}

const columnsFor = (seats: number) => Math.ceil(seats / 4);

/** The board table: seats 0, 1, 2 … fill the far side from the left, facing us, then the near side. */
export function board(seats: number): Plan {
  const columns = columnsFor(seats), middle = (columns - 1) / 2, desks: Pose[] = [], chairs: Pose[] = [];
  for (let d = 0; d < Math.ceil(seats / 2); d++) desks.push({ x: ((d % columns) - middle) * DESK.w, z: TABLE + (d < columns ? -1 : 1) * (DESK.d / 2), r: 0 });
  for (let i = 0; i < seats; i++) {
    const far = i < columns * 2, k = far ? i : i - columns * 2, x = ((k >> 1) - middle) * DESK.w + (k % 2 ? 1 : -1) * ELBOW;
    chairs.push({ x, z: TABLE + (far ? -1 : 1) * (DESK.d + TUCK), r: far ? Math.PI : 0 });
  }
  return { desks, seats: chairs };
}

/** The same table with its last chair at the head, waiting for whoever is next. */
export function headOfTable(seats: number): Plan {
  const plan = board(seats);
  plan.seats[seats - 1] = { x: (columnsFor(seats) * DESK.w) / 2 + TUCK, z: TABLE, r: Math.PI / 2 };
  return plan;
}
