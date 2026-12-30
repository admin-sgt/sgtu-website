/** Behaviour for the School of Commerce and Management's inner pages. Everything here improves a page that already works without it. */
import "@/components/business/bar";
import "@/components/business/cards";

/* On a narrow screen the bar opens at this page's own entry. */
const mine = document.querySelector<HTMLElement>("[data-bar] li a[aria-current]"), row = mine?.closest("ul");
if (mine && row) row.scrollTo({ left: mine.offsetLeft - row.offsetLeft - 24, behavior: "instant" });
