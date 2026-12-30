/**
 * The events, one after another. The first picture in the line comes forward and grows over the last one, and the line
 * moves up. The pointer on the ruler below is the clock: when it reaches the next mark, the next event is on. Dragging
 * it, its arrow keys, or a swipe across the pictures goes to any event.
 *
 * It waits while it is off the screen or held, while it is used from the keyboard, and while a mouse is on its way to a
 * link; a mouse that only rests there stops nothing. With reduced motion it changes only when asked.
 */
import { pauseButton } from "./pause";

/** Milliseconds for each event. */
const TURN = 4500;
/** The one on show, three in line (two on a phone), and one more to load its picture. The markup starts with as many. */
const KEPT = 5;

export function runReel(part: HTMLElement) {
  const list = part.querySelector<HTMLElement>(".reel")!, ruler = part.querySelector<HTMLElement>("[data-ruler]")!;
  const slider = ruler.querySelector("input")!;
  const items = [...list.children] as HTMLElement[], n = items.length;
  if (n < 2) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let at = 0, clock: Animation | undefined;

  const pictureOf = (li: HTMLElement) => li.querySelector("img");
  /** Once its picture is there, or is known not to be coming. */
  const loaded = (li: HTMLElement) => pictureOf(li)?.decode().catch(() => {}) ?? Promise.resolve();

  const show = (to: number) => {
    const old = items[at], li = items[to], frame = li.querySelector<HTMLElement>(".reel-pic"), img = pictureOf(li);
    const ready = !img || (img.complete && img.naturalWidth > 0);
    /** The next in line comes forward. From further along, the picture simply changes. */
    const forward = !still && ready && to === (at + 1) % n;
    const from = frame?.getBoundingClientRect();
    at = to;
    list.toggleAttribute("data-still", !forward);
    items.forEach((el, i) => {
      const place = (i - at + n) % n;
      if (place < KEPT) el.dataset.at = String(place);
      else if (forward && el === old) el.dataset.at = "out"; // stays underneath until it is covered
      else el.removeAttribute("data-at");
    });
    li.toggleAttribute("data-wait", !ready);
    if (!ready) loaded(li).then(() => li.removeAttribute("data-wait"));
    if (!forward && ready && !still) frame?.animate({ opacity: [0, 1] }, 300);
    if (!forward || !frame || !from) return;
    const full = frame.getBoundingClientRect();
    frame.animate(
      [{ transformOrigin: "0 0", transform: `translate(${from.left - full.left}px, ${from.top - full.top}px) scale(${from.width / full.width})` }, { transformOrigin: "0 0", transform: "none" }],
      { duration: 900, easing: "cubic-bezier(0.6, 0, 0.1, 1)" },
    ).onfinish = () => { if (old.dataset.at === "out") old.removeAttribute("data-at"); };
  };

  /** Everything the clock is waiting for at the moment. */
  const waits = new Set<string>();
  const run = () => { if (clock && clock.playState !== "finished") waits.size ? clock.pause() : clock.play(); };
  const wait = (why: string, on: boolean) => { on ? waits.add(why) : waits.delete(why); run(); };

  const go = (to: number) => {
    show((to + n) % n);
    slider.value = String(at);
    slider.setAttribute("aria-valuetext", `${items[at].querySelector("strong")!.textContent}, ${items[at].querySelector("time")!.textContent}`);
    ruler.style.setProperty("--at", String(at));
    if (still) return;
    clock?.cancel();
    const mine = (clock = ruler.animate({ "--at": [at, Math.min(at + 1, n - 1)] }, { duration: TURN, fill: "forwards" }));
    mine.onfinish = async () => { await loaded(items[(at + 1) % n]); if (mine === clock) go(at + 1); };
    run();
  };

  /* A quick drag passes many events: the ruler follows at once, the pictures when it slows down. */
  let soon = 0;
  slider.addEventListener("input", () => {
    const to = slider.valueAsNumber;
    clock?.cancel();
    clock = undefined;
    ruler.style.setProperty("--at", String(to));
    clearTimeout(soon);
    soon = window.setTimeout(() => go(to), 90);
  });
  slider.addEventListener("pointerdown", () => {
    wait("drag", true);
    const end = () => { wait("drag", false); removeEventListener("pointerup", end); removeEventListener("pointercancel", end); };
    addEventListener("pointerup", end);
    addEventListener("pointercancel", end);
  });

  let swipe = 0;
  list.addEventListener("pointerdown", (e) => { swipe = e.clientX; });
  list.addEventListener("pointerup", (e) => {
    const by = e.clientX - swipe;
    if (e.pointerType !== "mouse" && Math.abs(by) > 40) go(at + (by < 0 ? 1 : -1));
  });

  let rest = 0;
  list.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || !(e.target as Element).closest("a")) return;
    if (!waits.has("mouse")) wait("mouse", true);
    clearTimeout(rest);
    rest = window.setTimeout(() => wait("mouse", false), 900);
  });
  for (const el of [list, ruler]) {
    el.addEventListener("focusin", (e) => wait("keys", (e.target as HTMLElement).matches(":focus-visible")));
    el.addEventListener("focusout", () => wait("keys", false));
  }
  document.addEventListener("visibilitychange", () => wait("tab", document.hidden));
  wait("away", true);
  new IntersectionObserver((es) => wait("away", !es.at(-1)!.isIntersecting), { threshold: 0.35 }).observe(list);

  if (!still) pauseButton(part, (held) => wait("held", held));
  go(0);
}
