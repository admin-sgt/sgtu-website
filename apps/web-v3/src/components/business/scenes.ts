/**
 * The two places the table is seen: the hero, and its head at the close. A
 * student sits on every chair. In the hero one of them has the floor at a time,
 * on a blue chair, and the others look their way. At the close everyone looks up
 * at you, and the one free chair is drawn back.
 *
 * Each hands back what the page needs to steer it; the page works the same
 * without either of them.
 */
import { board, drawnBack, ease, headOfTable, type Pose } from "./plans";
import { Room, daylight, type View } from "./room";
import { EVERYDAY, FLOOR, SHIFTED, Students, students, toward, type Cast } from "./students";
import { tableware } from "./tableware";
import figures from "@/media/schools/business/room/students.bin?url";
import hair from "@/media/schools/business/room/students-hair.webp?url";
import skin from "@/media/schools/business/room/students.webp?url";

const calm = matchMedia("(prefers-reduced-motion: reduce)");
/** Both rooms seat the same students; they are fetched once. */
let cast: Promise<Cast> | undefined;
const everyone = () => (cast ??= students(figures, skin, hair));
/** Numbers that look scattered but come out the same at every visit, so the still and the live room begin alike. */
const dice = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/** The student at a point of the canvas, nearest first, with their chair. -1 when there is none. */
function studentAt(room: Room, seats: Pose[], px: number, py: number) {
  let found = -1, near = Infinity;
  const eye = room.camera.position;
  seats.forEach((s, i) => {
    const [cx, top] = room.project(s.x, 1.33, s.z), [, foot] = room.project(s.x, 0, s.z), [ex] = room.project(s.x, 0.45, s.z), [ox] = room.project(s.x + 0.32, 0.45, s.z);
    if (Math.abs(px - (cx + ex) / 2) > Math.max(12, Math.abs(ox - ex)) || py < top - 4 || py > foot + 8) return;
    const d = Math.hypot(s.x - eye.x, s.z - eye.z);
    if (d < near) { near = d; found = i; }
  });
  return found;
}
/** Resolves once a first picture is on the canvas. */
const firstPicture = (room: Room) => new Promise<void>((done) => { room.drawn = () => { room.drawn = undefined; done(); }; room.touch(); });

/* ── Hero ──────────────────────────────────────────────────────────── */
/** The stage keeps its proportions (see .hero-room), so the still pictures and the live room line up at any width. The heads need room above the table. */
export function heroView(w: number, h: number): View {
  const wide = w / h > 2, k = w / (wide ? 1440 : 390), scale = k * (wide ? 118 : 74);
  return { kind: "front", scale, x: wide ? w / 2 : w * 0.47, y: k * (wide ? 221 : 98) - 2.5 * scale, eye: 2.5, far: 10 };
}

/** Where a name plate goes, in pixels: over the head of someone facing us, or on the back of a chair turned to us. */
export type Place = { x: number; y: number; across: boolean };

