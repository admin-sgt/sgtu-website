/** Behaviour of the school's inner pages. Every page reads without it. */
const root = document.querySelector<HTMLElement>(".ni");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (root) {
  /* The header's real height, for the sticky bar; and room for the Menu & Search box where it hangs over the bar. As on the home page. */
  const header = document.querySelector<HTMLElement>("header.masthead, header"), menu = header?.querySelector<HTMLElement>(".menu-btn");
  const bar = root.querySelector<HTMLElement>(".ni-bar"), inner = root.querySelector<HTMLElement>(".ni-bar-in");
  const measure = () => {
    root.style.setProperty("--head", `${header?.offsetHeight ?? 0}px`);
    if (bar) root.style.setProperty("--bar-h", `${bar.offsetHeight}px`);
    if (!header || !menu || !inner) return;
    const m = menu.getBoundingClientRect();
    const hangs = m.bottom > header.getBoundingClientRect().bottom + 1;
    root.style.setProperty("--menu-clear", `${Math.round(hangs ? Math.max(0, inner.getBoundingClientRect().right - m.left + 12) : 0)}px`);
  };
  measure();
  addEventListener("resize", measure, { passive: true });
  /* On a narrow screen the bar opens at this page's own entry. */
  const mine = inner?.querySelector<HTMLElement>("li a[aria-current]"), row = mine?.closest("ul");
  const show = () => { if (mine && row) row.scrollLeft = mine.offsetLeft - row.offsetLeft - (row.clientWidth - mine.offsetWidth) / 2; };
  show();
  void document.fonts.ready.then(show);

  root.querySelectorAll<HTMLElement>("[data-move]").forEach(walk);
  root.querySelectorAll<HTMLElement>("[data-drip]").forEach(drip);
  find(root);
  /* A tap sets the ID card swinging again. */
  const card = root.querySelector<HTMLElement>("[data-swing]");
  card?.addEventListener("pointerdown", () => { card.classList.remove("is-tapped"); card.style.animation = "none"; void card.offsetWidth; card.style.animation = ""; card.classList.add("is-tapped"); });
}

/** A row that walks past by itself. Copies follow the last card, so there is no end; a pointer, a touch or the keyboard stops it. A row that fits stands still. */
function walk(box: HTMLElement) {
  const list = box.querySelector("ul")!, own = [...list.children] as HTMLElement[];
  let copies: HTMLElement[] = [], loop = 0, at = 0, last = 0, held = false, seen = false, raf = 0, width = 0, timer = 0;
  const lay = () => {
    copies.forEach((c) => c.remove()); copies = []; loop = 0; at = 0;
    box.classList.remove("is-moving"); box.scrollLeft = 0;
    if (still || own.reduce((w, x) => w + x.offsetWidth, 0) < box.clientWidth) return;
    copies = own.map((x) => { const c = x.cloneNode(true) as HTMLElement; c.setAttribute("aria-hidden", "true"); c.querySelectorAll<HTMLElement>("a").forEach((a) => { a.tabIndex = -1; }); return c; });
    list.append(...copies);
    box.classList.add("is-moving");
    loop = copies[0].offsetLeft - own[0].offsetLeft;
  };
  const step = (now: number) => {
    raf = 0;
    const dt = Math.min(60, now - last); last = now;
    if (loop && !held) { at = (at + dt * 0.042) % loop; box.scrollLeft = at; }
    if (seen) raf = requestAnimationFrame(step);
  };
  const hold = () => { clearTimeout(timer); held = true; };
  const free = (ms: number) => { clearTimeout(timer); timer = window.setTimeout(() => { if (box.matches(":focus-within")) return; at = loop ? box.scrollLeft % loop : 0; held = false; }, ms); };
  box.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hold(); });
  box.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") free(150); });
  box.addEventListener("touchstart", hold, { passive: true });
  for (const over of ["touchend", "touchcancel"]) box.addEventListener(over, () => free(1800), { passive: true });
  box.addEventListener("focusin", hold); box.addEventListener("focusout", () => free(300));
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } }).observe(box);
  new ResizeObserver(() => { if (box.clientWidth !== width) { width = box.clientWidth; lay(); } }).observe(box);
}

/** The drip runs to the open question. */
function drip(qa: HTMLElement) {
  const set = () => {
    const top = qa.getBoundingClientRect().top;
    const mid = (el: Element) => { const b = el.getBoundingClientRect(); return `${Math.round(b.top + b.height / 2 - top)}px`; };
    const ports = qa.querySelectorAll(".ni-port"), open = qa.querySelector("details[open] .ni-port");
    qa.style.setProperty("--end", mid(ports[ports.length - 1]));
    qa.style.setProperty("--to", open ? mid(open) : "8rem");
  };
  qa.querySelectorAll("details").forEach((d) => d.addEventListener("toggle", set));
  new ResizeObserver(set).observe(qa);
}

/** Faculty search: every word typed must begin a word of the name or post; the list beside it keeps to one post. */
function find(at: HTMLElement) {
  const form = at.querySelector<HTMLFormElement>("[data-find]"), input = form?.querySelector("input"), post = form?.querySelector("select"), found = at.querySelector<HTMLElement>("[data-found]"), bell = form?.querySelector<SVGGElement>(".ni-find-bell");
  if (!form || !input || !post || !found) return;
  const words = (t: string) => t.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const people = [...at.querySelectorAll<HTMLElement>("#teachers [data-who]")].map((li) => ({ li, has: words(li.dataset.who ?? "") }));
  form.hidden = false;
  form.addEventListener("submit", (e) => e.preventDefault());
  bell?.addEventListener("animationend", () => bell.classList.remove("is-tap"));
  const show = () => {
    const asked = words(input.value);
    let n = 0;
    people.forEach(({ li, has }) => { li.hidden = !((!post.value || li.dataset.group === post.value) && asked.every((a) => has.some((w) => w.startsWith(a)))); if (!li.hidden) n++; });
    found.textContent = !asked.length && !post.value ? "" : n ? `${n} ${n === 1 ? "person" : "people"} found` : "No one found. Check the spelling, or try only the first name.";
    bell?.classList.add("is-tap");
  };
  input.addEventListener("input", show); post.addEventListener("change", show);
}
export {};
