/**
 * Scripts for the homepage (pages/index.astro).
 *
 * Scroll animations: marks the parts of each band that are still below the
 * screen, then lets each one in as it is scrolled to (text rises, photographs
 * wipe in along the grid, lists arrive item by item). While the page moves, a
 * cyan line on the section bar shows how far down the visitor is, the bar
 * marks the section in view, the recruiter rows slide a little further, and
 * the partners map drifts against the scroll. Nothing is hidden without
 * JavaScript, for visitors who asked for reduced motion, or if it is already
 * on screen when the page loads.
 *
 * Faculties: the large photo, its caption and its accent edge follow the
 * faculty under the pointer or keyboard focus.
 *
 * Virtual tour (dummy): the stops change the photograph; the mouse drags it.
 */
import s from "./home.module.css";

const kinds: Record<string, string[]> = {
  up: [s.head, s.levels, s.actions, s.fac, s.lede, s.day, s.connect, s.newsLead, s.reads, s.included, s.centresLinks, s.intlText, s.tourBlock, s.applyGrid],
  wipe: [s.studyPhoto],
  stagger: [s.proofList, s.approvals, s.figures, s.lead, s.stories, s.centres, s.topics, s.newsList, s.intlLogos],
};

/** Counts a figure up to its value ("10,000+", "\u20b913 Cr+", "411"), then restores the exact text. */
function count(el: HTMLElement) {
  const full = el.textContent ?? "";
  const m = full.match(/^(\D*)([\d,]+)(.*)$/);
  if (!m) return;
  const end = Number(m[2].replace(/,/g, ""));
  const start = performance.now();
  const step = (now: number) => {
    const k = Math.min(1, (now - start) / 1600);
    if (k === 1) { el.textContent = full; return; }
    el.textContent = m[1] + Math.round(end * (1 - (1 - k) ** 3)).toLocaleString("en-US") + m[3];
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function motion(page: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // A wiped photograph is fully clipped, so its parent is watched in its place.
  const watched = new Map<Element, HTMLElement[]>();
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      for (const el of watched.get(e.target) ?? []) {
        el.dataset.in = "";
        if (el.classList.contains(s.figures)) for (const dd of el.querySelectorAll("dd")) count(dd);
      }
      seen.unobserve(e.target);
    }
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.05 });

  for (const [kind, classes] of Object.entries(kinds)) {
    for (const el of page.querySelectorAll<HTMLElement>(classes.map((c) => `.${c}`).join(","))) {
      if (el.dataset.reveal || el.getBoundingClientRect().top < window.innerHeight) continue; // already on screen: leave it be
      el.dataset.reveal = kind;
      const target = kind === "wipe" ? el.parentElement! : el;
      watched.set(target, [...(watched.get(target) ?? []), el]);
      seen.observe(target);
    }
  }

  // Scroll-linked: progress line, section in view, recruiter rows, partners map.
  const strip = page.querySelector<HTMLElement>(`.${s.strip}`);
  const map = page.querySelector<HTMLElement>(`.${s.intlMap}`);
  const links = [...page.querySelectorAll<HTMLAnchorElement>(`.${s.nav} a[href^="#"]`)]
    .map((a) => ({ a, sec: document.getElementById(a.hash.slice(1)) }))
    .filter((x): x is { a: HTMLAnchorElement; sec: HTMLElement } => !!x.sec && x.a.hash !== "#hero-title");
  /** 0 when the element's top reaches the bottom of the screen, 1 when its bottom leaves the top. */
  const through = (el: HTMLElement) => {
    const b = el.getBoundingClientRect();
    return Math.min(1, Math.max(0, (window.innerHeight - b.top) / (window.innerHeight + b.height)));
  };
  let queued = 0;
  const frame = () => {
    queued = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    page.style.setProperty("--progress", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    if (strip) strip.style.setProperty("--slide", `${Math.round(through(strip) * -260)}px`);
    if (map) map.style.setProperty("--drift", `${((0.5 - through(map)) * 4).toFixed(2)}rem`);
    let current: HTMLAnchorElement | undefined;
    let nearest = -Infinity; // the section whose top was passed last, whatever the order of the links
    for (const { a, sec } of links) {
      const top = sec.getBoundingClientRect().top;
      if (top <= window.innerHeight * 0.4 && top > nearest) { nearest = top; current = a; }
    }
    for (const { a } of links) a.toggleAttribute("data-current", a === current);
  };
  const onScroll = () => { queued ||= requestAnimationFrame(frame); };
  frame();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
}

function faculties(root: HTMLElement) {
  const figure = root.querySelector<HTMLElement>("figure")!;
  const family = root.querySelector<HTMLElement>("[data-fac-family]")!;
  const name = root.querySelector<HTMLElement>("[data-fac-name]")!;
  const links = [...root.querySelectorAll<HTMLAnchorElement>("a[data-slug]")];
  const show = (a: HTMLAnchorElement) => {
    for (const img of figure.querySelectorAll<HTMLElement>("img[data-slug]")) img.toggleAttribute("data-on", img.dataset.slug === a.dataset.slug);
    for (const l of links) l.toggleAttribute("data-on", l === a);
    figure.style.setProperty("--accent", a.dataset.accent ?? "");
    family.textContent = a.dataset.fam ?? "";
    name.textContent = a.dataset.name ?? "";
  };
  for (const a of links) {
    a.addEventListener("mouseenter", () => show(a));
    a.addEventListener("focus", () => show(a));
  }
}

function tour(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>("[data-tour-stage]")!;
  const photos = [...stage.querySelectorAll<HTMLImageElement>("img")];
  const stops = [...root.querySelectorAll<HTMLButtonElement>("[data-tour-stop]")];
  const centre = () => { stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2; };
  stops.forEach((btn, at) => btn.addEventListener("click", () => {
    photos.forEach((img, i) => { img.hidden = i !== at; img.alt = i === at ? img.dataset.alt ?? "" : ""; });
    stops.forEach((b, i) => b.setAttribute("aria-pressed", String(i === at)));
    stage.setAttribute("aria-label", `${photos[at].dataset.name}: drag or use the arrow keys to look around`);
    if (photos[at].complete) centre(); else photos[at].addEventListener("load", centre, { once: true });
  }));

  let drag: { x: number; left: number } | null = null;
  stage.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return; // touch scrolls natively
    drag = { x: e.clientX, left: stage.scrollLeft };
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", (e) => { if (drag) stage.scrollLeft = drag.left - (e.clientX - drag.x); });
  const up = () => { drag = null; };
  stage.addEventListener("pointerup", up);
  stage.addEventListener("pointercancel", up);
}

const page = document.querySelector<HTMLElement>(`.${s.page}`);
if (page) {
  motion(page);
  for (const el of page.querySelectorAll<HTMLElement>("[data-fac]")) faculties(el);
  for (const el of page.querySelectorAll<HTMLElement>("[data-tour]")) tour(el);
}
