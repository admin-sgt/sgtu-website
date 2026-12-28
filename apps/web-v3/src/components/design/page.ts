/** Behaviour for the School of Design page. Everything here improves a page that already works without it. */
import { heroPicture } from "./hero-gl";
import type { FormId } from "./forms";

/* 1. Hero: from sketch to photograph. */
const stage = document.querySelector<HTMLElement>("[data-hero-stage]");
if (stage) heroPicture(stage);

/* 2. School menu: mark the part of the page on screen. */
const nav = document.querySelector<HTMLElement>("[data-sod-nav]");
if (nav) {
  const list = nav.querySelector("ul")!;
  const links = new Map([...nav.querySelectorAll<HTMLAnchorElement>("ul a")].map((a) => [a.hash.slice(1), a]));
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
}

/* 3. Programmes: the sheet refolds for the programme being looked at. */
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
  pick(rows[0]);
  rows.forEach((r) => {
    r.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") pick(r); });
    r.addEventListener("focusin", () => pick(r));
  });
  /* Without a mouse, the row passing the middle of the list is the one shown. */
  if (matchMedia("(hover: none), (max-width: 63.99rem)").matches) {
    const mid = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && pick(e.target as HTMLElement)), { rootMargin: "-62% 0px -30% 0px" });
    rows.forEach((r) => mid.observe(r));
  }
  const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
  if (!saving && document.createElement("canvas").getContext("webgl2")) {
    const near = new IntersectionObserver(async ([e]) => {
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

/* 4. Studios: open a photograph at full size. Without JavaScript the link opens the image itself. */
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
