/** Real heights of the site's header and the school's bar, for what sticks and for where links land; and room for the menu button where it hangs over the bar. */
export function measure(root: HTMLElement) {
  const header = document.querySelector<HTMLElement>("header.masthead, header");
  const nav = root.querySelector<HTMLElement>(".ht-bar")!, inner = nav.querySelector<HTMLElement>(".ht-bar-in")!;
  const menu = header?.querySelector<HTMLElement>(".menu-btn");
  const size = () => {
    root.style.setProperty("--head", `${header?.offsetHeight ?? 0}px`);
    root.style.setProperty("--bar-h", `${nav.offsetHeight}px`);
    if (!header || !menu) return;
    const m = menu.getBoundingClientRect();
    root.style.setProperty("--menu-clear", `${m.bottom > header.getBoundingClientRect().bottom + 1 ? Math.max(0, Math.round(inner.getBoundingClientRect().right - m.left)) : 0}px`);
  };
  size(); addEventListener("resize", size, { passive: true });
}
