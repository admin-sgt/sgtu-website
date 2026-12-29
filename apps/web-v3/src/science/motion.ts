/**
 * What moves, and when. [data-live] parts loop only while on screen. [data-fill] parts are
 * emptied below the fold and fill as they arrive; with no JavaScript they are simply full.
 */
export {};
const page = document.querySelector<HTMLElement>(".sci")!;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

const live = new IntersectionObserver((all) => all.forEach((e) => e.target.classList.toggle("live", e.isIntersecting)), { rootMargin: "80px" });
page.querySelectorAll("[data-live]").forEach((e) => live.observe(e));

if (!calm) {
  const fill = new IntersectionObserver((all) => all.forEach((e) => { if (e.isIntersecting) { e.target.classList.remove("empty"); fill.unobserve(e.target); } }), { threshold: 0.35 });
  page.querySelectorAll("[data-fill]").forEach((e) => { if (e.getBoundingClientRect().top > innerHeight * 0.9) { e.classList.add("empty"); fill.observe(e); } });
}

const stop = page.querySelector<HTMLButtonElement>("[data-stop]")!;
stop.hidden = calm;
stop.addEventListener("click", () => {
  const still = page.classList.toggle("still");
  stop.title = still ? "Play animation" : "Pause animation";
  stop.setAttribute("aria-label", stop.title);
});
