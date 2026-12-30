/**
 * What moves on /ayurveda. Three things carry the page: the manuscript in the hero (manuscript.ts), the departments' plate whose chosen part
 * turns to gold, and the stem that grows along the stages of learning. The rest is quiet: two rows that drift, the row of news that goes with
 * the page's scroll, figures that draw themselves once, voices that take turns. All of it is an addition: without this file everything is open.
 */
import { picture, type Sheet } from "./leaf-page";
import type { Manuscript } from "./manuscript";

const root = document.querySelector<HTMLElement>(".ayu")!;
const all = <T extends Element = HTMLElement>(q: string, from: ParentNode = root) => [...from.querySelectorAll<T>(q)];
const one = <T extends Element = HTMLElement>(q: string, from: ParentNode = root) => from.querySelector<T>(q);
const still = matchMedia("(prefers-reduced-motion: reduce)");
const wide = matchMedia("(min-width: 64rem)");
const clamp = (v: number, low: number, high: number) => Math.min(high, Math.max(low, v));

/** Tells whether an element is on the screen, or nearly. */
function seen(el: Element, change: (on: boolean) => void, rootMargin = "0px") {
  new IntersectionObserver((entries) => change(entries.at(-1)!.isIntersecting), { rootMargin }).observe(el);
}

/** GSAP comes when the first part that needs it is near. */
const motion = () => import("gsap").then((m) => m.gsap);
root.dataset.live = "";

/** Once on the screen, a part plays its entrance and keeps what it has become. What is watched must not itself be clipped, or it counts as unseen. */
{
  const watch = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.setAttribute("data-in", ""); watch.unobserve(e.target); } }, { threshold: 0.1 });
  all("[data-seen], [data-wipe]").forEach((el) => watch.observe(el));
  // A picture that is still covered counts as unseen for the browser too: what is about to be drawn is loaded and unpacked before it is reached.
  all("[data-seen], [data-path]").forEach((el) => seen(el, (v) => { if (v) for (const i of all<HTMLImageElement>("img[loading=lazy]:is(.drawing *, .atlas-whole, .way-leaf)", el)) { i.loading = "eager"; i.decode().catch(() => {}); } }, "1200px"));
}

