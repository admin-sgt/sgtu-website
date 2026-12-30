/** Moves a row along without an end. Copies stand behind it, so when one row's length has passed it starts again unseen. */
export function pass(band: HTMLElement) {
  const run = band.firstElementChild as HTMLElement, row = run.firstElementChild as HTMLElement;
  const speed = Number(band.dataset.speed);
  let x = 0, length = 0, pace = 0, throwing = 0, last = 0, frame = 0, short = false, seen = false, over = false, down = false, moved = 0, from = 0, at = 0, near = false;

  const place = () => { x = short ? 0 : ((x % length) + length) % length; run.style.transform = `translate3d(${-x}px,0,0)`; };
  // The copies are made as the row comes near: a copied picture is fetched at once, however far away it is.
  const fit = () => {
    band.classList.remove("short"); length = row.offsetWidth;
    short = length < band.clientWidth; band.classList.toggle("short", short); // a few people, after a choice: they stand still
    const need = short || !near ? 1 : Math.ceil(band.clientWidth / length) + 1;
    while (run.children.length > need) run.lastElementChild!.remove();
    while (run.children.length < need) {
      const copy = row.cloneNode(true) as HTMLElement; copy.setAttribute("aria-hidden", "true");
      copy.querySelectorAll("a").forEach((a) => { a.tabIndex = -1; }); copy.querySelectorAll("img").forEach((i) => { i.alt = ""; }); run.append(copy);
    }
    place();
  };
  const step = (now: number) => {
    frame = 0; const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016); last = now;
    const want = over || down || band.matches(":focus-visible") || band.querySelector(":focus-visible") ? 0 : speed;
    pace += (want - pace) * (1 - Math.exp(-dt * 4)); throwing *= Math.exp(-dt * 3.2);
    if (!down) { x += (pace + throwing) * dt; place(); }
    wake();
  };
  const wake = () => { if (!frame && seen && !short) frame = requestAnimationFrame(step); };

  band.classList.add("live");
  new ResizeObserver(fit).observe(band);
  band.addEventListener("refit", () => { while (run.children.length > 1) run.lastElementChild!.remove(); x = throwing = 0; fit(); wake(); });
  new IntersectionObserver(([e]) => { seen = e!.isIntersecting; last = 0; wake(); }).observe(band);
  new IntersectionObserver(([e], o) => { if (e!.isIntersecting) { o.disconnect(); near = true; fit(); run.querySelectorAll("img").forEach((i) => { i.loading = "eager"; }); } }, { rootMargin: "800px" }).observe(band);

  // It waits under a mouse so it can be read, and can be dragged, swiped or stepped along by hand.
  band.addEventListener("pointerenter", (e) => { over = e.pointerType === "mouse"; }); band.addEventListener("pointerleave", () => { over = false; });
  band.addEventListener("dragstart", (e) => e.preventDefault());
  band.addEventListener("pointerdown", (e) => { if (e.button || short) return; down = true; moved = throwing = 0; from = e.clientX; at = e.timeStamp; });
  band.addEventListener("pointermove", (e) => {
    if (!down) return; const d = from - e.clientX, t = Math.max(1, e.timeStamp - at) / 1000; moved += Math.abs(d);
    if (moved > 5 && !band.hasPointerCapture(e.pointerId)) { band.setPointerCapture(e.pointerId); band.classList.add("held"); } // not before, or a link could not be clicked
    throwing = throwing * 0.6 + (d / t) * 0.4; from = e.clientX; at = e.timeStamp; x += d; place();
  });
  const up = (e: PointerEvent) => { if (!down) return; down = false; band.classList.remove("held"); throwing = moved < 6 || e.timeStamp - at > 90 ? 0 : Math.max(-2200, Math.min(2200, throwing)); };
  addEventListener("pointerup", up); addEventListener("pointercancel", up);
  band.addEventListener("click", (e) => { if (moved > 5) { e.preventDefault(); moved = 0; } }, true);
  band.addEventListener("wheel", (e) => { if (!short && Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); throwing = 0; x += e.deltaX; place(); } }, { passive: false });
  band.addEventListener("keydown", (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); throwing = d * 1100; } });
  // The Tab key brings the link it reaches into view; the browser's own scrolling of the row is undone.
  band.addEventListener("focusin", (e) => { const a = e.target as HTMLElement; if (a === band || !a.matches(":focus-visible")) return; band.scrollLeft = 0; throwing = pace = 0; const li = a.closest("li")!; x = li.offsetLeft - 64; place(); });
  band.addEventListener("scroll", () => { band.scrollLeft = 0; });
}
