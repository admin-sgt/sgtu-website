/**
 * What moves on /naturopathy. The sculpture breathes in the hero (sculpture.ts); the way of learning goes past with the page's scroll; the
 * news go past in the same way, pictures take turns, books are piled up, two rows go sideways and the alumni change places. Whatever moves by itself stops
 * while the keyboard is in it, not under the pointer, and nothing moves for those who asked for less motion. Without this file everything is there and open.
 */
import { all, one, root, seen } from "./shared";
import type { Photos, Sculpture } from "./sculpture";

const still = matchMedia("(prefers-reduced-motion: reduce)"), roomy = matchMedia("(min-width: 64rem) and (min-height: 43rem)"), hovers = matchMedia("(hover: hover)");
const clamp = (v: number, low = 0, high = 1) => Math.min(high, Math.max(low, v));
const typing = (el: HTMLElement) => el.matches(":focus-visible") || !!el.querySelector(":focus-visible");
root.dataset.ready = "";

/** One listener for everything that follows the page's scroll, at most once a frame. */
const followers: (() => void)[] = [];
{
  let due = 0;
  const go = () => { due = 0; followers.forEach((f) => f()); };
  const ask = () => { due ||= requestAnimationFrame(go); };
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);
}

/* ── The sculpture ─────────────────────────────────────────────────── */
{
  const hero = one("[data-hero]")!, scene = one("[data-hero-scene]", hero)!, stage = one("[data-hero-stage]", hero)!;
  let live: Sculpture | undefined, busy = false, given = false, onScreen = true;
  const update = () => live?.run(onScreen && !document.hidden && !typing(hero));
  const end = () => { hero.removeAttribute("data-live"); live?.dispose(); live = undefined; scene.replaceChildren(); };
  const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  /** Everything it needs is asked for at once and side by side, as soon as this file runs. */
  async function start() {
    if (live || busy || given || still.matches || (device.deviceMemory ?? 8) <= 2 || device.connection?.saveData) return;
    busy = true;
    const canvas = document.createElement("canvas"); canvas.setAttribute("aria-hidden", "true"); scene.append(canvas);
    try {
      const photos = Object.entries(JSON.parse(hero.dataset.plates!) as Record<string, string>).map(async ([name, src]) => { const i = new Image(); i.src = src; await i.decode(); return [name, i] as const; });
      const [{ sculpture }, ...ready] = await Promise.all([import("./sculpture"), ...photos]);
      // Too slow for this machine, or the graphics were taken away: the picture comes back.
      const made = still.matches ? undefined : await sculpture(canvas, stage, Object.fromEntries(ready) as Photos, () => { given = true; end(); });
      if (made && (still.matches || given)) made.dispose(); else live = made;
      if (live) { hero.setAttribute("data-live", ""); leave(); update(); } else end();
    } catch { given = true; end(); }
    busy = false;
  }
  const leave = () => live?.leave(clamp((scrollY - hero.offsetTop) / hero.offsetHeight));
  followers.push(leave);
  start();
  new ResizeObserver(() => live?.fit()).observe(hero);
  seen(hero, (v) => { onScreen = v; update(); });
  document.addEventListener("visibilitychange", update);
  hero.addEventListener("focusin", update); hero.addEventListener("focusout", () => setTimeout(update));
  still.addEventListener("change", () => (still.matches ? end() : start()));
  if (hovers.matches) {
    hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); live?.point(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1); });
    hero.addEventListener("pointerleave", () => live?.point(0, 0));
  }
}

