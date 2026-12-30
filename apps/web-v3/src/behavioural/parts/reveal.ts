/** Lets marked things come into place as they are reached. What is on the screen already is never hidden. */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const arrive = new IntersectionObserver((seen) => seen.forEach((e) => { if (e.isIntersecting) { e.target.classList.remove("wait"); arrive.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll<HTMLElement>("[data-see]").forEach((x) => { if (x.getBoundingClientRect().top > innerHeight) { x.classList.add("wait"); arrive.observe(x); } });
}
