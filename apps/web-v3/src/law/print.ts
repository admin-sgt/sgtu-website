/** Ink turning to colour: under the pointer, on focus, and on touch screens as a picture reaches the middle of the screen. */
const spread = (p: HTMLElement, x?: number, y?: number) => {
  const r = p.getBoundingClientRect(), px = (x ?? r.left + r.width / 2) - r.left, py = (y ?? r.top + r.height / 2) - r.top;
  p.style.setProperty("--x", `${px}px`); p.style.setProperty("--y", `${py}px`);
  p.style.setProperty("--to", `${Math.hypot(Math.max(px, r.width - px), Math.max(py, r.height - py)) + 60}px`);
};
const hover = matchMedia("(hover: hover)").matches;
const middle = new IntersectionObserver((all) => all.forEach((e) => { if (e.isIntersecting) { spread(e.target as HTMLElement); e.target.classList.add("wet"); middle.unobserve(e.target); } }), { rootMargin: "-30% 0px -30% 0px" });
document.querySelectorAll<HTMLElement>("[data-print]").forEach((p) => {
  if (p.closest("[data-develop]")) { setTimeout(() => { spread(p); p.classList.add("wet"); }, 1100); return; }
  if (!hover) return middle.observe(p);
  const box = p.closest<HTMLElement>("a, figure") ?? p;
  box.addEventListener("pointerenter", (e) => { spread(p, e.clientX, e.clientY); p.classList.add("wet"); });
  box.addEventListener("pointerleave", (e) => { spread(p, e.clientX, e.clientY); p.classList.remove("wet"); });
  box.addEventListener("focusin", () => { spread(p); p.classList.add("wet"); });
  box.addEventListener("focusout", () => p.classList.remove("wet"));
});
export {};
