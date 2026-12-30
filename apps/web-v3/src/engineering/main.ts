/** Behaviour for /engineering. Content is all in the HTML; this adds motion and controls. */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── The machine ─────────────────────────────────────────────────── */
const machine = $("[data-machine]");
if (machine) {
  const canvas = $<HTMLCanvasElement>("[data-canvas]", machine)!, range = $<HTMLInputElement>("[data-sweep]", machine)!;
  const gl = (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } })();
  const still = () => {
    machine.classList.add("no-3d");
    $$(".shot :is(img, source)", machine).forEach((n) => n.setAttribute("sizes", "(min-width: 900px) 50vw, 100vw"));
  };
  if (!gl) still();
  else import("./scene/stage").then(({ startStage }) => {
    const stage = startStage(machine, canvas);
    const paint = () => range.style.setProperty("--v", `${range.value}%`);
    stage.onSweep((v) => { range.value = String(Math.round(v * 100)); paint(); });
    range.addEventListener("input", () => { stage.setSweep(Number(range.value) / 100); paint(); });
  }).catch((e) => { console.warn("3D unavailable, showing the still image", e); still(); });
}

/* ── Programme search ────────────────────────────────────────────── */
const progs = $("[data-progs]");
if (progs) {
  const input = $<HTMLInputElement>("[data-find]", progs)!, items = $$("[data-prog]", progs), none = $("[data-none]", progs)!, live = $("[data-count-live]", progs)!;
  const run = () => {
    const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
    for (const li of items) { const hit = words.every((w) => li.dataset.prog!.includes(w)); li.classList.toggle("off", !hit); li.toggleAttribute("inert", !hit); if (hit) n++; }
    $$("[data-row]", progs).forEach((r) => r.classList.toggle("empty", !$("[data-prog]:not(.off)", r)));
    progs.classList.toggle("searching", words.length > 0);
    none.hidden = n > 0; live.textContent = words.length ? `${n} programmes match` : "";
  };
  input.addEventListener("input", run);
  $("[data-clear]", progs)!.addEventListener("click", () => { input.value = ""; run(); input.focus(); });
}

/* ── Labs ────────────────────────────────────────────────────────── */
const labs = $("[data-labs]");
if (labs) {
  const tabs = $$<HTMLButtonElement>("[role=tab]", labs), figs = $$(".lab", labs); let at = 0;
  // Fetch the hidden photos as the section approaches, so switching is instant.
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { $$<HTMLImageElement>(".lab img", labs).forEach((i) => (i.loading = "eager")); o.disconnect(); } }, { rootMargin: "100% 0px" }).observe(labs);
  const show = (i: number, focus = false) => {
    if (focus) tabs[i].focus();
    if (i === at) return;
    figs.forEach((f, k) => { f.classList.toggle("was", k === at); f.classList.toggle("on", k === i); f.setAttribute("aria-hidden", String(k !== i)); });
    tabs.forEach((t, k) => { t.setAttribute("aria-selected", String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    if (!still) figs[i].animate([{ clipPath: i > at ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }], { duration: 850, easing: "cubic-bezier(.7,0,.15,1)" });
    at = i;
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => show(i));
    if (matchMedia("(hover: hover)").matches) { let h = 0; t.addEventListener("pointerenter", () => { h = window.setTimeout(() => show(i), 120); }); t.addEventListener("pointerleave", () => clearTimeout(h)); }
    t.addEventListener("keydown", (e) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); show((i + d + tabs.length) % tabs.length, true); } });
  });
}

/* ── Scroll motion ───────────────────────────────────────────────── */

if (!still) {
  const ease = "power3.out";
  $$("[data-reveal]").forEach((f) => {
    const t = gsap.timeline({ scrollTrigger: { trigger: f, start: "top 84%" } });
    t.from(f, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.2, ease: "power4.inOut" }).from($("img", f), { scale: 1.25, duration: 1.6, ease }, 0.1);
  });
  $$("[data-line]").forEach((l) => gsap.from(l, { "--draw": 0, duration: 1.1, ease: "power3.inOut", scrollTrigger: { trigger: l, start: "top 92%" } }));
  $$("[data-count]").forEach((n) => { const to = Number(n.dataset.count), o = { v: 0 }; ScrollTrigger.create({ trigger: n, start: "top 88%", once: true, onEnter: () => { gsap.to(o, { v: to, duration: 1.6, ease: "power3.out", onUpdate: () => { n.textContent = String(Math.round(o.v)); } }); } }); });
  // Buttons lean towards the pointer.
  if (matchMedia("(hover: hover)").matches) $$(".ebtn").forEach((b) => {
    const x = gsap.quickTo(b, "x", { duration: 0.4, ease }), y = gsap.quickTo(b, "y", { duration: 0.4, ease });
    b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.16); y((e.clientY - r.top - r.height / 2) * 0.28); });
    b.addEventListener("pointerleave", () => { x(0); y(0); });
  });
  addEventListener("load", () => ScrollTrigger.refresh());
}
