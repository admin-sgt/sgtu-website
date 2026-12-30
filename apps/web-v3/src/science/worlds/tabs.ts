/** The department tabs. Any link to a department, anywhere on the page, brings it onto the stage. */
const root = document.querySelector<HTMLElement>("[data-departments]")!;
const list = root.querySelector<HTMLElement>("[data-tabs]")!;
const tabs = [...list.querySelectorAll<HTMLAnchorElement>("[data-tab]")];
const panel = (t: HTMLElement) => document.getElementById(t.dataset.tab!)!;
let now = -1;

function show(i: number) {
  if (i === now) return;
  now = i;
  tabs.forEach((t, k) => { t.setAttribute("aria-selected", String(k === i)); t.tabIndex = k === i ? 0 : -1; panel(t).hidden = k !== i; });
}
list.setAttribute("role", "tablist"); list.setAttribute("aria-label", "Departments");
tabs.forEach((t, i) => {
  const p = panel(t); t.setAttribute("role", "tab"); t.setAttribute("aria-controls", p.id); p.setAttribute("role", "tabpanel"); p.setAttribute("aria-labelledby", t.id);
  t.addEventListener("keydown", (e) => {
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (to === undefined) return;
    e.preventDefault(); const k = (to + tabs.length) % tabs.length; tabs[k]!.click(); tabs[k]!.focus({ preventScroll: true });
  });
});
const find = (hash: string) => tabs.findIndex((t) => `#${t.dataset.tab}` === hash);
document.addEventListener("click", (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]'), i = a ? find(a.hash) : -1;
  if (i < 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault(); show(i); history.replaceState(history.state, "", a!.hash);
  root.scrollIntoView();
});
const start = find(location.hash); show(Math.max(0, start));
if (start >= 0) requestAnimationFrame(() => root.scrollIntoView({ behavior: "instant" }));
addEventListener("hashchange", () => { const i = find(location.hash); if (i >= 0) { show(i); root.scrollIntoView(); } });
export {};
