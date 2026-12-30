/** Behaviour for the Faculty of Pharmacy page. Everything here improves a page that already works without it. */
import * as forms from "./formations";
import type { Molecule } from "./molecule";
export const $ = <T extends Element = HTMLElement>(q: string, from: ParentNode = document) => from.querySelector<T>(q);
export const all = <T extends Element = HTMLElement>(q: string, from: ParentNode = document) => [...from.querySelectorAll<T>(q)];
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
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const calm = matchMedia("(prefers-reduced-motion: reduce)"), wideScreen = matchMedia("(min-width: 64rem)");
/* The rows get their buttons from here, and need no scrollbar any more. */
$(".phm")?.setAttribute("data-scripted", "");
/** Asked before the 3D engine is fetched, so nobody downloads what they will not see. */
let drawable: boolean | undefined;
const canDraw = () => (drawable ??= (() => {
  if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return false;
  // Without a graphics chip the glass would crawl; the stills look the same.
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return !!gl;
})());
const picture = async (src: string) => { const i = new Image(); i.src = src; await i.decode(); return i; };
/** Lets a molecule move while its canvas can be seen; what is only under the bar cannot. */
const watch = (canvas: Element, m: () => Molecule | undefined) => { const io = new IntersectionObserver((es) => m()?.run(es.at(-1)!.isIntersecting), { rootMargin: "-57px 0px 0px" }); io.observe(canvas); return io; };
/** The button at the end of a row says so, and stays where it is for whoever is on it. */
const spent = (b: HTMLButtonElement, is: boolean) => b.setAttribute("aria-disabled", String(is));
const isSpent = (b: HTMLButtonElement) => b.getAttribute("aria-disabled") === "true";

/* 1. Hero: the molecule comes to life where its picture stands. */
const hero = $("[data-hero]"), scene = $("[data-hero-scene]");
if (hero && scene && !calm.matches) spare(async () => {
  if (!canDraw()) return;
  try {
    const [{ molecule }, photos] = await Promise.all([import("./molecule"), picture(scene.dataset.photos!)]);
    const far = $("[data-hero-far]", hero)!;
    let stop: (() => void) | undefined;
    /** Back to the picture. */
    const end = () => { stop?.(); delete hero.dataset.live; };
    const start = () => {
      end();
      if (!canDraw()) return;
      const wide = wideScreen.matches, f = wide ? forms.wide : forms.narrow;
      // A canvas gives one context in its life, so each start has its own.
      const old = $<HTMLCanvasElement>("canvas", scene)!, canvas = old.cloneNode() as HTMLCanvasElement; old.replaceWith(canvas);
      const names = all<SVGAElement>(`.hero-names-${wide ? "wide" : "narrow"} a`, scene).map((a) => ({ a, i: +a.dataset.atom!, x: +a.dataset.x!, y: +a.dataset.y! }));
      const m = molecule(canvas, photos, f, { slow: () => { drawable = false; end(); } });
      let frame = { x: 0, y: 0, width: 1 };
      const still = $("[data-hero-still] img", scene)!;
      /** The live frame lies exactly where the picture does. */
      const fit = () => { const c = canvas.getBoundingClientRect(), r = still.getBoundingClientRect(); frame = { x: r.left - c.left, y: r.top - c.top, width: r.width }; m.put(frame); };
      m.each(() => {
        const s = f.frame[0] / frame.width;
        for (const n of names) { const p = m.where(n.i); n.a.setAttribute("transform", `translate(${((p.x - frame.x) * s - n.x).toFixed(2)} ${((p.y - frame.y) * s - n.y).toFixed(2)})`); }
      });
      fit();
      const sized = new ResizeObserver(fit); sized.observe(canvas);
      const seen = watch(canvas, () => m), on = new AbortController(), opts = { signal: on.signal, passive: true } as const;
      /** Light comes up the chain: to all five levels at first, then to the one that is pointed at. */
      const source = wide ? 20 : 12;
      let level = -1;
      const lead = (i: number) => { if (i === level) return; level = i; if (names.some((n) => n.i === i)) m.light([i], 12); };
      m.light(names.map((n) => n.i), source, 0.7);
      names.forEach((n) => { n.a.addEventListener("focus", () => { m.point(0, 0, n.i); lead(n.i); }, opts); n.a.addEventListener("blur", () => { m.point(0, 0); lead(-1); }, opts); });
      hero.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        const nx = (x / r.width) * 2 - 1, ny = (y / r.height) * 2 - 1, i = m.over(x, y);
        m.point(nx, ny, i); lead(i);
        far.style.translate = `${(-nx * 0.9).toFixed(2)}% ${(-ny * 0.9).toFixed(2)}%`;
      }, opts);
      hero.addEventListener("pointerleave", () => { m.point(0, 0); far.style.translate = ""; }, opts);
      addEventListener("scroll", () => m.leave(clamp(-hero.getBoundingClientRect().top / hero.offsetHeight)), opts);
      canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); end(); }, { signal: on.signal });
      stop = () => { on.abort(); sized.disconnect(); seen.disconnect(); m.dispose(); names.forEach((n) => n.a.removeAttribute("transform")); stop = undefined; };
      requestAnimationFrame(() => { if (stop) hero.dataset.live = ""; });
    };
    start();
    wideScreen.addEventListener("change", start);
  } catch (e) { delete hero.dataset.live; if (import.meta.env.DEV) console.warn("hero", e); }
});