export async function heroRoom(stage: HTMLElement, seats: number, first: number, told: (i: number, at: Place) => void) {
  const canvas = stage.querySelector("canvas")!, all = await everyone(), room = new Room(canvas, { seats, desks: Math.ceil(seats / 2) }), people = new Students(all), plan = board(seats), things = tableware(plan.seats.slice(0, people.count)), roll = dice(11);
  const across = (i: number) => plan.seats[i].r !== 0, seated = Math.min(seats, people.count);
  /** How a chair stands when whoever sits on it has the floor. Those with their backs to us turn it round, towards the middle. */
  const given = (i: number, k: number) => { const s = plan.seats[i]; return across(i) ? drawnBack(s, k, 0.07, 0) : drawnBack(s, k, 0.2, s.x > 0 ? 1.85 : -1.85); };
  const out = Array<number>(seats).fill(0), speed = Array<number>(seats).fill(0), held = Array<number>(seats).fill(0);
  let floor = -1, now = plan.seats;
  for (let i = seated; i < people.count; i++) people.leave(i);

  const slide = (dt: number) => {
    let moving = false;
    out.forEach((v, i) => {
      const to = i === floor ? 1 : 0;
      if (v === to) return;
      moving = true;
      if (calm.matches) { out[i] = to; speed[i] = 0; return; }
      if ((held[i] -= dt) > 0) return;
      // Like a weight on a soft spring: it sets off gently and comes to rest gently, also when called back halfway.
      const w = 4.6, x = v - to, e = Math.exp(-w * dt), q = speed[i] + w * x, next = (x + q * dt) * e;
      speed[i] = (speed[i] - w * q * dt) * e; out[i] = to + next;
      if (Math.abs(next) < 0.002 && Math.abs(speed[i]) < 0.02) { out[i] = to; speed[i] = 0; }
    });
    return moving;
  };
  const stand = () => {
    now = plan.seats.map((s, i) => (out[i] ? given(i, out[i]) : s));
    room.arrange({ desks: plan.desks, seats: now }); out.forEach((k, i) => room.tint(i, k));
    for (let i = 0; i < seated; i++) people.place(i, now[i]);
    people.write();
  };
  const tell = () => {
    const s = given(floor, 1), a = across(floor), [x, y] = a ? room.project(s.x, people.high(floor) + 0.03, s.z) : room.project(s.x, 0.43, s.z);
    told(floor, { x, y, across: a });
  };
  /** One of them gets the floor. Most of the others look that way, each in their own time; some finish their line first, and some sit differently afterwards. */
  const choose = (i: number) => {
    if (i === floor || i >= seated) return;
    const was = floor, at = given(i, 1), start = was < 0;
    floor = i;
    // The hands leave the table first, then the chair turns.
    for (const k of [i, was]) if (k >= 0) held[k] = across(k) ? 0.1 : k === i ? 0.42 : 0.3;
    for (let k = 0; k < seated; k++) {
      const wait = start ? 0 : k === i ? 0.12 : k === was ? 0 : 0.15 + roll() * 0.6, take = start || calm.matches ? 0 : k === i ? (across(k) ? 1.45 : 1.9) : k === was ? (across(k) ? 1.3 : 1.8) : 0.9 + roll() * 0.6, still = people.poseOf(k);
      if (k === i) { people.go(k, { pose: FLOOR, gaze: { ...toward(at, [0, 2.2, 10], across(k) ? 1.1 : 1.3), tilt: across(k) ? 0.05 : Math.sign(at.x) * 0.09 }, wait, take, round: !across(k) }); continue; }
      const busy = roll() < 0.2, pose = k === was ? (roll() < 0.5 ? EVERYDAY : SHIFTED) : start || roll() > 0.2 ? still : still === EVERYDAY ? SHIFTED : EVERYDAY;
      people.go(k, { pose, gaze: { ...(busy ? { yaw: (roll() - 0.5) * 0.3, pitch: 0.28 } : toward(plan.seats[k], [at.x, 1.2, at.z])), tilt: (roll() - 0.5) * 0.16 }, wait, take, round: k === was && !across(k) });
    }
    tell(); room.ask();
  };
  room.step = (dt) => { const a = slide(dt), b = people.move(dt); if (a || b) stand(); return a || b; };
  canvas.addEventListener("room-size", () => { room.see(heroView(canvas.clientWidth, canvas.clientHeight)); if (floor >= 0) tell(); });
  room.lively = true;
  room.bring(people.group, things); room.lightOn(0, 2.3, 6);
  choose(first); people.move(1); out[first] = 1; stand();
  await room.ready(); await firstPicture(room);
  return { choose, at: (x: number, y: number) => studentAt(room, now, x, y), dispose: () => { room.dispose(); people.dispose(); things.dispose(); } };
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
  const canvas = stage.querySelector("canvas")!, all = await everyone(), plan = headOfTable(seats), last = seats - 1, roll = dice(5);
  const room = new Room(canvas, { seats, desks: Math.ceil(seats / 2) }, { ...daylight, rule: { ...daylight.rule, strength: 0 } }), people = new Students(all), things = tableware(plan.seats, [last]);
  for (let i = 0; i < people.count; i++) if (i >= last) people.leave(i); else people.place(i, plan.seats[i]);
  let k = 0, going = false;
  const stand = () => {
    const e = ease(k);
    room.arrange({ desks: plan.desks, seats: plan.seats.map((p, i) => (i === last ? drawnBack(p, e, 0.64, 0.34) : p)) });
    room.tint(last, 0.25 + 0.75 * e); people.write();
  };
  /** Until you come they talk among themselves; then most of them look up. A few finish what they were saying. */
  const look = (up: boolean, take: number) => {
    for (let i = 0; i < Math.min(last, people.count); i++) {
      const s = plan.seats[i], other = plan.seats[(i + 8 + (roll() < 0.5 ? 1 : 0)) % last], [x, y, z] = room.camera.position.toArray(), you = up && i % 5 !== 3, g = you ? toward(s, [x, y * 0.8, z], 1.25) : toward(s, [other.x, 1.2, other.z], 0.9);
      people.go(i, { pose: up || roll() < 0.6 ? EVERYDAY : SHIFTED, gaze: { yaw: g.yaw + (roll() - 0.5) * 0.12, pitch: g.pitch + (roll() - 0.5) * 0.08, tilt: (roll() - 0.5) * 0.2 }, wait: take ? 0.1 + roll() * 0.7 : 0, take: take && take + roll() * 0.4 });
    }
  };
  room.step = (dt) => { const slides = going && k < 1, turns = people.move(dt); if (slides) k = Math.min(1, k + dt / 1.8); if (slides || turns) stand(); return slides || turns; };
  canvas.addEventListener("room-size", () => room.see(closingView(canvas.clientWidth, canvas.clientHeight)));
  room.bring(people.group, things); room.lightOn(0, 2.4, 5.6);
  room.fit(); look(calm.matches, 0); people.move(1); if (calm.matches) k = 1;
  stand(); await room.ready(); await firstPicture(room);
  return { offer() { if (k === 1) return; going = true; look(true, 1); room.ask(); }, dispose: () => { room.dispose(); people.dispose(); things.dispose(); } };
}
