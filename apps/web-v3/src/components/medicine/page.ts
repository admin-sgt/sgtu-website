/**
 * What moves on /medicine: the heart in the hero with its trace and arteries, the figure whose organs light up, and the sound that
 * travels along the stethoscope past the stages of training. Around them: logos, the films on their viewing box, the way to a programme, the staff cards.
 * What can go on by itself does, and stops while a reader is busy with it. A pointer that merely lies on a moving
 * part does not stop it; the keyboard does, and so does the wish for less movement. All of it is an addition: without this file everything is open.
 */
import { BEAT, TRACE, traceY } from "./beat";
import type { Heart } from "./heart";

const root = document.querySelector<HTMLElement>(".med")!;
const all = <T extends Element = HTMLElement>(q: string, from: ParentNode = root) => [...from.querySelectorAll<T>(q)];
const one = <T extends Element = HTMLElement>(q: string, from: ParentNode = root) => from.querySelector<T>(q);
const still = matchMedia("(prefers-reduced-motion: reduce)");
const wide = matchMedia("(min-width: 64rem)");
const hovers = matchMedia("(hover: hover)");
const clamp = (v: number, low: number, high: number) => Math.min(high, Math.max(low, v));

/** Tells whether an element is on the screen, or nearly. */
function seen(el: Element, change: (on: boolean) => void, rootMargin = "0px") {
  new IntersectionObserver((entries) => change(entries.at(-1)!.isIntersecting), { rootMargin }).observe(el);
}
/** Whether the reader is busy with a part: pointer on it, or the keyboard in it. Then nothing in it moves by itself. */
const busy = (el: Element) => (hovers.matches && el.matches(":hover")) || el.matches(":focus-visible") || !!el.querySelector(":focus-visible");
/** Whether the keyboard is in a part: then it stands still, also where the pointer does not stop it. */
const keyed = (el: Element) => el.matches(":focus-visible") || !!el.querySelector(":focus-visible");
root.dataset.live = "";

/** Once on the screen, a part plays its entrance and keeps what it has become. */
{
  const watch = new IntersectionObserver((entries) => { for (const e of entries) if (e.isIntersecting) { e.target.setAttribute("data-in", ""); watch.unobserve(e.target); } }, { threshold: 0.2 });
  all("[data-seen]").forEach((el) => watch.observe(el));
}

