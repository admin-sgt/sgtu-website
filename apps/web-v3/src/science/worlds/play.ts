/** The five worlds at work. Each loop runs only while its world is on screen and the page is not paused. */
import type { Element } from "./elements";

const page = document.querySelector<HTMLElement>(".sci")!;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = <T extends globalThis.Element>(root: ParentNode, sel: string) => root.querySelector<T>(sel)!;

/** Calls draw(seconds, step) every frame while `el` is in view. With reduced motion it draws once, and again on demand. */
function loop(el: HTMLElement, draw: (t: number, dt: number) => void) {
  let seen = false, id = 0, last = 0, t = 0;
  const frame = (now: number) => { id = 0; const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!page.classList.contains("still")) t += dt; draw(t, dt); if (seen && !calm) id = requestAnimationFrame(frame); };
  const wake = () => { if (!id) { last = performance.now(); id = requestAnimationFrame(frame); } };
  new IntersectionObserver(([e]) => { seen = e!.isIntersecting; if (seen) wake(); }, { rootMargin: "60px" }).observe(el);
  return wake;
}
/** A canvas in CSS pixels, sharp up to twice the density. */
function surface(canvas: HTMLCanvasElement, changed: () => void) {
  const g = canvas.getContext("2d")!, s = { g, w: 0, h: 0 };
  new ResizeObserver(() => { const k = Math.min(2, devicePixelRatio || 1), b = canvas.getBoundingClientRect(); s.w = b.width; s.h = b.height; canvas.width = b.width * k; canvas.height = b.height * k; g.setTransform(k, 0, 0, k, 0, 0); changed(); }).observe(canvas);
  return s;
}

