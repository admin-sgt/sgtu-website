/**
 * Every push on the lever is written as one line across the band: a high hill as the knee straightens, a lower one as
 * it bends. When it is done it moves back a row and the next is written in front, so the sets pile up into a landscape.
 */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, rows = 24, rep = 4;
const chance = (n: number) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

export function ridges(canvas: HTMLCanvasElement, box: HTMLElement) {
  const g = canvas.getContext("2d")!; let w = 0, h = 0, k = 1, time = 9.2, own = true, last = 0, frame = 0, seen = false, near = 0, want = 0, px = 0.7;
  /** How hard the muscle pulls through one push, 0 to 1. */
  const force = (u: number, n: number) => {
    const hill = (at: number, wide: number, high: number) => high * Math.exp(-(((u - at) / wide) ** 2)), a = chance(n), b = chance(n + 50), c = chance(n + 90);
    return hill(0.27 + (a - 0.5) * 0.05, 0.105 + b * 0.02, 0.74 + a * 0.26) + hill(0.37 + (b - 0.5) * 0.04, 0.06, 0.16 * c) + hill(0.75 + (c - 0.5) * 0.05, 0.12 + a * 0.02, 0.5 + b * 0.22) + 0.012 * Math.sin(u * 90 + n * 3) * Math.sin(u * Math.PI);
  };
  const draw = () => {
    if (!w) return; const now = time / rep, n = Math.floor(now), part = now - n; near += (want - near) * 0.08; g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h);
    const small = w < 800, steps = small ? 90 : 170, front = h * 0.95, back = h * (small ? 0.62 : 0.56), tall = h * (small ? 0.2 : 0.32);
    const place = (z: number, u: number, m: number) => { const q = 1 - z; return front - (front - back) * (1 - q ** 1.75) - tall * (0.2 + 0.8 * q ** 1.15) * force(u, m) * (1 + near * 0.45 * Math.exp(-(((u - px) / 0.11) ** 2))); };
    for (let i = rows; i >= 0; i--) {
      const z = (i + (i ? part - 1 : 0)) / rows; if (z < 0 || z > 1) continue; const m = n - i, end = i ? 1 : part, line = new Path2D(), last = Math.max(1, Math.ceil(steps * end));
      for (let j = 0; j <= last; j++) { const u = Math.min(end, j / steps), y = place(z, u, m); if (j) line.lineTo(u * w, y); else line.moveTo(0, y); }
      // Each hill hides what stands behind it.
      if (i) { const under = new Path2D(line); under.lineTo(w, h + 4); under.lineTo(0, h + 4); const f = g.createLinearGradient(0, place(z, 0.27, m), 0, place(z, 0, m) + 34); f.addColorStop(0, `rgba(38,104,96,${0.9 - z * 0.5})`); f.addColorStop(1, "rgba(22,68,63,.94)"); g.fillStyle = f; g.fill(under); }
      const fade = Math.min(1, (1 - z) * 5) * (i ? 0.2 + 0.62 * (1 - z) ** 2.2 : 1); g.lineJoin = "round";
      if (!i) { g.strokeStyle = "rgba(255,190,160,.2)"; g.lineWidth = 11; g.stroke(line); g.strokeStyle = "#ffe9d6"; g.lineWidth = 3; g.stroke(line); const x = end * w, y = place(0, end, m), glow = g.createRadialGradient(x, y, 0, x, y, 46); glow.addColorStop(0, "rgba(255,214,190,.85)"); glow.addColorStop(0.2, "rgba(240,120,84,.5)"); glow.addColorStop(1, "rgba(240,120,84,0)"); g.fillStyle = glow; g.fillRect(x - 46, y - 46, 92, 92); g.fillStyle = "#fff6ec"; g.beginPath(); g.arc(x, y, 5.5, 0, 7); g.fill(); }
      else { g.strokeStyle = `rgba(190,238,218,${fade})`; g.lineWidth = 0.8 + 0.9 * (1 - z); g.stroke(line); }
    }
  };
  const step = (t: number) => { frame = 0; if (own) time += Math.min(0.05, last ? (t - last) / 1000 : 0); last = t; draw(); if (seen && !calm) frame = requestAnimationFrame(step); };
  new ResizeObserver(() => { k = Math.min(devicePixelRatio || 1, 1.5); w = canvas.clientWidth; h = canvas.clientHeight; canvas.width = Math.round(w * k); canvas.height = Math.round(h * k); draw(); }).observe(canvas);
  new IntersectionObserver(([e]) => { seen = e!.isIntersecting; last = 0; if (seen && !frame) frame = requestAnimationFrame(step); }).observe(canvas);
  box.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const r = box.getBoundingClientRect(); px += ((e.clientX - r.left) / r.width - px) * 0.35; want = 1; }); box.addEventListener("pointerleave", () => { want = 0; });
  /** Keeps time with the lever once the live machine is there. A few whole pushes are added so the landscape is already full. */
  return (t: number) => { own = false; time = t + rep * 40; };
}
