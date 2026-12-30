/** Behaviour of the School's inner pages. Every page works without it: it marks the place in the bar and piles up the books. */
import "@/components/naturopathy/shared";

const bar = document.querySelector<HTMLElement>("[data-bar]"), list = bar?.querySelector("ul");
if (bar && list) {
  /* On a narrow screen the bar opens at this page's own entry. */
  const mine = list.querySelector<HTMLElement>("a[aria-current]");
  if (mine) list.scrollTo({ left: mine.offsetLeft - list.offsetLeft - 24, behavior: "instant" });
  /* The site's menu joins the bar once the masthead has gone. */
  const masthead = document.querySelector(".masthead");
  if (masthead) new IntersectionObserver((entries) => bar.toggleAttribute("data-alone", !entries.at(-1)!.isIntersecting)).observe(masthead);
}
