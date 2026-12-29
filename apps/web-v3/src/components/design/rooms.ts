/**
 * The studios, walked past sideways. On wide screens the section holds still
 * while the page's own scroll moves the rooms along; on phones, and with reduced
 * motion, it is a row to swipe. Either way each room starts as a pencil drawing
 * made from its photograph and turns into the photograph as it comes in.
 *
 * Without JavaScript the row scrolls sideways and shows the photographs.
 */
import { pixels } from "./photo";

/** How far the rooms move for each pixel scrolled. */
const PACE = 1.9;
const clamp = (x: number) => Math.min(1, Math.max(0, x));

/** A pencil drawing of a photograph: divided by its own blurred negative, only the edges are left. */
async function pencil(img: HTMLImageElement, canvas: HTMLCanvasElement) {
  const photo = await pixels(img.currentSrc);
  const w = (canvas.width = Math.round(canvas.clientWidth * 1.25)), h = (canvas.height = Math.round(canvas.clientHeight * 1.25));
  const g = canvas.getContext("2d");
  if (!g || !w || !h) return;
  // The same crop as the picture's object-fit and object-position.
  const [fx, fy] = getComputedStyle(img).objectPosition.split(" ").map((x) => parseFloat(x) / 100);
  const k = Math.max(w / photo.width, h / photo.height), iw = photo.width * k, ih = photo.height * k;
  g.drawImage(photo, (w - iw) * fx, (h - ih) * fy, iw, ih);
  photo.close();
  g.globalCompositeOperation = "saturation"; g.fillStyle = "#808080"; g.fillRect(0, 0, w, h);
  const small = (scale: number, from: CanvasImageSource) => {
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w / scale)); c.height = Math.max(1, Math.round(h / scale));
    const x = c.getContext("2d")!;
    x.imageSmoothingQuality = "high"; x.drawImage(from, 0, 0, c.width, c.height);
    return c;
  };
  const soft = small(2, small(7, small(3, canvas))), n = soft.getContext("2d")!;
  n.globalCompositeOperation = "difference"; n.fillStyle = "#fff"; n.fillRect(0, 0, soft.width, soft.height);
  g.globalCompositeOperation = "color-dodge"; g.imageSmoothingQuality = "high"; g.drawImage(soft, 0, 0, w, h);
  // Press harder.
  g.globalCompositeOperation = "multiply";
  const line = small(1, canvas);
  g.drawImage(line, 0, 0); g.drawImage(line, 0, 0);
}

export function walkRooms(root: HTMLElement) {
  const pin = root.querySelector<HTMLElement>("[data-rooms-pin]"), view = root.querySelector<HTMLElement>("[data-rooms-view]"), run = view?.querySelector<HTMLElement>("ul");
  if (!pin || !view || !run) return;
  const rooms = [...run.querySelectorAll<HTMLElement>("[data-view]")].map((el) => ({ el, img: el.querySelector("img")!, canvas: el.querySelector("canvas")!, x: 0, w: 1, shown: -1 }));
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const wide = matchMedia("(min-width: 48rem) and (min-height: 34rem)");
  let pinned = false, travel = 0, frame = 0;
  const top = () => parseFloat(getComputedStyle(pin).insetBlockStart) || 0;

  const move = () => {
    frame = 0;
    let shift = view.scrollLeft;
    if (pinned) {
      shift = clamp((top() - root.getBoundingClientRect().top) / Math.max(1, root.offsetHeight - pin.offsetHeight)) * travel;
      run.style.transform = `translate3d(${-shift.toFixed(1)}px,0,0)`;
    }
    const along = travel > 0 ? shift / travel : 1, width = view.clientWidth;
    // Everything to the left of this line has been made; everything to the right is still a drawing.
    const line = width * (pinned ? 0.6 + 0.4 * along : 0.88 + 0.12 * along);
    for (const r of rooms) {
      const made = clamp((line - (r.x - shift)) / r.w);
      if (made === r.shown) continue;
      r.shown = made;
      r.img.style.clipPath = made === 1 ? "" : `inset(0 ${((1 - made) * 100).toFixed(2)}% 0 0)`;
    }
  };
  const ask = () => { frame ||= requestAnimationFrame(move); };
  const measure = () => {
    pinned = wide.matches;
    root.toggleAttribute("data-pinned", pinned);
    if (!pinned) run.style.transform = "";
    travel = Math.max(0, run.scrollWidth - view.clientWidth);
    root.style.blockSize = pinned ? `${pin.offsetHeight + Math.round(travel / PACE)}px` : "";
    const from = run.getBoundingClientRect().left;
    for (const r of rooms) { const b = r.el.getBoundingClientRect(); r.x = b.left - from + (pinned ? 0 : run.offsetLeft); r.w = b.width; }
    move();
  };
  measure();
  addEventListener("resize", measure, { passive: true });
  wide.addEventListener("change", measure); // Safari says it is wide enough only after "resize"
  document.fonts.ready.then(measure);
  addEventListener("scroll", () => { if (pinned) ask(); }, { passive: true });
  view.addEventListener("scroll", ask, { passive: true });

  /* Tabbing to a room that is off to the side brings it in. */
  run.addEventListener("focusin", (e) => {
    const r = rooms.find((x) => x.el === (e.target as HTMLElement).closest("[data-view]"));
    if (!pinned || !r) return;
    const want = clamp((r.x + r.w / 2 - view.clientWidth * 0.42) / Math.max(1, travel));
    scrollTo({ top: scrollY + root.getBoundingClientRect().top - top() + want * (root.offsetHeight - pin.offsetHeight), behavior: "instant" });
  });

  /* The drawings are made shortly before they are needed. */
  const near = new IntersectionObserver((es) => { const e = es.at(-1)!;
    if (!e.isIntersecting) return;
    near.disconnect();
    for (const r of rooms) {
      r.img.loading = "eager";
      const draw = () => { pencil(r.img, r.canvas).then(() => { r.el.dataset.drawn = ""; }, () => {}); };
      if (r.img.complete && r.img.naturalWidth) draw(); else r.img.addEventListener("load", draw, { once: true });
    }
  }, { rootMargin: "1200px 0px" });
  near.observe(root);
}
