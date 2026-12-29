/** The red thread that joins the Dean to what the Dean studies. */
type Point = { x: number; y: number };

/** A thread from pin to pin, in order, sagging a little between them. */
export const string = (pins: Point[]) => pins.map((b, i) => {
  if (!i) return `M${b.x} ${b.y}`;
  const a = pins[i - 1];
  return `Q${(a.x + b.x) / 2} ${(a.y + b.y) / 2 + 8 + Math.abs(b.x - a.x) * 0.05} ${b.x} ${b.y}`;
}).join("");

/** Lay the thread on its paths; with `move`, draw it out from its first pin. */
export const lay = (paths: SVGPathElement[], d: string, move: boolean) => paths.forEach((p) => {
  p.setAttribute("d", d);
  p.getAnimations().forEach((a) => a.cancel());
  if (!move || !d || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const n = p.getTotalLength();
  p.animate([{ strokeDasharray: `${n} ${n}`, strokeDashoffset: n }, { strokeDasharray: `${n} ${n}`, strokeDashoffset: 0 }], { duration: Math.min(2400, 500 + n * 0.45), easing: "cubic-bezier(.4,0,.2,1)" });
});