/* ── The manuscript ────────────────────────────────────────────────── */
const hero = one("[data-hero]");
if (hero) {
  const scene = one("[data-hero-scene]", hero)!, book = one("[data-book]", hero)!, spreads = all("[data-spread]", book), turns = one("[data-turns]", hero)!;
  /** How long a spread lies open, the turning included. The first page turns almost at once, so that nobody scrolls on without seeing that the book turns. */
  const REST = 5000, FIRST = 1200;
  let fresh = true;
  let open = 0, live: Manuscript | undefined, starting = false, given = false, seenNow = true, timer = 0, held = false;

  /** The pages in HTML follow, so that a screen reader has the ones that are open, and take over where there is no 3D. */
  const show = (n: number, dir: 1 | -1) => {
    if (n === open) return;
    book.dataset.dir = dir > 0 ? "on" : "back";
    const was = spreads[open]; spreads.forEach((s) => s.removeAttribute("data-out"));
    fresh = false;
    spreads[n].setAttribute("data-ready", "");
    was.removeAttribute("data-on"); was.setAttribute("data-out", ""); spreads[n].setAttribute("data-on", ""); open = n;
    setTimeout(() => was.removeAttribute("data-out"), 1000);
    wait();
  };
  /** Loads the pictures of two pages and tells when they can be shown; a slow connection holds the page up for no more than four seconds. */
  const ready = (n: number) => {
    spreads[n].setAttribute("data-ready", "");
    return Promise.race([Promise.all(all<HTMLImageElement>("img", spreads[n]).map((p) => { p.loading = "eager"; return p.decode().catch(() => {}); })), new Promise((done) => setTimeout(done, 4000))]);
  };
  let asked = 0;
  const go = async (dir: 1 | -1) => {
    if (live) { live.turn(dir); return; }
    const mine = ++asked, n = (open + dir + spreads.length) % spreads.length;
    await ready(n);
    if (mine !== asked || live) return;
    show(n, dir); ready((n + 1) % spreads.length);
  };
  /** Where the book is not modelled, the next pages come as soon as the first view is complete. */
  const ahead = () => { if (!live && !starting) ready((open + 1) % spreads.length); };
  if (document.readyState === "complete") setTimeout(ahead); else addEventListener("load", () => setTimeout(ahead), { once: true });
  const quiet = () => !seenNow || held || still.matches || document.hidden || !!hero.querySelector(":focus-visible");
  const wait = () => { clearTimeout(timer); if (!quiet()) timer = window.setTimeout(() => go(1), fresh && !starting ? FIRST : REST); };

  const flat = () => { hero.removeAttribute("data-live"); hero.setAttribute("data-flat", ""); };
  const end = () => { live?.dispose(); live = undefined; one("canvas", scene)?.remove(); flat(); };
  async function start() {
    if (live || starting || given || !hero || !wide.matches || still.matches) { if (!live && !starting) flat(); return; }
    starting = true;
    const canvas = document.createElement("canvas"); canvas.setAttribute("aria-hidden", "true"); scene.append(canvas);
    try {
      const d = hero.dataset, sheets = JSON.parse(d.sheets!) as Sheet[], pictures = Promise.all([d.corner!, d.paper!, d.foliage!, d.herbarium!, ...sheets.flatMap((s) => [s.photo.src, s.art.src])].map(picture));
      pictures.catch(() => {});
      const { manuscript } = await import("./manuscript");
      let last = 0;
      live = await manuscript(canvas, sheets, pictures, {
        turned: (n) => { const dir = (n - last + spreads.length) % spreads.length === 1 ? 1 : -1; last = n; show(n, dir); },
        // Too slow for this machine, or the graphics were taken away: the pages in HTML go on.
        slow: () => { given = true; end(); },
      });
      if (!wide.matches || still.matches) { starting = false; end(); wait(); return; }
      open = 0; spreads.forEach((s, i) => { s.toggleAttribute("data-on", i === 0); s.removeAttribute("data-out"); });
      hero.removeAttribute("data-flat"); hero.setAttribute("data-live", "");
      live.run(seenNow && !document.hidden); fresh = true;
    } catch { given = true; end(); }
    starting = false; wait();
  }
  start();
  const again = () => { if (wide.matches && !still.matches) start(); else if (live) end(); else flat(); wait(); };
  wide.addEventListener("change", again); still.addEventListener("change", again);
  new ResizeObserver(() => live?.fit()).observe(scene);
  seen(hero, (v) => { seenNow = v; live?.run(v && !document.hidden); wait(); });
  document.addEventListener("visibilitychange", () => { live?.run(seenNow && !document.hidden); wait(); });
  addEventListener("scroll", () => live?.leave(clamp(scrollY / hero.offsetHeight, 0, 1)), { passive: true });

  turns.hidden = false;
  all<HTMLButtonElement>("[data-turn]", turns).forEach((b) => b.addEventListener("click", () => { go(Number(b.dataset.turn) as 1 | -1); wait(); }));
  hero.addEventListener("focusin", wait); hero.addEventListener("focusout", () => setTimeout(wait));

  /* The pointer moves the point of view; a page can be taken by hand, or turned with a click. */
  hero.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse" || !live) return; const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; live.point((x / r.width) * 2 - 1, (y / r.height) * 2 - 1); scene.style.cursor = live.page(x, y) ? "pointer" : ""; });
  hero.addEventListener("pointerleave", () => live?.point(0, 0));
  let from: { x: number; y: number; side: 1 | -1; took: boolean } | undefined;
  scene.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    const r = scene.getBoundingClientRect(), b = book.getBoundingClientRect(), side = live ? live.page(e.clientX - r.left, e.clientY - r.top) : e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom ? 0 : e.clientX > b.left + b.width / 2 ? 1 : -1;
    if (!side || live?.busy) return;
    from = { x: e.clientX, y: e.clientY, side, took: false }; held = true; wait();
  });
  addEventListener("pointermove", (e) => {
    if (!from || !live) return;
    const dx = e.clientX - from.x;
    if (!from.took && Math.abs(dx) > 7 && Math.sign(dx) === -from.side) { from.took = !!live.grab(from.side); }
    if (from.took) live.drag(dx);
  });
  const release = (e: PointerEvent, off = false) => {
    if (!from) return;
    const f = from, dx = e.clientX - f.x, dy = e.clientY - f.y; from = undefined; held = false;
    if (f.took) live?.drop(off ? false : undefined);
    else if (!off && live && Math.hypot(dx, dy) < 7) live.turn(f.side);
    else if (!off && !live && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    wait();
  };
  addEventListener("pointerup", (e) => release(e)); addEventListener("pointercancel", (e) => release(e, true));
  wait();
}

