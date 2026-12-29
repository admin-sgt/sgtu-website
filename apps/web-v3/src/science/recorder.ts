/**
 * The news as the paper of a chart recorder. On a wide screen the page's scroll pulls the paper sideways; on a
 * narrow one it runs down the side of the list. The line is drawn as far as the pen, and each story is a mark on it.
 */
import { initFilter } from "@/scripts/filter";
import { fit, live, waves } from "./waves";

const box = document.querySelector<HTMLElement>("[data-record]")!;
const get = <T extends HTMLElement>(s: string) => box.querySelector<T>(s)!;
const view = get("[data-view]"), track = get("[data-track]"), open = get("[data-open]"), canvas = get<HTMLCanvasElement>("[data-trace]"), when = get("[data-when]"), marks = get("[data-years]");
const bar = document.querySelector<HTMLElement>("[data-topics]")!;
const wide = matchMedia("(min-width: 64rem) and (min-height: 38rem)");
type Mark = { el: HTMLElement; s: number; f: (u: number, t: number) => number; c: string; time: number };
let events: Mark[] = [], length = 0, size = 0, x = -1, dark = 0;

const month = new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric", timeZone: "UTC" });
/** Where the pen stands on the screen, for a share p of the way along. It moves forward a little as the paper runs out. */
const pen = (p: number) => size * (0.46 + 0.44 * p);
const share = (s: number) => Math.max(0, Math.min(1, (s - size * 0.46) / (length - size + size * 0.44)));
const goTo = (s: number, behavior: ScrollBehavior = "smooth") => {
  const y = wide.matches ? box.offsetTop - parseFloat(getComputedStyle(view).top) + share(s) * (box.offsetHeight - view.offsetHeight) : track.getBoundingClientRect().top + scrollY + s - innerHeight * 0.45;
  scrollTo({ top: y, behavior });
};

function layout() {
  box.classList.add("run"); box.classList.toggle("sideways", wide.matches);
  const shown = [...track.querySelectorAll<HTMLElement>("section li")].filter((l) => !l.hidden && !l.closest<HTMLElement>("section")!.hidden);
  shown.forEach((l, i) => { l.dataset.side = i % 2 ? "below" : "above"; });
  const base = track.getBoundingClientRect();
  events = shown.map((el) => { const r = el.getBoundingClientRect(), css = getComputedStyle(el); return { el, s: wide.matches ? r.left - base.left + 40 : r.top - base.top + 46, f: waves[el.dataset.of!]!, c: css.getPropertyValue("--c").trim(), time: Date.parse(el.querySelector("time")!.dateTime) }; });
  dark = wide.matches ? open.offsetWidth : 0;
  size = wide.matches ? view.clientWidth : innerHeight;
  length = wide.matches ? track.scrollWidth : track.offsetHeight;
  box.style.height = wide.matches ? `${(length - size) * 0.82 + view.offsetHeight}px` : "";
  marks.replaceChildren(...(wide.matches ? [...track.querySelectorAll<HTMLElement>("section:not([hidden])")].map((sec) => {
    const b = document.createElement("button"), s = sec.getBoundingClientRect().left - base.left + 60;
    b.type = "button"; b.textContent = sec.querySelector("h2")!.textContent; b.style.left = `${share(s + 200) * 100}%`; b.addEventListener("click", () => goTo(s + 420)); return b;
  }) : []));
}

