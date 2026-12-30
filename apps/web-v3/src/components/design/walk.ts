/**
 * People walk past in a line that has no end: the list, and after it the same list again. All of it is one
 * speed easing into another: the line's own pace, a slower one under a mouse, none while it is held, and whatever a
 * hand gives it on letting go.
 *
 * Without JavaScript, or with reduced motion, the line stands still and is scrolled along.
 */
import { pauseButton } from "./pause";

/** How far it slows under a mouse, so a name can be read or a face looked at. It never stops there. */
const SLOW = 0.35;

/** `data-line` on the part says how many seconds one person needs to take the next one's place. */
export function walkPast(part: HTMLElement) {
  const view = part.querySelector<HTMLElement>("[data-walk]")!, line = view.firstElementChild as HTMLElement, list = line.querySelector("ul")!;
  if (list.offsetWidth <= view.clientWidth) return; // too few to fill the screen
  const again = list.cloneNode(true) as HTMLElement;
  again.setAttribute("aria-hidden", "true");
  again.inert = true;
  line.append(again);
  view.dataset.walking = "";

  /** How far along the line we are, how long one round of it is, and the speeds, in pixels and seconds. */
  let x = 0, round = 0, pace = 0, speed = 0;
  let seen = false, held = false, keys = false, over = false, frame = 0, last = 0;
  let hand: { id: number; x: number; t: number } | undefined;

  const step = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!hand) {
      const want = held || keys ? 0 : over ? pace * SLOW : pace;
      speed += (want - speed) * (1 - Math.exp(-dt / 0.4));
      x += speed * dt;
    }
    x = ((x % round) + round) % round;
    line.style.transform = `translate3d(${(-x).toFixed(2)}px,0,0)`;
    frame = seen && !((held || keys) && !hand && Math.abs(speed) < 1) ? requestAnimationFrame(step) : 0;
  };
  const go = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  };

  new ResizeObserver(() => {
    const before = round;
    round = list.getBoundingClientRect().width;
    // The first in the list starts at the margin, with the last of the round before still on their way out.
    x = before ? (x / before) * round : round - part.querySelector("header")!.getBoundingClientRect().left;
    const [first, second] = [...list.children].map((li) => li.getBoundingClientRect().left);
    pace = (second - first) / Number(part.dataset.line);
    go();
  }).observe(list);
  new IntersectionObserver((es) => { seen = es.at(-1)!.isIntersecting; if (seen) go(); }).observe(view);
  pauseButton(part, (on) => { held = on; go(); });

  /* Someone reached with the keyboard comes to the middle, and the line waits until the keyboard moves on. */
  list.addEventListener("focusin", (e) => {
    const to = e.target as HTMLElement;
    if (!to.matches(":focus-visible")) return;
    const { left, width } = to.closest("li")!.getBoundingClientRect();
    x = Math.max(0, left - line.getBoundingClientRect().left - (view.clientWidth - width) / 2);
    speed = 0;
    keys = true;
    go();
  });
  list.addEventListener("focusout", () => { keys = false; go(); });

  view.addEventListener("pointerenter", (e) => { over = e.pointerType === "mouse"; });
  view.addEventListener("pointerleave", () => { over = false; });
  view.addEventListener("dragstart", (e) => e.preventDefault());
  view.addEventListener("pointerdown", (e) => {
    if (e.button || hand) return;
    hand = { id: e.pointerId, x: e.clientX, t: e.timeStamp };
    speed = 0;
    go();
  });
  view.addEventListener("pointermove", (e) => {
    if (e.pointerId !== hand?.id) return;
    if (e.pointerType === "mouse" && !view.hasPointerCapture(e.pointerId)) view.setPointerCapture(e.pointerId);
    const by = hand.x - e.clientX, dt = Math.max(1, e.timeStamp - hand.t) / 1000;
    x += by;
    speed += (by / dt - speed) * 0.4;
    hand.x = e.clientX; hand.t = e.timeStamp;
    go();
  });
  const drop = (e: PointerEvent) => {
    if (e.pointerId !== hand?.id) return;
    // Held for a moment before letting go: it was put there, not thrown.
    if (e.timeStamp - hand.t > 120) speed = 0;
    hand = undefined;
    go();
  };
  view.addEventListener("pointerup", drop);
  view.addEventListener("pointercancel", drop);
  // Two fingers sideways on a trackpad.
  view.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    x += e.deltaX;
    speed = 0;
    go();
  }, { passive: false });
}