/* ── The hero ──────────────────────────────────────────────────────── */
const hero = one("[data-hero]");
if (hero) {
  const box = one("[data-heart-box]", hero)!, frames = all("[data-frame]", hero);
  const tail = one<SVGLinearGradientElement>("[data-ecg-tail]", hero)!, head = one<SVGGElement>("[data-ecg-head]", hero)!, pulse = one<SVGRadialGradientElement>("[data-pulse]", hero)!;
  const calm = () => still.matches;
  let onScreen = true, live: Heart | undefined, starting = false, given = false, frame = 0, turn = 0, timer = 0;
  const awake = () => onScreen && !document.hidden && !calm();

  /** The trace, and the wave that every beat sends down the arteries to the photographs. The clock is the heart's. */
  const step = (now: number) => {
    const beats = now / 1000 / BEAT, at = (beats % TRACE.beats) * TRACE.wide;
    tail.setAttribute("gradientTransform", `translate(${(at - TRACE.width).toFixed(1)} 0)`);
    head.setAttribute("transform", `translate(${at.toFixed(1)} ${traceY(beats % 1).toFixed(1)})`);
    // The blood leaves when the ventricles have closed, three tenths into the beat.
    pulse.setAttribute("gradientTransform", `translate(20 51) scale(${Math.max(0.01, ((beats % 1) - 0.3) * 145).toFixed(2)}) translate(-20 -51)`);
    frame = requestAnimationFrame(step);
  };
  const move = () => { if (awake()) frame ||= requestAnimationFrame(step); else if (frame) { cancelAnimationFrame(frame); frame = 0; } live?.run(awake()); };

  /** The photographs never rest for long: the first change comes soon, and then one frame after another shows its next one. */
  const wait = (after = 2400) => { clearTimeout(timer); if (awake() && !hero.querySelector(":focus-visible")) timer = window.setTimeout(change, after); };
  const change = () => {
    const f = frames[turn++ % frames.length], photos = [...f.children], now = photos.findIndex((p) => p.hasAttribute("data-on"));
    // One that has not arrived yet cannot be shown.
    const next = photos[(now + 1) % photos.length], there = one<HTMLImageElement>("img", next)!;
    if (there.complete && there.naturalWidth) for (const p of photos) { const on = p === next; p.toggleAttribute("data-on", on); if (on) p.removeAttribute("aria-hidden"); else p.setAttribute("aria-hidden", "true"); }
    wait();
  };

  const end = () => { live?.dispose(); live = undefined; one("canvas", box)?.remove(); box.removeAttribute("data-live"); };
  async function start() {
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (live || starting || given || saving || !wide.matches || calm()) return;
    starting = true;
    const canvas = document.createElement("canvas"); canvas.setAttribute("aria-hidden", "true"); box.append(canvas);
    try {
      const { heart } = await import("./heart");
      // Too slow for this machine, or the graphics were taken away: the still picture stays.
      live = await heart(canvas, hero!.dataset.heart!, () => { given = true; end(); });
      if (given || !wide.matches || calm()) end(); else { box.dataset.live = ""; move(); leave(); }
    } catch { given = true; end(); }
    starting = false;
  }
  const leave = () => live?.leave(clamp(scrollY / hero.offsetHeight, 0, 1));
  const again = () => { if (wide.matches && !calm()) start(); else if (live) end(); move(); wait(); };
  wide.addEventListener("change", again); still.addEventListener("change", again);
  new ResizeObserver(() => live?.fit()).observe(box);
  seen(hero, (v) => { onScreen = v; move(); wait(1500); });
  document.addEventListener("visibilitychange", () => { move(); wait(1500); });
  addEventListener("scroll", () => { if (onScreen) leave(); }, { passive: true });
  hero.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const r = hero.getBoundingClientRect(); live?.point(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1); });
  hero.addEventListener("pointerleave", () => live?.point(0, 0));
  for (const e of ["focusin", "focusout"]) hero.addEventListener(e, () => setTimeout(wait));
  start(); move(); wait(1500);
}

/* ── Drawings in the grounds ───────────────────────────────────────── */
/** They lag a little behind the page. */
{
  const near = new Set<HTMLElement>();
  const move = () => { if (still.matches) return; for (const el of near) { const r = el.parentElement!.getBoundingClientRect(); el.style.setProperty("--p", clamp((r.top + r.height / 2 - innerHeight / 2) / innerHeight, -1.5, 1.5).toFixed(3)); } };
  all("[data-ground]").forEach((el) => seen(el.parentElement!, (v) => { if (v) near.add(el); else near.delete(el); move(); }));
  addEventListener("scroll", move, { passive: true });
}

/* ── The rows of logos ─────────────────────────────────────────────── */
/** Ordinary scrollers that are moved on a little with every frame, so a finger or a wheel can take over at any point. A negative speed runs the other way. */
all("[data-drift]").forEach((box) => {
  const run = one(".drift-run", box)!, first = run.firstElementChild as HTMLElement, speed = Number(box.dataset.drift);
  let x = 0, round = 0, held = false, on = false, last = 0, frame = 0, release = 0;
  const fill = () => {
    round = first.getBoundingClientRect().width; if (!round) return;
    const copies = Math.ceil(box.clientWidth / round);
    while (run.children.length > copies + 1) run.lastElementChild!.remove();
    while (run.children.length < copies + 1) { const copy = first.cloneNode(true) as HTMLElement; copy.setAttribute("aria-hidden", "true"); all("a", copy).forEach((a) => { a.tabIndex = -1; }); run.append(copy); }
  };
  const step = (now: number) => {
    x = (x + (speed * Math.min(64, now - last)) / 1000 + round) % round; last = now;
    const whole = Math.floor(x); box.scrollLeft = whole; run.style.transform = `translate3d(${whole - x}px, 0, 0)`;
    frame = requestAnimationFrame(step);
  };
  const update = () => {
    const go = on && !held && !still.matches && round > 0;
    if (go && !frame) { x = box.scrollLeft % round; last = performance.now(); frame = requestAnimationFrame(step); }
    if (!go && frame) { cancelAnimationFrame(frame); frame = 0; }
  };
  const hold = () => { clearTimeout(release); held = true; update(); }, letGo = (after: number) => { clearTimeout(release); release = window.setTimeout(() => { if (keyed(box)) return; held = false; update(); }, after); };
  const start = () => { if (still.matches) { while (run.children.length > 1) run.lastElementChild!.remove(); run.style.transform = ""; } else fill(); update(); };
  // The pointer does not stop a row; the keyboard and a finger do.
  box.addEventListener("focusin", () => { if (keyed(box)) hold(); }); box.addEventListener("focusout", () => letGo(60));
  box.addEventListener("touchstart", hold, { passive: true });
  for (const e of ["touchend", "touchcancel"]) box.addEventListener(e, () => letGo(2500), { passive: true });
  new ResizeObserver(start).observe(box); still.addEventListener("change", start);
  seen(box, (v) => { on = v; update(); }, "80px");
});

