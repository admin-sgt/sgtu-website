/** Small helpers shared by the school's scripts. */
export const $ = <T extends Element = HTMLElement>(q: string, from: ParentNode = document) => from.querySelector<T>(q);
export const all = <T extends Element = HTMLElement>(q: string, from: ParentNode = document) => [...from.querySelectorAll<T>(q)];
/** Runs once, when an element is within `margin` of the screen. */
export const near = (el: Element, margin: string, run: () => void) => {
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); run(); } }, { rootMargin: margin });
  io.observe(el);
};
/** Pictures off to the side, or in a drawing not drawn yet, are not fetched by the browser on its own; these are, once they are two screens away. */
export const fetchAll = (row: Element) => near(row, "200% 0px", () => all<HTMLImageElement>("img", row).forEach((i) => { i.loading = "eager"; }));
export const calm = matchMedia("(prefers-reduced-motion: reduce)");
