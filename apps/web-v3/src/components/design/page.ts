/** Behaviour for the School of Design page. Everything here improves a page that already works without it. */
import { dyeCloth } from "./dye-gl";
import { heroPicture } from "./hero-gl";
import { walkRooms } from "./rooms";
import { swingTags } from "./tags";
import type { FormId } from "./forms";

/* Where a reload has already put the reader, or 0; see the end. */
const place = scrollY;

/* 1. Hero: from sketch to finished piece. */
const stage = document.querySelector<HTMLElement>("[data-hero-stage]");
if (stage) heroPicture(stage);
/* The headline may wrap once its own font is in. Earlier, a wider stand-in could wrap it and make the page jump. */
const title = document.querySelector<HTMLElement>(".sod h1");
if (title) {
  const set = () => { title.dataset.set = ""; };
  document.fonts.load('900 1em "Fraunces Variable"', title.textContent!).then(set, set);
}

/* 2. Placed: the companies' tags. */
const rail = document.querySelector<HTMLElement>("[data-rail]");
if (rail) swingTags(rail);

/* 3. School menu: mark the part of the page on screen, and carry the site menu once the masthead has gone. */
const nav = document.querySelector<HTMLElement>("[data-bar]");
if (nav) {
  const list = nav.querySelector("ul")!;
  const links = new Map([...nav.querySelectorAll<HTMLAnchorElement>("ul a")].map((a) => [a.hash.slice(1), a]));
  /* On a narrow screen the list runs on under Apply: an entry reached with the keyboard comes fully into view. */
  list.addEventListener("focusin", (e) => (e.target as HTMLElement).scrollIntoView({ block: "nearest", inline: "nearest" }));
  const visible = new Set<string>();
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id);
    const first = [...links.keys()].find((id) => visible.has(id));
    links.forEach((a, id) => {
      if (id !== first) return a.removeAttribute("aria-current");
      if (a.hasAttribute("aria-current")) return;
      a.setAttribute("aria-current", "true");
      list.scrollTo({ left: a.offsetLeft - list.offsetLeft - 24 });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  links.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  const masthead = document.querySelector(".masthead");
  if (masthead) new IntersectionObserver((es) => nav.toggleAttribute("data-alone", !es.at(-1)!.isIntersecting)).observe(masthead);
}

/* 4. About's drawings and the accreditation box are made in front of you, and the lights go on over the advisory board, once, when they come into view. */
const playWhenSeen = (els: HTMLElement[], when: IntersectionObserverInit) => {
  const seen = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    (e.target as HTMLElement).dataset.play = "";
    seen.unobserve(e.target);
  }), when);
  els.forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return; // already on screen: leave it finished
    el.dataset.play = "wait";
    seen.observe(el);
  });
};
if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const tiles = [...document.querySelectorAll<SVGElement>("[data-drawings] svg")].map((svg) => svg.closest("li")!);
  playWhenSeen(tiles, { threshold: 0.5 });
  /* A drawing is made again when it is pointed at. */
  tiles.forEach((tile) => tile.addEventListener("pointerenter", () => {
    const moves = tile.querySelector("svg")!.getAnimations({ subtree: true });
    if (moves.every((m) => m.playState === "finished")) moves.forEach((m) => { m.currentTime = 0; m.play(); });
  }));
  /* The wall and the box can be taller than the screen, so they are judged by their top edges. */
  playWhenSeen([...document.querySelectorAll<HTMLElement>(".board, .approvals")], { rootMargin: "0px 0px -40% 0px" });
}

