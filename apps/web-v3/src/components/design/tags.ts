/**
 * Swing tags on a rail. Each is a pendulum in two parts: the string turns about
 * the rail, and the tag turns about its eyelet, a moment later. A draught as the
 * rail comes into view, the page's own scroll, a swipe along the rail and a
 * passing mouse all push them. In under five seconds they are still again, and
 * nothing runs.
 */

/** Gravity in px/s², set by eye for tags of this size. */
const G = 2700;
/** However hard it is pushed, no tag swings further than this (radians; about 14 degrees). */
const MOST = 0.25;
const clamp = (x: number, by: number) => Math.min(by, Math.max(-by, x));

export function swingTags(rail: HTMLElement) {
  const list = rail.querySelector("ul")!;
  const tags = [...rail.querySelectorAll<HTMLElement>(".hang")].map((el, i) => ({
    el, tag: el.querySelector<HTMLElement>(".tag")!,
    /** The middle of the tag from the start of the row, how far it hangs below the rail, and its natural rate of swing. */
    x: 0, long: 200, rate: 1,
    /** Angles in radians and their speeds: the string, the tag, and the tag's turn about its string. */
    a: 0, va: 0, b: 0, vb: 0, y: 0, vy: 0,
    /** No two tags catch the air the same way. */
    lean: Math.sin(i * 2.4 + 0.7),
  }));
  let last = 0, frame = 0, seen = false, gust = -1;
  /** Seconds since the last push. */
  let calm = 0;

  const measure = () => {
    const from = list.getBoundingClientRect().left;
    for (const t of tags) {
      const li = t.el.parentElement!.getBoundingClientRect();
      t.x = li.left + li.width / 2 - from;
      t.long = Math.max(80, t.tag.offsetTop + t.tag.offsetHeight / 2);
      t.rate = Math.sqrt(G / t.long);
    }
    // A row that scrolls can be reached from the keyboard.
    if (rail.scrollWidth > rail.clientWidth + 1) rail.tabIndex = 0; else rail.removeAttribute("tabindex");
  };
  measure();
  new ResizeObserver(measure).observe(rail);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  /** A push that would by itself swing the tag out to `angle`. */
  const push = (t: (typeof tags)[number], angle: number) => {
    t.va = clamp(t.va + angle * t.rate, MOST * t.rate);
    calm = 0;
  };

  const step = (now: number) => {
    frame = 0;
    const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
    last = now;
    if (gust >= 0) gust += dt;
    calm += dt;
    // Free at first, then the air has its way.
    const drag = 0.75 + 0.85 * calm;
    let moving = gust >= 0 && gust < 0.5;
    for (const [i, t] of tags.entries()) {
      if (gust >= i * 0.03 && gust - dt < i * 0.03) { push(t, 0.12 + 0.07 * t.lean); t.vy += 1.6 * t.lean; }
      t.va += (-t.rate * t.rate * Math.sin(t.a) - drag * t.va) * dt;
      t.a = clamp(t.a + t.va * dt, MOST);
      t.vb += (-70 * (t.b - t.a) - (3 + drag) * t.vb) * dt;
      t.b += t.vb * dt;
      t.vy += (-16 * t.y - (1.2 + drag) * t.vy + t.va * 5 * t.lean) * dt;
      t.y = clamp(t.y + t.vy * dt, 0.9);
      const still = Math.abs(t.a) + Math.abs(t.b) + Math.abs(t.y) < 0.003 && Math.abs(t.va) + Math.abs(t.vb) + Math.abs(t.vy) < 0.02;
      if (still) { t.a = t.va = t.b = t.vb = t.y = t.vy = 0; t.el.style.transform = t.tag.style.transform = ""; continue; }
      moving = true;
      t.el.style.transform = `rotate(${t.a.toFixed(4)}rad)`;
      t.tag.style.transform = `rotate(${(t.b - t.a).toFixed(4)}rad) rotateY(${t.y.toFixed(3)}rad)`;
    }
    if (moving && seen) ask(); else rail.removeAttribute("data-swinging");
  };
  const ask = () => {
    if (frame || !seen) return;
    if (!rail.hasAttribute("data-swinging")) { rail.setAttribute("data-swinging", ""); last = performance.now(); }
    frame = requestAnimationFrame(step);
  };

  new IntersectionObserver((es) => { const e = es.at(-1)!;
    seen = e.isIntersecting;
    if (seen && gust < 0 && e.intersectionRatio > 0.3) gust = 0;
    if (seen) ask();
  }, { threshold: [0, 0.35] }).observe(rail);

  let page = scrollY;
  addEventListener("scroll", () => {
    const by = clamp((scrollY - page) / 2600, 0.05);
    page = scrollY;
    if (!seen) return;
    for (const t of tags) push(t, by * t.lean);
    ask();
  }, { passive: true });

  /* A swipe: when the rail speeds up or slows down, the tags are left behind. */
  let left = 0, speed = 0, at = 0;
  rail.addEventListener("scroll", (e) => {
    const gap = e.timeStamp - at, v = gap > 100 ? 0 : (rail.scrollLeft - left) / Math.max(4, gap);
    for (const t of tags) push(t, (speed - v) * 0.09);
    left = rail.scrollLeft; at = e.timeStamp; speed = v;
    ask();
  }, { passive: true });

  let px = 0, pt = 0;
  rail.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const by = clamp((e.clientX - px) / Math.max(8, e.timeStamp - pt), 2.4), fresh = e.timeStamp - pt > 120;
    px = e.clientX; pt = e.timeStamp;
    if (fresh) return;
    const box = list.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
    for (const t of tags) {
      const reach = t.tag.offsetWidth / 2 + 14, off = Math.abs(x - t.x);
      if (off > reach || y > t.tag.offsetTop + t.tag.offsetHeight) continue;
      // Pushed at its foot a tag swings most; brushed near the rail, hardly at all.
      const nudge = by * Math.min(1, y / t.long) * 0.045;
      push(t, -nudge);
      t.vy = clamp(t.vy + nudge * 9 * Math.sign(x - t.x), 3);
    }
    ask();
  });
}
