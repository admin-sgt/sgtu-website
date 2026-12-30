/** Loads every picture in a passing row together as the row comes near, so none is blank when it slides in. */
export function loadTogether(row: Element) {
  new IntersectionObserver(([e], o) => {
    if (!e!.isIntersecting) return;
    o.disconnect();
    row.querySelectorAll("img").forEach((i) => { i.loading = "eager"; });
  }, { rootMargin: "1500px" }).observe(row);
}
