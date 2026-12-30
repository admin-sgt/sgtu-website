/** The school's bar, on its page and on the inner pages (src/business). */
import { $, all } from "./dom";

/* The school's bar: the section being read has its seat pulled out, and the site menu joins once the masthead has gone. */
const bar = $("[data-bar]");
if (bar) {
  const list = $("ul", bar)!, links = new Map(all<HTMLAnchorElement>("ul a", bar).map((a) => [a.hash.slice(1), a])), visible = new Set<string>();
  const io = new IntersectionObserver((es) => {
    for (const e of es) e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id);
    const first = [...links.keys()].find((id) => visible.has(id));
    links.forEach((a, id) => {
      if (id !== first) return a.removeAttribute("aria-current");
      if (a.hasAttribute("aria-current")) return;
      a.setAttribute("aria-current", "true");
      list.scrollTo({ left: a.offsetLeft - list.offsetLeft - 24 });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  links.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  const masthead = $(".masthead"), fixed = !!$("ul a[aria-current]", bar); // on an inner page, its own entry
  if (masthead) new IntersectionObserver((es) => {
    const top = es.at(-1)!.isIntersecting;
    bar.toggleAttribute("data-alone", !top);
    if (top && !fixed) list.scrollTo({ left: 0 });
  }).observe(masthead);
}
