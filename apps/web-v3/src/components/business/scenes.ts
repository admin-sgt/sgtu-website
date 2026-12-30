/**
 * The table at the close, seen from its head: an empty chair for every programme, and the last
 * one is drawn back as you arrive. The page works the same without it.
 */
import { drawnBack, ease, headOfTable } from "./plans";
import { Room, daylight, type View } from "./room";

export { listingBoard } from "./board";

const calm = matchMedia("(prefers-reduced-motion: reduce)");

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
  let k = calm.matches ? 1 : 0, going = false;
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
