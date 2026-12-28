/** Behaviour for the School of Commerce and Management page. Everything here improves a page that already works without it. */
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
/** Pictures off to the side, or in a drawing not drawn yet, are not fetched by the browser on its own; these are, once they are two screens away. */
const fetchAll = (row: Element) => near(row, "200% 0px", () => all<HTMLImageElement>("img", row).forEach((i) => { i.loading = "eager"; }));
const calm = matchMedia("(prefers-reduced-motion: reduce)");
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

/* 2. The companies' cards: handed along the table one place at a time, the far row to the left and the near row to the right. */
const table = $("[data-cards]"), hold = $<HTMLButtonElement>("[data-hold]");
if (table) fetchAll(table);
if (table && !calm.matches) {
  const rows = all("ul", table);
  let seen = false, over = false, held = false, turn = 0, timer = 0;
  const pass = async () => {
    const row = rows[turn++ % rows.length], left = row === rows[0], cards = [...row.children] as HTMLElement[], step = cards[1].offsetLeft - cards[0].offsetLeft;
    if (!left) row.prepend(cards.at(-1)!);
    const line = [...row.children] as HTMLElement[], shown = Math.ceil(row.clientWidth / step) + 2;
    const moves = line.map((c, i) => c.animate({ translate: left ? ["0 0", `${-step}px 0`] : [`${-step}px 0`, "0 0"] }, { duration: 900, delay: Math.max(0, Math.min(left ? i : shown - i, shown)) * 45, easing: "cubic-bezier(.5, 0, .15, 1)", fill: "both" }));
    await Promise.all(moves.map((m) => m.finished)).catch(() => {});
    if (left) row.append(line[0]);
    moves.forEach((m) => m.cancel());
  };
  const next = () => { clearTimeout(timer); if (seen && !over && !held && !document.hidden) timer = window.setTimeout(() => { void pass(); next(); }, 1250); };
  new IntersectionObserver((es) => { seen = es.at(-1)!.isIntersecting; next(); }, { threshold: 0.2 }).observe(table);
  table.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { over = true; next(); } });
  table.addEventListener("pointerleave", () => { over = false; next(); });
  document.addEventListener("visibilitychange", next);
  if (hold) {
    hold.hidden = false;
    hold.addEventListener("click", () => { held = !held; hold.toggleAttribute("data-held", held); $("span", hold)!.textContent = held ? "Play" : "Pause"; next(); });
  }
}

/* 3. Programmes: a plan drawn from left to right, as the years pass. The years a bar covers light up with it. */
const rows = all("[data-seat]").sort((a, b) => +a.dataset.seat! - +b.dataset.seat!), years = all("[data-plan] .plan-years li");
/** Hides a drawing until it is reached, then draws it. Set from here, so that without this script nothing is hidden. */
const draw = (el: HTMLElement, margin: string) => { if (calm.matches) return; el.dataset.wait = ""; near(el, margin, () => { delete el.dataset.wait; }); };
all("[data-level]").forEach((level) => draw(level, "0px 0px -18% 0px"));
const pick = (row?: HTMLElement) => {
  rows.forEach((r) => r.toggleAttribute("data-on", r === row));
  const from = +(row?.dataset.from ?? 0), to = from + +(row?.dataset.span ?? 0);
  years.forEach((y, i) => y.toggleAttribute("data-on", i + 1 >= from && i + 1 < to));
};
rows.forEach((r) => {
  r.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") pick(r); });
  r.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") pick(); });
  r.addEventListener("focusin", () => pick(r));
  r.addEventListener("focusout", () => pick());
});
/** A chair chosen in the hero leads to its own bar here, and the bar stays lit until another is pointed at. */
const follow = () => {
  const row = location.hash.startsWith("#p-") ? document.getElementById(location.hash.slice(1)) : undefined;
  if (!row || !rows.includes(row)) return;
  delete row.closest<HTMLElement>("[data-level]")!.dataset.wait;
  pick(row);
  row.scrollIntoView({ block: "center" });
};
addEventListener("hashchange", follow);
if (location.hash) follow();

