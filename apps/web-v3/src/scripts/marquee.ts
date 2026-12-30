/**
 * A row of cards that goes by itself, without end and without waiting for the page's scroll: the news of the school pages.
 * `row` is an ordinary sideways scroller and `list` the flex or grid list in it, so a finger, a trackpad and the keyboard can take over
 * at any time. The list is followed by copies of itself; once the first copy stands where the first card stood, the row starts again there.
 * A resting pointer does not stop it. The keyboard, a finger and an open window do. For those who asked for less motion nothing moves
 * and there are no copies: the row is then only scrolled by hand.
 */
const still = matchMedia("(prefers-reduced-motion: reduce)");
type Options = {
  /** Pixels a second. */
  speed?: number;
  /** After the copies are made and whenever sizes change. Read positions here, not in `moved`. */
  laid?: () => void;
  /** With every step: how far the row is scrolled. */
  moved?: (x: number) => void;
  /** The row has gone back (-1) or forward (1) by the length of one list, so every card has changed places with its copy. */
  wrapped?: (way: number) => void;
};
export type Marquee = ReturnType<typeof marquee>;

export function marquee(row: HTMLElement, list: HTMLElement, { speed = 55, laid, moved, wrapped }: Options = {}) {
  const own = [...list.children] as HTMLElement[], holds = new Set<string>();
  /** `round` is the length of one list with the gap after it, `lead` the space before the first card. */
  let x = 0, round = 0, lead = 0, push = 0, rate = 0, on = false, frame = 0, last = 0, release = 0, looked = 0, sets = 1;
  let waiting: HTMLImageElement[] = [];
  const left = (el: Element) => el.getBoundingClientRect().left;
  const live = () => sets > 1 && !still.matches;

  const add = () => {
    list.append(...own.map((li) => {
      const copy = li.cloneNode(true) as HTMLElement;
      // A copy can be clicked like the card itself, but the keyboard and a screen reader meet every card once.
      copy.setAttribute("aria-hidden", "true"); copy.dataset.copy = ""; copy.removeAttribute("id");
      copy.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
      copy.querySelectorAll<HTMLElement>("a, button").forEach((el) => { el.tabIndex = -1; });
      return copy;
    }));
    sets++;
  };
  const lay = () => {
    if (!still.matches && own.length) {
      if (sets === 1) add();
      const was = round;
      round = left(list.children[own.length]!) - left(own[0]!); lead = left(own[0]!) - left(list);
      while (round > 0 && sets < Math.ceil(row.clientWidth / round) + 1) add();
      if (was && round && was !== round) { x *= round / was; row.scrollLeft = x; }
      waiting = [...list.querySelectorAll<HTMLImageElement>("img[loading=lazy]")];
    }
    row.style.scrollSnapType = live() ? "none" : "";
    if (!live()) list.style.transform = "";
    laid?.(); moved?.(live() ? x : row.scrollLeft); update();
  };
  /** The browser fetches a picture at the side only once it can be seen; these are fetched a little earlier. */
  const fetchNext = (now: number) => {
    if (now - looked < 400) return;
    looked = now; const edge = row.getBoundingClientRect().right + row.clientWidth;
    waiting = waiting.filter((img) => { if (left(img) > edge) return true; img.loading = "eager"; return false; });
  };
  /** Whole pixels are scrolled and the rest is a transform, which keeps slow movement smooth. */
  const place = () => {
    if (x >= round + lead) { x -= round; wrapped?.(-1); } else if (x < 0) { x += round; wrapped?.(1); }
    const whole = Math.floor(x);
    row.scrollLeft = whole; list.style.transform = `translate3d(${(whole - x).toFixed(3)}px,0,0)`;
    moved?.(x);
  };
  const free = () => !holds.size && !document.querySelector("dialog[open]");
  const step = (now: number) => {
    const ms = Math.min(64, Math.max(0, now - last)); last = now;
    fetchNext(now);
    const part = push * (1 - Math.exp(-ms / 170)); push = Math.abs(push - part) < 0.5 ? 0 : push - part;
    rate += ((free() ? 1 : 0) - rate) * (1 - Math.exp(-ms / 180));
    x += part + (speed * rate * ms) / 1000;
    place();
    frame = 0; update();
  };
  /** A finger or the arrow keys move the scroller itself; where that has got to is where the row goes on. */
  const sync = () => { if (Math.abs(row.scrollLeft - Math.floor(x)) > 1.5) x = row.scrollLeft; };
  function update() {
    const go = live() && round > 0 && on && (!holds.size || push !== 0);
    if (go && !frame) { if (performance.now() - last > 200) { sync(); last = performance.now(); } frame = requestAnimationFrame(step); }
    if (!go && frame) { cancelAnimationFrame(frame); frame = 0; }
  }
  const hold = (why: string) => { holds.add(why); rate = 0; if (why !== "hand") push = 0; last = 0; update(); };
  const let_ = (why: string) => { holds.delete(why); last = 0; update(); };

  row.addEventListener("scroll", () => { if (frame) return; if (live()) sync(); moved?.(live() ? x : row.scrollLeft); }, { passive: true });
  row.addEventListener("wheel", (e) => {
    if (!live() || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault(); if (!frame) sync();
    x += Math.max(-round, Math.min(round, e.deltaX)); place();
  }, { passive: false });
  row.addEventListener("touchstart", () => { clearTimeout(release); hold("finger"); }, { passive: true });
  for (const end of ["touchend", "touchcancel"]) row.addEventListener(end, () => { clearTimeout(release); release = window.setTimeout(() => let_("finger"), 1500); }, { passive: true });
  row.addEventListener("focusin", () => { if (row.matches(":focus-visible") || row.querySelector(":focus-visible")) hold("keys"); });
  row.addEventListener("focusout", () => let_("keys"));
  new IntersectionObserver((es) => { on = es.at(-1)!.isIntersecting; update(); }, { rootMargin: "80px" }).observe(row);
  still.addEventListener("change", lay);

  return {
    /** Starts it; `laid` and `moved` are called from here on. */
    start() { new ResizeObserver(lay).observe(row); lay(); return this; },
    get live() { return live(); },
    /** The length of one list. */
    get round() { return round; },
    /** The list's own cards and their copies, one list after another. */
    get cards() { return [...list.children] as HTMLElement[]; },
    own: own.length,
    /** Moves it on by so many pixels, softly. */
    by(px: number) { if (!live()) return row.scrollBy({ left: px, behavior: still.matches ? "auto" : "smooth" }); if (!frame) sync(); push += px; update(); },
    /** Brings a place of the list to the front: at once, or softly. */
    to(at: number, soft = true) {
      if (!live()) return row.scrollTo({ left: at, behavior: "auto" });
      if (!frame) sync();
      push = soft ? at - x : 0; if (!soft) { x = at; place(); } update();
    },
    /** Holds it while a hand is on something that steers it. */
    hand(is: boolean) { if (is) hold("hand"); else let_("hand"); },
  };
}