/* ── Physics: a prism, by Snell's law ──────────────────────────────── */
{
  const root = $<HTMLElement>(page, "[data-prism]"), slider = $<HTMLInputElement>(root, "input"), out = $<HTMLOutputElement>(root, "output"), canvas = $<HTMLCanvasElement>(root, "canvas");
  const rad = Math.PI / 180, N = 40; let held = calm, angle = 56;
  const dust = Array.from({ length: 70 }, (_, i) => [(i * 0.618) % 1, (i * 0.7549) % 1, (i * 0.5698) % 1] as const);
  const wake = loop(root, (t) => {
    const { g, w, h } = s; if (!w) return;
    if (!held) { angle = 60 + Math.sin(t * 0.5) * 13; slider.value = String(angle); out.textContent = `${Math.round(angle)}°`; }
    const small = innerWidth < 960, side = small ? Math.min(w * 0.46, h * 0.62) : Math.min(w * 0.36, h * 0.46), cx = w * (small ? 0.46 : 0.45), base = small ? h * 0.78 : h * 0.83, high = side * 0.866;
    const A = [cx, base - high] as const, B = [cx - side / 2, base] as const, C = [cx + side / 2, base] as const, E = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2] as const;
    const far = w * 1.2, i = angle * rad;
    g.clearRect(0, 0, w, h); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
    // The white beam comes in from the left, rising when the angle is above 30 degrees.
    const a0 = -30 * rad + i, from = [E[0] - far * Math.cos(a0), E[1] + far * Math.sin(a0)] as const;
    for (const [lw, al] of [[26, 0.06], [12, 0.14], [4.5, 0.95]] as const) { g.lineWidth = lw; g.strokeStyle = `rgba(255,250,235,${al})`; g.beginPath(); g.moveTo(...from); g.lineTo(...E); g.stroke(); }
    for (const [u, v, k] of dust) { const q = ((u + t * 0.008 * (1 + k)) % 1) * E[0] * 1.1, y = E[1] + (E[0] - q) * Math.tan(a0) + (v - 0.5) * 34; g.fillStyle = `rgba(255,240,200,${0.25 + 0.3 * Math.sin(t * 2 + k * 40)})`; g.fillRect(q, y, 1.6, 1.6); }
    // Each colour bends by its own refractive index, violet most. The spread is drawn wider than real glass.
    const rays = Array.from({ length: N + 1 }, (_, k) => {
      const f = k / N, n = 1.49 + f * 0.13, r1 = Math.asin(Math.sin(i) / n), a1 = -30 * rad + r1, sin2 = n * Math.sin(60 * rad - r1); if (sin2 >= 0.9995) return null;
      const dx = Math.cos(a1), dy = -Math.sin(a1), ex = C[0] - A[0], ey = C[1] - A[1], m = ((A[0] - E[0]) * ey - (A[1] - E[1]) * ex) / (dx * ey - dy * ex), P = [E[0] + dx * m, E[1] + dy * m] as const, a2 = 30 * rad - Math.asin(sin2);
      return { P, Q: [P[0] + far * Math.cos(a2), P[1] - far * Math.sin(a2)] as const, hue: f * 278 };
    });
    for (let k = 0; k < N; k++) { const a = rays[k], b = rays[k + 1]; if (!a || !b) continue; g.fillStyle = `hsl(${a.hue} 100% 56% / .16)`; g.beginPath(); g.moveTo(...E); g.lineTo(...a.P); g.lineTo(...b.P); g.fill(); const gr = g.createLinearGradient(a.P[0], a.P[1], a.P[0] + w * 0.5, a.P[1]); gr.addColorStop(0, `hsl(${a.hue} 100% 58% / .95)`); gr.addColorStop(1, `hsl(${a.hue} 100% 52% / .6)`); g.fillStyle = gr; g.beginPath(); g.moveTo(...a.P); g.lineTo(...a.Q); g.lineTo(...b.Q); g.lineTo(b.P[0], b.P[1] + 0.8); g.fill(); }
    g.globalCompositeOperation = "source-over";
    const glass = g.createLinearGradient(B[0], B[1], C[0], A[1]); glass.addColorStop(0, "rgba(255,255,255,.2)"); glass.addColorStop(0.5, "rgba(255,255,255,.05)"); glass.addColorStop(1, "rgba(255,255,255,.24)");
    g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.lineTo(...C); g.closePath(); g.fillStyle = glass; g.fill(); g.lineWidth = 2; g.lineJoin = "round"; g.strokeStyle = "rgba(255,255,255,.9)"; g.stroke();
    // The normal, and the angle being turned.
    g.setLineDash([5, 6]); g.lineWidth = 1.5; g.strokeStyle = "rgba(255,255,255,.55)"; g.beginPath(); g.moveTo(E[0] - 100 * Math.cos(30 * rad), E[1] - 100 * Math.sin(30 * rad)); g.lineTo(E[0] + 50 * Math.cos(30 * rad), E[1] + 50 * Math.sin(30 * rad)); g.stroke(); g.setLineDash([]);
    g.strokeStyle = "#ffc20e"; g.lineWidth = 2; g.beginPath(); g.arc(E[0], E[1], 62, Math.PI - a0, Math.PI + 30 * rad); g.stroke();
    g.fillStyle = "#ffc20e"; g.font = '600 17px "Archivo Variable", sans-serif'; g.textAlign = "right"; g.fillText(`θ₁ ${Math.round(angle)}°`, E[0] - 72, E[1] + 8 - 72 * Math.sin((30 * rad - a0) / 2));
  });
  const s = surface(canvas, wake);
  const set = (v: number) => { held = true; angle = Math.max(44, Math.min(78, v)); slider.value = String(angle); out.textContent = `${Math.round(angle)}°`; wake(); };
  slider.addEventListener("input", () => set(Number(slider.value)));
  canvas.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") set(44 + (1 - e.offsetY / canvas.clientHeight) * 34); });
  root.addEventListener("pointerleave", () => { if (document.activeElement !== slider) held = calm; });
}

