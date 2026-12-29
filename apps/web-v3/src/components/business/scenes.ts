/**
 * The two places the room is seen: the hero, and the head of the table at the
 * close. Each hands back what the page needs to steer it; the page works the same
 * without either of them.
 */
import { DESK, drawnBack, ease, gather, headOfTable, type Plan, type Pose } from "./plans";
import { Room, daylight, type View } from "./room";

const calm = matchMedia("(prefers-reduced-motion: reduce)");
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** Which chair is offered. The one before it slides back as the next comes out. */
function offered(count: number) {
  const out = Array<number>(count).fill(0);
  let chosen = -1;
  return {
    get chosen() { return chosen; },
    choose: (i: number) => { chosen = i; },
    /** Moves every chair a little closer to where it should be; false when all are there. */
    move(dt: number) {
      let moving = false;
      out.forEach((v, i) => {
        const to = i === chosen ? 1 : 0;
        if (v === to) return;
        const next = calm.matches ? to : mix(v, to, 1 - Math.exp(-dt * 5.5));
        out[i] = Math.abs(to - next) < 0.003 ? to : next;
        moving = true;
      });
      return moving;
    },
    set(room: Room, plan: Plan, back: (p: Pose, k: number, i: number) => Pose) {
      room.arrange({ desks: plan.desks, seats: plan.seats.map((p, i) => (out[i] ? back(p, out[i], i) : p)) });
      out.forEach((k, i) => room.tint(i, k));
    },
  };
}

/** The chair under a point of the canvas, nearest first. -1 when there is none. */
function chairAt(room: Room, seats: Pose[], px: number, py: number) {
  let found = -1, near = Infinity;
  const eye = room.camera.position;
  seats.forEach((s, i) => {
    const [cx, top] = room.project(s.x, 0.88, s.z), [, foot] = room.project(s.x, 0, s.z), [ex] = room.project(s.x, 0.45, s.z);
    const [ox] = room.project(s.x + 0.3, 0.45, s.z), half = Math.max(12, Math.abs(ox - ex));
    if (Math.abs(px - (cx + ex) / 2) > half || py < Math.min(top, foot) - 4 || py > Math.max(top, foot) + 8) return;
    const d = Math.hypot(s.x - eye.x, s.z - eye.z, eye.y - 0.45);
    if (d < near) { near = d; found = i; }
  });
  return found;
}

/* ── Hero ──────────────────────────────────────────────────────────── */
/** The stage keeps its proportions (see .hero-room), so the still pictures and the live room line up at any width. */
export function heroView(w: number, h: number): View {
  const wide = w / h > 2.5, scale = wide ? (w / 1440) * 118 : (w / 390) * 74, floor = wide ? (w / 1440) * 117 : (w / 390) * 62;
  return { kind: "front", scale, x: wide ? w / 2 : w * 0.47, y: floor - 2.5 * scale, eye: 2.5, far: 10 };
}

/** Where the table top is in front of a chair, in pixels: along it, its far edge, its near edge; and whether the chair is on the far side. */
export type Place = { x: number; far: number; near: number; across: boolean };

export async function heroRoom(stage: HTMLElement, seats: number, first: number, told: (i: number, at: Place) => void) {
  const canvas = stage.querySelector("canvas")!, room = new Room(canvas, { seats, desks: Math.ceil(seats / 2) });
  const chairs = offered(seats);
  let t = calm.matches ? 1 : 0, wait = 0.35, going = false;
  const board = gather(seats, 1), zs = board.desks.map((d) => d.z), back = Math.min(...zs) - DESK.d / 2, front = Math.max(...zs) + DESK.d / 2;
  const tell = () => {
    const s = board.seats[chairs.chosen], at = (z: number) => room.project(s.x, DESK.h, z), middle = (back + front) / 2;
    told(chairs.chosen, { x: at(middle)[0], far: at(back)[1], near: at(front)[1], across: s.z < middle });
  };
  const frame = () => room.see(heroView(canvas.clientWidth, canvas.clientHeight));
  const stand = () => { const plan = gather(seats, t); chairs.set(room, plan, (p, k) => drawnBack(p, k)); return plan; };
  let plan = stand();
  const choose = (i: number) => { if (i === chairs.chosen) return; chairs.choose(i); tell(); room.ask(); };
  room.step = (dt) => {
    let moving = false;
    if (t < 1 && going) {
      if (wait > 0) wait -= dt; else t = Math.min(1, t + dt / 4.2);
      if (t === 1) choose(first);
      moving = true;
    }
    moving = chairs.move(dt) || moving;
    if (moving) plan = stand();
    return moving;
  };
  canvas.addEventListener("room-size", () => { frame(); if (chairs.chosen >= 0) tell(); });
  room.lightOn(0, 2.3, 6);
  await room.ready();
  if (t === 1) { choose(first); while (chairs.move(1)); stand(); }
  await new Promise<void>((done) => { room.drawn = () => { room.drawn = undefined; done(); }; room.touch(); });
  return {
    choose,
    /** Lets the class close up into a board. */
    begin() { going = true; room.ask(); },
    /** -1 while the room is still being set. */
    at: (x: number, y: number) => (t < 1 ? -1 : chairAt(room, plan.seats, x, y)),
    dispose: () => room.dispose(),
  };
}

/* ── Head of the table ─────────────────────────────────────────────── */
/** Beside the words, the table keeps to the same part of the width however tall the section is. */
export function closingView(w: number, h: number): View {
  const fov = (2 * Math.atan(Math.tan((29.5 * Math.PI) / 360) * Math.max(1, 1.75 / (w / h))) * 180) / Math.PI;
  return w / h > 1.15
    ? { kind: "look", from: [9.2, 2.35, 4.3], at: [1.1, 0.5, 2.3], fov, shiftX: 0.27, shiftY: 0.1 }
    : { kind: "look", from: [10.6, 3, 3.9], at: [1.8, 0.3, 2.5], fov: 24 };
}

export async function closingRoom(stage: HTMLElement, seats: number) {
  const canvas = stage.querySelector("canvas")!, plan = headOfTable(seats), last = seats - 1;
  const room = new Room(canvas, { seats, desks: Math.ceil(seats / 2) }, { ...daylight, rule: { ...daylight.rule, strength: 0 } });
  let k = calm.matches ? 1 : 0, going = calm.matches;
  const stand = () => {
    const e = ease(k);
    room.arrange({ desks: plan.desks, seats: plan.seats.map((p, i) => (i === last ? drawnBack(p, e, 0.64, 0.34) : p)) });
    room.tint(last, 0.25 + 0.75 * e);
  };
  room.step = (dt) => { if (!going || k === 1) return false; k = Math.min(1, k + dt / 1.8); stand(); return true; };
  canvas.addEventListener("room-size", () => room.see(closingView(canvas.clientWidth, canvas.clientHeight)));
  stand(); room.lightOn(0, 2.4, 5.6);
  await room.ready();
  await new Promise<void>((done) => { room.drawn = () => { room.drawn = undefined; done(); }; room.touch(); });
  return { offer() { going = true; room.ask(); }, dispose: () => room.dispose() };
}