/* ── Rows that go sideways ─────────────────────────────────────────── */
/** As many copies of a row as fill its box, and one more. They can be clicked like the row, but the keyboard and a screen reader meet everything once. */
function copies(box: HTMLElement, run: HTMLElement, first: HTMLElement) {
  const round = first.getBoundingClientRect().width, count = still.matches || !round ? 1 : Math.ceil(box.clientWidth / round) + 1;
  while (run.children.length > count) run.lastElementChild!.remove();
  while (run.children.length < count) { const copy = first.cloneNode(true) as HTMLElement; copy.setAttribute("aria-hidden", "true"); all("a", copy).forEach((a) => (a.tabIndex = -1)); run.append(copy); }
  return round;
}
/**
 * An ordinary scroller that is moved on a little with every frame, so a finger, a wheel or the keyboard can take over at any point. Whole
 * pixels are scrolled and the fraction is a transform, which keeps it smooth.
 */
function flow(box: HTMLElement) {
  const run = one(".flow-run", box)!, first = run.firstElementChild as HTMLElement, speed = Number(box.dataset.flow);
  let x = 0, round = 0, held = false, on = false, last = 0, frame = 0, wait = 0;
  const fill = () => {
    round = copies(box, run, first);
    if (still.matches) run.style.transform = "";
    update();
  };
  const step = (now: number) => {
    const by = Math.min(64, now - last) / 1000;
    last = now; x = (x + speed * by) % round;
    const whole = Math.floor(x);
    box.scrollLeft = whole; run.style.transform = `translate3d(${whole - x}px,0,0)`;
    frame = requestAnimationFrame(step);
  };
  const update = () => {
    const go = on && !held && !still.matches && round > 0;
    if (go && !frame) { x = box.scrollLeft % round; last = performance.now(); frame = requestAnimationFrame(step); }
    if (!go && frame) { cancelAnimationFrame(frame); frame = 0; }
  };
  const hold = () => { clearTimeout(wait); held = true; update(); };
  const free = (after = 60) => { clearTimeout(wait); wait = window.setTimeout(() => { if (typing(box)) return; held = false; update(); }, after); };
  box.addEventListener("focusin", () => { if (typing(box)) hold(); });
  box.addEventListener("focusout", () => free());
  box.addEventListener("touchstart", hold, { passive: true });
  for (const end of ["touchend", "touchcancel"]) box.addEventListener(end, () => free(2500), { passive: true });
  new ResizeObserver(fill).observe(box);
  still.addEventListener("change", fill);
  seen(box, (v) => { on = v; update(); }, "80px");
}
all("[data-flow]").forEach(flow);

/* ── Pictures that take turns ──────────────────────────────────────── */
/**
 * The School's four strengths, and what naturopathy works with: one of several is open and the next one follows by itself. Choosing one
 * keeps it twice as long. `everywhere`: also on small screens, where otherwise all are open; `point`: pointing at one opens it.
 */
function turns(box: HTMLElement, stay: number, { everywhere = false, point = true, moved }: { everywhere?: boolean; point?: boolean; moved?: (at: number) => void } = {}) {
  const parts = all("li", box), live = matchMedia(everywhere ? "all" : "(min-width: 64rem)");
  const buttons = parts.map((w) => { const h = one("h3", w)!, b = document.createElement("button"); b.type = "button"; b.append(...h.childNodes); h.append(b); return b; });
  let at = 0, on = false, next = 0;
  const show = (n: number, ms = stay) => {
    const was = at;
    at = n % parts.length; next = performance.now() + ms; moved?.(at);
    parts.forEach((w, i) => { w.toggleAttribute("data-was", i === was && was !== at); w.toggleAttribute("data-on", i === at); if (live.matches) buttons[i].setAttribute("aria-expanded", String(i === at)); });
  };
  const mode = () => {
    box.toggleAttribute("data-live", live.matches);
    buttons.forEach((b) => { b.disabled = !live.matches; if (!live.matches) b.removeAttribute("aria-expanded"); });
    show(at);
  };
  buttons.forEach((b, i) => b.addEventListener("click", () => show(i, stay * 2)));
  if (point && hovers.matches) buttons.forEach((b, i) => b.addEventListener("pointerenter", () => { if (live.matches && i !== at) show(i); }));
  setInterval(() => { if (on && live.matches && !still.matches && !document.hidden && !typing(box) && performance.now() > next) show(at + 1); }, 200);
  seen(box, (v) => { on = v; if (v) next = Math.max(next, performance.now() + stay * 0.6); });
  live.addEventListener("change", mode); mode();
  return (n: number) => show(n, stay * 2);
}
turns(one("[data-ways]")!, 4200);
{
  // The patch of sunlight goes along the ledge. Whoever clicks a thing on it has the sun there.
  const box = one("[data-nature]")!, ledge = one("[data-ledge]", box)!, go = turns(box, 4200, { everywhere: true, moved: (at) => box.style.setProperty("--x", String(at)) });
  ledge.addEventListener("click", (e) => { const r = ledge.getBoundingClientRect(); go(clamp(Math.floor((((e.clientX - r.left) / r.width - 0.03) / 0.94) * 6), 0, 5)); });
}