/* ── Chemistry: the table, and the atom of each element ────────────── */
{
  const root = $<HTMLElement>(page, "[data-elements]"), data = JSON.parse(root.dataset.elements!) as [string, string, Element["shells"]][];
  const cells = [...root.querySelectorAll<HTMLButtonElement>("[data-el]")], atom = $<SVGElement>(root, "[data-atom]"), chart = $<HTMLElement>(root, ".chart");
  let now = 28, held = calm;
  const show = (i: number) => {
    now = i; const [name, family, shells] = data[i]!;
    cells.forEach((c, k) => { c.classList.toggle("on", k === i); c.tabIndex = k === i ? 0 : -1; });
    $(root, "[data-z]").textContent = String(i + 1); $(root, "[data-name]").textContent = name; $(root, "[data-family]").textContent = family; $(root, "[data-shells]").textContent = shells.join(", ");
    atom.innerHTML = shells.map((n, k) => { const r = 24 + ((k + 1) * 72) / Math.max(shells.length, 3); return `<circle class="ring" r="${r}"/><g class="shell" style="--s:${7 + k * 4}s;animation-direction:${k % 2 ? "reverse" : "normal"}">${Array.from({ length: n }, (_, e) => { const a = (e / n) * Math.PI * 2; return `<circle cx="${(r * Math.cos(a)).toFixed(1)}" cy="${(r * Math.sin(a)).toFixed(1)}" r="${n > 18 ? 2.2 : 3.2}"/>`; }).join("")}</g>`; }).join("") + `<circle class="core" r="18"/><text class="sym" y="6">${cells[i]!.lastChild!.textContent}</text>`;
  };
  show(now);
  cells.forEach((c, i) => { c.addEventListener("pointerenter", () => { held = true; show(i); }); c.addEventListener("focus", () => { held = true; show(i); }); c.addEventListener("click", () => show(i)); });
  chart.addEventListener("pointerleave", () => { held = calm || chart.contains(document.activeElement); });
  chart.addEventListener("focusout", () => { held = calm; });
  chart.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; let to = step ? now + step : -1;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { const at = (i: number) => cells[i]!.style.gridArea.split("/").map((v) => parseInt(v)), [r, c] = at(now) as [number, number], sign = e.key === "ArrowDown" ? 1 : -1; to = cells.map((_, i) => i).filter((i) => at(i)[1] === c && (at(i)[0]! - r) * sign > 0).sort((a, b) => (at(a)[0]! - at(b)[0]!) * sign)[0] ?? now; }
    if (to < 0 || to >= cells.length) return; e.preventDefault(); cells[to]!.focus();
  });
  let due = 0; loop(root, (t) => { if (!held && t > due) { if (due) show((now + 1) % data.length); due = t + 1.5; } });
}

