/**
 * Buttons that show one topic of a list: [data-topics] holds the buttons, each with the topic in data-topic
 * ("" for all); the items below carry data-of. A [data-group] left with nothing to show is hidden too.
 * The buttons stay hidden until this runs, so without JavaScript the whole list is there.
 *
 * Items glide to their new places where the browser can do it. `done` runs after every change, before that.
 */
const calm = matchMedia("(prefers-reduced-motion: reduce)");
export function initFilter(bar: HTMLElement, done?: (topic: string) => void) {
  const buttons = bar.querySelectorAll<HTMLButtonElement>("button");
  const items = [...document.querySelectorAll<HTMLElement>("[data-of]")], groups = document.querySelectorAll<HTMLElement>("[data-group]");
  // The header is lifted out of the page too, or the moving items would pass over it.
  const fixed = document.querySelectorAll<HTMLElement>(".masthead, [data-sub]");
  const seen = () => items.filter((i) => { const r = i.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < innerHeight; });
  const name = (list: HTMLElement[]) => list.forEach((i) => { i.style.viewTransitionName = `item-${items.indexOf(i)}`; });
  bar.hidden = false;
  delete bar.dataset.wait;
  buttons.forEach((b) => b.addEventListener("click", () => {
    const topic = b.dataset.topic!;
    const change = () => {
      buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      items.forEach((i) => { i.hidden = !!topic && i.dataset.of !== topic; });
      groups.forEach((g) => { g.hidden = !g.querySelector("[data-of]:not([hidden])"); });
      done?.(topic);
    };
    if (calm.matches || !document.startViewTransition) return change();
    fixed.forEach((f, i) => { f.style.viewTransitionName = `fixed-${i}`; });
    name(seen());
    document.startViewTransition(() => { change(); name(seen()); }).finished.finally(() => [...items, ...fixed].forEach((i) => { i.style.viewTransitionName = ""; }));
  }));
}
