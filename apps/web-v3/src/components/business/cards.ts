/** The companies' cards on the board table (Placed.astro). */
import { $, all, calm, fetchAll } from "./dom";

/*
 * The companies' cards glide along the table without a stop, also under the mouse, the far row to the left and the near row to the right.
 * Slowly enough to read every name; a little faster on a wider window.
 */
const table = $("[data-cards]"), hold = $<HTMLButtonElement>("[data-hold]");
if (table) fetchAll(table);
if (table && !calm.matches) {
  const rows = all("ul", table).map((ul, k) => ({ ul, own: [...ul.children] as HTMLElement[], sets: 1, left: k === 0, going: undefined as Animation | undefined }));
  // The list runs from the largest company to the smallest. In the row that goes to the right the next card comes in at the left, so it is laid the other way round.
  rows.forEach((r) => { if (!r.left) { r.own.reverse(); r.ul.append(...r.own); } });
  let seen = false, held = false, rate = 0, frame = 0, last = 0;
  rows.forEach((r) => r.own.forEach((c) => c.style.setProperty("--turn", getComputedStyle(c).rotate)));
  /**
   * As many copies of a row as fill the table while the first one leaves it. A move is one copy long, so its end looks like its beginning.
   * Each starts with its largest company in full view at the edge it leaves by: the row to the left begins 9% of the width outside the table, the other 15%.
   */
  const lay = () => rows.forEach((r) => {
    const long = (r.own[1].offsetLeft - r.own[0].offsetLeft) * r.own.length, need = Math.ceil((table.clientWidth * 1.7) / long) + 1;
    for (; r.sets < need; r.sets++) r.ul.append(...r.own.map((c) => { const copy = c.cloneNode(true) as HTMLElement; copy.ariaHidden = "true"; return copy; }));
    const at = r.going?.effect?.getComputedTiming().progress ?? (r.left ? 1 - (table.clientWidth * 0.09) / long : ((table.clientWidth * 1.15) % long) / long), duration = (long / Math.min(60, 25 + innerWidth * 0.012)) * 1000, ends = ["0 0", `${-long}px 0`];
    r.going?.cancel();
    r.going = r.ul.animate({ translate: r.left ? ends : ends.reverse() }, { duration, iterations: Infinity });
    r.going.currentTime = at * duration;
    if (rate) r.going.playbackRate = rate; else r.going.pause();
  });
  /** They slow down and pick up again, rather than stop dead. */
  const step = (now: number) => {
    const to = seen && !held ? 1 : 0, off = to - rate;
    // The first frame can be dated a little before `last`: never less than no time, or the speed would turn negative.
    rate = Math.abs(off) < 0.02 ? to : rate + off * (1 - Math.exp(-Math.min(50, Math.max(0, now - last)) / 130)); last = now;
    rows.forEach(({ going }) => { if (!going) return; if (!rate) { going.pause(); return; } going.playbackRate = rate; if (going.playState === "paused") going.play(); });
    frame = rate === to ? 0 : requestAnimationFrame(step);
  };
  const run = () => { if (frame) return; last = performance.now(); frame = requestAnimationFrame(step); };
  lay(); addEventListener("resize", lay, { passive: true });
  new IntersectionObserver((es) => { seen = es.at(-1)!.isIntersecting; run(); }).observe(table);
  if (hold) {
    hold.hidden = false;
    hold.addEventListener("click", () => { held = !held; hold.toggleAttribute("data-held", held); $("span", hold)!.textContent = held ? "Play" : "Pause"; run(); });
  }
}