/* ── Mathematics: circles that draw ────────────────────────────────── */
{
  const root = $<HTMLElement>(page, "[data-fourier]"), plot = $<HTMLElement>(root, ".plot"), canvas = $<HTMLCanvasElement>(root, "canvas"), slider = $<HTMLInputElement>(root, "input"), out = $<HTMLOutputElement>(root, "output"), hint = $<HTMLElement>(root, "[data-hint]"), buttons = [...root.querySelectorAll<HTMLButtonElement>("[data-shape]")];
  const shapes: Record<string, string> = {
    pi: "M-88-70H98V-44H56V48Q56 68 76 62V86Q26 98 26 54V-44H-24Q-24 50-60 90L-84 74Q-52 34-52-44H-66Q-88-44-98-26L-112-34Q-108-70-88-70Z",
    sum: "M72-92H-72V-74L-4 0-72 74V92H78V48H60Q56 66 34 66H-30L32 0-30-66H34Q52-66 56-46H72Z",
    inf: "M0 0C45-65 115-60 115 0S45 65 0 0S-115-60-115 0S-45 65 0 0Z",
  };
  const M = 256; type Term = { f: number; r: number; a: number }; let terms: Term[] = [], phase = 0, trail: [number, number][] = [], ink: [number, number][] | null = null;
  /** The discrete Fourier transform of the outline, largest circles first. */
  const solve = (pts: [number, number][]) => { terms = Array.from({ length: M }, (_, k) => { const f = k <= M / 2 ? k : k - M; let x = 0, y = 0; pts.forEach(([px, py], n) => { const w = (-2 * Math.PI * f * n) / M, c = Math.cos(w), q = Math.sin(w); x += px * c - py * q; y += px * q + py * c; }); return { f, r: Math.hypot(x, y) / M, a: Math.atan2(y, x) }; }).sort((a, b) => (a.f === 0 ? -1 : b.f === 0 ? 1 : b.r - a.r)); trail = []; phase = 0; };
  const spread = (pts: [number, number][]) => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1])); const all = L.at(-1)!; let j = 0; return Array.from({ length: M }, (_, n) => { const d = (n / M) * all; while (j < L.length - 2 && L[j + 1]! < d) j++; const k = (d - L[j]!) / (L[j + 1]! - L[j]! || 1), a = pts[j]!, b = pts[j + 1]!; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k] as [number, number]; }); };
  const glyph = (id: string) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", shapes[id]!); const len = p.getTotalLength(); solve(Array.from({ length: M }, (_, n) => { const q = p.getPointAtLength((n / M) * len); return [q.x, q.y]; })); };
  const tip = (ph: number, n: number, each?: (x: number, y: number, r: number, nx: number, ny: number) => void) => { let x = 0, y = 0; for (const { f, r, a } of terms.slice(0, n + 1)) { const nx = x + r * Math.cos(f * ph + a), ny = y + r * Math.sin(f * ph + a); if (f) each?.(x, y, r, nx, ny); x = nx; y = ny; } return [x, y] as [number, number]; };
  const wake = loop(root, (_, dt) => {
    const { g, w, h } = s; if (!w) return; const k = Math.min(w / 330, h / 250); g.clearRect(0, 0, w, h); g.save(); g.translate(w / 2, h / 2); g.scale(k, k); g.lineJoin = g.lineCap = "round";
    const line = (p: [number, number][]) => { g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); };
    if (ink) { line(ink); g.lineWidth = 5; g.strokeStyle = "#260b2e"; g.stroke(); g.restore(); return; }
    if (plot.classList.contains("own") && !terms.length) { g.restore(); return; }
    const n = Number(slider.value), whole = Array.from({ length: 361 }, (_, i) => tip((i / 360) * Math.PI * 2, n));
    line(whole); g.lineWidth = 1.2; g.strokeStyle = "#f26a2180"; g.stroke();
    if (calm) { line(whole); g.lineWidth = 6; g.strokeStyle = "#260b2e"; g.stroke(); }
    if (!page.classList.contains("still") && !calm) phase += dt * 0.75;
    const end = tip(phase, n, (x, y, r, nx, ny) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.lineWidth = 0.9; g.strokeStyle = "#c9480a99"; g.stroke(); g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.lineWidth = 1.4; g.strokeStyle = "#c9480a"; g.stroke(); });
    if (!calm) { trail.push(end); while (trail.length > 1 && trail.length > (Math.PI * 2 * 0.96) / (0.75 * Math.max(dt, 0.006))) trail.shift(); line(trail); g.lineWidth = 6; g.strokeStyle = "#260b2e"; g.stroke(); }
    g.beginPath(); g.arc(end[0], end[1], 5, 0, 7); g.fillStyle = "#f26a21"; g.fill(); g.restore();
  });
  const s = surface(canvas, wake); glyph("pi");
  slider.addEventListener("input", () => { out.textContent = slider.value; trail = []; wake(); });
  buttons.forEach((b) => b.addEventListener("click", () => { const id = b.dataset.shape!, own = id === "own"; buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b))); plot.classList.toggle("own", own); hint.hidden = !own; if (own) { terms = []; trail = []; } else glyph(id); wake(); }));
  const at = (e: PointerEvent) => { const k = Math.min(s.w / 330, s.h / 250); return [(e.offsetX - s.w / 2) / k, (e.offsetY - s.h / 2) / k] as [number, number]; };
  canvas.addEventListener("pointerdown", (e) => { if (!plot.classList.contains("own")) return; canvas.setPointerCapture(e.pointerId); ink = [at(e)]; hint.hidden = true; wake(); });
  canvas.addEventListener("pointermove", (e) => { if (ink) { ink.push(at(e)); wake(); } });
  for (const off of ["pointerup", "pointercancel"]) canvas.addEventListener(off, () => { if (!ink) return; const p = ink; ink = null; if (p.length > 8) solve(spread([...p, p[0]!])); else hint.hidden = false; wake(); });
}

