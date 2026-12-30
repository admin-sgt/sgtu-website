/** Behaviour for the Faculty of Pharmacy's inner pages: that of the faculty's page, which looks for each part before it does anything to it. */
import "@/components/pharmacy/page";

/* On a narrow screen the bar opens at this page's own entry. */
const mine = document.querySelector<HTMLElement>("[data-bar] li a[aria-current]"), row = mine?.closest("ul");
if (mine && row) row.scrollTo({ left: mine.offsetLeft - row.offsetLeft - 24, behavior: "instant" });
