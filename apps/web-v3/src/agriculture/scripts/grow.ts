/** Root texture stores rounded height in red and growth time in green. */
export const ROOTS = { left: -1.1, top: 0.03, width: 2.2, height: 0.8 };
type Box = typeof ROOTS;
type Piece = { x0: number; y0: number; x1: number; y1: number; w: number; t: number; rank: number };

const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const surface = (box: Box, width: number) => {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = Math.round((width * box.height) / box.width);
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#000";
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.lineCap = "round";
  const k = width / box.width;
  return { canvas, g, k, X: (x: number) => (x - box.left) * k, Y: (y: number) => (box.top - y) * k };
};
/** Four passes, wide and low to narrow and high, build a rounded surface. */
const wood = (box: Box, width: number, pieces: Piece[]) => {
  const { canvas, g, k, X, Y } = surface(box, width);
  pieces.sort((a, b) => b.rank - a.rank);
  for (let pass = 0; pass < 4; pass++) for (const p of pieces) {
    const w = p.w * k * (1 - pass * 0.24);
    if (pass && w < 1.1) continue;
    g.strokeStyle = `rgb(${Math.round(255 * (0.4 + 0.2 * pass) * (p.rank === 2 ? 0.72 : 1))},${Math.round(Math.min(1, p.t) * 254)},0)`;
    g.lineWidth = Math.max(w, 1);
    g.beginPath(); g.moveTo(X(p.x0), Y(p.y0)); g.lineTo(X(p.x1), Y(p.y1)); g.stroke();
  }
  return canvas;
};

export function drawRoots(width: number) {
  const r = random(41), between = (a: number, b: number) => a + (b - a) * r();
  const pieces: Piece[] = [], step = 0.011;
  const grow = (x: number, y: number, angle: number, length: number, w: number, born: number, pace: number, rank: number) => {
    const count = Math.max(3, Math.round(length / step));
    let bend = 0;
    for (let i = 0; i < count; i++) {
      const f = i / count;
      bend = bend * 0.86 + between(-1, 1) * (rank ? 0.085 : 0.05);
      const down = Math.atan2(Math.sin(-Math.PI / 2 - angle), Math.cos(-Math.PI / 2 - angle));
      angle += bend + down * (rank === 0 ? 0.045 : rank === 1 ? 0.02 : 0);
      const nx = x + Math.cos(angle) * step, ny = y + Math.sin(angle) * step, t = born + f * length * pace;
      pieces.push({ x0: x, y0: y, x1: nx, y1: ny, w: w * (1 - f * 0.78), t, rank });
      x = nx; y = ny;
      if (rank < 2 && f > 0.03 && f < 0.94 && r() < (rank ? 0.26 : 0.46))
        grow(x, y, angle + (r() < 0.5 ? -1 : 1) * between(0.7, 1.3), rank ? between(0.02, 0.09) : between(0.07, 0.42) * (1 - f * 0.5), w * (rank ? 0.42 : 0.3), t + 0.03, pace * 1.5, rank + 1);
    }
  };
  // Nine main roots leave the foot of the trunk, the outer ones almost level.
  [-1.75, -1.2, -0.72, -0.34, 0.03, 0.38, 0.76, 1.25, 1.8].forEach((s, i) => grow(s * 0.014, 0.012, -Math.PI / 2 + s * 0.8, between(1.7, 2.2) - Math.abs(s) * 0.3, i % 2 ? 0.02 : 0.027, 0, 0.44, 0));
  return wood(ROOTS, width, pieces);
}