/* ── Forensic science: a lamp in the dark ──────────────────────────── */
{
  const root = $<HTMLElement>(page, "[data-lamp]"), traces = [...root.querySelectorAll<HTMLElement>("[data-trace]")], found = $<HTMLElement>(root, "[data-found]"), lights = $<HTMLButtonElement>(root, "[data-lights]");
  if (!calm) {
    root.classList.add("dark"); lights.hidden = false; let x = 0, y = 0, tx = 0, ty = 0, held = false; const words = ["Move the lamp to find five traces", "1 of 5 traces found", "2 of 5 traces found", "3 of 5 traces found", "4 of 5 traces found", "All 5 traces found"]; found.textContent = words[0]!;
    loop(root, (t, dt) => {
      const b = root.getBoundingClientRect(), field = $<HTMLElement>(root, ".traces").getBoundingClientRect();
      if (!held) { tx = field.left - b.left + field.width * (b.width < 960 ? 0.5 + 0.36 * Math.sin(t * 0.7) : 0.66 + 0.26 * Math.sin(t * 0.55)); ty = field.top - b.top + field.height * (0.55 + 0.32 * Math.sin(t * 0.83 + 1)); }
      const k = 1 - Math.exp(-dt * 9); x += (tx - x) * k; y += (ty - y) * k; root.style.setProperty("--x", `${x.toFixed(1)}px`); root.style.setProperty("--y", `${y.toFixed(1)}px`);
      const reach = Math.max(144, Math.min(256, innerWidth * 0.15)); let n = 0;
      for (const el of traces) { const q = el.firstElementChild!.getBoundingClientRect(), d = Math.hypot(q.left + q.width / 2 - b.left - x, q.top + q.height / 2 - b.top - y); el.classList.toggle("near", d < reach * 0.95); if (d < reach * 0.42) el.classList.add("got"); if (el.classList.contains("got")) n++; }
      if (found.textContent !== words[n]) found.textContent = words[n]!;
    });
    root.addEventListener("pointermove", (e) => { const b = root.getBoundingClientRect(); held = true; tx = e.clientX - b.left; ty = e.clientY - b.top; });
    root.addEventListener("pointerleave", () => { held = false; });
    lights.addEventListener("click", () => { const dark = root.classList.toggle("dark"); lights.setAttribute("aria-pressed", String(!dark)); lights.textContent = dark ? "Switch on the lights" : "Switch off the lights"; });
  }
}

/* ── Environmental science: one valley, cleaned up ─────────────────── */
{
  const root = $<HTMLElement>(page, "[data-valley]"), slider = $<HTMLInputElement>(root, "input"), out = $<HTMLOutputElement>(root, "output");
  const set = (v: number) => { root.style.setProperty("--p", (v / 100).toFixed(3)); slider.value = String(v); out.textContent = v < 34 ? "Smoke, waste, no fish" : v < 72 ? "Recovering" : "Clean air, living river"; };
  slider.addEventListener("input", () => { run = 2; set(Number(slider.value)); });
  let run = calm ? 2 : 0, p = 0; if (!calm) set(0);
  new IntersectionObserver(([e]) => { if (e!.isIntersecting && !run) run = 1; }, { threshold: 0.3 }).observe(root);
  loop(root, (_, dt) => { if (run === 1 && !page.classList.contains("still")) { p = Math.min(1, p + dt / 5); set(100 * (p < 0.18 ? 0 : (1 - Math.cos(((p - 0.18) / 0.82) * Math.PI)) / 2)); if (p === 1) run = 2; } });
}

/* A programme named in a world opens its own tile in the table below. */
page.querySelectorAll<HTMLElement>("[data-open]").forEach((a) => a.addEventListener("click", () => { const d = document.getElementById(`p-${a.dataset.open}`) as HTMLDetailsElement | null; if (d) d.open = true; }));
