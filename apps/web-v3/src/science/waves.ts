/**
 * What the recorder draws for each department, from -1 to 1 along the paper and about -1 to 1 in height; t is seconds.
 * Physics a wave packet, chemistry the peaks of a spectrum, mathematics a bell curve with its ripples,
 * forensic science the pulse of a polygraph, environment a slow swell. The whole faculty is all of it at once.
 */
const bell = (u: number, at: number, w: number) => Math.exp(-(((u - at) / w) ** 2));
const edge = (u: number) => (Math.abs(u) >= 1 ? 0 : Math.cos((u * Math.PI) / 2) ** 2);
export const waves: Record<string, (u: number, t: number) => number> = {
  physics: (u, t) => bell(u, 0, 0.42) * Math.cos(u * 26 - t * 3.2) * edge(u),
  chemistry: (u, t) => (bell(u, -0.42, 0.07) * 0.55 + bell(u, -0.1, 0.055) * (0.95 + 0.06 * Math.sin(t * 2)) + bell(u, 0.12, 0.05) * 0.4 + bell(u, 0.46, 0.08) * (0.7 + 0.08 * Math.sin(t * 1.4 + 1)) - 0.12) * edge(u * 0.98),
  mathematics: (u, t) => (bell(u, 0, 0.24) * 1.25 - 0.3 + 0.12 * Math.sin(u * 40 - t * 2)) * edge(u),
  forensic: (u, t) => { const k = (((u * 2.6 - t * 0.32) % 1) + 1) % 1; return (bell(k, 0.3, 0.035) * 1.05 - bell(k, 0.385, 0.03) * 0.62 + bell(k, 0.62, 0.07) * 0.24 - bell(k, 0.22, 0.03) * 0.15) * edge(u) ** 0.5; },
  environment: (u, t) => Math.sin(u * 8 - t * 1.1) * 0.72 * edge(u) + Math.sin(u * 17 - t * 1.7) * 0.14 * edge(u),
  faculty: (u, t) => (Math.sin(u * u * 34 - t * 2.4) * 0.62 + bell(u, 0, 0.12) * 0.5) * edge(u),
};
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Sizes a canvas for the screen and gives back its pen, scaled to CSS pixels. */
export function fit(c: HTMLCanvasElement) {
  const d = Math.min(devicePixelRatio, 2), w = c.clientWidth, h = c.clientHeight;
  if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
  const g = c.getContext("2d")!; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); g.lineJoin = "round"; g.lineCap = "round";
  return { g, w, h };
}
/** Runs draw(seconds) while the element is on screen; once only for people who ask for less motion. */
export function live(el: HTMLElement, draw: (t: number) => void) {
  let on = false;
  const loop = (ms: number) => { if (!on) return; draw(ms / 1000); if (!calm) requestAnimationFrame(loop); };
  new IntersectionObserver(([e]) => { const was = on; on = e!.isIntersecting; if (on && !was) requestAnimationFrame(loop); }).observe(el);
  if (calm) addEventListener("resize", () => draw(1));
}

/** Every [data-wave] canvas: its department's wave, repeated across the width in a few faint echoes. */
document.querySelectorAll<HTMLCanvasElement>("canvas[data-wave]").forEach((c) => {
  const f = waves[c.dataset.wave!]!, echoes = Number(c.dataset.echoes ?? 1), start = performance.now() / 1000;
  live(c, (t) => {
    const { g, w, h } = fit(c), css = getComputedStyle(c), drawn = calm ? w : Math.min(1, (t - start) / 1.6) * w, unit = Math.min(300, w / 2.2);
    for (let e = echoes - 1; e >= 0; e--) {
      g.beginPath();
      for (let x = 0; x <= drawn; x += 2) { const k = Math.floor(x / (unit * 2)), u = (x - k * unit * 2) / unit - 1; g.lineTo(x, h / 2 - f(u, t - e * 0.22) * h * 0.44 * (1 - e * 0.15) * (0.65 + 0.35 * Math.sin(k * 2.1 + 1.4))); }
      g.strokeStyle = css.getPropertyValue(e % 2 ? "--c2" : "--c"); g.globalAlpha = e ? 0.75 - e * 0.09 : 1; g.lineWidth = e ? 1.25 : 2.75; g.stroke();
    }
  });
});