/* ── Plates in the grounds ─────────────────────────────────────────── */
/** They lag a little behind the page. */
{
  const near = new Set<HTMLElement>();
  const move = () => { if (still.matches) return; for (const el of near) { const r = el.parentElement!.getBoundingClientRect(); el.style.setProperty("--p", clamp((r.top + r.height / 2 - innerHeight / 2) / innerHeight, -1.5, 1.5).toFixed(3)); } };
  all("[data-ground]").forEach((el) => seen(el.parentElement!, (v) => { el.toggleAttribute("data-near", v); if (v) near.add(el); else near.delete(el); move(); }, "900px"));
  addEventListener("scroll", move, { passive: true });
}

/* ── More about the faculty ────────────────────────────────────────── */
all<HTMLButtonElement>("[data-more]").forEach((b) => {
  const body = document.getElementById(b.dataset.more!)!;
  b.hidden = false;
  b.addEventListener("click", () => { const on = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", String(on)); body.toggleAttribute("data-open", on); });
});

/* ── Rows that drift ───────────────────────────────────────────────── */
/**
 * The row is an ordinary scroller that is moved on a little with every frame, so a finger, a wheel or the keyboard can take
 * over at any point. The pointer resting on it stops a row of people; rows of logos (`data-steady`) go on. A negative speed goes the other way. Whole pixels are scrolled, the fraction is a transform: that keeps slow movement smooth.
 */
function drift(box: HTMLElement) {
  const run = one(".drift-run", box)!, first = run.firstElementChild as HTMLElement, speed = Number(box.dataset.drift), steady = box.dataset.steady !== undefined;
  let x = 0, round = 0, held = false, on = false, last = 0, frame = 0, release = 0;

  const fill = () => {
    round = first.getBoundingClientRect().width;
    if (!round) return;
    const copies = Math.ceil(box.clientWidth / round);
    while (run.children.length > copies + 1) run.lastElementChild!.remove();
    while (run.children.length < copies + 1) {
      const copy = first.cloneNode(true) as HTMLElement;
      copy.setAttribute("aria-hidden", "true");
      // A copy can be clicked like the row itself, but the keyboard and a screen reader meet everyone once.
      copy.querySelectorAll("a").forEach((a) => (a.tabIndex = -1));
      run.append(copy);
    }
  };
  const step = (now: number) => {
    const by = Math.min(64, now - last) / 1000;
    last = now;
    x += speed * by;
    if (x >= round) x -= round; else if (x < 0) x += round;
    const whole = Math.floor(x);
    box.scrollLeft = whole;
    run.style.transform = `translate3d(${whole - x}px, 0, 0)`;
    frame = requestAnimationFrame(step);
  };
  const update = () => {
    const go = on && !held && !still.matches && round > 0;
    if (go && !frame) { x = box.scrollLeft % round; last = performance.now(); frame = requestAnimationFrame(step); }
    if (!go && frame) { cancelAnimationFrame(frame); frame = 0; }
  };
  const hold = () => { clearTimeout(release); held = true; update(); };
  const letGo = (after = 0) => { clearTimeout(release); release = window.setTimeout(() => { if (!steady && box.matches(":hover") && matchMedia("(hover: hover)").matches || box.querySelector(":focus-visible") || box.matches(":focus-visible")) return; held = false; update(); }, after); };

  const start = () => { if (still.matches) { while (run.children.length > 1) run.lastElementChild!.remove(); run.style.transform = ""; } else fill(); update(); };
  if (steady) box.addEventListener("wheel", (e) => { if (frame && Math.abs(e.deltaX) > Math.abs(e.deltaY)) x = (((x + e.deltaX) % round) + round) % round; }, { passive: true });
  else {
    box.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hold(); });
    box.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") letGo(60); });
  }
  box.addEventListener("focusin", () => { if (box.matches(":focus-visible") || box.querySelector(":focus-visible")) hold(); });
  box.addEventListener("focusout", () => letGo(60));
  box.addEventListener("touchstart", hold, { passive: true });
  for (const end of ["touchend", "touchcancel"]) box.addEventListener(end, () => letGo(2500), { passive: true });
  new ResizeObserver(start).observe(box);
  still.addEventListener("change", start);
  seen(box, (v) => { on = v; update(); }, "80px");
}
all("[data-drift]").forEach(drift);