/* ── Sections that stay while a row goes past ──────────────────────── */
/**
 * On a wide screen `way` is made longer and `pin` stays in it, so that scrolling the page moves `track` sideways: `rate` pixels for each pixel scrolled.
 * `view` is how much of the track can be seen. `paint` is told how far it has come, or that nothing is pinned.
 */
function sideways({ way, pin, track, view, rate = 1, paint }: { way: HTMLElement; pin: HTMLElement; track: HTMLElement; view: () => number; rate?: number; paint?: (p: number, x: number, pinned: boolean) => void }) {
  const places = all("li", track);
  let travel = 0;
  const top = () => parseFloat(getComputedStyle(pin).top) || 0;
  const move = () => {
    const p = travel ? clamp(((top() - way.getBoundingClientRect().top) * rate) / travel) : 0, x = p * travel;
    if (travel) track.style.transform = `translate3d(${-x.toFixed(1)}px,0,0)`;
    paint?.(p, x, travel > 0);
  };
  const fit = () => {
    const pinned = roomy.matches && !still.matches;
    way.toggleAttribute("data-pinned", pinned);
    travel = pinned ? Math.max(0, track.offsetWidth - view()) : 0;
    way.style.blockSize = pinned ? `${pin.offsetHeight + travel / rate}px` : "";
    if (!pinned) track.style.transform = "";
    move();
  };
  // The keyboard brings a place into view by scrolling the page to it.
  track.addEventListener("focusin", (e) => {
    if (!travel || !typing(track)) return;
    const i = places.findIndex((p) => p.contains(e.target as Node)), pitch = places[1].offsetLeft - places[0].offsetLeft, x = clamp((i - 0.5) * pitch, 0, travel);
    scrollTo({ top: way.getBoundingClientRect().top + scrollY - top() + x / rate });
  });
  followers.push(move);
  new ResizeObserver(fit).observe(root); roomy.addEventListener("change", fit); still.addEventListener("change", fit);
  fit();
  return { pinned: () => travel > 0 };
}

/* ── News and student life ─────────────────────────────────────────── */
/** On a wide screen the row goes past as the page is scrolled. On a narrow one it is swiped, and moves on by one photograph every few seconds. */
{
  const box = one("[data-life]")!, cards = all("li", box), buttons = all<HTMLButtonElement>("[data-life-go]"), RATE = 2.2;
  const row = sideways({ way: one("[data-life-way]")!, pin: one("[data-life-pin]")!, track: one(".flow-run", box)!, view: () => box.clientWidth, rate: RATE });
  let on = false, busy = 0;
  const wait = (ms = 0) => { busy = performance.now() + ms; };
  const go = (by: number) => {
    const pitch = cards[1].offsetLeft - cards[0].offsetLeft;
    if (row.pinned()) { scrollBy({ top: (by * pitch) / RATE, behavior: "smooth" }); return; }
    const end = box.scrollWidth - box.clientWidth, at = Math.round(box.scrollLeft / pitch) + by;
    const to = by > 0 && box.scrollLeft > end - 4 ? 0 : by < 0 && box.scrollLeft < 4 ? end : at * pitch;
    box.scrollTo({ left: to, behavior: still.matches ? "auto" : "smooth" });
  };
  for (const b of buttons) { b.hidden = false; b.addEventListener("click", () => { wait(5000); go(Number(b.dataset.lifeGo)); }); }
  for (const e of ["touchstart", "touchmove", "wheel", "keydown"]) box.addEventListener(e, () => wait(4000), { passive: true });
  setInterval(() => {
    if (!on || row.pinned() || still.matches || document.hidden || typing(box) || performance.now() - busy < 3600 || document.querySelector("dialog[open]")) return;
    wait(); go(1);
  }, 400);
  seen(box, (v) => { on = v; wait(); });
}

