/**
 * The papers on the board. They swing as the page is scrolled, like paper when a door opens,
 * and with a mouse they can be picked up and pinned somewhere else.
 */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const walls = [...document.querySelectorAll<HTMLElement>("[data-wall]")];

if (!calm) {
  // One spring for all; each paper takes more or less of it (--loose).
  let angle = 0, speed = 0, last = scrollY, running = false;
  const step = () => {
    const pull = Math.max(-60, Math.min(60, scrollY - last)); last = scrollY;
    speed += -pull * 0.02 - angle * 0.045; speed *= 0.925; angle = Math.max(-9, Math.min(9, angle + speed));
    walls.forEach((w) => w.style.setProperty("--swing", angle.toFixed(3)));
    if (Math.abs(angle) + Math.abs(speed) < 0.01 && !pull) { running = false; walls.forEach((w) => w.style.setProperty("--swing", "0")); return; }
    requestAnimationFrame(step);
  };
  const go = () => { if (!running) { running = true; last = last === scrollY ? scrollY - 1 : last; requestAnimationFrame(step); } };
  addEventListener("scroll", go, { passive: true });
}

if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  let top = 5;
  document.querySelectorAll<HTMLElement>("[data-wall] .pinned").forEach((p) => {
    let x = 0, y = 0, dx = 0, dy = 0, held = false;
    p.addEventListener("dragstart", (e) => e.preventDefault());
    p.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      const sx = e.clientX - x, sy = e.clientY - y; held = false;
      const move = (m: PointerEvent) => {
        dx = m.clientX - sx; dy = m.clientY - sy;
        if (!held && Math.hypot(dx - x, dy - y) < 7) return;
        if (!held) { held = true; p.classList.add("held"); p.style.zIndex = String(++top); }
        p.style.setProperty("--dx", `${dx}px`); p.style.setProperty("--dy", `${dy}px`);
        p.style.setProperty("--tilt", `${Math.max(-9, Math.min(9, m.movementX * 0.9))}deg`);
      };
      const drop = () => { removeEventListener("pointermove", move); if (held) { x = dx; y = dy; p.classList.add("landing"); p.style.setProperty("--tilt", `${dx % 5 - 2.5 * Math.sign(dx)}deg`); setTimeout(() => p.classList.remove("held")); setTimeout(() => p.classList.remove("landing"), 400); } };
      addEventListener("pointermove", move); addEventListener("pointerup", drop, { once: true });
    });
    // Letting go of a paper is not a click on it.
    p.addEventListener("click", (e) => { if (held) { e.preventDefault(); held = false; } }, true);
  });
}
export {};
