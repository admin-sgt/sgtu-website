/**
 * Draws the tree and its roots into textures for the opening scene.
 * Wood and roots: red is the rounded height of the branch, green the moment it grows (0 to 1).
 * Leaves: red is how much light the leaf catches, green its moment, blue its own tint, alpha its shape.
 * World units are screen heights, measured from the foot of the trunk.
 */
export const TREE = { left: -0.56, top: 0.84, width: 1.12, height: 0.86 };
export const ROOTS = { left: -1.1, top: 0.03, width: 2.2, height: 0.8 };
type Box = typeof TREE;
type Piece = { x0: number; y0: number; x1: number; y1: number; w: number; t: number; rank: number };

const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const surface = (box: Box, width: number, clear = false) => {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = Math.round((width * box.height) / box.width);
  const g = canvas.getContext("2d")!;
  if (!clear) { g.fillStyle = "#000"; g.fillRect(0, 0, canvas.width, canvas.height); }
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

export function drawTree(width: number, seed = 5) {
  const r = random(seed), between = (a: number, b: number) => a + (b - a) * r();
  const pieces: Piece[] = [];
  const tips: { x: number; y: number; t: number; near: number }[] = [];
  const branch = (x: number, y: number, angle: number, length: number, w: number, born: number, rank: number, near: number) => {
    const count = Math.max(4, Math.round(length / 0.008));
    let bend = 0;
    for (let i = 0; i < count; i++) {
      const f = i / count;
      bend = bend * 0.8 + between(-1, 1) * 0.045;
      const up = Math.atan2(Math.sin(Math.PI / 2 - angle), Math.cos(Math.PI / 2 - angle));
      angle += bend + up * (rank ? 0.014 : 0.05);
      // No branch hangs: the lowest run almost level, and the crown closes above them.
      if (rank) angle = Math.min(Math.PI - 0.12, Math.max(0.12, angle));
      const nx = x + Math.cos(angle) * (length / count), ny = y + Math.sin(angle) * (length / count);
      // The trunk flares where it meets the ground.
      const flare = rank === 0 ? 1 + 0.9 * Math.exp(-f * 11) : 1;
      pieces.push({ x0: x, y0: y, x1: nx, y1: ny, w: w * flare * (1 - f * 0.34), t: born + f * 0.11, rank: Math.min(rank, 1) });
      x = nx; y = ny;
      if (rank >= 3 && i % 3 === 0) tips.push({ x, y, t: born + f * 0.11, near });
    }
    if (rank >= 6 || w < 0.0016) { tips.push({ x, y, t: born + 0.11, near }); return; }
    const forks = rank === 0 ? 5 : r() < 0.42 ? 3 : 2;
    for (let i = 0; i < forks; i++) {
      const side = (i / (forks - 1)) * 2 - 1;
      branch(x, y, angle + side * (rank === 0 ? 0.95 : 0.52) + between(-0.17, 0.17), length * (rank === 0 ? between(0.58, 0.72) : between(0.68, 0.86)), w * (rank === 0 ? 0.52 : 0.64), born + 0.11, rank + 1, rank === 0 ? between(-1, 1) : near + between(-0.3, 0.3));
    }
  };
  branch(0, -0.015, Math.PI / 2 + 0.03, 0.235, 0.047, 0, 0, 0);

  const back = surface(TREE, width, true), front = surface(TREE, width, true);
  const leaves: { x: number; y: number; s: number; a: number; light: number; t: number; tint: number; near: number }[] = [];
  for (const tip of tips) {
    const cx = tip.x + between(-0.012, 0.012), cy = tip.y + between(-0.008, 0.014), size = between(0.022, 0.04), tint = r();
    const n = Math.round(between(9, 15));
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * size, dx = Math.cos(a) * d, dy = Math.sin(a) * d * 0.8;
      // Each clump is lit from the upper left, and so is the crown as a whole.
      const clump = (-dx * 0.55 + dy * 0.85) / size, crown = (-(cx + 0.02) * 0.5 + (cy - 0.46) * 0.95) / 0.36;
      leaves.push({ x: cx + dx, y: cy + dy, s: between(0.0048, 0.0085), a: a + between(-0.9, 0.9), light: 0.44 + clump * 0.26 + crown * 0.2 + tip.near * 0.1 + between(-0.12, 0.12), t: Math.min(0.99, tip.t + 0.05 + r() * 0.16), tint: tint * 0.7 + r() * 0.3, near: tip.near + clump * 0.4 });
    }
  }
  leaves.sort((a, b) => a.near - b.near);
  leaves.forEach((l, i) => {
    const { g, X, Y, k } = i < leaves.length * 0.45 ? back : front;
    const c = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255);
    g.fillStyle = `rgb(${c(l.light)},${c(l.t)},${c(l.tint)})`;
    const x = X(l.x), y = Y(l.y), s = l.s * k, ca = Math.cos(l.a), sa = Math.sin(l.a);
    g.beginPath();
    g.moveTo(x - ca * s, y - sa * s);
    g.quadraticCurveTo(x - sa * s * 0.62, y + ca * s * 0.62, x + ca * s, y + sa * s);
    g.quadraticCurveTo(x + sa * s * 0.62, y - ca * s * 0.62, x - ca * s, y - sa * s);
    g.fill();
  });
  return { wood: wood(TREE, width, pieces), back: back.canvas, front: front.canvas };
}
