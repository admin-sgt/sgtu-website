/** A row of people that runs past the edge of the screen can be scrolled from the keyboard, unless it moves by itself. */
export function swipeRows() {
  document.querySelectorAll<HTMLElement>("[data-swipe]").forEach((row) => {
    new ResizeObserver(() => {
      const longer = getComputedStyle(row).overflowX === "auto" && row.scrollWidth > row.clientWidth + 1;
      if (longer) row.tabIndex = 0; else row.removeAttribute("tabindex");
    }).observe(row);
  });
}
