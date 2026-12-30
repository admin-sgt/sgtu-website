/** School menu: marks the part of the page on screen, and carries the site menu once the masthead has gone. */
export function schoolBar() {
  const nav = document.querySelector<HTMLElement>("[data-bar]");
  if (!nav) return;
  const list = nav.querySelector("ul")!;
  const links = new Map([...nav.querySelectorAll<HTMLAnchorElement>("ul a")].map((a) => [a.hash.slice(1), a]));
  /* On a narrow screen the list runs on under Apply: an entry reached with the keyboard comes fully into view. */
  list.addEventListener("focusin", (e) => (e.target as HTMLElement).scrollIntoView({ block: "nearest", inline: "nearest" }));
  const visible = new Set<string>();
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id);
    const first = [...links.keys()].find((id) => visible.has(id));
    links.forEach((a, id) => {
      if (id !== first) return a.removeAttribute("aria-current");
      if (a.hasAttribute("aria-current")) return;
      a.setAttribute("aria-current", "true");
      list.scrollTo({ left: a.offsetLeft - list.offsetLeft - 24 });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  links.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  const masthead = document.querySelector(".masthead");
  if (masthead) new IntersectionObserver((es) => nav.toggleAttribute("data-alone", !es.at(-1)!.isIntersecting)).observe(masthead);
}
