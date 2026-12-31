/** Behaviour of the school's inner pages. Every page reads without it. */
const root = document.querySelector<HTMLElement>(".mi");
if (root) {
  const header = document.querySelector<HTMLElement>("header.masthead, header");
  const menu = header?.querySelector<HTMLElement>(".menu-btn");
  const bar = root.querySelector<HTMLElement>(".mi-bar-in");
  /* The header's real height, for the sticky bar; and room for the Menu & Search box where it hangs over the bar. As on the home page. */
  const measure = () => {
    root.style.setProperty("--head", `${header?.offsetHeight ?? 0}px`);
    if (!header || !menu || !bar) return;
    const m = menu.getBoundingClientRect();
    const hangs = m.bottom > header.getBoundingClientRect().bottom + 1;
    root.style.setProperty("--menu-clear", `${Math.round(hangs ? Math.max(0, bar.getBoundingClientRect().right - m.left + 12) : 0)}px`);
  };
  measure();
  addEventListener("resize", measure, { passive: true });

  /* On a narrow screen the bar opens at this page's own entry. */
  const mine = bar?.querySelector<HTMLElement>("li a[aria-current]"), row = mine?.closest("ul");
  const show = () => { if (mine && row) row.scrollLeft = mine.offsetLeft - row.offsetLeft - (row.clientWidth - mine.offsetWidth) / 2; };
  show();
  void document.fonts.ready.then(show);

  /* The dean's message lights up word by word as it moves up the screen, as on the home page's teleprompter. */
  const words = [...root.querySelectorAll<HTMLElement>(".mi-prompt .lw")];
  if (words.length && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const box = words[0].closest<HTMLElement>(".mi-prompt")!;
    box.classList.add("is-live");
    let queued = false;
    const light = () => {
      queued = false;
      const line = innerHeight * 0.72;
      words.forEach((w) => w.classList.toggle("lit", w.getBoundingClientRect().top < line));
    };
    addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(light); } }, { passive: true });
    light();
  }
}
