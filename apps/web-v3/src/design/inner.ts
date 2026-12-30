/** Behaviour for the School of Design's inner pages. Everything here improves a page that already works without it. */
import { schoolBar } from "@/components/design/bar";
import { swipeRows } from "@/components/design/swipe";
import { photoViewer } from "@/components/design/viewer";
import { swingTags } from "@/components/design/tags";

schoolBar();
photoViewer();
swipeRows();
/* On a narrow screen the bar opens at this page's own entry. */
const mine = document.querySelector<HTMLElement>("[data-bar] li a[aria-current]"), row = mine?.closest("ul");
if (mine && row) row.scrollTo({ left: mine.offsetLeft - row.offsetLeft - 24, behavior: "instant" });
const rail = document.querySelector<HTMLElement>("[data-rail]");
if (rail) swingTags(rail);

/* The headline may wrap once its own font is in (see school-design.css). */
const title = document.querySelector<HTMLElement>(".sod h1");
if (title) title.dataset.set = "";

/* A programme's picture: the tape uncovers the finished piece. It is pulled once as the page opens, to show that it can be. */
const stage = document.querySelector<HTMLElement>("[data-stage]");
if (stage) {
  const tape = stage.querySelector("input")!, GRIP = 44;
  const cut = () => {
    const w = stage.clientWidth;
    stage.style.setProperty("--cut", `${(100 * (GRIP / 2 + (tape.valueAsNumber / 100) * (w - GRIP))) / w}%`);
  };
  const rest = tape.valueAsNumber;
  tape.disabled = false;
  tape.addEventListener("input", cut);
  new ResizeObserver(cut).observe(stage);
  if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    let from: number | undefined, held = false;
    ["pointerdown", "keydown"].forEach((t) => tape.addEventListener(t, () => { held = true; }));
    const pull = (now: number) => {
      from ??= now;
      const t = Math.min(1, (now - from) / 1500), ease = 1 - (1 - t) ** 3;
      if (held) return;
      tape.value = String(94 + (rest - 94) * ease);
      cut();
      if (t < 1) requestAnimationFrame(pull);
    };
    tape.value = "94"; cut();
    requestAnimationFrame(pull);
  }
}

/* News: one year at a time. Without this, all the years stand under each other and the list links to each. */
const years = document.querySelector<HTMLElement>("[data-years]");
if (years) {
  const tabs = [...years.querySelectorAll<HTMLAnchorElement>(".study-levels a")];
  const panels = tabs.map((t) => document.getElementById(t.hash.slice(1))!);
  tabs[0].closest("ul")!.setAttribute("role", "tablist");
  const open = (i: number, focus = false) => {
    tabs.forEach((t, k) => { t.setAttribute("aria-selected", String(k === i)); t.tabIndex = k === i ? 0 : -1; panels[k].hidden = k !== i; });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.parentElement!.setAttribute("role", "presentation");
    t.setAttribute("role", "tab"); t.id = `${panels[i].id}-tab`; t.setAttribute("aria-controls", panels[i].id);
    panels[i].setAttribute("role", "tabpanel"); panels[i].setAttribute("aria-labelledby", t.id);
    t.addEventListener("click", (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); open(i); history.replaceState(null, "", t.hash); });
    t.addEventListener("keydown", (e) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1, " ": i }[e.key];
      if (to === undefined) return;
      e.preventDefault(); open((to + tabs.length) % tabs.length, true);
    });
  });
  const asked = () => open(Math.max(0, panels.findIndex((p) => `#${p.id}` === location.hash)));
  addEventListener("hashchange", asked);
  asked();
}