/* ── News and student life ─────────────────────────────────────────── */
/** On a wide screen the section stays put for a while and the page's scroll moves the row; its own sideways scroll goes on working. */
all("[data-life]").forEach((section) => {
  const pin = one("[data-life-pin]", section)!, row = one("[data-life-row]", section)!, FACTOR = 2.2;
  let travel = 0, before = 0, x = 0, goal = 0, frame = 0;
  const cards = all("li", row), pitch = () => cards[1].offsetLeft - cards[0].offsetLeft;
  const progress = () => clamp((parseFloat(getComputedStyle(pin).top) || 0) - section.getBoundingClientRect().top, 0, travel);
  const fit = () => {
    section.toggleAttribute("data-pinned", wide.matches && !still.matches);
    const top = parseFloat(getComputedStyle(pin).top) || 0;
    if (section.hasAttribute("data-pinned") && pin.offsetHeight + top > innerHeight) section.removeAttribute("data-pinned");
    travel = section.hasAttribute("data-pinned") ? Math.round((row.scrollWidth - row.clientWidth) / FACTOR) : 0;
    section.style.blockSize = travel ? `${pin.offsetHeight + travel}px` : "";
    before = travel ? progress() : 0;
  };
  /** The row runs after the page and comes softly to rest. */
  const glide = () => { x += (goal - x) * 0.16; if (Math.abs(goal - x) < 0.6) x = goal; row.scrollLeft = x; frame = x === goal ? 0 : requestAnimationFrame(glide); };
  const move = () => {
    if (!travel) return;
    const now = progress(), by = now - before; before = now; if (!by) return;
    if (!frame) goal = x = row.scrollLeft; // it may have been moved by hand since
    goal = clamp(goal + by * FACTOR, 0, row.scrollWidth - row.clientWidth); frame ||= requestAnimationFrame(glide);
  };
  const stop = () => { cancelAnimationFrame(frame); frame = 0; };
  for (const e of ["touchstart", "pointerdown", "keydown"]) row.addEventListener(e, stop, { passive: true });
  row.addEventListener("wheel", (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) stop(); }, { passive: true });
  const buttons = all<HTMLButtonElement>("[data-life-go]", section);
  const ends = () => { const max = row.scrollWidth - row.clientWidth; for (const b of buttons) b.toggleAttribute("data-end", b.dataset.lifeGo === "-1" ? row.scrollLeft < 4 : row.scrollLeft > max - 4); };
  for (const b of buttons) { b.hidden = false; b.addEventListener("click", () => { stop(); row.scrollBy({ left: Number(b.dataset.lifeGo) * pitch() * (wide.matches ? 3 : 1), behavior: still.matches ? "auto" : "smooth" }); }); }
  /** The films in view are in full colour, three on a wide screen; one that is only coming in or going out is still in the blue of an X-ray. */
  const develop = () => {
    const from = row.scrollLeft, to = from + row.clientWidth;
    for (const c of cards) { const left = c.offsetLeft, width = c.offsetWidth; c.toggleAttribute("data-lit", Math.min(to, left + width) - Math.max(from, left) >= width / 2); }
  };
  section.toggleAttribute("data-xray", true);
  row.addEventListener("scroll", () => { ends(); develop(); }, { passive: true }); addEventListener("scroll", move, { passive: true });
  new ResizeObserver(() => { fit(); ends(); develop(); }).observe(row); wide.addEventListener("change", fit); still.addEventListener("change", fit); addEventListener("resize", fit);
  fit(); ends(); develop();
});