/* ── From the classroom to the clinic ──────────────────────────────── */
{
  const section = one("[data-learning]")!, pin = one("[data-walk-pin]", section)!, walk = one("[data-walk]", section)!, frame = walk.parentElement!;
  const view = () => { const edge = getComputedStyle(frame); return frame.clientWidth - parseFloat(edge.paddingLeft) - parseFloat(edge.paddingRight); };
  sideways({
    way: section, pin, track: walk, view,
    paint: (p, x, pinned) => {
      if (still.matches) { walk.style.removeProperty("--p"); return; }
      if (pinned) {
        section.style.setProperty("--far", p.toFixed(3));
        // The line is a little ahead of the reader, and is whole at the end.
        walk.style.setProperty("--p", clamp((x + view() * (0.5 + 0.5 * p)) / walk.offsetWidth).toFixed(4));
      } else {
        const r = walk.getBoundingClientRect();
        walk.style.setProperty("--p", innerWidth >= 1024 ? "1" : clamp((innerHeight * 0.7 - r.top) / r.height).toFixed(4));
      }
    },
  });
}

/* ── Alumni ────────────────────────────────────────────────────────── */
{
  const box = one("[data-voices]")!, voices = all("figure", box), faces = all("[data-place]", one("[data-faces]")!);
  let at = 0, on = false, timer = 0;
  const show = (n: number) => {
    voices[at].removeAttribute("data-on"); at = (n + voices.length) % voices.length; voices[at].setAttribute("data-on", "");
    faces.forEach((f, i) => { f.dataset.place = String((i - at + faces.length) % faces.length); });
  };
  const update = () => { clearInterval(timer); if (on && !still.matches && !document.hidden && !typing(box)) timer = window.setInterval(() => show(at + 1), 5000); };
  faces.forEach((f, i) => f.addEventListener("click", () => { if (!still.matches) { show(i); update(); } }));
  box.addEventListener("keydown", (e) => { const by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (by && !still.matches) { e.preventDefault(); show(at + by); } });
  const mode = () => { box.toggleAttribute("data-live", !still.matches); if (still.matches) box.removeAttribute("tabindex"); else box.tabIndex = 0; update(); };
  for (const e of ["focusin", "focusout"]) box.addEventListener(e, () => setTimeout(update));
  document.addEventListener("visibilitychange", update); still.addEventListener("change", mode);
  seen(box, (v) => { on = v; update(); }); mode();
}

/* ── Stories ───────────────────────────────────────────────────────── */
all<HTMLAnchorElement>("a[data-open]").forEach((a) => a.setAttribute("aria-haspopup", "dialog"));
root.addEventListener("click", (e) => {
  const from = e.target as Element, link = from.closest<HTMLAnchorElement>("a[data-open]");
  if (link && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
    const story = document.getElementById(`story-${link.dataset.open}`) as HTMLDialogElement | null;
    if (story) { e.preventDefault(); story.showModal(); story.scrollTop = 0; }
  }
  const open = from.closest<HTMLDialogElement>("dialog[open]");
  if (open && (from === open || from.closest("[data-close]"))) open.close();
});