function draw(t: number) {
  const side = wide.matches, r = box.getBoundingClientRect();
  let at: number, tip: number;
  if (side) {
    const run = box.offsetHeight - view.offsetHeight, p = Math.max(0, Math.min(1, (view.getBoundingClientRect().top - r.top) / run)), to = p * (length - size);
    x = x < 0 ? to : x + (to - x) * 0.16; if (Math.abs(to - x) < 0.3) x = to;
    track.style.transform = `translate3d(${-x}px,0,0)`; at = x; tip = x + pen(x / (length - size || 1));
    view.style.setProperty("--p", String(x / (length - size || 1)));
  } else { at = -track.getBoundingClientRect().top + canvas.getBoundingClientRect().top; tip = at - canvas.getBoundingClientRect().top + innerHeight * 0.74; }
  for (const e of events) e.el.classList.toggle("on", tip > e.s - 30);

  const { g, w, h } = fit(canvas), long = side ? w : h, mid = (side ? h : w) / 2, high = side ? Math.min(58, h * 0.085) : w * 0.4, reach = side ? 165 : 105;
  const near = events.filter((e) => e.s > at - reach && e.s < at + long + reach);
  const height = (s: number) => Math.sin(s * 0.045 + t * 1.4) * 1.2 + Math.sin(s * 0.013 - t) * 1.4 + near.reduce((n, e) => { const u = (s - e.s) / reach; return Math.abs(u) < 1 ? n + e.f(u, t) * high : n; }, 0);
  const line = (from: number, to: number) => { g.beginPath(); for (let s = Math.max(at - 4, from); s <= Math.min(at + long + 4, to); s += 1.5) side ? g.lineTo(s - at, mid - height(s)) : g.lineTo(mid + height(s), s - at); };
  // The paper still to come: only a ruled line.
  g.lineWidth = 1; g.strokeStyle = "#191c1d47"; g.beginPath(); side ? (g.moveTo(Math.max(tip, dark) - at, mid), g.lineTo(w, mid)) : (g.moveTo(mid, tip - at), g.lineTo(mid, h)); g.stroke();
  if (side && tip < dark) { g.strokeStyle = "#ffffff40"; g.beginPath(); g.moveTo(tip - at, mid); g.lineTo(dark - at, mid); g.stroke(); }
  g.lineWidth = 2.5;
  if (dark > at) { g.strokeStyle = "#ffc20e"; line(0, Math.min(tip, dark)); g.stroke(); }
  g.strokeStyle = "#24282a"; line(dark, tip); g.stroke();
  for (const e of near) if (tip > e.s - reach) {
    const a = e.s - reach - at, b = e.s + reach - at, ink = side ? g.createLinearGradient(a, 0, b, 0) : g.createLinearGradient(0, a, 0, b);
    ink.addColorStop(0, `${e.c}00`); ink.addColorStop(0.22, e.c); ink.addColorStop(0.78, e.c); ink.addColorStop(1, `${e.c}00`);
    g.strokeStyle = ink; g.lineWidth = 3.25; line(Math.max(dark, e.s - reach), Math.min(tip, e.s + reach)); g.stroke();
  }
  const px = tip - at, py = height(tip);
  if (px < long + 10) {
    const [cx, cy] = side ? [px, mid - py] : [mid + py, px];
    g.fillStyle = "#ffc20e55"; g.beginPath(); g.arc(cx, cy, 13 + Math.sin(t * 4) * 2, 0, 7); g.fill();
    g.fillStyle = "#ffc20e"; g.strokeStyle = "#17191a"; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, 6.5, 0, 7); g.fill(); g.stroke();
  }
  if (side) {
    // The date under the pen, between one story and the next.
    const n = events.findIndex((e) => e.s > tip), a = events[n - 1] ?? events[0], b = events[n] ?? events.at(-1);
    if (a && b) { const k = b.s === a.s ? 0 : Math.max(0, Math.min(1, (tip - a.s) / (b.s - a.s))); const text = month.format(a.time + (b.time - a.time) * k); if (when.textContent !== text) when.textContent = text; }
    when.style.transform = `translateX(${px}px)`; when.style.opacity = tip > dark - 40 ? "1" : "0";
  }
}

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
initFilter(bar, () => { if (calm) return; layout(); if (events[0]) { x = -1; goTo(events[0].s + (wide.matches ? 320 : 0), "instant"); draw(performance.now() / 1000); } });
if (!calm) {
  layout();
  new ResizeObserver(layout).observe(document.documentElement);
  wide.addEventListener("change", () => { track.style.transform = ""; x = -1; layout(); });
  live(box, draw);
  // Tabbing to a story brings it under the pen.
  track.addEventListener("focusin", (e) => { const m = events.find((v) => v.el.contains(e.target as Node)); if (wide.matches && m && (e.target as HTMLElement).matches(":focus-visible")) { view.scrollLeft = 0; goTo(m.s + 420, "instant"); } });
}