/** A report in a window of its own. */
let open: ((name: string, ...parts: Node[]) => void) | undefined;
{
  const sheet = one<HTMLDialogElement>("[data-sheet]"), body = sheet && one("[data-sheet-body]", sheet);
  if (sheet && body && "showModal" in sheet) {
    open = (name, ...parts) => { sheet.setAttribute("aria-label", name); body.replaceChildren(...parts); sheet.showModal(); sheet.scrollTop = 0; document.documentElement.style.overflow = "hidden"; };
    all<HTMLAnchorElement>("[data-open]").forEach((a) => a.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const story = one<HTMLTemplateElement>(`[data-story="${CSS.escape(a.dataset.open!)}"]`); if (!story) return;
      e.preventDefault(); open!("Photographs and report", story.content.cloneNode(true));
    }));
    one("[data-sheet-close]", sheet)!.addEventListener("click", () => sheet.close());
    sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });
    sheet.addEventListener("close", () => { document.documentElement.style.overflow = ""; body.replaceChildren(); });
  }
}

/* ── Choosing: programmes and departments ──────────────────────────── */
/** Shows one body and presses one button. */
const press = (buttons: HTMLElement[], on: (b: HTMLElement) => boolean) => buttons.forEach((b) => b.setAttribute("aria-pressed", String(on(b))));
const show = (bodies: Element[], on: (b: Element) => boolean) => bodies.forEach((b) => b.toggleAttribute("data-on", on(b)));

/** The programme finder: the way from what a reader has finished to every programme, drawn as a nerve, and the chosen one lit from end to end. */
all("[data-study]").forEach((box) => {
  const routes = one("[data-routes]", box)!, sheet = one("[data-study-open]", box)!, nerve = one<SVGSVGElement>("[data-nerve]", box)!, web = one<SVGGElement>("g", nerve)!, lit = one<SVGPathElement>(".nerve-lit", nerve)!, dot = one<SVGCircleElement>(".nerve-dot", nerve)!;
  const names = all<HTMLAnchorElement>("[data-programme]", box), bodies = all("[data-programme-body]", box), X = 10, R = 8;
  let ways: string[] = [], now = 0, on = false, held = 0, timer = 0, frame = 0;
  const draw = () => {
    const from = routes.getBoundingClientRect(), starts: number[] = []; if (!from.width) return;
    const place = (el: Element) => { const r = el.getBoundingClientRect(); return { left: r.left - from.left, foot: r.bottom - from.top, mid: (r.top + r.bottom) / 2 - from.top }; };
    ways = [];
    for (const route of all(".route", routes)) {
      const start = place(one("[data-from]", route)!).mid; starts.push(start);
      for (const degree of all(".route-degree", route)) {
        const bus = place(one("h3", degree)!).foot + 5;
        for (const li of all("li", degree)) { const { left, mid } = place(li), stem = left + 8; ways.push(`M${X} ${start}V${bus - R}Q${X} ${bus} ${X + R} ${bus}H${stem - R}Q${stem} ${bus} ${stem} ${bus + R}V${mid - R}Q${stem} ${mid} ${stem + R} ${mid}H${stem + 17}`); }
      }
    }
    nerve.setAttribute("viewBox", `0 0 ${from.width} ${from.height}`);
    const make = (tag: string, has: Record<string, string | number>) => { const el = document.createElementNS("http://www.w3.org/2000/svg", tag); for (const [k, v] of Object.entries(has)) el.setAttribute(k, String(v)); return el; };
    web.replaceChildren(make("path", { d: `M${X} ${starts[0]}V${starts.at(-1)}${ways.join("")}` }), ...starts.map((y) => make("circle", { cx: X, cy: y, r: 7 })));
    light(false);
  };
  const light = (run: boolean) => {
    cancelAnimationFrame(frame); if (!ways[now] || !wide.matches) return;
    lit.setAttribute("d", ways[now]);
    const long = lit.getTotalLength(), start = performance.now(), time = 450 + long * 0.4;
    const step = (t: number) => {
      const share = run && !still.matches ? clamp((t - start) / time, 0, 1) : 1, far = long * (1 - (1 - share) ** 3), p = lit.getPointAtLength(far);
      lit.setAttribute("stroke-dasharray", `${far} ${long + 1}`); dot.setAttribute("cx", String(p.x)); dot.setAttribute("cy", String(p.y));
      if (share < 1) frame = requestAnimationFrame(step);
    };
    step(start);
  };
  /** Left alone on a wide screen, it goes on to the next programme every few seconds. */
  const wait = () => { clearTimeout(timer); if (on && !held && wide.matches && !still.matches && !document.hidden && !busy(routes) && !busy(sheet)) timer = window.setTimeout(() => choose((now + 1) % names.length), 4500); };
  const hold = () => { clearTimeout(held); held = window.setTimeout(() => { held = 0; wait(); }, 30000); };
  const choose = (n: number) => {
    if (n !== now) { now = n; show(names, (b) => b === names[n]); show(bodies, (b) => (b as HTMLElement).dataset.programmeBody === names[n].dataset.programme); light(true); }
    wait();
  };
  names.forEach((b, n) => {
    let rest = 0;
    b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && wide.matches) rest = window.setTimeout(() => choose(n), 120); });
    b.addEventListener("pointerleave", () => clearTimeout(rest));
    b.addEventListener("focus", () => { if (wide.matches && b.matches(":focus-visible")) choose(n); });
  });
  // A degree named in the hero leads to its first programme.
  all("[data-pick]").forEach((a) => a.addEventListener("click", (e) => {
    const n = names.findIndex((b) => b.dataset.group === a.dataset.pick); if (n < 0) return;
    hold(); choose(n);
    if (!wide.matches) { e.preventDefault(); names[n].closest(".route-degree")!.scrollIntoView({ block: "start", behavior: still.matches ? "auto" : "smooth" }); }
  }));
  for (const part of [routes, sheet]) for (const e of ["pointerenter", "pointerleave", "focusin", "focusout"]) part.addEventListener(e, () => setTimeout(wait));
  document.addEventListener("visibilitychange", wait); still.addEventListener("change", wait);
  new ResizeObserver(draw).observe(routes); document.fonts.ready.then(draw); draw();
  seen(box, (v) => { on = v; wait(); }, "-25% 0px");
});

