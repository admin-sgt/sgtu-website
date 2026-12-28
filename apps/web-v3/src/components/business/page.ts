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

/* 3. The school's figures: the beads drop, and the figure counts them as they land. The real figure stays in the page for a screen reader. */
const tally = $("[data-tally]");
if (tally && !calm.matches) {
  const sums = all("[data-sum]", tally).filter((s) => $("i", s));
  sums.forEach((s) => { s.dataset.wait = ""; });
  near(tally, "0px 0px -35% 0px", () => sums.forEach((sum, k) => {
    delete sum.dataset.wait;
    const real = $("b", sum)!, beads = all("i", sum), each = parseInt(real.textContent!) / beads.length, stack = beads[0].parentElement!, rod = stack.parentElement!;
    // Down a tall rod, or along one that runs sideways.
    const side = getComputedStyle(stack).flexDirection === "row", pitch = side ? beads[0].offsetWidth : beads[0].offsetHeight / 1.2714, length = side ? rod.offsetWidth : rod.offsetHeight, by = (px: number) => (side ? `${px}px 0` : `0 ${-px}px`), axis = side ? "X" : "Y";
    const shown = real.cloneNode(true) as HTMLElement, digits = shown.firstChild as Text;
    digits.data = "0"; shown.ariaHidden = "true"; real.classList.add("visually-hidden"); real.after(shown);
    const drops = beads.map((bead, i) => {
      const far = length - i * pitch, wait = k * 200 + i * 64, fall = 160 + 210 * Math.sqrt(far / length);
      window.setTimeout(() => { digits.data = String(Math.round(each * (i + 1))); }, wait + fall);
      // It gathers speed, lands and settles.
      return bead.animate([{ translate: by(far), easing: "cubic-bezier(.33, 0, .67, .33)" }, { translate: "0 0", offset: 0.76, easing: "ease-out" }, { translate: by(pitch * 0.14), offset: 0.88, easing: "ease-in" }, { translate: "0 0" }], { duration: fall / 0.76, delay: wait, fill: "backwards" }).finished;
    });
    // Their shade on the wall grows with the stack.
    stack.animate([{ transform: `scale${axis}(0)`, transformOrigin: "0 100%" }, { transform: `scale${axis}(1)`, transformOrigin: "0 100%" }], { duration: beads.length * 64, delay: k * 200 + 340, fill: "backwards", pseudoElement: "::before" });
    void Promise.all(drops).then(() => { shown.remove(); real.classList.remove("visually-hidden"); });
  }));
}

/* 4. Programmes: a plan drawn from left to right, as the years pass. The years a bar covers light up with it. */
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

/* 5. Hero: the class becomes a board, and a chair is offered, with a name plate on the table in front of it. */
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

/* 6. How you learn: the arrow is drawn once, from the first step to the last. */
const steps = $("[data-steps]");
if (steps) { fetchAll(steps); draw(steps, "0px 0px -20% 0px"); }

/* 7. Student life: on a wide screen the section holds still while the page's own scroll moves the shelf along. */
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

/* 8. Partners: pointing at a university's logo picks out its route on the map. */
const world = $("[data-world]");
if (world) {
  near(world, "-25% 0px", () => { world.dataset.drawn = ""; });
  all("[data-place]").forEach((li) => {
    const mine = all<SVGElement>(`[data-to="${li.dataset.place}"]`, world);
    li.addEventListener("pointerenter", () => { world.dataset.one = ""; mine.forEach((m) => m.setAttribute("data-on", "")); });
    li.addEventListener("pointerleave", () => { delete world.dataset.one; mine.forEach((m) => m.removeAttribute("data-on")); });
  });
}