/* 5. Programmes: one level at a time, and a sheet that refolds for the programme being looked at. */
const levels = document.querySelector<HTMLElement>("[data-levels]");
/** Without a mouse, the row passing this part of the screen is the one shown. */
const byScroll = matchMedia("(hover: none), (max-width: 63.99rem)"), BAND = 0.62;
/** True while the page travels to a row on its own, so rows sliding under a resting pointer are not picked. */
let travelling = false;
if (levels) {
  const tabs = [...levels.querySelectorAll<HTMLAnchorElement>(".study-levels a")];
  const panels = tabs.map((t) => document.getElementById(t.hash.slice(1))!);
  const list = tabs[0].closest("ul")!;
  list.setAttribute("role", "tablist");
  const open = (i: number, focus = false) => {
    tabs.forEach((t, k) => { t.setAttribute("aria-selected", String(k === i)); t.tabIndex = k === i ? 0 : -1; panels[k].hidden = k !== i; });
    if (focus) tabs[i].focus();
    panels[i].querySelector("[data-form]")?.dispatchEvent(new CustomEvent("show-form", { bubbles: true }));
  };
  tabs.forEach((t, i) => {
    t.parentElement!.setAttribute("role", "presentation");
    t.setAttribute("role", "tab"); t.id = `${panels[i].id}-tab`; t.setAttribute("aria-controls", panels[i].id);
    panels[i].setAttribute("role", "tabpanel"); panels[i].setAttribute("aria-labelledby", t.id);
    t.addEventListener("click", (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); open(i); });
    t.addEventListener("keydown", (e) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1, " ": i }[e.key];
      if (to === undefined) return;
      e.preventDefault(); open((to + tabs.length) % tabs.length, true);
    });
  });
  /* A subject named elsewhere on the page opens its own bachelor's degree here. */
  document.querySelectorAll<HTMLElement>("[data-pick]").forEach((a) => a.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    open(0);
    const row = panels[0].querySelector<HTMLElement>(`[data-form="${a.dataset.pick}"]`);
    if (!row) return;
    travelling = true;
    row.dispatchEvent(new CustomEvent("show-form", { bubbles: true }));
    // The link itself goes to the section; from there, on to the row.
    if (byScroll.matches) setTimeout(() => { const r = row.getBoundingClientRect(); scrollBy({ top: r.top + r.height / 2 - innerHeight * BAND }); });
  }));
  addEventListener("pointermove", (e) => { if (e.movementX || e.movementY) travelling = false; }, { passive: true });
  const linked = () => panels.findIndex((p) => `#${p.id}` === location.hash);
  open(Math.max(0, linked()));
  addEventListener("hashchange", () => { const i = linked(); if (i >= 0) open(i); });
}

const sheet = document.querySelector<HTMLElement>("[data-sheet]");
if (sheet) {
  const rows = [...document.querySelectorAll<HTMLElement>("[data-form]")];
  const wires = [...sheet.querySelectorAll<SVGElement>("[data-wire]")];
  let show: ((id: FormId) => void) | undefined, active: HTMLElement | undefined;
  const pick = (row: HTMLElement) => {
    if (row === active) return;
    active?.removeAttribute("data-active");
    row.setAttribute("data-active", "");
    active = row;
    const id = row.dataset.form as FormId;
    wires.forEach((w) => w.toggleAttribute("data-on", w.dataset.wire === id));
    show?.(id);
  };
  pick(rows.find((r) => !r.closest("[hidden]")) ?? rows[0]);
  rows.forEach((r) => {
    r.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && !travelling) pick(r); });
    r.addEventListener("focusin", () => pick(r));
    r.addEventListener("show-form", () => pick(r));
  });
  if (byScroll.matches) {
    const mid = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && pick(e.target as HTMLElement)), { rootMargin: `${-100 * (BAND - 0.04)}% 0px ${-100 * (0.96 - BAND)}% 0px` });
    rows.forEach((r) => mid.observe(r));
  }
  const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
  if (!saving && document.createElement("canvas").getContext("webgl2")) {
    const near = new IntersectionObserver(async (es) => { const e = es.at(-1)!;
      if (!e.isIntersecting) return;
      near.disconnect();
      try {
        const { foldingSheet } = await import("./sheet");
        await document.fonts.load('900 40px "Fraunces Variable"').catch(() => {});
        show = foldingSheet(sheet, (active ?? rows[0]).dataset.form as FormId);
        sheet.dataset.gl = "";
      } catch { /* No WebGL: the line drawing stays. */ }
    }, { rootMargin: "500px 0px" });
    near.observe(sheet);
  }
}