/* 2. The rows of logos go by on their own (in CSS). The companies stop for the keyboard only, the others for a pointer too. */
/** Pictures off to the side are not fetched by the browser on its own; these are, once they are two screens away. */
const fetchAll = (row: Element) => near(row, "200% 0px", () => all<HTMLImageElement>("img", row).forEach((i) => { i.loading = "eager"; }));
all("[data-belt], [data-facts]").forEach(fetchAll);
/* A row that moves stands still while a link in it has the focus, and first brings that link into view. */
all("[data-belt]").forEach((row) => row.addEventListener("focusin", (e) => {
  const link = e.target as HTMLElement, run = row.firstElementChild!, going = run.getAnimations()[0], time = going?.effect?.getComputedTiming().duration;
  if (link === row || !link.matches(":focus-visible") || typeof time !== "number") return;
  const b = link.getBoundingClientRect(), r = run.getBoundingClientRect(), part = Math.min(0.999, Math.max(0, b.left - r.left - (row.clientWidth - b.width) / 2) / (r.width / 3));
  going.currentTime = ("back" in row.dataset ? 1 - part : part) * time;
}));

/* 3. The faculty's bar: the section being read is lit, and the site menu joins once the masthead has gone. */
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
  list.addEventListener("scroll", () => list.toggleAttribute("data-gone", list.scrollLeft > 4), { passive: true });
  const masthead = $(".masthead");
  if (masthead) new IntersectionObserver((es) => {
    const top = es.at(-1)!.isIntersecting;
    bar.toggleAttribute("data-alone", !top);
    if (top) list.scrollTo({ left: 0 });
  }).observe(masthead);
}

/* 4. What is drawn as it comes into view. It is hidden from here, so that without this script nothing is. */
const draw = (el: HTMLElement | null, margin: string) => { if (!el || calm.matches) return; el.dataset.wait = ""; near(el, margin, () => { delete el.dataset.wait; el.dataset.drawn = ""; }); };
draw($("[data-life]"), "0px 0px -22% 0px");
draw($("[data-dean]"), "0px 0px -30% 0px");

/* Where there is one place for several photographs they take turns: the next fades in over the last, and after all of them the first is uncovered again. */
const TURN = 4200;
const seenNow = (el: Element) => { const r = el.getBoundingClientRect(); return !document.hidden && r.bottom > 0 && r.top < innerHeight; };
all("[data-slides]").forEach((frame, n) => {
  const views = all<HTMLImageElement>("img", frame); if (views.length < 2) return;
  let at = 0;
  setTimeout(() => setInterval(() => {
    if (calm.matches || !seenNow(frame)) return;
    const next = (at + 1) % views.length;
    if (!views[next].complete || !views[next].naturalWidth) return; // not here yet
    if (next) { views[next].style.transition = ""; views[next].style.opacity = "1"; }
    else views.forEach((v, i) => { if (!i) return; v.style.transition = i === at ? "" : "none"; v.style.opacity = "0"; });
    at = next;
  }, TURN), (n % 3) * 700);
});

/* 5. Student life: the row is the browser's own scrolling. With a mouse or a trackpad it stands on the screen while the page is scrolled, and
   goes by as far as that has got; the same condition is in the styles. The rod under it shows how far along it is, and its ball can be pulled. */
