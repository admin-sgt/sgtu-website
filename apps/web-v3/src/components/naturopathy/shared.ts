/** What /naturopathy and its inner pages both need: finding things, and what is laid out once. */
export const root = document.querySelector<HTMLElement>(".nat")!;
export const all = <T extends Element = HTMLElement>(q: string, from: ParentNode = root) => [...from.querySelectorAll<T>(q)];
export const one = <T extends Element = HTMLElement>(q: string, from: ParentNode = root) => from.querySelector<T>(q);
/** Tells whether an element is on the screen, or nearly. */
export const seen = (el: Element, change: (on: boolean) => void, rootMargin = "0px") => new IntersectionObserver((e) => change(e[e.length - 1].isIntersecting), { rootMargin }).observe(el);

/* ── What is laid out once ─────────────────────────────────────────── */
/** The rolls of linen are unrolled, and the books are piled up, when the reader comes to them. */
for (const box of all("[data-mats], [data-books]")) {
  box.dataset.waiting = "";
  seen(box, (v) => { if (v) delete box.dataset.waiting; }, "0px 0px -25% 0px");
}