/**
 * The atlas: a name, a line, the organ in the figure and the organ by itself always change together. It goes through all 21 departments by
 * itself, the first step soon after it comes into view. Only a moving pointer, a click or the keyboard makes it wait; a pointer that happens
 * to lie on it does not.
 */
all("[data-atlas]").forEach((box) => {
  const names = all("[data-department]", box), organs = names.filter((b) => "organ" in b.dataset), bodies = all("[data-department-body]", box), lit = all("[data-lit]", box), lines = all<SVGGElement>("[data-line]", box), map = one(".atlas-map", box)!, panel = one("[data-atlas-open]", box)!;
  const line = (id?: string) => lines.find((l) => l.dataset.line === id);
  let now = names[0], on = false, held = 0, timer = 0, tall = 0;
  const wait = (after = 3600) => { clearTimeout(timer); if (on && !held && !still.matches && !document.hidden && !box.querySelector(":focus-visible")) timer = window.setTimeout(next, after); };
  const hold = (time: number) => { clearTimeout(held); clearTimeout(timer); held = window.setTimeout(() => { held = 0; wait(400); }, time); };
  /** On a phone the nine with an organ, whose texts are about equally long; on a wide screen all. */
  const next = () => { if (hovers.matches && panel.querySelector("a:hover")) { wait(); return; } const list = wide.matches ? names : organs; choose(list[(list.indexOf(now) + 1) % list.length]); };
  const choose = (b: HTMLElement) => {
    if (b !== now) {
      now = b; const id = b.dataset.department!, whole = !organs.includes(b);
      press(names, (n) => n === b); show(bodies, (d) => (d as HTMLElement).dataset.departmentBody === id); show(lines, (l) => l === line(id));
      show(lit, (p) => (whole ? "whole" in (p as HTMLElement).dataset : (p as HTMLElement).dataset.lit === id));
      // The page below never jumps back up when a shorter text takes its turn.
      tall = Math.max(tall, panel.offsetHeight); panel.style.minBlockSize = `${tall}px`;
    }
    wait();
  };
  const take = (b: HTMLElement) => { hold(12000); choose(b); panel.scrollIntoView({ block: "nearest", behavior: still.matches ? "auto" : "smooth" }); };
  const moved = (e: PointerEvent) => e.pointerType === "mouse" && wide.matches && (e.movementX !== 0 || e.movementY !== 0);
  names.forEach((b) => {
    const mark = one<SVGCircleElement>(".hit", line(b.dataset.department) ?? document.createElement("i")); let rest = 0;
    b.addEventListener("click", () => take(b)); mark?.addEventListener("click", () => take(b));
    b.addEventListener("focus", () => { if (wide.matches && organs.includes(b) && b.matches(":focus-visible")) choose(b); });
    if (organs.includes(b)) for (const el of [b, mark]) {
      el?.addEventListener("pointermove", (e) => { if (!moved(e as PointerEvent)) return; hold(5000); clearTimeout(rest); rest = window.setTimeout(() => choose(b), 90); });
      el?.addEventListener("pointerleave", () => clearTimeout(rest));
    }
  });
  panel.addEventListener("pointermove", (e) => { if (moved(e)) hold(4000); });
  for (const e of ["focusin", "focusout"]) box.addEventListener(e, () => setTimeout(wait));
  document.addEventListener("visibilitychange", () => wait()); still.addEventListener("change", () => wait());
  addEventListener("resize", () => { tall = 0; panel.style.minBlockSize = ""; });
  // The pictures are fetched before the section arrives, so that none comes in late when its turn comes.
  seen(box, (v) => { if (v) all<HTMLImageElement>(".atlas-open img, .atlas-figure img", box).forEach((i) => { i.loading = "eager"; }); }, "700px");
  seen(map, (v) => { on = v; wait(1600); }, "-25% 0px");
});

