/** Behaviour for the School of Commerce and Management page. Everything here improves a page that already works without it. */
import { $, all, calm, fetchAll, near } from "./dom";
import "./bar";
import "./cards";
/** After the page has loaded and has a moment to spare. */
const spare = (run: () => void) => {
  const then = () => ("requestIdleCallback" in window ? requestIdleCallback(run, { timeout: 1200 }) : setTimeout(run, 200));
  if (document.readyState === "complete") then(); else addEventListener("load", then, { once: true });
};
/** Lets a figure count up from nought: `show` sets what is seen, `done` puts the real one back. The real figure stays in the page for a screen reader. */
const counting = (real: HTMLElement) => {
  const seen = real.cloneNode(true) as HTMLElement, digits = seen.firstChild as Text;
  digits.data = "0"; seen.ariaHidden = "true"; real.classList.add("visually-hidden"); real.after(seen);
  return { show: (n: number) => { digits.data = String(n); }, done: () => { seen.remove(); real.classList.remove("visually-hidden"); } };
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
/** A phone keeps the stills: they show the same table, and cost it neither data nor battery. */
const roomy = matchMedia("(min-width: 48rem)");
/** Puts a live room in a stage: the still stays until it is ready, and stays for good if it cannot be. */
async function furnish<T>(stage: HTMLElement, make: (scenes: typeof import("./scenes")) => Promise<T>) {
  try {
    drawable ??= roomy.matches && canDraw();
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

/* 1. The school's bar is in bar.ts. 2. The companies' cards are in cards.ts. */

/* 3. The school's figures: the beads drop, and the figure counts them as they land. */
const tally = $("[data-tally]");
if (tally && !calm.matches) {
  const sums = all("[data-sum]", tally).filter((s) => $("i", s));
  sums.forEach((s) => { s.dataset.wait = ""; });
  near(tally, "0px 0px -35% 0px", () => sums.forEach((sum, k) => {
    delete sum.dataset.wait;
    const real = $("b", sum)!, beads = all("i", sum), each = parseInt(real.textContent!) / beads.length, stack = beads[0].parentElement!, rod = stack.parentElement!;
    // Down a tall rod, or along one that runs sideways.
    const side = getComputedStyle(stack).flexDirection === "row", pitch = side ? beads[0].offsetWidth : beads[0].offsetHeight / 1.2714, length = side ? rod.offsetWidth : rod.offsetHeight, by = (px: number) => (side ? `${px}px 0` : `0 ${-px}px`), axis = side ? "X" : "Y";
    const { show, done } = counting(real);
    const drops = beads.map((bead, i) => {
      const far = length - i * pitch, wait = k * 200 + i * 64, fall = 160 + 210 * Math.sqrt(far / length);
      window.setTimeout(() => show(Math.round(each * (i + 1))), wait + fall);
      // It gathers speed, lands and settles.
      return bead.animate([{ translate: by(far), easing: "cubic-bezier(.33, 0, .67, .33)" }, { translate: "0 0", offset: 0.76, easing: "ease-out" }, { translate: by(pitch * 0.14), offset: 0.88, easing: "ease-in" }, { translate: "0 0" }], { duration: fall / 0.76, delay: wait, fill: "backwards" }).finished;
    });
    // Their shade on the wall grows with the stack.
    stack.animate([{ transform: `scale${axis}(0)`, transformOrigin: "0 100%" }, { transform: `scale${axis}(1)`, transformOrigin: "0 100%" }], { duration: beads.length * 64, delay: k * 200 + 340, fill: "backwards", pseudoElement: "::before" });
    void Promise.all(drops).then(done);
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
/** A student chosen in the hero leads to the bar of what they study, and it stays lit until another is pointed at. */
const follow = () => {
  const row = location.hash.startsWith("#p-") ? document.getElementById(location.hash.slice(1)) : undefined;
  if (!row || !rows.includes(row)) return;
  delete row.closest<HTMLElement>("[data-level]")!.dataset.wait;
  pick(row);
  row.scrollIntoView({ block: "center" });
};
addEventListener("hashchange", follow);
if (location.hash) follow();

/* 5. Hero: a student on every chair. One of them has the floor, on a blue chair, with a name plate that says what they study. The floor passes on by itself every few seconds, and to whoever you point at. */
const hero = $("[data-hero]"), heroStage = $("[data-hero-room]"), card = $<HTMLAnchorElement>("[data-seat-card]"), quiet = $<HTMLButtonElement>("[data-floor-hold]");
if (hero && heroStage && card && quiet && rows.length) spare(() => near(heroStage, "300px 0px", async () => {
  const first = +heroStage.dataset.first!, canvas = $("canvas", heroStage)!;
  const label = (i: number) => { const row = rows[i]; $("strong", card)!.textContent = row.dataset.title!; $("span", card)!.textContent = row.dataset.meta!; card.hash = row.id; };
  let named = -1, late = 0;
  const room = await furnish(heroStage, (s) => s.heroRoom(heroStage, rows.length, first, (i, { x, y, across }) => {
    clearTimeout(late);
    // Over the head of someone who faces us; on the back of the chair of someone who turns round to us.
    const put = () => {
      if (named !== i) label(i);
      named = i;
      const w = card.offsetWidth;
      card.style.setProperty("--x", `${Math.round(Math.max(16, Math.min(canvas.clientWidth - w - 16, x - w / 2)))}px`);
      card.style.setProperty("--y", `${Math.round(across ? y - card.offsetHeight - 9 : y)}px`);
      card.toggleAttribute("data-across", across); card.dataset.out = "";
    };
    if (named < 0 || named === i || calm.matches) return put();
    // The plate is taken down, and put up again once the next one has turned to us.
    delete card.dataset.out; late = window.setTimeout(put, 700);
  }));
  if (!room) return;
  let lost = false, seen = false, held = false, over = -1, timer = 0, turn = 0;
  // Near side and far side by turns, and everyone once before anyone twice.
  const n = rows.length, half = n >> 1, order = rows.map((_, k) => (k % 2 ? ((k >> 1) * 3 + 1) % half : half + (((k >> 1) * 3 + first - half) % (n - half))));
  const next = (ms = 5200) => {
    clearTimeout(timer);
    if (lost || held || !seen || over >= 0 || document.hidden || calm.matches || card.matches(":hover, :focus-visible")) return;
    timer = window.setTimeout(() => { turn = (turn + 1) % n; room.choose(order[turn]); next(); }, ms);
  };
  const give = (i: number) => { room.choose(i); turn = Math.max(0, order.indexOf(i)); };
  canvas.addEventListener("room-lost", () => { lost = true; clearTimeout(timer); hero.removeAttribute("data-over"); label(first); card.removeAttribute("data-across"); quiet.hidden = true; }); // as in the still
  new IntersectionObserver((es) => { seen = es.at(-1)!.intersectionRatio > 0.35; next(); }, { threshold: [0, 0.36, 0.7] }).observe(canvas);
  document.addEventListener("visibilitychange", () => next());
  for (const e of ["pointerenter", "pointerleave", "focus", "blur"]) card.addEventListener(e, () => next());
  if (!calm.matches) {
    quiet.hidden = false;
    quiet.addEventListener("click", () => { held = !held; quiet.toggleAttribute("data-held", held); $("span", quiet)!.textContent = held ? "Play" : "Pause"; next(1200); });
  }
  const at = (e: MouseEvent) => {
    const r = canvas.getBoundingClientRect(), t = e.target as Element;
    return lost || t.closest("a, button") || e.clientY < r.top ? -1 : room.at(e.clientX - r.left, e.clientY - r.top);
  };
  let mouse = true;
  const point = (i: number) => { if (i === over) return; over = i; hero.toggleAttribute("data-over", i >= 0); if (i >= 0) give(i); next(3200); };
  hero.addEventListener("pointerdown", (e) => { mouse = e.pointerType === "mouse"; });
  hero.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") point(at(e)); });
  hero.addEventListener("pointerleave", () => point(-1));
  hero.addEventListener("click", (e) => { const i = at(e); if (i < 0) return; give(i); if (mouse) location.hash = rows[i].id; else next(); });
}));

/*
 * 6. How you learn: a file with a folder for each way, of which one is open. They open one after another and then from the
 * first again; the strip on the open tab shows how long it stays. A tab brings its folder to the front at once, and that
 * one stays longer. It waits only while someone is in it with the keyboard.
 */
const file = $("[data-file]");
if (file) {
  fetchAll(file);
  const folders = [...file.children] as HTMLElement[], tab = (f: HTMLElement) => $(":scope > button", f)!, STAYS = 5000, CHOSEN = 13000;
  let seen = false, typing = false, stay: Animation | undefined;
  file.dataset.run = "";
  const show = (f: HTMLElement) => folders.forEach((o) => { o.toggleAttribute("data-open", o === f); tab(o).setAttribute("aria-expanded", String(o === f)); });
  const go = () => { if (seen && !typing) stay?.play(); else stay?.pause(); };
  const time = (f: HTMLElement, duration: number) => {
    if (calm.matches) return;
    stay?.cancel();
    const mine = (stay = tab(f).animate({ scale: ["0 1", "1 1"] }, { duration, pseudoElement: "::before", fill: "both" }));
    mine.onfinish = () => { const next = folders[(folders.indexOf(f) + 1) % folders.length]; show(next); time(next, STAYS); };
    go();
  };
  folders.forEach((f) => tab(f).addEventListener("click", () => {
    const was = tab(f).getBoundingClientRect().top;
    show(f); time(f, CHOSEN);
    // One under another, a folder that closes above would carry this one away from under the finger: the page goes along with it.
    const until = performance.now() + 900, off = new AbortController();
    for (const e of ["wheel", "touchmove", "keydown"]) addEventListener(e, () => off.abort(), { passive: true, signal: off.signal });
    const keep = () => {
      if (off.signal.aborted) return;
      const moved = tab(f).getBoundingClientRect().top - was;
      if (Math.abs(moved) > 0.5) scrollBy({ top: moved, behavior: "instant" });
      if (performance.now() < until) requestAnimationFrame(keep); else off.abort();
    };
    keep();
  }));
  /** One under another, the folders are not equally tall: the file keeps the height of the tallest, so the page under it stays where it is. */
  const measure = () => {
    const now = folders.find((f) => f.hasAttribute("data-open"))!;
    file.style.minBlockSize = ""; file.dataset.measure = "";
    const tall = Math.max(...folders.map((f) => { show(f); const body = tab(f).nextElementSibling as HTMLElement; body.style.setProperty("--tall", `${body.offsetHeight}px`); return file.offsetHeight; }));
    show(now); file.style.minBlockSize = `${tall}px`;
    void file.offsetHeight; delete file.dataset.measure;
  };
  if (!calm.matches) {
    let wide = 0;
    new ResizeObserver(() => { if (file.clientWidth !== wide) { wide = file.clientWidth; measure(); } }).observe(file);
    void document.fonts.ready.then(measure);
    new IntersectionObserver((es) => { seen = es.at(-1)!.isIntersecting; go(); }, { rootMargin: "-25% 0px" }).observe(file);
    file.addEventListener("focusin", (e) => { typing = (e.target as Element).matches(":focus-visible"); go(); });
    file.addEventListener("focusout", () => { typing = false; go(); });
    time(folders[0], STAYS);
  }
}

/* 7. Student life: a chart that goes by sideways. On a wide screen the section holds still while the page's own scroll moves it along. Each picture comes in as bars, which rise off the axis and fill with the photograph. */
const chart = $("[data-chart]");
if (chart) {
  fetchAll(chart);
  const pin = $("[data-chart-pin]", chart)!, view = $("[data-chart-view]", pin)!, run = $("ul", view)!;
  /** How far the row goes for each pixel scrolled, and for how many pixels it rests at either end. */
  const PACE = 2, REST = 90, wide = matchMedia("(min-width: 64rem) and (min-height: 38rem) and (min-aspect-ratio: 1)");
  let pinned = false, travel = 0, frame = 0, last = 0;
  const part = (n: number) => Math.min(1, Math.max(0, n)), ease = (n: number) => n * n * (3 - 2 * n);
  const top = () => parseFloat(getComputedStyle(pin).insetBlockStart) || 0, length = () => Math.max(1, chart.offsetHeight - pin.offsetHeight - 2 * REST);

  /** Each picture with its bars: `n` of them, and `done` for how far they have got, from nothing (0) to the whole photograph (1). Until the photograph is there, they stay bars. */
  const pics = calm.matches ? [] : all("[data-bars]", run).map((el, k) => {
    const photo = el.lastElementChild as HTMLElement, img = $<HTMLImageElement>("img", photo), ink = document.createElement("i");
    el.prepend(ink);
    const p = { el, photo, ink, k, x: 0, w: 1, n: 8, done: -1, there: !img || (img.complete && img.naturalWidth > 0) };
    const come = () => { p.there = true; ask(); };
    if (!p.there) { img!.addEventListener("load", () => img!.decode().then(come, come), { once: true }); img!.addEventListener("error", come, { once: true }); }
    return p;
  });
  /** The bars go up and down a little, and on the whole they go up. */
  const UNEVEN = [0.02, 0.1, -0.05, 0.06, -0.09, 0.03, 0.09, -0.03, 0.05, -0.07, 0.08, 0, -0.04];
  const bars = (p: (typeof pics)[number], done: number) => {
    if (done === p.done) return;
    p.done = done;
    p.ink.hidden = done === 1;
    if (done === 1) { p.photo.style.clipPath = ""; return; }
    const { n, k } = p, gap = (32 / n) * (1 - ease(part((done - 0.6) / 0.4))), w = (100 - (n - 1) * gap) / n;
    const come = ease(part(done / 0.35)), grow = part((done - 0.3) / 0.7) ** 1.35, fill = ease(part((done - 0.2) / 0.75));
    const comb = (of: number) => `polygon(${Array.from({ length: n }, (_, i) => {
      const first = 0.2 + (0.42 * i) / (n - 1) + UNEVEN[(i * 5 + k * 4) % 13], high = (first * come + (1 - first) * grow) * of, l = i * (w + gap), t = 100 - high * 100;
      return [[l, 100], [l, t], [l + w, t], [l + w, 100]].map((xy) => xy.map((v) => `${v.toFixed(2)}%`).join(" ")).join();
    }).join()})`;
    p.ink.style.clipPath = comb(1);
    p.photo.style.clipPath = comb(fill);
  };

  const move = (now = 0) => {
    frame = 0;
    const along = pinned ? part((top() - chart.getBoundingClientRect().top - REST) / length()) : travel > 0 ? part(view.scrollLeft / travel) : 1, gone = along * travel, across = view.clientWidth;
    if (pinned) run.style.transform = `translate3d(${-gone.toFixed(1)}px,0,0)`;
    if (!pics.length) return;
    // Bars start at the right edge of the screen and are whole photographs once they are past this line. Before that, all of them have to come up with the section.
    const line = across * (pinned ? 0.64 + 0.36 * along : 0.88 + 0.12 * along), row = pics[0].el.parentElement!.getBoundingClientRect(), up = part((innerHeight * 0.95 - row.top) / (innerHeight * 0.15 + row.height));
    const time = part((now - last) / 50) * 50; last = now;
    let more = false;
    for (const p of pics) {
      const far = part((across + gone - p.x) / (across - line + p.w)) * up;
      // They keep up with the scrolling in a moment, and one that is nearly there finishes by itself.
      const to = !p.there ? Math.min(0.2, far) : far > 0.82 ? 1 : far, left = to - p.done, step = Math.max(time * 0.0014, Math.abs(left) * (1 - Math.exp(-time / 80)));
      bars(p, Math.abs(left) <= step ? to : p.done + Math.sign(left) * step);
      more ||= p.done !== to;
    }
    if (more) ask();
  };
  const ask = () => { frame ||= requestAnimationFrame(move); };
  const measure = () => {
    pinned = wide.matches && !calm.matches; // otherwise the row scrolls sideways by itself
    chart.toggleAttribute("data-pinned", pinned);
    if (!pinned) run.style.transform = "";
    travel = Math.max(0, run.offsetWidth - view.clientWidth);
    chart.style.blockSize = pinned ? `${pin.offsetHeight + Math.round(travel / PACE) + 2 * REST}px` : "";
    const from = run.getBoundingClientRect().left, pitch = Math.min(44, Math.max(28, view.clientWidth * 0.026));
    for (const p of pics) {
      const b = p.el.getBoundingClientRect(), done = Math.max(0, p.done);
      p.x = b.left - from; p.w = b.width; p.n = Math.max(5, Math.round(b.width / pitch)); p.done = -1;
      bars(p, done);
    }
    move();
  };
  measure();
  new ResizeObserver(measure).observe(run);
  addEventListener("resize", measure, { passive: true });
  addEventListener("scroll", ask, { passive: true });
  view.addEventListener("scroll", ask, { passive: true });
  /* Tabbing to something that is off to the side brings it in. */
  run.addEventListener("focusin", (e) => {
    if (!pinned) return;
    view.scrollLeft = 0;
    const b = (e.target as Element).getBoundingClientRect(), left = view.getBoundingClientRect().left;
    if (b.left >= left && b.right <= left + view.clientWidth * 0.8) return;
    const middle = b.left + b.width / 2 - run.getBoundingClientRect().left;
    scrollTo({ top: scrollY + chart.getBoundingClientRect().top - top() + REST + part((middle - view.clientWidth * 0.42) / Math.max(1, travel)) * length(), behavior: "instant" });
  });
}

/* 8. What goes by without end, from one edge of the window to the other: the partners' logos in two rows, the upper to the left and the lower to the right, and the faculty in one. It does not wait for the mouse. `data-belt` is its pace, in pixels a second; with `data-pull` it can be pulled along by hand as well, and thrown. */
all("[data-belt]").forEach((strip) => {
  fetchAll(strip);
  if (calm.matches) { // then it is scrolled along, also with the arrow keys
    const view = $(".logos-view", strip);
    if (view) { view.tabIndex = 0; view.role = "group"; view.ariaLabel = "Partner logos"; }
    return;
  }
  /** Rows start this many rounds in, so that they can also be pulled back. */
  const SPEED = +strip.dataset.belt!, ROUNDS = 100, stop = $<HTMLButtonElement>("[data-belt-hold]", strip)!, edge = () => strip.parentElement!.getBoundingClientRect().left;
  const belts = all("ul", strip).map((ul, k) => ({ ul, own: [...ul.children], sets: 1, long: 0, left: k % 2 === 0, going: undefined as Animation | undefined }));
  let seen = false, held = false, typing = false, rate = 0, frame = 0, last = 0;
  /** As many copies of a row as fill the window while the first one leaves it. A move is one copy long, so its end looks like its beginning. The first in a row starts under the heading. */
  const lay = () => belts.forEach((r) => {
    const long = (r.long = r.ul.offsetWidth / r.sets), need = Math.ceil(strip.clientWidth / long) + 1;
    for (; r.sets < need; r.sets++) r.ul.append(...r.own.map((li) => { const copy = li.cloneNode(true) as HTMLElement; copy.ariaHidden = "true"; all("a", copy).forEach((a) => { a.tabIndex = -1; }); return copy; }));
    const end = `${-100 / r.sets}% 0`, duration = (long / SPEED) * 1000, at = r.going?.effect?.getComputedTiming().progress ?? 1 - (r.left ? edge() : long / r.own.length / 2) / long;
    r.going?.cancel();
    r.going = r.ul.animate({ translate: r.left ? ["0 0", end] : [end, "0 0"] }, { duration, iterations: Infinity });
    r.going.currentTime = (ROUNDS + at) * duration; r.going.playbackRate = rate;
    if (!rate) r.going.pause();
  });
  const set = (to: number) => { rate = to; belts.forEach((r) => { if (!r.going) return; if (rate && r.going.playState === "paused") r.going.play(); r.going.playbackRate = rate; if (!rate) r.going.pause(); }); };
  /** They slow down and pick up again, rather than stop dead. One that was thrown takes longer. */
  const step = (now: number) => {
    const to = seen && !held && !typing ? 1 : 0, left = to - rate, time = Math.min(50, Math.max(0, now - last)); last = now;
    set(Math.abs(left) < 0.02 ? to : rate + left * (1 - Math.exp(-time / (Math.abs(left) > 1.5 ? 420 : 130))));
    frame = rate === to ? 0 : requestAnimationFrame(step);
  };
  const run = () => { if (frame) return; last = performance.now(); frame = requestAnimationFrame(step); };
  const rest = () => { cancelAnimationFrame(frame); frame = 0; set(0); };
  strip.dataset.run = ""; stop.hidden = false;
  lay(); addEventListener("resize", lay, { passive: true });
  new IntersectionObserver((es) => { seen = es.at(-1)!.isIntersecting; run(); }).observe(strip);
  stop.addEventListener("click", () => { held = !held; stop.toggleAttribute("data-held", held); $("span", stop)!.textContent = held ? "Play" : "Pause"; run(); });
  if (!("pull" in strip.dataset)) return;

  const row = belts[0], shift = (px: number) => { row.going!.currentTime = +row.going!.currentTime! + (px / SPEED) * 1000; };
  let hand: { id: number; x: number; t: number; far: number } | undefined, thrown = 0, pulled = false;
  strip.addEventListener("dragstart", (e) => e.preventDefault());
  strip.addEventListener("pointerdown", (e) => { pulled = false; if (e.button || hand) return; hand = { id: e.pointerId, x: e.clientX, t: e.timeStamp, far: 0 }; thrown = 0; rest(); });
  strip.addEventListener("pointermove", (e) => {
    if (e.pointerId !== hand?.id) return;
    const by = hand.x - e.clientX, time = Math.max(1, e.timeStamp - hand.t) / 1000;
    hand.far += Math.abs(by);
    if (hand.far > 6 && !strip.hasPointerCapture(e.pointerId)) strip.setPointerCapture(e.pointerId);
    shift(by);
    thrown += (by / time / SPEED - thrown) * 0.4;
    hand.x = e.clientX; hand.t = e.timeStamp;
  });
  const drop = (e: PointerEvent) => {
    if (e.pointerId !== hand?.id) return;
    // Held for a moment before letting go: it was put there, not thrown.
    if (hand.far > 6 && e.timeStamp - hand.t < 120) set(Math.max(-40, Math.min(40, thrown)));
    pulled = hand.far > 6; hand = undefined;
    run();
  };
  strip.addEventListener("pointerup", drop); strip.addEventListener("pointercancel", drop);
  strip.addEventListener("click", (e) => { if (pulled) { e.preventDefault(); e.stopPropagation(); } pulled = false; }, true); // a card that was only pulled is not opened
  // Two fingers sideways on a trackpad.
  strip.addEventListener("wheel", (e) => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); rest(); shift(e.deltaX); run(); }, { passive: false });
  /* Tabbing from card to card: it stands still, and brings the next one in. */
  strip.addEventListener("focusin", (e) => {
    const on = e.target as Element, card = on.closest("li");
    if (!card || !on.matches(":focus-visible")) return;
    typing = true; rest();
    const b = card.getBoundingClientRect(), from = edge();
    if (b.left < from || b.right > strip.clientWidth - from) row.going!.currentTime = ((ROUNDS + Math.max(0, card.offsetLeft - from) / row.long) * row.long / SPEED) * 1000; // the card itself, not its copy
  });
  strip.addEventListener("focusout", () => { typing = false; run(); });
});

/* Under them the map: a line goes out from Gurugram to every country at the same pace, and the country lights up, and is counted, as its line arrives. Pointing at a logo or at a country picks that country out. */
const world = $("[data-world]");
if (world) {
  const partsOf = (i: string) => all<SVGElement>(`[data-to="${i}"]`, world), spots = all<SVGElement>(".spot", world);
  const place = (c: Element) => [+c.getAttribute("cx")!, +c.getAttribute("cy")!], [hx, hy] = place($(".home circle", world)!);
  if (!calm.matches) {
    world.dataset.wait = "";
    near(world, "0px 0px -45% 0px", () => {
      delete world.dataset.wait;
      const reached = [[], []] as number[][];
      spots.forEach((spot) => {
        const [x, y] = place($("circle", spot)!), after = 350 + Math.hypot(x - hx, y - hy) * 2.6;
        reached[+spot.classList.contains("ring")].push(after);
        partsOf(spot.dataset.to!).forEach((part) => {
          if (part === spot) part.animate({ opacity: [0, 1] }, { duration: 400, delay: after - 80, fill: "backwards" });
          else if (part.classList.contains("route")) part.animate([{ strokeDasharray: "1", strokeDashoffset: 1 }, { strokeDasharray: "1", strokeDashoffset: 0 }], { duration: after, easing: "cubic-bezier(.3, 0, .5, 1)", fill: "backwards" });
          else part.animate([{ stroke: "#2c465c", offset: 0 }], { duration: 700, delay: after - 80, fill: "backwards" });
        });
      });
      all("[data-reach] b").forEach((b, k) => {
        const { show, done } = counting(b), times = reached[k].sort((p, q) => p - q);
        times.forEach((ms, n) => window.setTimeout(() => (n + 1 < times.length ? show(n + 1) : done()), ms));
      });
    });
  }
  let one: string | undefined;
  const point = (i?: string) => {
    if (i === one) return;
    if (one) partsOf(one).forEach((p) => p.removeAttribute("data-on"));
    if (i) partsOf(i).forEach((p) => p.setAttribute("data-on", ""));
    one = i; world.toggleAttribute("data-one", !!i);
  };
  [world, ...all("[data-logos]")].forEach((area) => {
    area.addEventListener("pointerover", (e) => { const on = (e.target as Element).closest<HTMLElement>("[data-place], .spot"); point(on?.dataset.place ?? on?.dataset.to); });
    area.addEventListener("pointerleave", () => point());
  });
}

/* 9. Closing: as you arrive, everyone at the table looks up, and the free chair is drawn back. */
const end = $("[data-closing-room]");
if (end) near(end, "700px 0px", async () => {
  const room = await furnish(end, (s) => s.closingRoom(end, rows.length || 16));
  if (room) near(end, "-25% 0px", room.offer);
});
