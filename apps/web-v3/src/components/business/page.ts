/** Behaviour for the Business School page. Everything here improves a page that already works without it. */
import { initTabs } from "@/scripts/tabs";

const $ = <T extends Element = HTMLElement>(q: string, from: ParentNode = document) => from.querySelector<T>(q);
const all = <T extends Element = HTMLElement>(q: string, from: ParentNode = document) => [...from.querySelectorAll<T>(q)];
/** Runs once, when an element is within `margin` of the screen. */
const near = (el: Element, margin: string, run: () => void) => {
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); run(); } }, { rootMargin: margin });
  io.observe(el);
};
/** After the page has loaded and has a moment to spare. */
const spare = (run: () => void) => {
  const then = () => ("requestIdleCallback" in window ? requestIdleCallback(run, { timeout: 1200 }) : setTimeout(run, 200));
  if (document.readyState === "complete") then(); else addEventListener("load", then, { once: true });
};
/** Asked before the 3D engine is fetched, so nobody downloads what they will not see. */
const canDraw = () => {
  if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return false;
  // Without a graphics chip the room would crawl; the stills look the same.
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  const ok = !!gl?.getExtension("EXT_color_buffer_float") || !!gl?.getExtension("EXT_color_buffer_half_float");
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return ok;
};
let drawable: boolean | undefined;
/** Puts a live room in a stage: the still stays until it is ready, and stays for good if it cannot be. */
async function furnish<T>(stage: HTMLElement, make: (scenes: typeof import("./scenes")) => Promise<T>) {
  try {
    drawable ??= canDraw();
    if (!drawable) throw 0;
    $("canvas", stage)!.addEventListener("room-lost", async () => {
      // Its still was not needed until now: the last frame stays up while that loads.
      await Promise.all(all<HTMLImageElement>(".still img", stage).map(async (i) => { i.loading = "eager"; await i.decode().catch(() => {}); }));
      stage.dataset.room = "still";
    }, { once: true });
    const room = await make(await import("./scenes"));
    stage.dataset.room = "live";
    return room;
  } catch { stage.dataset.room = "still"; }
}