/* ── News and student life ─────────────────────────────────────────── */
/** On a wide screen the section stays put for a while and the page's scroll moves the row; its own sideways scroll goes on working. */
function life(section: HTMLElement) {
  const pin = one("[data-life-pin]", section)!, row = one("[data-life-row]", section)!;
  const FACTOR = 2.2, CARDS = 9, photos = all<HTMLElement>(".shot img", row);
  let travel = 0, before = 0, x = 0, goal = 0, frame = 0;
  const pitch = () => { const [a, b] = all<HTMLElement>("li", row); return b.offsetLeft - a.offsetLeft; };
  const progress = () => clamp(parseFloat(getComputedStyle(pin).top) - section.getBoundingClientRect().top, 0, travel);
  const fit = () => {
    section.toggleAttribute("data-pinned", wide.matches && !still.matches);
    const top = parseFloat(getComputedStyle(pin).top) || 0;
    if (section.hasAttribute("data-pinned") && pin.offsetHeight + top > innerHeight) section.removeAttribute("data-pinned");
    travel = section.hasAttribute("data-pinned") ? Math.round((pitch() * CARDS) / FACTOR) : 0;
    section.style.blockSize = travel ? `${pin.offsetHeight + travel}px` : "";
    before = travel ? progress() : 0;
  };
  const move = () => {
    if (!travel) return;
    const now = progress(), by = now - before;
    before = now;
    if (!by) return;
    if (!frame) goal = x = row.scrollLeft; // it may have been moved by hand since
    goal = clamp(goal + by * FACTOR, 0, row.scrollWidth - row.clientWidth);
    frame ||= requestAnimationFrame(glide);
  };
  /** The row runs after the page and comes softly to rest. */
  const glide = () => { x += (goal - x) * 0.16; if (Math.abs(goal - x) < 0.6) x = goal; row.scrollLeft = x; frame = x === goal ? 0 : requestAnimationFrame(glide); };
  const stop = () => { cancelAnimationFrame(frame); frame = 0; };
  for (const e of ["touchstart", "pointerdown", "keydown"]) row.addEventListener(e, stop, { passive: true });
  row.addEventListener("wheel", (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) stop(); }, { passive: true });
  /** The photograph in the middle is seen from a little further away than those that come and go. */
  const breathe = () => { if (still.matches) return; const half = innerWidth / 2; for (const p of photos) { const r = p.parentElement!.getBoundingClientRect(); if (r.right < -200 || r.left > innerWidth + 200) continue; p.style.setProperty("--k", (1 + 0.09 * Math.min(1, Math.abs(r.left + r.width / 2 - half) / half)).toFixed(4)); } };
  const buttons = all<HTMLButtonElement>("[data-life-go]", section);
  const ends = () => { const max = row.scrollWidth - row.clientWidth; for (const b of buttons) b.toggleAttribute("data-end", b.dataset.lifeGo === "-1" ? row.scrollLeft < 4 : row.scrollLeft > max - 4); };
  for (const b of buttons) {
    b.hidden = false;
    b.addEventListener("click", () => { stop(); row.scrollBy({ left: Number(b.dataset.lifeGo) * pitch() * (wide.matches ? 3 : 1), behavior: still.matches ? "auto" : "smooth" }); });
  }
  /** It goes on by itself, a photograph at a time and from the last back to the first, unless the reader is busy with it or the page is moving. */
  let shown = false, rested = 0;
  const busy = () => { rested = performance.now(); };
  seen(row, (v) => { shown = v; });
  addEventListener("scroll", busy, { passive: true });
  for (const e of ["touchstart", "touchmove", "pointerdown", "wheel", "keydown"]) section.addEventListener(e, busy, { passive: true });
  setInterval(() => {
    if (!shown || still.matches || document.hidden || frame || performance.now() - rested < 2500 || document.querySelector("dialog[open]") || section.querySelector(":focus-visible") || (matchMedia("(hover: hover)").matches && row.matches(":hover"))) return;
    if (row.scrollLeft > row.scrollWidth - row.clientWidth - 4) row.scrollTo({ left: 0, behavior: "smooth" }); else row.scrollBy({ left: pitch(), behavior: "smooth" });
  }, 3200);
  one("[data-albums]", section)!.hidden = false;
  addEventListener("scroll", move, { passive: true });
  row.addEventListener("scroll", () => { ends(); breathe(); }, { passive: true });
  addEventListener("resize", fit);
  still.addEventListener("change", fit);
  document.fonts?.ready.then(fit);
  fit(); ends(); breathe();
}
all("[data-life]").forEach(life);