/* 4. Hero: the class becomes a board, and a chair is offered, with a name plate on the table in front of it. */
const hero = $("[data-hero]"), heroStage = $("[data-hero-room]"), card = $<HTMLAnchorElement>("[data-seat-card]");
if (hero && heroStage && card && rows.length) spare(async () => {
  const first = +heroStage.dataset.first!, canvas = $("canvas", heroStage)!;
  const label = (i: number) => { const row = rows[i]; $("strong", card)!.textContent = row.dataset.title!; $("span", card)!.textContent = row.dataset.meta!; card.hash = row.id; };
  const room = await furnish(heroStage, (s) => s.heroRoom(heroStage, rows.length, first, (i, { x, far, near, across }) => {
    label(i);
    // On the wood, clear of both rows of chairs. Where the table is too narrow for that, clear of the chair it names.
    const w = card.offsetWidth, h = card.offsetHeight, y = h <= near - far ? (far + near - h) / 2 : across ? far : near - h;
    card.style.setProperty("--x", `${Math.round(Math.max(16, Math.min(canvas.clientWidth - w - 16, x - w / 2)))}px`);
    card.style.setProperty("--y", `${Math.round(y)}px`);
    card.toggleAttribute("data-across", across);
    card.dataset.out = "";
  }));
  if (!room) return;
  let lost = false;
  canvas.addEventListener("room-lost", () => { lost = true; hero.removeAttribute("data-over"); label(first); card.removeAttribute("data-across"); }); // the chair chosen in the still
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

/* 5. How you learn: the arrow is drawn once, from the first step to the last. */
const steps = $("[data-steps]");
if (steps) { fetchAll(steps); draw(steps, "0px 0px -20% 0px"); }

/* 6. Student life: on a wide screen the section holds still while the page's own scroll moves the shelf along. */
const shelf = $("[data-shelf]");
if (shelf) fetchAll(shelf);
if (shelf && !calm.matches) {
  const pin = $("[data-shelf-pin]", shelf)!, view = $("[data-shelf-view]", shelf)!, run = $("ul", view)!, along = $("[data-shelf-along]", shelf);
  /** How far the shelf goes for each pixel scrolled. */
  const PACE = 1.8, wide = matchMedia("(min-width: 64rem) and (min-height: 35rem), (min-width: 48rem) and (min-height: 60rem)");
  let pinned = false, travel = 0, frame = 0;
  const top = () => parseFloat(getComputedStyle(pin).insetBlockStart) || 0, length = () => Math.max(1, shelf.offsetHeight - pin.offsetHeight);
  const move = () => {
    frame = 0;
    const k = pinned ? Math.min(1, Math.max(0, (top() - shelf.getBoundingClientRect().top) / length())) : travel > 0 ? view.scrollLeft / travel : 1;
    if (pinned) run.style.transform = `translate3d(${(-k * travel).toFixed(1)}px,0,0)`;
    if (along) along.style.scale = `${Math.max(0.04, k).toFixed(4)} 1`;
  };
  const ask = () => { frame ||= requestAnimationFrame(move); };
  const measure = () => {
    pinned = wide.matches;
    shelf.toggleAttribute("data-pinned", pinned);
    if (!pinned) run.style.transform = "";
    travel = Math.max(0, run.scrollWidth - view.clientWidth);
    shelf.style.blockSize = pinned ? `${pin.offsetHeight + Math.round(travel / PACE)}px` : "";
    move();
  };
  measure();
  new ResizeObserver(measure).observe(run);
  addEventListener("resize", measure, { passive: true });
  addEventListener("scroll", () => { if (pinned) ask(); }, { passive: true });
  view.addEventListener("scroll", ask, { passive: true });
  /* Tabbing to a picture that is off to the side brings it in. */
  run.addEventListener("focusin", (e) => {
    if (!pinned) return;
    view.scrollLeft = 0;
    const r = (e.target as HTMLElement).closest("li")!, from = run.getBoundingClientRect().left, b = r.getBoundingClientRect();
    if (b.left >= 0 && b.right <= view.clientWidth) return;
    const want = Math.min(1, Math.max(0, (b.left - from + b.width / 2 - view.clientWidth / 2) / Math.max(1, travel)));
    scrollTo({ top: scrollY + shelf.getBoundingClientRect().top - top() + want * length(), behavior: "instant" });
  });
}

/* 7. Partners: a university and its route light up together. */
const world = $("[data-world]");
if (world) {
  near(world, "-25% 0px", () => { world.dataset.drawn = ""; });
  all("[data-place]").forEach((li) => {
    const mine = all<SVGElement>(`[data-to="${li.dataset.place}"]`, world);
    li.addEventListener("pointerenter", () => { world.dataset.one = ""; mine.forEach((m) => m.setAttribute("data-on", "")); });
    li.addEventListener("pointerleave", () => { delete world.dataset.one; mine.forEach((m) => m.removeAttribute("data-on")); });
  });
}

/* 8. Closing: the last chair is drawn back as you arrive. */
const end = $("[data-closing-room]");
if (end) near(end, "700px 0px", async () => {
  const room = await furnish(end, (s) => s.closingRoom(end, rows.length || 16));
  if (room) near(end, "-25% 0px", room.offer);
});