/* 1. The school's bar: the section being read has its seat pulled out, and the site menu joins once the masthead has gone. */
const bar = $("[data-bar]");
if (bar) {
  const list = $("ul", bar)!, links = new Map(all<HTMLAnchorElement>("ul a", bar).map((a) => [a.hash.slice(1), a])), visible = new Set<string>();
  const io = new IntersectionObserver((es) => {
    for (const e of es) e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id);
    const first = [...links.keys()].find((id) => visible.has(id));
    links.forEach((a, id) => {
      if (id !== first) return a.removeAttribute("aria-current");
      if (a.hasAttribute("aria-current")) return;
      a.setAttribute("aria-current", "true");
      list.scrollTo({ left: a.offsetLeft - list.offsetLeft - 24 });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  links.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  const masthead = $(".masthead");
  if (masthead) new IntersectionObserver((es) => {
    const top = es.at(-1)!.isIntersecting;
    bar.toggleAttribute("data-alone", !top);
    if (top) list.scrollTo({ left: 0 });
  }).observe(masthead);
}

/* 2. Programmes: one level at a time. A row and its chair are one thing. */
const rows = all("[data-seat]").sort((a, b) => +a.dataset.seat! - +b.dataset.seat!);
const panels = all("[data-level]"), tabs = $("[data-levels]"), planStage = $("[data-plan-room]");
let plan: Awaited<ReturnType<typeof import("./scenes").planRoom>> | undefined;
let level = 0;
const levelOf = (row: HTMLElement) => panels.findIndex((p) => p.contains(row));
/** The row last pointed at in each level, so a level is found as it was left. */
const last = panels.map((p) => rows.find((r) => p.contains(r)));
const pick = (row?: HTMLElement) => {
  if (!row) return;
  rows.forEach((r) => r.toggleAttribute("data-on", r === row));
  last[levelOf(row)] = row;
  plan?.choose(+row.dataset.seat!);
};
const open = tabs && initTabs(tabs, (i) => {
  level = i;
  if (planStage) planStage.dataset.level = String(i);
  plan?.level(i);
  pick(last[i]);
});
rows.forEach((r) => {
  r.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") pick(r); });
  r.addEventListener("focusin", () => pick(r));
});
/** Someone who comes for one programme keeps it chosen until they scroll on. */
let held = false;
for (const by of ["touchmove", "wheel", "keydown"]) addEventListener(by, () => { held = false; }, { passive: true });
/** A chair chosen in the hero leads to its own row here. */
const follow = () => {
  const row = location.hash.startsWith("#p-") ? document.getElementById(location.hash.slice(1)) : undefined;
  if (!row || !rows.includes(row)) return;
  const i = levelOf(row);
  if (i !== level) open?.(i);
  held = true;
  pick(row);
  row.scrollIntoView({ block: "center" });
};
addEventListener("hashchange", follow);
if (location.hash) follow();
if (planStage) {
  near(planStage, "700px 0px", async () => {
    plan = await furnish(planStage, (s) => s.planRoom(planStage, panels.map((p) => rows.filter((r) => p.contains(r)).length)));
    if (!plan) return;
    plan.level(level); pick(last[level]);
    $("canvas", planStage)!.addEventListener("room-lost", () => { plan = undefined; planStage.removeAttribute("data-over"); });
    const at = (e: PointerEvent | MouseEvent) => { const r = planStage.getBoundingClientRect(); return plan && rows[plan.at(e.clientX - r.left, e.clientY - r.top)]; };
    const seen = (row?: HTMLElement) => row && !row.closest("[hidden]") ? row : undefined;
    planStage.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const row = seen(at(e)); planStage.toggleAttribute("data-over", !!row); if (row) pick(row); });
    planStage.addEventListener("click", (e) => pick(seen(at(e))));
  });
  // Without a mouse, the row passing under the room is the one shown.
  if (matchMedia("(hover: none), (max-width: 63.99rem)").matches) {
    const io = new IntersectionObserver((es) => { const e = es.filter((x) => x.isIntersecting).at(-1); if (e && !held) pick(e.target as HTMLElement); }, { rootMargin: "-58% 0px -36% 0px" });
    rows.forEach((r) => io.observe(r));
  }
}

/* 3. Hero: the class becomes a board, and a chair is offered. */
const hero = $("[data-hero]"), heroStage = $("[data-hero-room]"), card = $<HTMLAnchorElement>("[data-seat-card]");
if (hero && heroStage && card && rows.length) spare(async () => {
  const first = +heroStage.dataset.first!, canvas = $("canvas", heroStage)!;
  const label = (i: number) => { const row = rows[i]; $("strong", card)!.textContent = row.dataset.title!; $("span", card)!.textContent = row.dataset.meta!; card.hash = row.id; };
  const room = await furnish(heroStage, (s) => s.heroRoom(heroStage, rows.length, first, (i, x, y) => {
    label(i);
    // Beside the chair's feet, and always inside the picture.
    const w = card.offsetWidth, gap = canvas.clientWidth * 0.034 + 8;
    card.style.setProperty("--x", `${Math.round(Math.max(16, Math.min(canvas.clientWidth - w - 16, x + gap)))}px`);
    card.style.setProperty("--y", `${Math.round(y)}px`);
    card.dataset.out = "";
  }));
  if (!room) return;
  let lost = false;
  canvas.addEventListener("room-lost", () => { lost = true; hero.removeAttribute("data-over"); label(first); }); // the chair chosen in the still
  new IntersectionObserver((es, io) => { if (es.some((e) => e.intersectionRatio > 0.4)) { io.disconnect(); room.begin(); } }, { threshold: [0, 0.41, 0.7] }).observe(canvas);
  const at = (e: MouseEvent) => {
    const r = canvas.getBoundingClientRect(), t = e.target as Element;
    return lost || t.closest("a, button") || e.clientY < r.top ? -1 : room.at(e.clientX - r.left, e.clientY - r.top);
  };
  let mouse = true;
  hero.addEventListener("pointerdown", (e) => { mouse = e.pointerType === "mouse"; });
  hero.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const i = at(e); hero.toggleAttribute("data-over", i >= 0); if (i >= 0) room.choose(i); });
  hero.addEventListener("click", (e) => { const i = at(e); if (i < 0) return; room.choose(i); if (mouse) location.hash = rows[i].id; });
});

/* 4. Partners: a university and its route light up together. */
const world = $("[data-world]");
if (world) {
  near(world, "-25% 0px", () => { world.dataset.drawn = ""; });
  all("[data-place]").forEach((li) => {
    const mine = all<SVGElement>(`[data-to="${li.dataset.place}"]`, world);
    li.addEventListener("pointerenter", () => { world.dataset.one = ""; mine.forEach((m) => m.setAttribute("data-on", "")); });
    li.addEventListener("pointerleave", () => { delete world.dataset.one; mine.forEach((m) => m.removeAttribute("data-on")); });
  });
}

/* 5. Closing: the last chair is drawn back as you arrive. */
const end = $("[data-closing-room]");
if (end) near(end, "700px 0px", async () => {
  const room = await furnish(end, (s) => s.closingRoom(end, rows.length || 16));
  if (room) near(end, "-25% 0px", room.offer);
});
