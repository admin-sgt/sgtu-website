/** Marks, in a sideways row of links, the section of this page being read, and keeps that link in view. */
const still = matchMedia("(prefers-reduced-motion: reduce)");

/** Only the row moves; the page's own scroll is left alone. */
export function centre(row: HTMLElement, a: HTMLElement, smooth: boolean) {
  const left = a.getBoundingClientRect().left - row.getBoundingClientRect().left + row.scrollLeft;
  row.scrollTo({ left: left - (row.clientWidth - a.offsetWidth) / 2, behavior: smooth && !still.matches ? "smooth" : "auto" });
}

export function follow(row: HTMLElement) {
  const routes = new Map([...row.querySelectorAll<HTMLAnchorElement>("a")].map((a) => [a.hash.slice(1), a]));
  const reading = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const a = routes.get(e.target.id)!;
      if (!e.isIntersecting) { a.removeAttribute("aria-current"); continue; }
      a.setAttribute("aria-current", "location");
      centre(row, a, true);
    }
  }, { rootMargin: "-45% 0px -54% 0px" });
  for (const id of routes.keys()) { const s = document.getElementById(id); if (s) reading.observe(s); }
}