const life = $("[data-life]");
if (life) {
  const row = $("[data-life-row]", life)!, items = all("li", row), track = $("[data-life-track]", life)!, marks = all<HTMLAnchorElement>("a", track), buttons = all<HTMLButtonElement>("[data-life-go]", life);
  fetchAll(row);
  let frame = 0;
  const travel = () => Math.max(1, row.scrollWidth - row.clientWidth);
  /** Within its frame each photograph moves a little against the row, as things do that are further away. */
  const views = all("img", row).map((img) => ({ img, li: img.closest("li")!, at: 0 }));
  /** Where a year begins, from 0 to 1; the first one at the very start. */
  const from = (a: HTMLAnchorElement, i: number) => (i ? clamp((document.getElementById(a.hash.slice(1))!.offsetLeft - items[0].offsetLeft) / travel()) : 0);
  const pin = $("[data-life-pin]", life)!, stay = $("[data-life-stay]", life)!, pinned = matchMedia("(min-width: 64rem) and (min-height: 40rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  /** The first and the last photograph stand still for a moment: this much of the way, at each end. */
  const REST = 0.04;
  /** Where on the page the row begins to go, and over how many pixels of scrolling it does. */
  const way = () => ({ from: pin.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(stay).top), over: Math.max(1, pin.offsetHeight - stay.offsetHeight) });
  const go = (x: number, smooth = true) => {
    const behavior = smooth && !calm.matches ? "smooth" : "instant";
    if (!pinned.matches) return row.scrollTo({ left: x, behavior });
    const w = way(); scrollTo({ top: w.from + (REST + clamp(x / travel()) * (1 - 2 * REST)) * w.over, behavior });
  };
  let easing = 0, then = 0, at = 0;
  const wanted = () => { const w = way(); return clamp(((scrollY - w.from) / w.over - REST) / (1 - 2 * REST)) * travel(); };
  /** Follows the page softly, so that the steps of a mouse wheel do not show. */
  const follow = (now: number) => {
    easing = 0; if (!pinned.matches) return;
    const to = wanted(); at += (to - at) * (1 - Math.exp(-Math.min(64, now - then) / 90)); then = now;
    if (Math.abs(to - at) < 0.6) at = to; else easing = requestAnimationFrame(follow);
    row.scrollLeft = at;
  };
  const along = () => { if (pinned.matches && !easing) { then = performance.now() - 16; easing = requestAnimationFrame(follow); } };
  addEventListener("scroll", along, { passive: true });
  pinned.addEventListener("change", along);
  // A sideways push on a trackpad moves the page by as much, so the two never part.
  row.addEventListener("wheel", (e) => { if (!pinned.matches || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); scrollBy({ top: (e.deltaX * way().over) / travel(), behavior: "instant" }); }, { passive: false });
  row.addEventListener("focusin", (e) => { const one = (e.target as Element).closest("li"); if (one && pinned.matches && (e.target as Element).matches(":focus-visible")) go(one.offsetLeft - items[0].offsetLeft); });
  const paint = () => {
    frame = 0;
    const x = row.scrollLeft, t = clamp(x / travel()), now = marks.findLastIndex((a, i) => from(a, i) <= t + 0.01);
    track.style.setProperty("--t", t.toFixed(4));
    marks.forEach((a, i) => (i === now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    spent(buttons[0], x < 4); spent(buttons[1], x > travel() - 4);
    if (pinned.matches) for (const v of views) v.img.style.setProperty("--p", clamp((v.at - x) / row.clientWidth, -1, 1).toFixed(3));
  };
  const lay = () => { for (const v of views) v.at = v.li.offsetLeft + v.li.offsetWidth / 2 - row.clientWidth / 2;  marks.forEach((a, i) => a.parentElement!.style.setProperty("--at", from(a, i).toFixed(4))); paint(); };
  track.hidden = false; buttons.forEach((b) => { b.hidden = false; });
  new ResizeObserver(() => { lay(); along(); }).observe(row); lay(); along();
  row.addEventListener("scroll", () => { frame ||= requestAnimationFrame(paint); }, { passive: true });
  buttons.forEach((b) => b.addEventListener("click", () => { if (!isSpent(b)) go(clamp(row.scrollLeft + +b.dataset.lifeGo! * row.clientWidth * 0.7, 0, travel())); }));
  marks.forEach((a, i) => a.addEventListener("click", (e) => { e.preventDefault(); go(from(a, i) * travel()); }));
  const pulled = (e: PointerEvent) => { const r = track.getBoundingClientRect(); return clamp((e.clientX - r.left - 14) / (r.width - 28)) * travel(); };
  track.addEventListener("pointerdown", (e) => { if (e.button || (e.target as Element).closest("a")) return; track.setPointerCapture(e.pointerId); row.dataset.pulled = ""; go(pulled(e)); });
  track.addEventListener("pointermove", (e) => { if (track.hasPointerCapture(e.pointerId)) go(pulled(e), false); });
  for (const end of ["pointerup", "pointercancel"] as const) track.addEventListener(end, () => { delete row.dataset.pulled; });

  /* A story opens here, with all of its photographs; the link to its own page stays in it. */
  const viewer = $<HTMLDialogElement>("[data-viewer]")!, img = $<HTMLImageElement>("[data-viewer-img]", viewer)!, count = $("[data-viewer-count]", viewer)!, ways = $("[data-viewer-ways]", viewer)!, repeat = $<HTMLAnchorElement>("[data-viewer-again]", viewer)!;
  type Story = { title: string; date: string; href: string; again?: { label: string; href: string }; pictures: { src: string; w: number; h: number }[] };
  let story: Story | undefined, one = 0;
  const show = (i: number) => {
    const set = story!.pictures; one = (i + set.length) % set.length;
    const p = set[one];
    // A small photograph is not blown up to the size of the screen.
    img.style.maxInlineSize = p.w ? `min(100%, ${Math.round(p.w * 1.6)}px)` : "";
    img.src = p.src; img.alt = set.length > 1 ? `${story!.title}, photograph ${one + 1} of ${set.length}` : story!.title;
    count.textContent = `Photograph ${one + 1} of ${set.length}`;
  };
  const turn = (by: number) => { if (story && story.pictures.length > 1) show(one + by); };
  life.addEventListener("click", (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>("a[data-open]");
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const of = $(`[data-story="${CSS.escape(a.dataset.open!)}"]`, life), told: Story | undefined = of && JSON.parse(of.dataset.view!);
    if (!told?.pictures.length) return;
    e.preventDefault(); story = told;
    $("[data-viewer-title]", viewer)!.textContent = told.title; $("[data-viewer-date]", viewer)!.textContent = told.date; $<HTMLAnchorElement>("[data-viewer-link]", viewer)!.href = told.href;
    repeat.hidden = !told.again; if (told.again) { repeat.href = told.again.href; repeat.textContent = told.again.label; }
    ways.hidden = told.pictures.length < 2;
    show(+(a.dataset.one ?? 0)); viewer.showModal();
  });
  all("a[data-open]", life).forEach((a) => a.setAttribute("aria-haspopup", "dialog"));
  all<HTMLButtonElement>("[data-viewer-go]", viewer).forEach((b) => b.addEventListener("click", () => turn(+b.dataset.viewerGo!)));
  $("[data-viewer-close]", viewer)!.addEventListener("click", () => viewer.close());
  // Beside the viewer, a press closes it; one that only ends there, after a photograph was pulled or words were marked, does not.
  let pressed: EventTarget | null = null;
  viewer.addEventListener("pointerdown", (e) => { pressed = e.target; });
  viewer.addEventListener("click", (e) => { if (e.target === viewer && pressed === viewer) viewer.close(); });
  viewer.addEventListener("close", () => img.removeAttribute("src")); // or it would stand under the next story's title for a moment
  viewer.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") turn(e.key === "ArrowRight" ? 1 : -1); });
  /** Enlarged with two fingers, a photograph is moved about, not turned over. */
  const large = () => (visualViewport?.scale ?? 1) > 1.01;
  visualViewport?.addEventListener("resize", () => { img.style.touchAction = large() ? "auto" : ""; });
  let down = NaN;
  img.draggable = false;
  img.addEventListener("pointerdown", (e) => { down = e.isPrimary ? e.clientX : NaN; img.setPointerCapture(e.pointerId); }); // two fingers enlarge it
  img.addEventListener("pointercancel", () => { down = NaN; });
  img.addEventListener("pointerup", (e) => { const d = e.clientX - down; if (Math.abs(d) > 40 && !large()) turn(d < 0 ? 1 : -1); });
}

/* 6. Programmes: where there is room, a molecule to explore with the index of all thirteen beside it. */
const study = $("[data-study]");
if (study) {
  const stage = $("[data-study-stage]", study)!, groups = all("[data-group]", study), courses = all<HTMLDetailsElement>("[data-course]", study), names = all("[data-name]", stage), titles = all("[data-name-group]", stage), steps = $("[data-study-go]", study)!, list = $("[data-study-list]", study)!;
  const rings = [$('[data-study-ring="hot"]', stage)!, $('[data-study-ring="one"]', stage)!], f = forms.tree, rest = forms.atRest(f), room = matchMedia("(min-width: 80rem) and (min-height: 40rem)");
  /** Where the light that goes to a flask sets out: the atom of the ring that its group hangs from. */
  const root: Record<string, number> = { bachelor: 5, master: 1, doctoral: 3, diploma: 4 };
  /** How much closer one goes to the flask that is chosen, and how much larger that becomes. */
  const CLOSE = 1.9, GROW = 1.9;
  let m: Molecule | undefined, /** a group that is pointed out */ at = "", /** the programme that is chosen */ one = "", /** the one that is pointed at */ hot = "", letters = 15;
  const course = (id: string) => courses.find((c) => c.id === id), atom = (id: string) => +(course(id)?.dataset.atom ?? -1), of = (g: string) => courses.filter((c) => c.dataset.course === g);

  /** Puts the light, the liquids and the point of view where the choice is. */
  const pour = () => {
    if (!m) return;
    f.atoms.forEach((a, i) => {
      const c = a.id ? courses.find((d) => +d.dataset.atom! === i) : undefined;
      if (!c) return m!.fill(i, { lit: one ? 0.55 : 1 });
      const chosen = c.id === one, warm = c.id === hot, mine = !at || c.dataset.course === at;
      m!.fill(i, { lit: chosen ? 1 : one ? (warm ? 0.85 : 0.36) : warm || mine ? 1 : 0.42, fill: chosen ? 0.1 : warm ? 0.42 : -0.02, tint: chosen ? forms.liquids.amber : a.tint, grow: chosen ? GROW : 1, face: +c.dataset.face!, open: chosen || warm ? 1 : 0 });
    });
    const to = one ? rest[atom(one)] : undefined;
    m.view(to && { zoom: CLOSE, x: to.x, y: to.y });
  };
  /** The names stand by their flasks, above those at the top and below the rest; a group's name stands by its branch; the rings go round the flasks that are meant. */
  const place = () => {
    if (!study.dataset.mode) return;
    const k = stage.offsetWidth / f.frame[0], c = $("canvas", study)!.getBoundingClientRect(), s = stage.getBoundingClientRect(), dx = s.left - c.left, dy = s.top - c.top;
    const spot = (i: number) => { if (!m) return { x: rest[i].x * k, y: rest[i].y * k, r: rest[i].size * k }; const p = m.where(i); return { x: p.x - dx, y: p.y - dy, r: p.r }; };
    const put = (el: HTMLElement, x: number, y: number, ax: number, ay: number) => { el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(${ax}%, ${ay}%)`; };
    const clear = (id?: string) => (id === one ? 30 : 3); // of the ring and its scale
    // All are measured before any is moved. A name stays on the page, and off the index.
    const half = new Map([...names, ...titles].map((n) => [n, n.offsetWidth / 2])), end = list.getBoundingClientRect().left - s.left;
    const held = (el: HTMLElement, x: number) => clamp(x, half.get(el)! - dx + 4, end - half.get(el)! - 4);
    for (const n of names) { const i = +n.dataset.atom!, p = spot(i), up = f.atoms[i].at[1] < 300; put(n, held(n, p.x), p.y + (up ? -1 : 1) * (p.r + clear(n.dataset.name)), -50, up ? -100 : 0); }
    for (const t of titles) {
      if (t.dataset.alone) { const p = spot(atom(t.dataset.alone)); put(t, held(t, p.x), p.y + p.r + clear(t.dataset.alone) + 2, -50, 0); }
      else if (t.dataset.nameGroup === "bachelor") { const p = spot(10); put(t, p.x - p.r - 4, p.y, -100, -50); }
      else { const p = spot(15), q = spot(16); put(t, (p.x + q.x) / 2, Math.min(p.y, q.y) - p.r - 2.4 * letters - 18, -50, -100); }
    }
    [hot === one ? "" : hot, one].forEach((id, n) => {
      const el = rings[n], i = id ? atom(id) : -1;
      el.toggleAttribute("data-shown", i >= 0);
      if (i < 0) return;
      const p = spot(i); el.style.inlineSize = el.style.blockSize = `${(2 * p.r + (n ? 26 : 16)).toFixed(1)}px`; put(el, p.x, p.y, -50, -50);
    });
  };
  const paint = () => {
    study.toggleAttribute("data-one", !!one); steps.hidden = !one || !study.dataset.mode;
    groups.forEach((g) => g.toggleAttribute("data-on", !one && g.dataset.group === at));
    courses.forEach((c) => c.toggleAttribute("data-hot", c.id === hot));
    [...names, ...titles].forEach((n) => { const id = n.dataset.name ?? n.dataset.alone; n.toggleAttribute("data-on", !!id && id === one); n.toggleAttribute("data-hot", !!id && id === hot); });
    pour(); place();
  };
  /** A row and its flask light up together. */
  const heat = (id = "") => { if (id === hot) return; hot = id; if (id) at = ""; paint(); if (id && id !== one) m?.light([atom(id)], root[course(id)!.dataset.course!]); };
  /** Shows one programme, or with nothing all of them. `focus` takes the keyboard there. */
  const choose = (id = "", focus = false) => {
    const c = course(id || one);
    one = id; at = hot = "";
    courses.forEach((d) => { if (d.open !== (d.id === one)) d.open = d.id === one; });
    paint();
    if (id && c) m?.light([atom(id)], root[c.dataset.course!]);
    if (focus && c) $("summary", c)!.focus({ preventScroll: true });
    if (study.getBoundingClientRect().top < -40) study.scrollIntoView({ behavior: calm.matches ? "instant" : "smooth" });
  };
  /** Points out a group: its flasks stay lit, and light runs to all of them. */
  const point = (g: string) => { choose(); at = g; paint(); m?.light(of(g).map((c) => +c.dataset.atom!), root[g]); };

  /** The explorer's layout. It is set at once, long before anyone is here, so that nothing further down the page moves later. */
  const lay = () => {
    if (!room.matches) { delete study.dataset.mode; steps.hidden = true; m?.run(false); return; }
    study.dataset.mode = m ? "live" : "still"; one = courses.find((c) => c.open)?.id ?? "";
    courses.forEach((c) => { if (c.id !== one) c.open = false; }); // there is room for one; in the list below it any number may be open
    letters = parseFloat(getComputedStyle(names[0]).fontSize); paint();
  };
  let reached = false;
  const start = async () => {
    reached = true;
    if (!room.matches || m || calm.matches || !canDraw()) return;
    try {
      const [{ molecule }, faces] = await Promise.all([import("./molecule"), picture(stage.dataset.photos!)]);
      if (!room.matches || m) return;
      const old = $<HTMLCanvasElement>("canvas", study)!, canvas = old.cloneNode() as HTMLCanvasElement; old.replaceWith(canvas);
      const end = () => { if (m !== mine) return; sized.disconnect(); seen.disconnect(); mine.dispose(); m = undefined; delete study.dataset.faces; lay(); };
      const mine = molecule(canvas, faces, f, { slow: () => { drawable = false; end(); } });
      m = mine;
      const fit = () => { const c = canvas.getBoundingClientRect(), s = stage.getBoundingClientRect(); m?.put({ x: s.left - c.left, y: s.top - c.top, width: s.width }); };
      m.each(place); fit(); pour();
      const sized = new ResizeObserver(fit); sized.observe(canvas); sized.observe(stage);
      const seen = watch(canvas, () => m);
      canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); end(); });
      requestAnimationFrame(() => { if (m === mine && study.dataset.mode) { study.dataset.mode = "live"; study.dataset.faces = ""; } });
    } catch (e) { m = undefined; lay(); if (import.meta.env.DEV) console.warn("programmes", e); }
  };
  lay();
  near(study, "120% 0px", start);
  room.addEventListener("change", () => { lay(); if (reached) void start(); });
  addEventListener("resize", () => { if (!study.dataset.mode) return; letters = parseFloat(getComputedStyle(names[0]).fontSize); if (!m) place(); }, { passive: true });

  const lit = (el: HTMLElement, id: string) => {
    el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && study.dataset.mode) heat(id); }); el.addEventListener("pointerleave", () => heat());
    el.addEventListener("focus", () => { if (study.dataset.mode && el.matches(":focus-visible")) heat(id); }); el.addEventListener("blur", () => heat());
  };
  courses.forEach((c) => {
    const head = $("summary", c)!;
    lit(head, c.id);
    // In one go with the rest, not a moment after it has opened; what opens otherwise, such as by a search in the page, is followed.
    head.addEventListener("click", (e) => { if (!study.dataset.mode) return; e.preventDefault(); choose(one === c.id ? "" : c.id); });
    c.addEventListener("toggle", () => { if (!study.dataset.mode) return; if (c.open && one !== c.id) choose(c.id); else if (!c.open && one === c.id) choose(); });
  });
  names.forEach((n) => { lit(n, n.dataset.name!); n.addEventListener("click", () => choose(n.dataset.name!, true)); });
  titles.forEach((t) => { if (t.dataset.alone) lit(t, t.dataset.alone); t.addEventListener("click", () => (t.dataset.alone ? choose(t.dataset.alone, true) : point(t.dataset.nameGroup!))); });
  all<HTMLButtonElement>("[data-go]", steps).forEach((b) => b.addEventListener("click", () => { choose(courses[(courses.findIndex((c) => c.id === one) + +b.dataset.go! + courses.length) % courses.length].id); $("[data-study-said]", study)!.textContent = $(".course-name", course(one)!)!.textContent; }));
  study.addEventListener("keydown", (e) => { if (e.key === "Escape" && one && study.dataset.mode) choose("", true); });
  /* The flasks themselves can be pointed at and chosen; beside them, one goes back to the whole. */
  const under = (e: MouseEvent) => {
    if (!study.dataset.mode || (e.target as Element).closest(".study-list, .study-top, button")) return;
    const r = $("canvas", study)!.getBoundingClientRect(), s = stage.getBoundingClientRect(), k = s.width / f.frame[0];
    // In the picture they lie where they rest.
    const i = m ? m.over(e.clientX - r.left, e.clientY - r.top) : rest.findIndex((a) => !!a.id && Math.hypot(e.clientX - s.left - a.x * k, e.clientY - s.top - a.y * k) < a.size * k);
    return { i, id: courses.find((c) => +c.dataset.atom! === i)?.id ?? "", x: ((e.clientX - r.left) / r.width) * 2 - 1, y: ((e.clientY - r.top) / r.height) * 2 - 1 };
  };
  study.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const p = under(e);
    if (p) { m?.point(p.x, p.y, p.id ? p.i : -1); heat(p.id); }
    study.style.cursor = p?.id && p.id !== one ? "pointer" : p && one && m ? "zoom-out" : "";
  }, { passive: true });
  study.addEventListener("pointerleave", () => { m?.point(0, 0); heat(); });
  // Words that are marked in the index and let go of out here choose nothing.
  let begun: Element | null = null;
  study.addEventListener("pointerdown", (e) => { begun = e.target as Element; });
  study.addEventListener("click", (e) => { const p = begun?.closest(".study-list, .study-top") ? undefined : under(e); if (p?.id && p.id !== one) choose(p.id, true); else if (p && one) choose(); });

  /** A level chosen in the hero, or a link to one programme, opens it here. */
  const follow = (e?: Event) => {
    const id = location.hash.slice(1), el = id ? document.getElementById(id) : null;
    if (!el || !study.contains(el) || !el.matches("[data-group], [data-course]")) return;
    const its = el.matches("[data-group]") ? of(id) : [el as HTMLDetailsElement], single = its.length === 1;
    if (study.dataset.mode) { study.scrollIntoView({ behavior: "instant" }); if (single) choose(its[0].id, !!e); else point(id); return; }
    if (single) its[0].open = true;
    el.scrollIntoView({ behavior: "instant" });
    if (e) $(el.matches("details") ? "summary" : "h3", el)?.focus({ preventScroll: true });
  };
  addEventListener("hashchange", follow);
  // The same link a second time does not change the address, but is meant all the same.
  document.addEventListener("click", (e) => { const to = (e.target as Element).closest("a")?.getAttribute("href"); if (to && to === location.hash) setTimeout(() => follow(e)); });
  if (location.hash) follow();
}

/* 7. How students learn: the page's own scroll lets the liquid down the tube, and a step that it reaches has its photograph drawn over the last. */
const learn = $("[data-learn]");
if (learn) {
  const steps = all("[data-learn-step]", learn), balls = steps.map((s) => $("b", s)!), views = all("[data-learn-view]", learn), roomy = matchMedia("(min-width: 64rem) and (min-height: 36rem)");
  let frame = 0, now = -1;
  const paint = () => {
    frame = 0;
    if (!learn.hasAttribute("data-live")) return;
    const line = innerHeight * 0.6, tops = balls.map((b) => { const r = b.getBoundingClientRect(); return r.top + r.height / 2; }), i = Math.max(0, tops.findLastIndex((t) => t <= line));
    steps.forEach((s, n) => { if (n + 1 < steps.length) s.style.setProperty("--f", clamp((line - tops[n]) / (tops[n + 1] - tops[n])).toFixed(3)); });
    if (i === now) return;
    now = i;
    steps.forEach((s, n) => { s.toggleAttribute("data-done", n < i); s.toggleAttribute("data-now", n === i); });
    views.forEach((v, n) => v.toggleAttribute("data-on", n <= i));
  };
  const ask = () => { frame ||= requestAnimationFrame(paint); };
  const lay = () => { learn.toggleAttribute("data-live", roomy.matches && !calm.matches); if (learn.hasAttribute("data-live")) fetchAll(learn); paint(); };
  lay();
  roomy.addEventListener("change", lay); calm.addEventListener("change", lay);
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask, { passive: true });
  addEventListener("beforeprint", () => learn.removeAttribute("data-live")); addEventListener("afterprint", lay); // on paper each photograph stands with its step
}

/* The laboratories: one department out at a time, its photograph drawn over the last one, and a mouse for a loupe. */
const labs = $("[data-labs]");
if (labs) {
  const box = $("[data-labs-all]", labs)!, items = all("[data-lab]", labs), roomy = matchMedia("(min-width: 64rem) and (min-height: 34rem)"), loupe = document.createElement("i"), ZOOM = 1.9;
  loupe.className = "labs-loupe"; loupe.setAttribute("aria-hidden", "true");
  fetchAll(box);
  let shown: HTMLElement | undefined, open: HTMLElement | undefined, which = 0, since = 0;
  const take = (d: HTMLElement, n = 0) => {
    open = d; which = n; since = performance.now();
    items.forEach((o) => { o.toggleAttribute("data-open", o === d); $("h4 button", o)?.setAttribute("aria-expanded", String(o === d)); });
    all("[data-lab-show]", d).forEach((b, i) => b.setAttribute("aria-pressed", String(i === n)));
    const next = all("[data-lab-photo]", d)[n];
    if (!next || next === shown) return;
    all("[data-was]", labs).forEach((o) => o.removeAttribute("data-was"));
    if (shown) { shown.removeAttribute("data-on"); shown.setAttribute("data-was", ""); labs.dataset.moved = ""; }
    next.setAttribute("data-on", ""); shown = next;
    next.addEventListener("animationend", () => all("[data-was]", labs).forEach((o) => o.removeAttribute("data-was")), { once: true }); // covered by now
    delete loupe.dataset.shown;
  };
  /** Where there is room for the large photograph the names become buttons; on a phone everything is in sight already. */
  const lay = () => {
    const live = roomy.matches;
    if (live === labs.hasAttribute("data-live")) return;
    labs.toggleAttribute("data-live", live);
    items.forEach((d, i) => {
      const name = $("[data-lab-name]", d)!, thumbs = $("[data-lab-thumbs]", d);
      if (live) { const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-controls", `lab-${i}`); b.append(...name.childNodes); b.addEventListener("click", () => take(d)); name.append(b); }
      else { const b = $("button", name); if (b) name.replaceChildren(...b.childNodes); }
      if (thumbs) thumbs.hidden = !live;
    });
    if (live) { box.append(loupe); box.scrollLeft = 0; take(items.find((d) => d.hasAttribute("data-open")) ?? items[0]); } else loupe.remove();
  };
  lay(); roomy.addEventListener("change", lay);
  items.forEach((d) => all("[data-lab-show]", d).forEach((b, i) => b.addEventListener("click", () => take(d, i))));
  /** The photographs of the department take turns, but not under the loupe. */
  setInterval(() => {
    if (calm.matches || !open || !labs.hasAttribute("data-live") || performance.now() - since < TURN || "shown" in loupe.dataset || !seenNow(box)) return;
    const own = all("[data-lab-photo]", open), next = (which + 1) % own.length, img = $<HTMLImageElement>("img", own[next]);
    if (own.length > 1 && img?.complete && img.naturalWidth) take(open, next);
  }, 300);
  /** Large copies that have arrived. */
  const ready = new Map<string, boolean>();
  box.addEventListener("pointermove", (e) => {
    const p = e.pointerType === "mouse" && labs.hasAttribute("data-live") ? (e.target as Element).closest<HTMLElement>("[data-lab-photo][data-on]") : null, img = p && $<HTMLImageElement>("img", p), large = p?.dataset.large;
    if (large && !ready.has(large)) { ready.set(large, false); picture(large).then(() => ready.set(large, true), () => {}); }
    const r = img?.getBoundingClientRect(), x = e.clientX - (r?.left ?? 0), y = e.clientY - (r?.top ?? 0);
    if (!img?.naturalWidth || !r || !large || !ready.get(large) || x < 0 || y < 0 || x > r.width || y > r.height) { delete loupe.dataset.shown; return; }
    // The photograph is cut to its frame: where its own corner lies, and how large all of it is.
    const cover = Math.max(r.width / img.naturalWidth, r.height / img.naturalHeight), w = img.naturalWidth * cover, h = img.naturalHeight * cover, [px, py] = getComputedStyle(img).objectPosition.split(" ").map((v) => parseFloat(v) / 100);
    const b = box.getBoundingClientRect(), half = loupe.clientWidth / 2;
    if (loupe.dataset.of !== large) { loupe.dataset.of = large; loupe.style.backgroundImage = `url("${large}")`; }
    loupe.style.backgroundSize = `${(w * ZOOM).toFixed(1)}px ${(h * ZOOM).toFixed(1)}px`;
    loupe.style.backgroundPosition = `${(half - (x - (r.width - w) * px) * ZOOM).toFixed(1)}px ${(half - (y - (r.height - h) * py) * ZOOM).toFixed(1)}px`;
    loupe.style.transform = `translate(${(e.clientX - b.left - loupe.offsetWidth / 2).toFixed(1)}px, ${(e.clientY - b.top - loupe.offsetWidth / 2).toFixed(1)}px)`;
    loupe.dataset.shown = "";
  }, { passive: true });
  box.addEventListener("pointerleave", () => { delete loupe.dataset.shown; });
}

/* 10. Faculty: the row goes by on its own, from right to left, without an end. It waits while someone uses the keyboard in it or has
   just moved it, and never for a pointer. The names of the groups and the arrows go straight to someone. */
const folk = $("[data-folk]");
if (folk) {
  const row = $("[data-folk-row]", folk)!, people = all("li", row), tabs = all<HTMLAnchorElement>("[data-folk-groups] a"), buttons = all<HTMLButtonElement>("[data-folk-go]", folk);
  const moves = !calm.matches, n = people.length;
  // Everyone once more behind the last, for the eye only: when the second round begins, the row is back at the first.
  if (moves) people.forEach((p) => { const c = p.cloneNode(true) as HTMLElement; c.removeAttribute("id"); c.setAttribute("aria-hidden", "true"); all("a", c).forEach((a) => { a.tabIndex = -1; }); row.append(c); });
  fetchAll(row);
  // Over the whole row, because the browser rounds each place: a small error in one would be a jump after all of them.
  const wide = () => (people[n - 1].offsetLeft - people[0].offsetLeft) / (n - 1), shown = () => Math.max(1, Math.floor((row.clientWidth + 4) / wide()));
  let x = 0, last = 0, frame = 0, painted = 0, until = 0, one = 1, inside = false, seen = false;
  const mark = () => {
    painted = 0;
    const g = people[Math.round(row.scrollLeft / one) % n].dataset.folkOf;
    tabs.forEach((a, i) => (String(i) === g ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    if (!moves) { spent(buttons[0], row.scrollLeft < 4); spent(buttons[1], row.scrollLeft > row.scrollWidth - row.clientWidth - 8); }
  };
  const tick = (now: number) => {
    frame = 0;
    const dt = Math.min(64, now - last) / 1000, loop = n * one; last = now;
    if (inside || now < until) x = row.scrollLeft; // moved by hand, perhaps
    else { x += (one / 5.5) * dt; if (x >= loop) x -= loop; row.scrollLeft = x; }
    if (seen) frame = requestAnimationFrame(tick);
  };
  /** Lets whoever moved the row look at it before it goes on. */
  const wait = (ms = 3500) => { until = performance.now() + ms; };
  const go = (i: number) => {
    if (moves) { wait(); if (i < 0) { row.scrollLeft += n * one; i += n; } else if (i >= n && row.scrollLeft >= n * one) { row.scrollLeft -= n * one; i -= n; } }
    row.scrollTo({ left: Math.max(0, i) * one, behavior: calm.matches ? "instant" : "smooth" });
  };
  buttons.forEach((b) => { b.hidden = false; b.addEventListener("click", () => { if (!isSpent(b)) go(Math.round(row.scrollLeft / one) + +b.dataset.folkGo! * shown()); }); });
  tabs.forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); go(people.findIndex((p) => `#${p.id}` === a.hash)); }));
  row.addEventListener("scroll", () => { painted ||= requestAnimationFrame(mark); }, { passive: true });
  new ResizeObserver(() => { one = Math.max(1, wide()); mark(); }).observe(row); one = Math.max(1, wide()); mark();
  if (moves) {
    row.addEventListener("focusin", (e) => { inside = (e.target as Element).matches(":focus-visible"); });
    row.addEventListener("focusout", () => { inside = false; });
    for (const by of ["wheel", "touchstart", "touchmove"] as const) row.addEventListener(by, (e) => { if (!(e instanceof WheelEvent) || Math.abs(e.deltaX) > Math.abs(e.deltaY)) wait(); }, { passive: true });
    new IntersectionObserver((es) => { seen = es.at(-1)!.isIntersecting; if (seen && !frame) { last = performance.now(); x = row.scrollLeft; frame = requestAnimationFrame(tick); } }).observe(row);
  }
}

/* 11. Alumni: a ring keeps the time. It waits only while someone uses the keyboard here. */
const voices = $("[data-voices]");
if (voices) {
  const ring = $("[data-voices-ring]", voices)!, box = $("[data-voices-all]", voices)!, quotes = all("[data-voice]", voices), picks = all<HTMLButtonElement>("[data-voices-pick]", voices), times = all<SVGCircleElement>("[data-voices-time]", voices), bonds = all<SVGPathElement>("[data-voices-bond]", voices);
  /** A few seconds each, a little more for a long one; the very first goes sooner, so that one sees at once that they change. */
  const long = quotes.map((q) => Math.min(7500, 1500 + $("blockquote", q)!.textContent!.trim().split(/\s+/).length * 95));
  let first = 2800;
  let at = 0, t = 0, last = 0, frame = 0, held = calm.matches, inside = false, seen = false;
  const paint = () => ring.style.setProperty("--t", t.toFixed(4));
  const show = (i: number) => {
    const was = at;
    if (i !== at) first = 0;
    at = (i + quotes.length) % quotes.length; t = 0; paint();
    quotes.forEach((q, n) => { q.toggleAttribute("data-on", n === at); q.setAttribute("aria-hidden", String(n !== at)); });
    picks.forEach((p, n) => (n === at ? p.setAttribute("aria-current", "true") : p.removeAttribute("aria-current")));
    times.forEach((s, n) => s.toggleAttribute("data-on", n === at));
    if (at === (was + 1) % quotes.length) bonds[was]?.setAttribute("data-lit", "");
  };
  bonds.forEach((b) => b.addEventListener("animationend", () => b.removeAttribute("data-lit")));
  const going = () => seen && !held && !inside && !document.hidden;
  const tick = (now: number) => { frame = 0; t += Math.min(now - last, 100) / (first || long[at]); last = now; if (t >= 1) show(at + 1); else paint(); wake(); };
  const wake = () => { if (frame || !going()) return; if (performance.now() - last > 150) last = performance.now(); frame = requestAnimationFrame(tick); };
  const holding = () => { speak(); wake(); };
  /** What is chosen is read out; what comes by itself is not. */
  const speak = () => box.setAttribute("aria-live", held || inside ? "polite" : "off");
  voices.dataset.ready = ""; ring.hidden = false;
  show(0); holding();
  all<HTMLButtonElement>("[data-voices-step]", voices).forEach((b) => b.addEventListener("click", () => show(at + +b.dataset.voicesStep!)));
  picks.forEach((p) => p.addEventListener("click", () => show(+p.dataset.voicesPick!)));
  ring.addEventListener("focusin", (e) => { inside = (e.target as Element).matches(":focus-visible"); speak(); }); ring.addEventListener("focusout", () => { inside = false; speak(); wake(); });
  ring.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); show(at + (e.key === "ArrowRight" ? 1 : -1)); } });
  let from: { x: number; y: number } | undefined;
  voices.addEventListener("touchstart", (e) => { from = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }, { passive: true });
  voices.addEventListener("touchend", (e) => { if (!from) return; const dx = e.changedTouches[0].clientX - from.x, dy = e.changedTouches[0].clientY - from.y; from = undefined; if (Math.abs(dx) > 44 && Math.abs(dx) > 1.6 * Math.abs(dy)) show(at + (dx < 0 ? 1 : -1)); }, { passive: true });
  document.addEventListener("visibilitychange", wake);
  new IntersectionObserver((es) => { seen = es.at(-1)!.isIntersecting; wake(); }, { threshold: 0.35 }).observe(box);
  calm.addEventListener("change", () => { if (calm.matches) { held = true; holding(); } });
}