/* 6. Craft: dye the cloth. */
document.querySelectorAll<HTMLElement>("[data-cloth]").forEach(dyeCloth);

/* 7. Studios: walk past the rooms. */
const rooms = document.querySelector<HTMLElement>("[data-rooms]");
if (rooms) walkRooms(rooms);

/* 8. Studios: open a photograph at full size. Without JavaScript the link opens the image itself. */
const viewer = document.querySelector<HTMLDialogElement>("[data-viewer]");
if (viewer) {
  const items = [...document.querySelectorAll<HTMLAnchorElement>("[data-view]")];
  const img = viewer.querySelector("img")!, title = viewer.querySelector("[data-title]")!, text = viewer.querySelector("[data-text]")!, place = viewer.querySelector("[data-place]")!;
  let at = 0;
  const open = (i: number) => {
    at = (i + items.length) % items.length;
    const a = items[at];
    img.src = a.href; img.alt = a.dataset.alt ?? "";
    title.textContent = a.dataset.title ?? ""; text.textContent = a.dataset.text ?? ""; place.textContent = `${at + 1} of ${items.length}`;
    if (!viewer.open) viewer.showModal();
  };
  items.forEach((a, i) => a.addEventListener("click", (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); open(i); }));
  viewer.querySelector("[data-prev]")!.addEventListener("click", () => open(at - 1));
  viewer.querySelector("[data-next]")!.addEventListener("click", () => open(at + 1));
  viewer.querySelector("[data-close]")!.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") open(at - 1); if (e.key === "ArrowRight") open(at + 1); });
  viewer.addEventListener("close", () => { items[at].focus(); img.removeAttribute("src"); });
}

/* 9. Alumni: the faces take turns. A ring is drawn round the one who is speaking for as long as the words take to read; when it closes, the next one speaks. */
const voices = document.querySelector<HTMLElement>("[data-voices]");
if (voices && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const faces = [...voices.querySelectorAll<HTMLInputElement>("input")];
  const pause = voices.querySelector<HTMLButtonElement>("[data-pause]")!;
  voices.addEventListener("animationend", (e) => {
    if (e.animationName === "sod-turn") faces[(faces.findIndex((f) => f.checked) + 1) % faces.length].checked = true;
  });
  pause.addEventListener("click", () => pause.setAttribute("aria-label", voices.toggleAttribute("data-held") ? "Play the quotes" : "Pause the quotes"));
  /* The ring waits while the faces are off the screen. It also waits for someone choosing a face by keyboard (in the CSS). */
  new IntersectionObserver((es) => voices.toggleAttribute("data-away", !es.at(-1)!.isIntersecting), { rootMargin: "-35% 0px" }).observe(voices);
  voices.dataset.turns = voices.dataset.away = "";
  pause.hidden = false;
}

/* 10. Industry: where the wall is longer than the screen, it can be scrolled from the keyboard, and the photos past the edge load with the rest instead of when they are swiped to. */
const sitters = document.querySelector<HTMLElement>("[data-sitters]");
if (sitters) {
  new ResizeObserver(() => {
    const longer = getComputedStyle(sitters).overflowX !== "visible" && sitters.scrollWidth > sitters.clientWidth + 1;
    if (longer) sitters.tabIndex = 0; else sitters.removeAttribute("tabindex");
  }).observe(sitters);
  const near = new IntersectionObserver((es) => {
    if (!es.at(-1)!.isIntersecting) return;
    near.disconnect();
    sitters.querySelectorAll("img").forEach((img) => { img.loading = "eager"; });
  }, { rootMargin: "800px 0px" });
  near.observe(sitters);
}

/* Safari returns to the reader's place before all this runs, and then "corrects" it as the parts above take their size. The place was right: go back to it. */
const [visit] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
if (place && visit?.type !== "navigate" && scrollY !== place) scrollTo({ top: place, behavior: "instant" });
