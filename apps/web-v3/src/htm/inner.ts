/** Behaviour of the school's inner pages. Without it everything is there, uncovered. */
import { measure } from "./measure";
const root = document.querySelector<HTMLElement>(".hti");
if (root) {
  root.classList.add("sh-js");
  measure(root);
  /* On a narrow screen the bar opens at this page's own entry. */
  const mine = root.querySelector<HTMLElement>(".ht-bar-list a[aria-current]"), row = mine?.closest("ol");
  if (mine && row) row.scrollTo({ left: mine.offsetLeft - row.offsetLeft - 24, behavior: "instant" });
  /* A dish is uncovered when it comes into view. */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -18% 0px" });
  root.querySelectorAll("[data-dish], [data-reveal]").forEach((x) => io.observe(x));
}