/* ── The window with a whole report ────────────────────────────────── */
const sheet = one<HTMLDialogElement>("[data-sheet]"), sheetBody = one("[data-sheet-body]");
if (sheet && sheetBody) {
  root.addEventListener("click", (e) => {
    const opener = (e.target as Element).closest<HTMLElement>("[data-open]");
    // With a modifier key the link opens the page itself in a tab of its own, as any link does.
    if (!opener || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const kept = opener.parentElement!.querySelector("template");
    if (!kept) return;
    e.preventDefault();
    sheetBody.replaceChildren(kept.content.cloneNode(true));
    sheet.setAttribute("aria-label", sheetBody.querySelector("h3")?.textContent ?? "");
    sheet.showModal();
    sheet.scrollTop = 0;
  });
  one("[data-sheet-close]", sheet)!.addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });
  sheet.addEventListener("close", () => sheetBody.replaceChildren());
}

/* ── Departments ───────────────────────────────────────────────────── */
all("[data-atlas]").forEach((atlas) => {
  const names = all<HTMLButtonElement>("[data-dept]", atlas), gold = all("[data-gold]", atlas), lines = all<SVGGElement>("[data-bough]", atlas), items = names.map((b) => b.parentElement!);
  let chosen = 0, gsap: Awaited<ReturnType<typeof motion>> | undefined, playing: { kill(): void; progress(v: number): unknown } | undefined;
  /** Loads one department's photograph and gold part, and tells when both can be shown without a hitch; a slow connection holds nobody up for more than four seconds. */
  const load = (n: number) => {
    const pictures = [...all<HTMLImageElement>(".facing img", items[n]), gold[n] as HTMLImageElement];
    for (const el of [items[n], gold[n]]) el.setAttribute("data-ready", "");
    return Promise.race([Promise.all(pictures.map((p) => { p.loading = "eager"; return p.decode().catch(() => {}); })), new Promise((done) => setTimeout(done, 4000))]);
  };
  const after = () => (chosen + 1) % names.length;
  seen(atlas, (v) => { if (v) { motion().then((g) => (gsap = g)); load(chosen); load(after()); } }, "1200px");
  /** The facing page: the new photograph is drawn over the old one from the side of the plant, and the words follow. */
  const open = (now: HTMLElement, was?: HTMLElement) => {
    playing?.progress(1); playing?.kill(); items.forEach((i) => i.removeAttribute("data-was"));
    if (!gsap || still.matches) return;
    const page = one(".facing", now)!, figure = one("[data-reveal]", page)!, image = one("img", figure)!, words = [...one(".facing-text", page)!.children];
    was?.setAttribute("data-was", "");
    playing = gsap.timeline({ onComplete: () => was?.removeAttribute("data-was") })
      .fromTo(figure, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.85, ease: "power3.inOut", clearProps: "clipPath" }, 0)
      .fromTo(image, { transform: "scale(1.14)" }, { transform: "scale(1)", duration: 1.2, ease: "power3.out", clearProps: "transform" }, 0.1)
      .fromTo(words, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.07, ease: "power2.out", clearProps: "opacity,transform" }, 0.42);
  };
  const choose = (n: number) => {
    if (n === chosen) return;
    const was = items[chosen]; chosen = n;
    if (!items[n].hasAttribute("data-ready")) { load(n); void gold[n].offsetWidth; }
    // The one after it comes when this one has finished moving.
    setTimeout(() => load(after()), 1400);
    names.forEach((x, i) => { const on = i === n; x.setAttribute("aria-expanded", String(on)); for (const el of [items[i], gold[i], lines[i]]) el?.toggleAttribute("data-on", on); });
    open(items[n], was);
  };
  /** They take turns by themselves, the first change soon after the plate comes into view; who is reading a page, has opened more of it or is at the keyboard keeps it. */
  const EACH = 3200, FIRST = 1100, READING = 12000;
  let on = false, timer = 0, turn = 0;
  const held = () => !on || still.matches || document.hidden || !!atlas.querySelector(":focus-visible") || !!one("details[open]", items[chosen]) || (matchMedia("(hover: hover)").matches && !!atlas.querySelector(".facing:hover"));
  const stop = () => { clearTimeout(timer); turn++; };
  const wait = (ms = EACH) => {
    stop();
    const mine = turn;
    timer = window.setTimeout(async () => {
      if (!held()) { const n = after(); await load(n); if (mine !== turn) return; if (!held()) choose(n); }
      if (on) wait();
    }, ms);
  };
  seen(atlas, (v) => { on = v; if (v) wait(FIRST); else stop(); }, "-25% 0px");
  names.forEach((b, i) => {
    b.addEventListener("click", () => { choose(i); wait(READING); });
    b.addEventListener("pointerenter", () => { load(i); lines[i]?.toggleAttribute("data-near", true); }); b.addEventListener("pointerleave", () => lines[i]?.toggleAttribute("data-near", false));
  });
  lines.forEach((g, i) => {
    g.addEventListener("click", () => { choose(i); wait(READING); });
    g.addEventListener("pointerenter", () => { load(i); g.toggleAttribute("data-near", true); names[i].toggleAttribute("data-near", true); });
    g.addEventListener("pointerleave", () => { g.toggleAttribute("data-near", false); names[i].toggleAttribute("data-near", false); });
  });
});

