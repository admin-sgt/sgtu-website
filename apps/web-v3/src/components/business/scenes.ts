/**
 * The three places the room is seen: the hero, the seating plan beside the
 * programmes, and the head of the table at the close. Each hands back what the
 * page needs to steer it; the page works the same without any of them.
 */
import { drawnBack, ease, gather, headOfTable, seatingPlan, type Area, type Plan, type Pose } from "./plans";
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

export async function heroRoom(stage: HTMLElement, seats: number, first: number, told: (i: number, x: number, y: number) => void) {
  const canvas = stage.querySelector("canvas")!, room = new Room(canvas, { seats, desks: Math.ceil(seats / 2) });
  const chairs = offered(seats);
  let t = calm.matches ? 1 : 0, wait = 0.35, going = false;
  const tell = () => { const s = drawnBack(gather(seats, 1).seats[chairs.chosen], 1); told(chairs.chosen, ...room.project(s.x, 0, s.z)); };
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

/* ── Seating plan ──────────────────────────────────────────────────── */
type Spot = [x: number, y: number, z: number];
type Shot = { at: Spot; from: Spot; reach: number };
const FOV = 26;

/** From above and a little to one side, as close as it can be with the whole group in the frame. */
export function planView(g: Area, aspect: number): Shot {
  const up = 0.96, turn = -0.32, high = Math.tan((FOV * Math.PI) / 360) * 0.84, wide = high * aspect;
  const [su, cu, st, ct] = [Math.sin(up), Math.cos(up), Math.sin(turn), Math.cos(turn)];
  const back: Spot = [st * cu, su, ct * cu], right: Spot = [ct, 0, -st], over: Spot = [-st * su, cu, -ct * su];
  const dot = (a: Spot, b: Spot) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const corners = [-1, 1].flatMap((i) => [-1, 1].flatMap((j) => [0, 0.86].map((y): Spot => [g.x + (i * g.w) / 2, y, g.z + (j * g.d) / 2])));
  let at: Spot = [g.x, 0.3, g.z], far = 10;
  // Aim at the middle of what is seen, step back until it fits; a few rounds settle it.
  for (let n = 0; n < 12; n++) {
    const seen = corners.map((c) => { const v: Spot = [c[0] - at[0], c[1] - at[1], c[2] - at[2]], away = far - dot(v, back); return [dot(v, right) / away, dot(v, over) / away]; });
    const [x0, x1, y0, y1] = [0, 1].flatMap((k) => { const all = seen.map((s) => s[k]); return [Math.min(...all), Math.max(...all)]; });
    const mx = ((x0 + x1) / 2) * far, my = ((y0 + y1) / 2) * far;
    at = [at[0] + right[0] * mx + over[0] * my, at[1] + over[1] * my, at[2] + right[2] * mx + over[2] * my];
    far *= Math.max((x1 - x0) / 2 / wide, (y1 - y0) / 2 / high);
  }
  far = Math.max(far, 7.5); // a desk for one is not a giant's desk
  return { at, from: [at[0] + back[0] * far, at[1] + back[1] * far, at[2] + back[2] * far], reach: Math.hypot(g.w, g.d) / 2 + 0.7 };
}
const between = (a: Spot, b: Spot, k: number): Spot => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];

export async function planRoom(stage: HTMLElement, counts: number[]) {
  const canvas = stage.querySelector("canvas")!, plan = seatingPlan(counts), seats = plan.seats.length;
  const room = new Room(canvas, { seats, desks: plan.desks.length }, { ...daylight, rule: { ...daylight.rule, strength: 0 } });
  const chairs = offered(seats);
  /** The desks and chairs of the other levels are elsewhere in the same room, out of the picture. */
  const shot = (g: number) => planView(plan.groups[g], canvas.clientWidth / Math.max(1, canvas.clientHeight));
  let group = 0, k = 1, from: Shot | undefined, now: Shot;
  const look = () => {
    const to = shot(group), e = ease(k);
    now = from && k < 1 ? { at: between(from.at, to.at, e), from: between(from.from, to.from, e), reach: mix(from.reach, to.reach, e) + Math.sin(e * Math.PI) * 2 } : to;
    room.see({ kind: "look", from: now.from, at: now.at, fov: FOV });
    room.lightOn(now.at[0], now.at[2], now.reach);
  };
  const stand = () => chairs.set(room, plan, (p, o) => drawnBack(p, o, 0.44, -0.42));
  room.step = (dt) => {
    let moving = false;
    if (k < 1) { k = calm.matches ? 1 : Math.min(1, k + dt / 1.5); look(); moving = true; }
    if (chairs.move(dt)) { stand(); moving = true; }
    return moving;
  };
  canvas.addEventListener("room-size", look);
  stand();
  await room.ready();
  await new Promise<void>((done) => { room.drawn = () => { room.drawn = undefined; done(); }; room.touch(); });
  return {
    choose(i: number) { if (i === chairs.chosen) return; chairs.choose(i); room.ask(); },
    level(g: number) { if (g === group) return; from = now; group = g; k = 0; room.ask(); },
    at: (x: number, y: number) => chairAt(room, plan.seats, x, y),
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