/* 9. The faculty: a slide at a time, as on the school's own page. It moves on by itself until the reader takes over. The list itself only scrolls, so it can be swiped and tabbed through. */
const slides = $("[data-slides]");
if (slides) {
  const view = $("ul", slides)!, faces = [...view.children] as HTMLElement[], nav = $("[data-slides-nav]", slides)!, dots = $("[data-slides-dots]", nav)!, stop = $<HTMLButtonElement>("[data-slides-hold]", nav)!, said = $("[data-slides-said]", nav)!;
  /** How long a slide stays, in ms. The line under it fills up meanwhile, and is the clock. */
  const STAY = 7000;
  let per = 0, page = 0, turns = 0, came = false, seen = false, over = false, held = calm.matches, clock: Animation | undefined;
  const count = () => Math.ceil(faces.length / per), on = (p: number) => faces.slice(p * per, (p + 1) * per), at = (p: number) => faces[p * per].offsetLeft - faces[0].offsetLeft;
  const fetchFaces = (some: HTMLElement[]) => some.forEach((f) => all<HTMLImageElement>("img", f).forEach((i) => { i.loading = "eager"; }));
  const run = () => { if (seen && !over && !held && !document.hidden) clock?.play(); else clock?.pause(); };
  const show = (p: number) => {
    page = p;
    [...dots.children].forEach((d, i) => (i === p ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")));
    if (came) fetchFaces([p, (p + 1) % count()].flatMap(on));
    clock?.cancel(); clock = undefined;
    if (held) return;
    clock = dots.children[p].animate([{ scale: "0 1" }, { scale: "1 1" }], { duration: STAY, pseudoElement: "::after" });
    clock.onfinish = () => go(page + 1, 1);
    run();
  };
  /** The faces leave one column after another and the next follow in line behind them. After the last slide comes the first, still in the same direction. */
  const go = (to: number, way: number) => {
    const next = (to + count()) % count();
    if (next === page) return;
    const was = on(page), now = on(next), before = view.scrollLeft, cols = per / 2, turn = at(1);
    view.scrollTo({ left: at(next), behavior: "instant" });
    const moved = view.scrollLeft - before;
    if (!calm.matches) {
      // Snapping follows where a card is drawn, not where it lies, so it waits until they have settled.
      const mine = ++turns; view.dataset.turning = "";
      const moves = ([[was, moved, moved - way * turn, 0], [now, way * turn, 0, cols]] as const).flatMap(([group, from, end, ahead]) => group.map((f, i) => {
        const col = ahead + (way > 0 ? i % cols : cols - 1 - (i % cols));
        f.getAnimations().forEach((a) => a.cancel());
        return f.animate({ translate: [`${from}px 0`, `${end}px 0`] }, { duration: 850, delay: (col + Math.floor(i / cols) * 0.5) * 45, easing: "cubic-bezier(.5, 0, .15, 1)", fill: "both" });
      }));
      void Promise.allSettled(moves.map((m) => m.finished)).then(() => { moves.forEach((m) => m.cancel()); if (mine === turns) delete view.dataset.turning; });
    }
    show(next);
  };
  const hold = (h: boolean) => { held = h; stop.toggleAttribute("data-held", h); $("span", stop)!.textContent = h ? "Play" : "Pause"; };
  /** The reader has moved it: it no longer moves by itself. */
  const take = (then: () => void) => { hold(true); then(); said.textContent = `Slide ${page + 1} of ${count()}`; };
  const measure = () => {
    const now = +getComputedStyle(view).getPropertyValue("--cols") * 2;
    if (now !== per) {
      const first = page * per; per = now; page = Math.floor(first / per);
      dots.replaceChildren(...Array.from({ length: count() }, (_, i) => { const d = document.createElement("button"); d.type = "button"; d.ariaLabel = `Slide ${i + 1} of ${count()}`; d.onclick = () => take(() => (i === page ? show(i) : go(i, i > page ? 1 : -1))); return d; }));
      show(page);
    }
    view.scrollTo({ left: at(page), behavior: "instant" });
  };
  view.dataset.run = ""; nav.hidden = false; stop.hidden = calm.matches;
  measure(); new ResizeObserver(measure).observe(view);
  // Photographs: this slide and the next as the section comes near, the rest once it is being looked at.
  near(slides, "150% 0px", () => { came = true; show(page); });
  near(slides, "-20% 0px", () => spare(() => fetchFaces(faces)));
  let settle = 0;
  view.addEventListener("scroll", () => { clearTimeout(settle); settle = window.setTimeout(() => { const p = Math.min(count() - 1, Math.round(view.scrollLeft / at(1))); if (p !== page) take(() => show(p)); }, 120); }, { passive: true });
  all("[data-slides-go]", nav).forEach((b) => b.addEventListener("click", () => take(() => go(page + +b.dataset.slidesGo!, +b.dataset.slidesGo!))));
  stop.addEventListener("click", () => { hold(!held); show(page); });
  slides.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { over = true; run(); } });
  slides.addEventListener("pointerleave", () => { over = false; run(); });
  slides.addEventListener("focusin", (e) => { if ((e.target as Element).matches(":focus-visible")) { over = true; run(); } });
  slides.addEventListener("focusout", () => { over = false; run(); });
  document.addEventListener("visibilitychange", run);
  new IntersectionObserver((es) => { seen = es.at(-1)!.isIntersecting; run(); }, { threshold: 0.35 }).observe(view);
}

/* 10. Closing: the last chair is drawn back as you arrive. */
const end = $("[data-closing-room]");
if (end) near(end, "700px 0px", async () => {
  const room = await furnish(end, (s) => s.closingRoom(end, rows.length || 16));
  if (room) near(end, "-25% 0px", room.offer);
});
