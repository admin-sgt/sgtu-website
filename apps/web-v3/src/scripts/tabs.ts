/**
 * ARIA tabs: wires a [role=tablist] to the panels its tabs control.
 * Arrow keys (left/right, or up/down for a vertical list), Home and End move
 * between tabs. Panels stay visible until this runs, so the content works
 * without JavaScript. Returns `select` so callers can move to a tab.
 */
export function initTabs(list: HTMLElement, onSelect?: (i: number) => void) {
  const tabs = [...list.querySelectorAll<HTMLButtonElement>("[role=tab]")];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls")!)!);
  const vertical = list.getAttribute("aria-orientation") === "vertical";
  const select = (i: number, focus = false) => {
    tabs.forEach((t, j) => {
      t.setAttribute("aria-selected", String(i === j));
      t.tabIndex = i === j ? 0 : -1;
      panels[j].hidden = i !== j;
    });
    if (focus) tabs[i].focus();
    onSelect?.(i);
  };
  list.hidden = false;
  select(Math.max(0, tabs.findIndex((t) => t.getAttribute("aria-selected") === "true")));
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      const n = tabs.length;
      const next = vertical ? "ArrowDown" : "ArrowRight";
      const prev = vertical ? "ArrowUp" : "ArrowLeft";
      const to = { [next]: (i + 1) % n, [prev]: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
      if (to !== undefined) { e.preventDefault(); select(to, true); }
    });
  });
  return select;
}
