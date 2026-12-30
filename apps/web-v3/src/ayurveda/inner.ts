/** Behaviour for the faculty's inner pages. Everything here improves a page that already works without it. The rows, plates and drawings move as on /ayurveda. */
import "@/components/ayurveda/page";

const bar = document.querySelector<HTMLElement>("[data-bar]"), list = bar?.querySelector("ul");
if (bar && list) {
  const links = [...list.querySelectorAll<HTMLAnchorElement>("a")], mine = links.find((a) => a.hasAttribute("aria-current"));
  const show = (a: HTMLElement) => list.scrollTo({ left: a.offsetLeft - list.offsetLeft - 24, behavior: "instant" });
  /* On a narrow screen the bar opens at this page's own entry. */
  if (mine) show(mine);
  /* On a programme it marks the part being read. */
  const parts = new Map(links.filter((a) => a.hash && a.pathname === location.pathname).map((a) => [a.hash.slice(1), a])), visible = new Set<string>();
  const reading = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) visible.add(e.target.id); else visible.delete(e.target.id);
    const now = [...parts.keys()].find((id) => visible.has(id));
    parts.forEach((a, id) => { if (id !== now) a.removeAttribute("aria-current"); else if (!a.hasAttribute("aria-current")) { a.setAttribute("aria-current", "true"); show(a); } });
  }, { rootMargin: "-40% 0px -55% 0px" });
  parts.forEach((_, id) => { const el = document.getElementById(id); if (el) reading.observe(el); });
  /* The site's menu joins the bar once the masthead has gone. */
  const masthead = document.querySelector(".masthead");
  if (masthead) new IntersectionObserver((entries) => bar.toggleAttribute("data-alone", !entries.at(-1)!.isIntersecting)).observe(masthead);
}