/* ── The path of learning ──────────────────────────────────────────── */
all("[data-path]").forEach((path) => {
  const leaves = all("[data-leaf]", path), photos = all("[data-hang]", path), scenes = all("[data-scene]", path), ground = path.closest("section")!, state = { grown: 0 };
  /** How far down the path each photograph hangs, as a part of its length. */
  let hangs: number[] = [];
  let gsap: Awaited<ReturnType<typeof motion>> | undefined, on = false;
  const stem = one(".path-stem", path)!;
  /** On a wide screen only the stem is told how far it has grown: said to the whole path, everything in it would be styled anew in every frame. */
  const draw = () => { (wide.matches ? stem : path).style.setProperty("--grown", state.grown.toFixed(4)); for (const l of leaves) l.toggleAttribute("data-out", state.grown >= Number(l.dataset.leaf) - 0.004); photos.forEach((p, i) => { if (state.grown >= hangs[i] - 0.004) p.setAttribute("data-hung", ""); }); };
  const grow = () => {
    const box = path.getBoundingClientRect(), to = still.matches ? 1 : clamp((innerHeight * 0.88 - box.top) / box.height, 0, 1);
    hangs = photos.map((p) => clamp((p.getBoundingClientRect().top - box.top) / box.height, 0, 1));
    let at = 0; scenes.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.55) at = i; }); ground.dataset.env = String(at);
    // It grows after the page, not with it: a living thing takes its time.
    if (gsap && !still.matches) gsap.to(state, { grown: to, duration: 0.9, ease: "power2.out", overwrite: true, onUpdate: draw }); else { state.grown = to; draw(); }
  };
  path.dataset.live = "";
  seen(path, (v) => { on = v; if (v && !gsap) motion().then((g) => { gsap = g; }); grow(); }, "300px");
  addEventListener("scroll", () => { if (on) grow(); }, { passive: true });
  addEventListener("resize", grow);
  still.addEventListener("change", grow);
});

/* ── Alumni ────────────────────────────────────────────────────────── */
all("[data-voices]").forEach((box) => {
  const voices = all("figure", box);
  if (voices.length < 2) return;
  let now = 0, on = false, timer = 0, from = 0;
  /** Five seconds, or as long as the words take to read. */
  const time = () => Math.max(5000, voices[now].textContent!.trim().split(/\s+/).length * 260);
  const held = () => !on || still.matches || document.hidden || box.matches(":focus-visible") || (matchMedia("(hover: hover)").matches && box.matches(":hover"));
  const wait = () => { clearTimeout(timer); if (!held()) timer = window.setTimeout(() => show(now + 1), time()); };
  const show = (n: number) => { voices.forEach((v) => v.removeAttribute("data-was")); voices[now].removeAttribute("data-on"); voices[now].setAttribute("data-was", ""); now = (n + voices.length) % voices.length; voices[now].removeAttribute("data-was"); voices[now].setAttribute("data-on", ""); wait(); };
  box.tabIndex = 0;
  for (const e of ["pointerenter", "pointerleave", "focus", "blur"]) box.addEventListener(e, () => setTimeout(wait));
  box.addEventListener("keydown", (e) => { const by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (by && !still.matches) { e.preventDefault(); show(now + by); } });
  box.addEventListener("touchstart", (e) => { from = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => { const by = e.changedTouches[0].clientX - from; if (Math.abs(by) > 48 && !still.matches) show(now + (by < 0 ? 1 : -1)); }, { passive: true });
  document.addEventListener("visibilitychange", wait);
  still.addEventListener("change", wait);
  seen(box, (v) => { on = v; wait(); });
});