/* ── The stethoscope along the stages ──────────────────────────────── */
/** Its tube is laid from photograph to photograph, wherever they stand, and a sound travels along it that lights up the one it reaches. */
all("[data-course]").forEach((box) => {
  const stages = all("[data-stage]", box), photos = stages.map((s) => one(".stage-photo", s)!), svg = one<SVGSVGElement>("[data-scope]", box)!, tubes = all<SVGPathElement>("[data-tube]", svg), sound = one<SVGPathElement>("[data-sound]", svg)!, ears = one<SVGGElement>("[data-ears]", svg)!, chest = one<SVGGElement>("[data-chest]", svg)!;
  const SOUND = 120, SPEED = 330;
  let long = 0, reach: [from: number, to: number][] = [], on = false, frame = 0, last = 0, at = 0;
  const draw = () => {
    const from = box.getBoundingClientRect(), w = from.width, h = from.height; if (!w || photos.length < 2) return;
    const p = photos.map((el) => { const r = el.getBoundingClientRect(); return { l: r.left - from.left, r: r.right - from.left, t: r.top - from.top, b: r.bottom - from.top, y: (r.top + r.bottom) / 2 - from.top }; });
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    // Rows of photographs, as the grid has made them. In every second space between two rows the tube comes back from right to left.
    const rows: typeof p[] = []; for (const q of p) { const row = rows.at(-1); if (row && Math.abs(row[0].t - q.t) < 4) row.push(q); else rows.push([q]); }
    const across = rows[0].length > 1, gap = parseFloat(getComputedStyle(one(".stages", box)!).rowGap) || 80;
    let d: string, arms = "", x: number, end: number, small = 1;
    if (across) {
      const L = 40, R = w - 40, k = 30; x = R; end = h + parseFloat(getComputedStyle(box).marginBottom);
      d = `M${L} ${rows[0][0].y - k}`;
      rows.forEach((row, i) => {
        const y = row[0].y; d += `Q${L} ${y} ${L + k} ${y}H${R - k}Q${R} ${y} ${R} ${y + k}`;
        const next = rows[i + 1]; if (!next) return;
        const back = next[0].t - gap / 2; d += `V${back - k}Q${R} ${back} ${R - k} ${back}C${w * 0.68} ${back - 14} ${w * 0.32} ${back + 14} ${L + k} ${back}Q${L} ${back} ${L} ${back + k}V${next[0].y - k}`;
      });
      d += `V${end - 30}`; ears.setAttribute("transform", `translate(${L} ${rows[0][0].y - k})`);
    } else {
      x = 24; small = 0.8; end = h + parseFloat(getComputedStyle(box).marginBottom); const top = p[0].t + 4;
      d = `M${x} ${top}V${end - 24}`; arms = p.map((q) => `M${x} ${q.y - 26}Q${x} ${q.y} ${x + 24} ${q.y}H${q.l + 6}`).join(""); ears.setAttribute("transform", `translate(${x} ${top}) scale(.72)`);
    }
    tubes.forEach((t) => t.setAttribute("d", d + arms)); sound.setAttribute("d", d); chest.setAttribute("transform", `translate(${across ? x : x + 6} ${end}) scale(${small})`);
    long = sound.getTotalLength(); reach = p.map(() => [Infinity, -1]);
    for (let s = 0; s <= long; s += 10) { const q = sound.getPointAtLength(s); p.forEach((r, i) => { if (q.y > r.t && q.y < r.b && (!across || (q.x > r.l && q.x < r.r))) { reach[i][0] = Math.min(reach[i][0], s); reach[i][1] = s; } }); }
  };
  const quiet = () => { stages.forEach((s) => s.removeAttribute("data-now")); sound.setAttribute("stroke-dasharray", `0 ${long + SOUND}`); };
  const step = (t: number) => {
    at = (at + (SPEED * Math.min(64, t - last)) / 1000) % (long + SOUND); last = t;
    sound.setAttribute("stroke-dasharray", `${SOUND} ${long + SOUND}`); sound.setAttribute("stroke-dashoffset", (SOUND - at).toFixed(1));
    stages.forEach((s, i) => s.toggleAttribute("data-now", at > reach[i][0] && at < reach[i][1] + SOUND));
    frame = requestAnimationFrame(step);
  };
  const go = () => { cancelAnimationFrame(frame); frame = 0; if (on && !still.matches && !document.hidden && long) { last = performance.now(); frame = requestAnimationFrame(step); } else quiet(); };
  new ResizeObserver(() => { draw(); go(); }).observe(box); document.fonts.ready.then(draw);
  seen(box, (v) => { on = v; go(); }); still.addEventListener("change", go); document.addEventListener("visibilitychange", go);
});

