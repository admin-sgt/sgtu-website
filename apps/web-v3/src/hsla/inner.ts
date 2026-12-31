/** Behaviour of the school's inner pages. Every page reads without it. */
export {};
const root = document.querySelector<HTMLElement>(".hi");
if (root) {
  const header = document.querySelector<HTMLElement>("header.masthead, header");
  const menu = header?.querySelector<HTMLElement>(".menu-btn");
  const bar = root.querySelector<HTMLElement>(".hi-bar-in");
  /* The header's real height, for the sticky bar; and room for the Menu & Search box where it hangs over the bar. As on the home page. */
  const measure = () => {
    root.style.setProperty("--head", `${header?.offsetHeight ?? 0}px`);
    if (!header || !menu || !bar) return;
    const m = menu.getBoundingClientRect(), hangs = m.bottom > header.getBoundingClientRect().bottom + 1;
    root.style.setProperty("--menu-clear", `${Math.round(hangs ? Math.max(0, bar.getBoundingClientRect().right - m.left) : 0)}px`);
  };
  measure();
  addEventListener("resize", measure, { passive: true });

  /* On a narrow screen the bar opens at this page's own entry. */
  const mine = bar?.querySelector<HTMLElement>("li a[aria-current]"), row = mine?.closest("ul");
  const show = () => { if (mine && row) row.scrollLeft = mine.offsetLeft - row.offsetLeft - (row.clientWidth - mine.offsetWidth) / 2; };
  show();
  void document.fonts.ready.then(show);
}