/* 14. The last flask is live, as the first molecule was. */
const closing = $("[data-closing]"), closingScene = $("[data-closing-scene]");
if (closing && closingScene && !calm.matches) near(closing, "80% 0px", async () => {
  if (!canDraw()) return;
  try {
    const { molecule } = await import("./molecule"), roomy = matchMedia("(min-width: 80rem)");
    let stop: (() => void) | undefined;
    const end = () => { stop?.(); delete closing.dataset.live; };
    const start = () => {
      end();
      if (!canDraw()) return;
      const old = $<HTMLCanvasElement>("canvas", closingScene)!, canvas = old.cloneNode() as HTMLCanvasElement, none = document.createElement("canvas"); old.replaceWith(canvas); none.width = none.height = 1;
      const m = molecule(canvas, none, roomy.matches ? forms.close : forms.closeNarrow, { slow: () => { drawable = false; end(); } }), still = $("picture img", closingScene)!;
      const fit = () => { const c = canvas.getBoundingClientRect(), r = still.getBoundingClientRect(); m.put({ x: r.left - c.left, y: r.top - c.top, width: r.width }); };
      fit();
      const sized = new ResizeObserver(fit); sized.observe(canvas);
      const seen = watch(canvas, () => m), on = new AbortController(), opts = { signal: on.signal, passive: true } as const;
      closing.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const r = canvas.getBoundingClientRect(); m.point(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1); }, opts);
      closing.addEventListener("pointerleave", () => m.point(0, 0), opts);
      canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); end(); }, { signal: on.signal });
      stop = () => { on.abort(); sized.disconnect(); seen.disconnect(); m.dispose(); stop = undefined; };
      requestAnimationFrame(() => { if (stop) closing.dataset.live = ""; });
    };
    start();
    roomy.addEventListener("change", start);
  } catch (e) { delete closing.dataset.live; if (import.meta.env.DEV) console.warn("closing", e); }
});

/* Some of the sections have changed their height since the browser went to the place that the address names. */
const named = location.hash ? document.getElementById(location.hash.slice(1)) : null;
if (named && !study?.contains(named) && (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type === "navigate") named.scrollIntoView({ behavior: "instant" });