/* ── The teachers ──────────────────────────────────────────────────── */
/** A list that opens below its field, for mouse, finger and keyboard alike. */
function choices(box: HTMLElement, changed: () => void) {
  const field = one<HTMLButtonElement>("[role=combobox]", box)!, list = one("[role=listbox]", box)!, options = all("[role=option]", list), said = one("[data-chosen]", field)!;
  let value = "", at = 0, typed = "", clear = 0;
  const opened = () => !list.hidden;
  const mark = (n: number) => {
    at = clamp(n, 0, options.length - 1); options.forEach((o, i) => o.toggleAttribute("data-at", i === at)); field.setAttribute("aria-activedescendant", options[at].id);
    const o = options[at]; if (o.offsetTop < list.scrollTop) list.scrollTop = o.offsetTop - 8; else if (o.offsetTop + o.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = o.offsetTop + o.offsetHeight - list.clientHeight + 8;
  };
  const open = (on: boolean) => { list.hidden = !on; field.setAttribute("aria-expanded", String(on)); if (on) mark(options.findIndex((o) => o.dataset.value === value)); else field.removeAttribute("aria-activedescendant"); };
  const set = (v: string) => { value = v; options.forEach((o) => o.setAttribute("aria-selected", String(o.dataset.value === v))); said.textContent = v || options[0].firstElementChild!.textContent; };
  const take = (n: number) => { set(options[n].dataset.value!); open(false); changed(); };
  field.addEventListener("click", () => { field.focus(); open(!opened()); });
  field.addEventListener("blur", () => open(false));
  // The field keeps the keyboard while the list is used with the mouse.
  list.addEventListener("mousedown", (e) => e.preventDefault());
  options.forEach((o, i) => { o.addEventListener("click", () => take(i)); o.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" && at !== i) mark(i); }); });
  field.addEventListener("keydown", (e) => {
    const go: Record<string, number> = { ArrowDown: at + 1, ArrowUp: at - 1, PageDown: at + 8, PageUp: at - 8, Home: 0, End: options.length - 1 };
    if (e.key in go) { e.preventDefault(); if (opened()) mark(go[e.key]); else open(true); }
    else if ((e.key === "Enter" || (e.key === " " && !typed)) && opened()) { e.preventDefault(); take(at); }
    else if (e.key === "Escape" && opened()) { e.preventDefault(); open(false); }
    else if (e.key === "Tab" && opened()) take(at);
    else if (e.key.length === 1 && (e.key !== " " || typed) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault(); if (!opened()) open(true);
      typed += e.key.toLowerCase(); clearTimeout(clear); clear = window.setTimeout(() => { typed = ""; }, 700);
      const n = options.findIndex((o) => o.firstElementChild!.textContent!.toLowerCase().startsWith(typed)); if (n >= 0) mark(n);
    }
  });
  return { get value() { return value; }, set };
}

/** One row that moves on by itself, turns back softly at its end, and can be narrowed to a department or a name. */
all("[data-people]").forEach((row) => {
  const cards = all("li", row), find = one<HTMLFormElement>("[data-people-find]")!, area = choices(one("[data-people-area]", find)!, () => narrow()), name = one<HTMLInputElement>("[data-people-name]", find)!, said = one("[data-people-said]")!, none = one("[data-people-none]", row)!;
  const words = cards.map((c) => one("strong", c)!.textContent!.toLowerCase()), SPEED = 34;
  let on = false, frame = 0, last = 0, x = 0, held = 0, back = 0;
  const step = (now: number) => {
    const by = Math.min(64, now - last) / 1000, max = row.scrollWidth - row.clientWidth; last = now;
    if (back) { x += (0 - x) * Math.min(1, by * 1.8); if (x < 1) { x = 0; back = 0; } }
    else { x += SPEED * by; if (x >= max) { x = max; stop(); row.scrollLeft = x; held = window.setTimeout(() => { back = 1; held = 0; update(); }, 3000); return; } }
    row.scrollLeft = x; frame = requestAnimationFrame(step);
  };
  const stop = () => { cancelAnimationFrame(frame); frame = 0; };
  const update = () => {
    const go = on && !held && !still.matches && !document.hidden && !keyed(row) && row.scrollWidth > row.clientWidth + 4;
    if (go && !frame) { x = row.scrollLeft; last = performance.now(); frame = requestAnimationFrame(step); } else if (!go) stop();
  };
  /** Left to the reader for a while after being touched. */
  const hold = (after: number) => { stop(); back = 0; clearTimeout(held); held = window.setTimeout(() => { held = 0; update(); }, after); };
  const narrow = () => {
    const word = name.value.trim().toLowerCase().replace(/^dr\.?\s*/, ""); let n = 0;
    cards.forEach((c, i) => { const yes = (!area.value || c.dataset.area === area.value) && (!word || words[i].includes(word)); c.hidden = !yes; if (yes) n++; });
    none.hidden = n > 0; said.textContent = `${n} ${n === 1 ? "teacher" : "teachers"}`; row.scrollLeft = 0; hold(2500);
  };
  find.hidden = false; find.addEventListener("submit", (e) => e.preventDefault()); name.addEventListener("input", narrow);
  for (const e of ["focusin", "focusout"]) row.addEventListener(e, () => setTimeout(update));
  for (const e of ["touchstart", "touchmove", "keydown"]) row.addEventListener(e, () => hold(2500), { passive: true });
  // Only a sideways turn of the wheel is meant for the row; the page scrolling past does not stop it.
  row.addEventListener("wheel", (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) hold(2500); }, { passive: true });
  new ResizeObserver(update).observe(row); still.addEventListener("change", update); document.addEventListener("visibilitychange", update);
  seen(row, (v) => { on = v; update(); });
  all("[data-meet]").forEach((a) => a.addEventListener("click", () => { area.set(a.dataset.meet!); name.value = ""; narrow(); }));
});
